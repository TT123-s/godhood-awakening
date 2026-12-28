# 神格覺醒：星界聖殿 Babylon 版 — 部署包

靜態網站，直接把本資料夾整包上傳到任何靜態主機（Cloudflare Pages / Netlify / GitHub Pages 等）即可，入口為 `index.html`。

- 內容：`index.html` + `assets/`（babylon.js、babylon-loaders.js、meshopt_decoder.js、八個 GLB 模型、Flow 載入影片 loading_bg.mp4），總計約 34 MB。
  - GLB：大天使 archangel_opt、景觀空島 floating_island_opt、展示台虛空巨獸 void_beast_boss_v3_textured、五關 Boss boss1_turtle_opt／boss2_fox_opt／boss3_unicorn_opt／boss4_bonedragon_opt／boss5_phoenix_opt（meshopt+WebP 壓縮、不減面）。
  - 載入畫面：loading_bg.mp4 影片背景循環（靜音自動播放，載入完成淡出；失敗退回程式化粒子），進度依八隻模型實際下載 bytes 計算（約 20 MB）。
- 本機預覽需用 HTTP 伺服器開啟（GLB 以 fetch 載入，直接雙擊 file:// 會被瀏覽器擋）：
  `python3 -m http.server 8000` 後開 http://localhost:8000
- 存檔用 localStorage（各裝置獨立）；回報功能會 POST 到 Firebase Realtime Database（godhood-awakening），離線或被擋不影響遊玩。
- 測試面板（左上）有「關卡地圖」五關按鈕與「👑 前往本關 Boss」，可逐關看主題建模與 Boss AI 模型。
