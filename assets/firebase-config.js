/* 《神格覺醒：星界聖殿》Firebase 共用設定（遊戲 index.html 與後台 admin.html 共用同一份）
   2026-12-29 已填入正式設定：Web 應用程式已建立、Google 登入已啟用、
   授權網域 tt123-s.github.io 已加入，登入按鈕啟用（雲端存檔／好友／後台鎖定生效）。
   注意：apiKey 是公開的 Web 設定值（不是密鑰），安全性靠 RTDB 規則與授權網域把關。 */
window.GODHOOD_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBUxjPuBveOVSjjS9OIgqXEi0lMkYuTvrk",
  authDomain: "godhood-awakening.firebaseapp.com",
  databaseURL: "https://godhood-awakening-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "godhood-awakening",
  appId: "1:123711104358:web:840accb58aecd37b1d54a7",
  adminEmail: "abc0981658947@gmail.com"
};
