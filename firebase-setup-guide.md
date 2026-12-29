# Google 帳號登入啟用清單（《神格覺醒：星界聖殿》）

程式面已完成：Google 登入/登出、雲端存檔同步（衝突取較新並提示）、
好友登入後啟用、後台管理員信箱鎖定、RTDB 規則檔 `firebase-rules.json`。
你只需要在 Firebase 主控台做下面 5 步，填入設定後即啟用。
在完成前，遊戲維持單機存檔、後台維持無登入保護（UI 會顯示「帳號系統待啟用」）。

專案：`godhood-awakening`（Realtime Database 在 asia-southeast1，databaseURL 已填好不用動）

## 第 1 步：建立 Web 應用程式，取得 apiKey 與 appId

1. 開 https://console.firebase.google.com/ ，選專案 `godhood-awakening`。
2. 左上齒輪「專案設定」→ 下方「你的應用程式」→ 點 `</>`（Web）圖示。
3. 應用程式暱稱填 `godhood-web`（不要勾 Firebase Hosting）→「註冊應用程式」。
4. 畫面會顯示 `firebaseConfig`，複製其中的 `apiKey` 與 `appId` 兩個值。
   （之後想再看：專案設定 → 你的應用程式 → 選 godhood-web →「SDK 設定和配置」。）

## 第 2 步：啟用 Google 登入

1. 左側「建構」→「Authentication」→「開始使用」（若已啟用跳過）。
2. 「登入方式」分頁 →「新增供應商」→ 選 **Google** → 啟用開關打開。
3. 專案公開名稱填「神格覺醒：星界聖殿」，支援電子郵件選你的信箱 →「儲存」。

## 第 3 步：加入授權網域

1. Authentication →「設定」分頁 →「授權網域」→「新增網域」。
2. 加入 `tt123-s.github.io`（公開版遊戲與後台都在這個網域）。
   `localhost` 與 `godhood-awakening.firebaseapp.com` 預設已在清單裡，不用動。

## 第 4 步：填入設定檔（只要改一個檔案）

打開 `assets/firebase-config.js`，填三個欄位（遊戲與後台共用同一份）：

```js
window.GODHOOD_FIREBASE_CONFIG = {
  apiKey: "第 1 步複製的 apiKey",
  authDomain: "godhood-awakening.firebaseapp.com",
  databaseURL: "https://godhood-awakening-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "godhood-awakening",
  appId: "第 1 步複製的 appId",
  adminEmail: "你的管理員 Google 信箱"
};
```

- `adminEmail` 是唯一能進後台（建禮包碼、發公告）的信箱，請填你自己的 Google 信箱。
- apiKey 是公開的 Web 設定值、不是密鑰，放在前端是正常的；安全性靠第 5 步的規則。

## 第 5 步：貼上 RTDB 規則（鎖定資料庫）

1. 打開 `firebase-rules.json`，把裡面所有 `REPLACE_WITH_ADMIN_EMAIL`
   換成第 4 步填的同一個管理員信箱（共 5 處）。
2. 主控台左側「建構」→「Realtime Database」→「規則」分頁。
3. 全選刪掉舊規則，貼上改好的 `firebase-rules.json` 全部內容 →「發布」。

規則效果：

- 公告、禮包碼定義：只有管理員信箱可寫；禮包碼不可列舉（玩家只能查自己輸入的那一組）。
- 玩家存檔 `users/{uid}`：只有本人可讀寫。
- 回報 `feedback`：玩家只能寫、不能讀；只有管理員能讀。
- 聊天/好友/組隊/在線狀態：需登入，規則驗證身分（uid 對不上就擋）。
- 禮包兌換需登入（獎勵綁帳號、每人限領一次）。

⚠️ 注意順序：**先完成第 1～4 步並部署新版遊戲，再貼規則**。
若先貼規則但遊戲還是舊版（未登入、沒帶身分），聊天/好友/兌換會被規則擋下；
公告與回報不受影響。測試模式規則原本 2027-01-15 到期，貼上正式規則後就不用再管到期日。

## 完成後自我檢查

1. 開遊戲 → 右上角「👤 登入」→ 用 Google 登入 → 應顯示你的名字與 ☁️，
   並提示雲端/本地存檔取較新的那份。
2. 聊天室 → 好友分頁應顯示你的好友碼；世界聊天可發言（顯示帳號暱稱）。
3. 開 `admin.html` → 用管理員信箱登入 → 可建禮包碼、發公告；
   換非管理員信箱登入應被鎖定（按鈕停用）。
4. 後台發一則勾選「跑馬燈」的公告 → 遊戲內橫幅飄一次，重新整理後不再飄；
   不勾選的公告只進公告列表。
