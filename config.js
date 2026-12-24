/* ตั้งค่าหน้า "HRM แจ้งเตือน" — แก้ไฟล์นี้บน GitHub แล้วกด Commit (ดูวิธีใน README_PUSH_TH.txt)
   ค่าทั้งหมดในไฟล์นี้เปิดเผยได้ (ไม่ใช่รหัสลับ) — ห้ามใส่ไฟล์ service account (.json) ที่นี่เด็ดขาด */
window.HRM_PUSH = {
  // 1) Firebase → Project settings → General → Your apps → Web app → SDK setup and configuration → Config
  firebaseConfig: {
    apiKey: "ใส่ค่า apiKey",
    authDomain: "ชื่อโปรเจกต์.firebaseapp.com",
    projectId: "ชื่อโปรเจกต์",
    storageBucket: "ชื่อโปรเจกต์.appspot.com",
    messagingSenderId: "ใส่ค่า messagingSenderId",
    appId: "ใส่ค่า appId"
  },
  // 2) Firebase → Project settings → Cloud Messaging → Web Push certificates → Key pair
  vapidKey: "ใส่ Key pair (ขึ้นต้นด้วย B…)",
  // 3) URL ของ Apps Script (Deploy → Web app → …/exec)
  gasUrl: "https://script.google.com/macros/s/xxxxxxxx/exec"
};
