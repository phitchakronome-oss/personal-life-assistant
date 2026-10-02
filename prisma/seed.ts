import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.weeklyTask.deleteMany()

  const defaultSchedules = [
    // วันจันทร์
    { dayOfWeek: 1, startTime: '08:30', endTime: '17:30', content: 'ทำงานประจำ', category: 'WORK' },
    { dayOfWeek: 1, startTime: '19:00', endTime: '20:30', content: 'เรียนรู้เทคโนโลยีใหม่ & เขียนโค้ด', category: 'STUDY' },

    // วันอังคาร
    { dayOfWeek: 2, startTime: '08:30', endTime: '17:30', content: 'ทำงานประจำ', category: 'WORK' },
    { dayOfWeek: 2, startTime: '18:30', endTime: '19:30', content: 'ออกกำลังกาย / วิ่ง', category: 'EXERCISE' },

    // วันพุธ
    { dayOfWeek: 3, startTime: '08:30', endTime: '17:30', content: 'ทำงานประจำ', category: 'WORK' },
    { dayOfWeek: 3, startTime: '20:00', endTime: '21:30', content: 'ทบทวนคำศัพท์ภาษาอังกฤษใหม่', category: 'STUDY' },

    // วันพฤหัสบดี
    { dayOfWeek: 4, startTime: '08:30', endTime: '17:30', content: 'ทำงานประจำ', category: 'WORK' },
    { dayOfWeek: 4, startTime: '19:00', endTime: '20:30', content: 'พัฒนาโปรเจกต์ส่วนตัว', category: 'PERSONAL' },

    // วันศุกร์
    { dayOfWeek: 5, startTime: '08:30', endTime: '17:30', content: 'ทำงานประจำ', category: 'WORK' },
    { dayOfWeek: 5, startTime: '18:30', endTime: '21:00', content: 'สังสรรค์ / พักผ่อนสุดสัปดาห์', category: 'PERSONAL' },

    // วันเสาร์
    { dayOfWeek: 6, startTime: '09:00', endTime: '11:30', content: 'ทำงานบ้าน / ซักผ้า', category: 'ROUTINE' },
    { dayOfWeek: 6, startTime: '13:30', endTime: '16:30', content: 'ศึกษา Framework & Library ใหม่ๆ', category: 'STUDY' },

    // วันอาทิตย์
    { dayOfWeek: 7, startTime: '10:00', endTime: '13:00', content: 'ออกไปเที่ยว / พักผ่อนนอกบ้าน', category: 'PERSONAL' },
    { dayOfWeek: 7, startTime: '19:00', endTime: '21:00', content: 'วางแผนชีวิต & เตรียมตัวสัปดาห์ใหม่', category: 'ROUTINE' }
  ]

  for (const item of defaultSchedules) {
    await prisma.weeklyTask.create({
      data: {
        content: item.content,
        dayOfWeek: item.dayOfWeek,
        startTime: item.startTime,
        endTime: item.endTime,
        category: item.category,
        weekStartDate: 'WEEKLY'
      }
    })
  }
  console.log('Clean life schedule seeded successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
