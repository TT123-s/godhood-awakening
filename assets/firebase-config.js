/* 《神格覺醒：星界聖殿》Firebase 共用設定（遊戲 index.html 與後台 admin.html 共用同一份）
   啟用 Google 登入只需填三個欄位（步驟見 firebase-setup-guide.md）：
   1. apiKey / appId：Firebase 主控台 → 專案設定 → 你的應用程式 → 新增 Web 應用程式後複製
   2. adminEmail：管理員的 Google 信箱（後台鎖定＋RTDB 規則也要填同一個）
   未填 apiKey/appId 時：遊戲維持單機存檔、後台維持無登入保護，UI 會明示「帳號系統待啟用」。
   注意：apiKey 是公開的 Web 設定值（不是密鑰），安全性靠 RTDB 規則與授權網域把關。 */
window.GODHOOD_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "godhood-awakening.firebaseapp.com",
  databaseURL: "https://godhood-awakening-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "godhood-awakening",
  appId: "",
  adminEmail: ""
};
