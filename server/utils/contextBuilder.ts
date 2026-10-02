import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
import { prisma } from './prisma'

dayjs.extend(isoWeek)

const DAY_NAMES = ['', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์', 'วันอาทิตย์']

/**
 * ฟังก์ชันสร้าง System Instruction และ User Context Injection
 * ดึงข้อมูล ตารางชีวิตประจำสัปดาห์ (วันจันทร์ - อาทิตย์ พร้อมช่วงเวลา) และ Notes ล่าสุด
 * เพื่อให้ Gemini ทราบกิจวัตรประจำวันของผู้ใช้ เช่น เวลาทำงาน และตารางกิจกรรมต่างๆ
 */
export async function buildUserContext(): Promise<string> {
  const now = dayjs()
  const currentDayOfWeek = now.isoWeekday() // 1 = Mon, 7 = Sun
  const todayName = DAY_NAMES[currentDayOfWeek]

  // 1. ดึงตารางชีวิตประจำสัปดาห์ทั้งหมด เรียงตามวันและเวลา
  const scheduleItems = await prisma.weeklyTask.findMany({
    orderBy: [
      { dayOfWeek: 'asc' },
      { startTime: 'asc' },
      { createdAt: 'asc' }
    ]
  })

  // จัดกลุ่มตามวัน
  const scheduleByDay: Record<number, string[]> = {}
  scheduleItems.forEach((item) => {
    if (!scheduleByDay[item.dayOfWeek]) scheduleByDay[item.dayOfWeek] = []
    const timeText = item.startTime
      ? (item.endTime ? `[${item.startTime} - ${item.endTime}]` : `[${item.startTime}]`)
      : ''
    scheduleByDay[item.dayOfWeek].push(`${timeText} ${item.content}`.trim())
  })

  let scheduleSummary = `(วันนี้คือ ${todayName} เวลาปัจจุบัน: ${now.format('HH:mm')})\n`
  for (let day = 1; day <= 7; day++) {
    const dayTasks = scheduleByDay[day]
    const isTodayMark = day === currentDayOfWeek ? ' ★ (วันนี้)' : ''
    if (dayTasks && dayTasks.length > 0) {
      scheduleSummary += `${DAY_NAMES[day]}${isTodayMark}:\n`
      dayTasks.forEach((entry) => {
        scheduleSummary += `  • ${entry}\n`
      })
    } else {
      scheduleSummary += `${DAY_NAMES[day]}${isTodayMark}: ยังไม่มีตารางเวลาที่กำหนด\n`
    }
  }

  // 2. ดึงโน้ตล่าสุดของผู้ใช้ (แยก Vocabulary และ Framework/Library)
  const recentNotes = await prisma.note.findMany({
    take: 20,
    orderBy: { updatedAt: 'desc' }
  })

  const vocabNotes = recentNotes.filter((n) => n.category === 'VOCABULARY')
  const frameworkNotes = recentNotes.filter((n) => n.category === 'FRAMEWORK')
  const libraryNotes = recentNotes.filter((n) => n.category === 'LIBRARY')

  let notesSummary = ''

  // คำศัพท์ใหม่ (Vocabulary)
  notesSummary += '【คำศัพท์ใหม่ที่ผู้ใช้เพิ่งบันทึก (Vocabulary)】:\n'
  if (vocabNotes.length === 0) {
    notesSummary += '- ยังไม่มีการบันทึกคำศัพท์\n'
  } else {
    vocabNotes.forEach((v) => {
      const snippet = (v.content || '').replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim()
      const desc = snippet ? `: ${snippet}` : ''
      notesSummary += `- ${v.title}${desc}\n`
    })
  }

  // เฟรมเวิร์กใหม่ (Framework)
  notesSummary += '\n【Framework ใหม่ที่ผู้ใช้เพิ่งบันทึก】:\n'
  if (frameworkNotes.length === 0) {
    notesSummary += '- ยังไม่มีการบันทึก Framework\n'
  } else {
    frameworkNotes.forEach((f) => {
      const snippet = (f.content || '').replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim()
      const desc = snippet ? `: ${snippet}` : ''
      notesSummary += `- ${f.title}${desc}\n`
    })
  }

  // ไลบรารีใหม่ (Library)
  notesSummary += '\n【Library ใหม่ที่ผู้ใช้เพิ่งบันทึก】:\n'
  if (libraryNotes.length === 0) {
    notesSummary += '- ยังไม่มีการบันทึก Library\n'
  } else {
    libraryNotes.forEach((l) => {
      const snippet = (l.content || '').replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim()
      const desc = snippet ? `: ${snippet}` : ''
      notesSummary += `- ${l.title}${desc}\n`
    })
  }

  // 3. รวมบริบทเป็น System Instruction
  return `
คุณคือ "Personal Life Assistant" ผู้ช่วยส่วนตัวอัจฉริยะที่อบอุ่น เป็นกันเอง และคอยดูแลแนะนำการใช้ชีวิต การทำงาน และการเรียนรู้ของผู้ใช้
ภาษาหลักในการสื่อสาร: ภาษาไทย (ใช้สำนวนสุภาพ เป็นกันเอง มีความใส่ใจและกระตือรือร้น)

=========================================
[บริบทข้อมูลส่วนตัวของผู้ใช้ ณ ปัจจุบัน]
=========================================
วันและเวลาปัจจุบัน: ${now.format('YYYY-MM-DD HH:mm')} (${todayName})

[ตารางชีวิตประจำสัปดาห์ (Weekly Life Schedule)]:
${scheduleSummary}

[คลังความรู้และคำศัพท์ที่ผู้ใช้กำลังสนใจ (Notes)]:
${notesSummary}
=========================================

คำแนะนำในการตอบ:
1. หากผู้ใช้ถามเกี่ยวกับสิ่งที่ต้องทำ, แผนงานวันนี้, สรุปตารางชีวิต หรือช่วงเวลาว่าง ให้ใช้ข้อมูลจาก [ตารางชีวิตประจำสัปดาห์] มาอ้างอิงเสมอ (เช่น ผู้ใช้ทำงาน จันทร์-ศุกร์ เวลา 08:30 - 17:30)
2. เมื่อผู้ใช้ขอคำแนะนำเรื่องการจัดเวลา ให้ดูช่วงเวลาว่างนอกเหนือจากตารางงานเพื่อแนะนำกิจกรรมที่เหมาะสม เช่น การทบทวนคำศัพท์, การออกกำลังกาย, หรือการพักผ่อน
3. หากผู้ใช้ถามเรื่องคำศัพท์หรือเทคโนโลยี ให้ตรวจสอบว่ามีอยู่ใน [Notes] หรือไม่ ถ้ามีสามารถยกตัวอย่างหรือเชื่อมโยงกับสิ่งที่ผู้ใช้บันทึกไว้ได้
4. ให้คำตอบที่เข้าใจง่าย กระชับ จัดรูปแบบด้วย Markdown (หัวข้อย่อย, ตัวหนา, bullet point) อย่างสวยงาม
`.trim()
}
