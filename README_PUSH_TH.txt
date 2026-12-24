แจ้งเตือนบนมือถือ (Push) — HRM OK AUTOPARTS v2.30
=====================================================================
ใช้ฟรีทั้งหมด: Firebase Cloud Messaging (ส่งแจ้งเตือน) · GitHub Pages (หน้า "HRM แจ้งเตือน" ที่เป็น HTTPS) · Google Apps Script (ตัวกลาง)
ไม่ต้องแก้เครื่อง server ของ HRM และไม่ต้องทำ HRM เป็น HTTPS — HRM แค่ออกอินเทอร์เน็ตได้ (เหมือนที่ LINE ใช้อยู่)

ภาพรวม
  HRM (LAN) ──► Apps Script ──► Firebase Cloud Messaging ──► มือถือ
                     ▲
  หน้า "HRM แจ้งเตือน" (GitHub Pages) — มือถือเปิดครั้งแรกเพื่อกดอนุญาต แล้วส่ง token มาเก็บ

โฟลเดอร์ในชุดโปรแกรม
  push_web/   = ไฟล์หน้า "HRM แจ้งเตือน" (อัปโหลดขึ้น GitHub ทั้งโฟลเดอร์) — index.html, sw.js, config.js, manifest.webmanifest, ไอคอน
  push_gas/   = โค้ด Apps Script (Code.gs) — มีปุ่มคัดลอกในหน้า HRM → แจ้งเตือน → แท็บ มือถือ (Push) ด้วย

---------------------------------------------------------------------
ขั้นที่ 1  Firebase (ใช้บัญชี Google ใดก็ได้ — แนะนำบัญชีของบริษัท/ฝ่ายบุคคล)
---------------------------------------------------------------------
  1. เปิด https://console.firebase.google.com/ → Create a project (ตั้งชื่อเช่น hrm-ok-push) → ไม่ต้องเปิด Google Analytics → Create
  2. หน้าแรกของโปรเจกต์ → กดไอคอน Web (</>) → ตั้งชื่อแอป เช่น "HRM Push" → ไม่ต้องติ๊ก Firebase Hosting → Register app
     → จะเห็นโค้ด const firebaseConfig = { apiKey: "...", authDomain: "...", ... } → คัดลอก 6 ค่านี้ไว้ (ใช้ในขั้นที่ 2)
  3. ⚙ Project settings → แท็บ Cloud Messaging
     - ตรวจว่า "Firebase Cloud Messaging API (V1)" เป็น Enabled (ถ้า Disabled กด ⋮ → Manage API in Google Cloud Console → Enable)
     - เลื่อนลงที่ Web configuration → Web Push certificates → Generate key pair → คัดลอก Key pair (ยาว ๆ ขึ้นต้นด้วย B)
  4. ⚙ Project settings → แท็บ Service accounts → Generate new private key → Generate key
     → ได้ไฟล์ .json หนึ่งไฟล์ — ไฟล์นี้เป็นความลับ ห้ามอัปโหลดขึ้น GitHub / ห้ามส่งให้คนอื่น (ใช้ในขั้นที่ 3 เท่านั้น)

---------------------------------------------------------------------
ขั้นที่ 2  GitHub Pages (หน้า "HRM แจ้งเตือน")
---------------------------------------------------------------------
  1. สมัคร/เข้า https://github.com → ปุ่ม + มุมขวาบน → New repository
     ชื่อ: hrm-push · เลือก Public (GitHub Pages ฟรีต้องเป็น Public — ในไฟล์ไม่มีข้อมูลลับ) → Create repository
  2. กด "uploading an existing file" → ลากทุกไฟล์ในโฟลเดอร์ push_web มาวาง (index.html, sw.js, config.js, manifest.webmanifest, ไฟล์ .png ทั้งหมด)
     → Commit changes   (ไม่ต้องอัปโหลด README_PUSH_TH.txt ก็ได้)
  3. เปิดไฟล์ config.js บน GitHub → ปุ่มดินสอ (Edit) → ใส่ค่า
       firebaseConfig = 6 ค่าจากขั้นที่ 1 ข้อ 2
       vapidKey      = Key pair จากขั้นที่ 1 ข้อ 3
       gasUrl        = URL ของ Apps Script (ได้จากขั้นที่ 3 — กลับมาแก้ทีหลังได้)
     → Commit changes
  4. Settings → Pages → Build and deployment: Source = Deploy from a branch · Branch = main / (root) → Save
     → รอ 1–2 นาที จะได้ URL เช่น https://ชื่อบัญชี.github.io/hrm-push/   (เปิดดูได้ — ต้องเห็นหน้า "HRM แจ้งเตือน")
  * แก้ config.js ครั้งต่อไป: GitHub อัปเดตหน้าให้เองภายใน 1–2 นาที

---------------------------------------------------------------------
ขั้นที่ 3  Google Apps Script (ตัวกลาง)
---------------------------------------------------------------------
  1. https://script.google.com/ → New project → ตั้งชื่อ "HRM Push"
  2. ลบโค้ดเดิมใน Code.gs → วางโค้ดจาก push_gas/Code.gs (หรือปุ่ม "คัดลอกโค้ด" ในหน้า HRM แท็บ มือถือ (Push)) → บันทึก
  3. ⚙ Project Settings → Script properties → Add script property 2 ตัว
       HRM_KEY = รหัสลับจากหน้า HRM → แจ้งเตือน → แท็บ มือถือ (Push) (ปุ่มคัดลอก)
       SA_JSON = เปิดไฟล์ .json จากขั้นที่ 1 ข้อ 4 ด้วย Notepad → คัดลอกทั้งหมด (ตั้งแต่ { ถึง }) → วาง
     → Save script properties
  4. (ตรวจ) กลับไปหน้า Editor → เลือกฟังก์ชัน testConfig → Run → อนุญาตสิทธิ์ → Execution log ต้องขึ้น "fcm":true
  5. Deploy → New deployment → ⚙ Select type: Web app
       Execute as: Me · Who has access: Anyone → Deploy → อนุญาตสิทธิ์ → คัดลอก Web app URL (…/exec)
  6. นำ URL ไปใส่ 2 ที่: config.js บน GitHub (gasUrl) และหน้า HRM (ขั้นที่ 4)
  * แก้โค้ดภายหลัง: Deploy → Manage deployments → ✎ Edit → Version: New version → Deploy (URL เดิม ไม่ต้องแก้ที่อื่น)

---------------------------------------------------------------------
ขั้นที่ 4  ตั้งค่าใน HRM (Admin)
---------------------------------------------------------------------
  เมนูผู้ใช้ → แจ้งเตือน (อีเมล / LINE / มือถือ) → แท็บ มือถือ (Push)
  1. URL ของ Apps Script = จากขั้นที่ 3 ข้อ 5 · URL หน้า "HRM แจ้งเตือน" = จากขั้นที่ 2 ข้อ 4
  2. เลือกเรื่องที่แจ้ง + ช่วงเวลาที่ส่ง (ค่าเริ่มต้น 07:00–20:00) → บันทึก
  3. กด "ตรวจการเชื่อมต่อ Apps Script + Firebase" → ต้องขึ้น ✓ ทั้งสองอย่าง
  4. ติ๊ก "เปิดการแจ้งเตือนบนมือถือ" → บันทึก

---------------------------------------------------------------------
ขั้นที่ 5  ผู้ใช้เชื่อมมือถือ (HR / หัวหน้า / ผู้อนุมัติ — ทำคนละครั้งต่อเครื่อง)
---------------------------------------------------------------------
  เมนูผู้ใช้ → แจ้งเตือนบนมือถือ → เริ่มเชื่อมมือถือ → สแกน QR ด้วยมือถือ
  Android : กด "เปิดการแจ้งเตือน" → อนุญาต → เสร็จ
  iPhone  : เปิดใน Safari → แชร์ → เพิ่มไปยังหน้าจอโฮม → เปิดไอคอน "HRM แจ้งเตือน" → (ใส่รหัสเครื่องถ้าถาม) → เปิดการแจ้งเตือน → อนุญาต
  หน้า HRM จะขึ้น "เชื่อม … แล้ว" และมือถือได้รับแจ้งเตือน "เชื่อมกับ HRM แล้ว" ภายในไม่กี่วินาที
  * 1 บัญชีเชื่อมได้สูงสุด 5 เครื่อง

---------------------------------------------------------------------
ทำงานอย่างไร / ข้อควรรู้
---------------------------------------------------------------------
  - ผู้รับและเรื่องเหมือน LINE: ใบลาใหม่ (HR) · ใบลารอคุณอนุมัติ (ผู้อนุมัติขั้นปัจจุบัน) · คำขอสะสมเวลาใหม่ (หัวหน้า) · ใบสมัครงานใหม่ · เตือน HR ล่วงหน้า
  - ส่งทันทีที่มีรายการใหม่: HRM ตรวจทุก ~1 นาทีเมื่อมีคนเปิดหน้า HRM หรือเมื่อ Task Scheduler / cron เรียก notify_cli.php
    (ถ้าไม่มีใครเปิด HRM และไม่ได้ตั้ง Task Scheduler แจ้งเตือนจะรอจนมีคนเปิด — แนะนำตั้ง notify_cli.php ทุก 1 นาที)
  - แต่ละรายการแจ้งคนเดิมครั้งเดียว · นอกช่วงเวลาที่ตั้งไว้จะรอส่งตอนเริ่มช่วง
  - กดที่แจ้งเตือน: ใบลารอคุณอนุมัติ → หน้าอนุมัติบนมือถือ (Google — เปิดได้ทุกที่ ถ้าเปิดใช้ไว้) · เรื่องอื่น → หน้า HRM (ต้องต่อ Wi-Fi บริษัท)
  - เครื่องที่ถอนการอนุญาต / ลบไอคอน / ล้างข้อมูลเบราว์เซอร์ จะถูกลบออกจาก HRM เองในการส่งครั้งถัดไป
  - LINE และอีเมลยังทำงานตามปกติ (เปิดพร้อมกันได้)
  - ไฟล์ service account (.json) อยู่ใน Script properties ของ Apps Script เท่านั้น — ถ้าคิดว่าหลุด: Firebase → Service accounts →
    จัดการ key ใน Google Cloud Console → ลบ key เดิม → Generate ใหม่ → แก้ SA_JSON
