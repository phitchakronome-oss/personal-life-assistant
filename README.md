# 🌟 Personal Life Assistant Web App

**Personal Life Assistant** คือเว็บแอปพลิเคชันผู้ช่วยส่วนตัวแบบครบวงจร (All-in-One) ที่รวม **ตารางชีวิตประจำสัปดาห์**, **คลังบันทึกความรู้ส่วนตัว** และ **AI Chat Assistant** ไว้ในที่เดียว พัฒนาด้วย **Nuxt 3**, **Bun**, **Tailwind CSS**, **Prisma (SQLite)** และ **Google Gemini 2.5 Flash API**

---

## 💡 โปรเจกต์นี้คืออะไร และมีประโยชน์อย่างไร?

### โปรเจกต์นี้คืออะไร?
เว็บแอปที่ออกแบบมาเพื่อเป็น **"พื้นที่จัดการชีวิตและการเรียนรู้ส่วนตัว"** โดยเฉพาะสำหรับนักพัฒนาหรือผู้ที่ต้องการจัดระเบียบเวลาควบคู่กับการพัฒนาตัวเอง จุดเด่นสำคัญคือระบบ **Context Injection** ที่เชื่อมข้อมูลตารางเวลาและโน้ตทั้งหมดของคุณเข้ากับ AI โดยอัตโนมัติ ทำให้ AI เข้าใจบริบทชีวิตของคุณจริงๆ

### ประโยชน์ที่คุณจะได้รับ
* ⏱️ **วางแผนชีวิตเห็นภาพชัดเจน**: จัดการกิจวัตรและตารางงาน 7 วัน (จันทร์–อาทิตย์) แบบ Visual Timetable ลากย้ายหรือยืด-หดช่วงเวลาได้ทันที ไม่ต้องกรอกฟอร์มซ้ำซ้อน
* 🧠 **เก็บความรู้และคำศัพท์อย่างเป็นระบบ**: จดบันทึกคำศัพท์ภาษาอังกฤษ, Framework และ Library ที่กำลังศึกษา พร้อม Rich Text Editor และแท็กสำหรับค้นหาย้อนหลังได้เร็ว
* 🤖 **AI ที่รู้จักตารางชีวิตและโน้ตของคุณ**: ไม่ต้องคอยพิมพ์อธิบายบริบทใหม่ทุกครั้งที่ถาม AI — คุณสามารถถาม *"วันนี้ฉันมีเวลาว่างตอนไหน?"*, *"ช่วยทบทวนคำศัพท์ที่เพิ่งจดไปหน่อย"* หรือ *"ช่วยจัดเวลาออกกำลังกายแทรกในสัปดาห์นี้ให้ที"* ได้ทันที
* 🔒 **ข้อมูลส่วนตัวอยู่บนเครื่องของคุณ 100%**: ตารางเวลา โน้ต และประวัติแชททั้งหมดเก็บใน Local SQLite บนเครื่องของคุณเอง ไม่มีการส่งข้อมูลขึ้นเซิร์ฟเวอร์ภายนอก (ยกเว้นข้อความที่ส่งถาม Gemini API)

---

## 📌 จุดเด่นและฟีเจอร์หลัก (Key Features)

### 1. 📅 Weekly Life Timetable & Schedule (ตารางชีวิต & ตารางเรียนประจำสัปดาห์)
- **ตารางชีวิต 7 วันเต็ม (จันทร์ - อาทิตย์)** ในรูปแบบตารางเรียนแนวนอน สะอาดตา ไม่ซับซ้อน
- **แกนเวลา 14 คาบเวลา (08:00 - 22:00)** แบ่งบล็อกตามสัดส่วนความยาวเวลาจริง
- **Interactive Drag & Resize (คลิกลากปรับเวลาได้โดยตรง)**:
  - **Drag to Move**: คลิกลากบล็อกไปซ้าย-ขวาเพื่อเลื่อนเวลา โดยระบบจะ Snap ล็อกทีละ 15 นาที พร้อมป้าย Tooltip แสดงเวลาสด
  - **Drag to Resize**: คลิกลากขอบซ้าย/ขวาเพื่อยืดหรือหดเวลาเริ่มต้นและเวลาสิ้นสุด
  - **บันทึกอัตโนมัติ**: บันทึกเวลาใหม่ลงฐานข้อมูลทันทีเมื่อปล่อยเมาส์
- **แยกหมวดหมู่และสีชัดเจน**: ทำงาน (Work), การเรียนรู้ (Study), ออกกำลังกาย (Exercise), เวลาส่วนตัว (Personal), กิจวัตรทั่วไป (Routine)
- **ปุ่มปรับเวลาเร็วใน Modal**: ปรับเวลาขึ้น-ลงด้วยปุ่ม `-15น.` และ `+15น.`

### 2. 📚 Notes & Learning Hub (คลังบันทึกความรู้ส่วนตัว)
- **แยก 3 หมวดหมู่ชัดเจน**:
  - 📖 **Vocabulary**: คำศัพท์ภาษาอังกฤษหรือศัพท์เทคนิค
  - 🏗️ **Framework**: เฟรมเวิร์กหลัก เช่น Nuxt 3, Next.js, Express
  - 📦 **Library**: ไลบรารีและเครื่องมือเสริม เช่น Pinia, Prisma, Tailwind CSS
- **Tiptap Rich Text Editor**: รองรับจัดรูปแบบข้อความ ตัวหนา ตัวเอียง หัวข้อ H2-H3 รายการ และ Code Block
- **ระบบค้นหาและตัวกรองตามหมวดหมู่**: ค้นหาโน้ตได้อย่างรวดเร็ว

### 3. 🤖 AI Chat Assistant (ผู้ช่วยส่วนตัว Gemini 2.5 Flash)
- ขับเคลื่อนด้วย **Google Gemini 2.5 Flash** ทำงานรวดเร็ว ฉลาด และแม่นยำ
- **Context Injection อัตโนมัติ**: ระบบจะดึงตารางชีวิตประจำสัปดาห์และบันทึกความรู้ล่าสุดของผู้ใช้ ส่งเป็นบริบท (System Context) ให้ AI โดยอัตโนมัติ ทำให้ AI ตอบคำถาม แนะนำเวลาว่าง และวิเคราะห์แผนชีวิตได้อย่างแม่นยำและเป็นส่วนตัว

---

## 🛠️ เทคโนโลยีที่ใช้ในโปรเจกต์ (Tech Stack)

| ส่วนประกอบ (Component) | เทคโนโลยีที่เลือกใช้ (Technology) | รายละเอียด |
| :--- | :--- | :--- |
| **Runtime & Package Manager** | [Bun](https://bun.sh/) (v1.3+) | รันสคริปต์และจัดการแพ็กเกจด้วยความเร็วสูง |
| **Fullstack Framework** | [Nuxt 3](https://nuxt.com/) (v3.15+) | SSR / Nitro Server Engine สถาปัตยกรรมระดับโมเดิร์น |
| **Frontend Framework** | [Vue 3](https://vuejs.org/) (Composition API) | Script Setup, Reactivity และ TypeScript |
| **UI Components & Icons** | [Nuxt UI](https://ui.nuxt.com/) (v2.21+) | UI Library พร้อม Heroicons ในตัว |
| **CSS & Styling** | [Tailwind CSS](https://tailwindcss.com/) | 100% Utility Classes ดีไซน์สวยงาม รองรับ Dark Mode |
| **Database & ORM** | [SQLite](https://www.sqlite.org/) + [Prisma ORM](https://www.prisma.io/) | ฐานข้อมูลแบบ Local File ปลอดภัย ใช้งานง่าย ไม่ต้องติดตั้ง DB server |
| **State Management** | [Pinia](https://pinia.vuejs.org/) | จัดการสถานะตารางเวลาและโน้ตอย่างมีระเบียบ |
| **Data Validation** | [Zod](https://zod.dev/) | ตรวจสอบ Schema ข้อมูลทั้งฝั่ง Client และ Server (Type-Safe) |
| **Rich Text Editor** | [Tiptap](https://tiptap.dev/) | StarterKit WYSIWYG editor สำหรับการเขียนโน้ต |
| **AI Integration** | [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai) | เชื่อมต่อ Gemini 2.5 Flash API ผ่าน Server Route ที่ปลอดภัย |

---

## 🚀 การติดตั้งและเริ่มต้นใช้งาน (Getting Started)

### 1. ความต้องการของระบบ (Prerequisites)
- [Bun](https://bun.sh/) (แนะนำ) หรือ Node.js (v18+)
- Google Gemini API Key (รับฟรีได้ที่ [Google AI Studio](https://aistudio.google.com/))

### 2. ติดตั้ง Dependencies
```bash
bun install
```

### 3. ตั้งค่าตัวแปรสภาพแวดล้อม (Environment Variables)
คัดลอกไฟล์ `.env.example` เป็น `.env`:
```bash
cp .env.example .env
```
เปิดไฟล์ `.env` แล้วใส่ `GEMINI_API_KEY` ของคุณ:
```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY="your-gemini-api-key-here"
```

### 4. เตรียมฐานข้อมูล SQLite ด้วย Prisma
```bash
# ซิงค์ schema ไปยัง SQLite
bunx prisma db push

# (ทางเลือก) สร้างข้อมูลตัวอย่างตารางเวลาเริ่มต้น (Mon-Fri 08:30-17:30 Work)
bun run prisma/seed.ts
```

### 5. เริ่มรันเซิร์ฟเวอร์สำหรับพัฒนา (Development)
```bash
bun run dev
```
เปิดเบราว์เซอร์ไปที่: `http://localhost:3000`

### 6. การ Build สำหรับใช้งานจริง (Production Build)
```bash
bun run build
```

---

## 🔒 ความปลอดภัยและความเป็นส่วนตัว (Security & Privacy)
- ข้อมูลตารางเวลาและโน้ตทั้งหมดถูกจัดเก็บอยู่ใน **Local SQLite (`prisma/dev.db`)** บนเครื่องของคุณ ไม่มีการส่งข้อมูลดิบออกภายนอก
- `GEMINI_API_KEY` ถูกเรียกใช้งานเฉพาะบน **Nitro Server-side Route** เท่านั้น จะไม่รั่วไหลไปยังฝั่งเบราว์เซอร์ (Client-side)
- มีการตั้งค่า `.gitignore` ครอบคลุม ป้องกันไม่ให้ไฟล์ฐานข้อมูลและ API Key หลุดขึ้น Git

---

## 📄 License
MIT License
