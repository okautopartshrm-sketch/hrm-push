/* ตั้งค่าหน้า "HRM แจ้งเตือน" — แก้ไฟล์นี้บน GitHub แล้วกด Commit (ดูวิธีใน README_PUSH_TH.txt)
   ค่าทั้งหมดในไฟล์นี้เปิดเผยได้ (ไม่ใช่รหัสลับ) — ห้ามใส่ไฟล์ service account (.json) ที่นี่เด็ดขาด */
window.HRM_PUSH = {
  // 1) Firebase → Project settings → General → Your apps → Web app → SDK setup and configuration → Config
  firebaseConfig: {
    apiKey: "AIzaSyAwtvaFbSVtNpAHcPbPSmGUVFN7PdGONZ4",
    authDomain: "hrm-ok-push.firebaseapp.com",
    projectId: "hrm-ok-push",
    storageBucket: "hrm-ok-push.firebasestorage.app",
    messagingSenderId: "223729649705",
    appId: "1:223729649705:web:52bf3bb4b554a4e2017438"
  },
  // 2) Firebase → Project settings → Cloud Messaging → Web Push certificates → Key pair
  vapidKey: "BN_7z-vm9No2waIQhU_Gjjy9XbsU9K8WrxtyjEM23-3DoIRj6siPUIZ2_g1GLi4VYoVBe2WrryUsPiLC0YL4gXQ",
  // 3) URL ของ Apps Script (Deploy → Web app → …/exec)
  gasUrl: "https://script.google.com/macros/s/AKfycbyMRxOfOnpgp1kpkWFD_WvqI3ogvi3PWUyqsxz9eiR37An689M7blq3vw2ggumTrBNq6w/exec"
};
