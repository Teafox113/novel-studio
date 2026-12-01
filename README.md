# Novel Studio

<img src="public/creator-avatar.png" alt="FloofyFox" width="64" />

**FloofyFox · Novel Studio v0.19.0** · [by floofyfox](https://github.com/Teafox113) · 更新日期：2026-11-24

**讓手稿、人物、世界觀與研究資料，留在同一個創作空間。**

Novel Studio 是以繁體中文介面為主、本機使用的長篇小說編輯器。從場景卡片、人物設定到雙軸時間線，協助作者方便整理故事架構以及隨時參考查閱設定；需要專心寫作時，可以切換打字機模式，進行沉浸式碼字，也可以讓參考資料留在角落。

[下載 Windows 安裝版](https://github.com/Teafox113/novel-studio/releases/download/v0.19.0/Novel-Studio-0.19.0-Windows-x64-Setup.exe) · [下載免安裝版](https://github.com/Teafox113/novel-studio/releases/download/v0.19.0/Novel-Studio-0.19.0-Windows-x64-NoInstall.zip) · [使用說明](docs/USER_GUIDE.md)

![Novel Studio 寫作工作區：左側章節與靈感，中央稿紙正文，底部寫作工具](docs/screenshots/writing-workspace.png)

**把心力留給故事。** 左側整理章節與靈感，中央保留稿紙般的寫作空間；版面、參考與專注模式在正文下方隨手可用。

<details>
<summary><strong>看看人物與世界觀設定畫面</strong></summary>

![世界觀資料庫與人物狀態卡：分類整理身分、身體狀態、背包、資訊、能力與數值](docs/screenshots/world-bible.png)

人物、地點與設定集中管理；人物卡可逐步補上身分、身體狀態、背包、已知資訊、能力與數值。目前是作者手動管理的設定，不會隨互動路線自動運算。

</details>

畫面攝於 2026-12-01 的本機開發預覽，使用內建示範作品「霧港十三夜」，並非概念圖；視窗寬度會影響側欄排列。Windows 版另提供原生資料夾備份與 SQLite 儲存。

### 開發中更新 · 2026-12-01

主分支已加入備份份數／容量、檔名搜尋與分頁，移除最近 200 份的清單上限，並修正跨作品預覽提示與窄視窗人物頁重疊。**這些更新尚未打包發布；下方下載仍為 v0.19.0。** 詳見 [開發驗收紀錄](docs/DEV_QA_2026-12-01.md)。

## 最新更新 · v0.19.0

2026-11-24

- **新寫作介面**：稿紙、明暗主題與「寫作／設定／成書」三模式。
- **就近記錄靈感**：反白正文記成變數或摘錄便條，細節可以稍後補齊。
- **資料安全**：Windows 單一寫入者保護，匯入／還原前備份所有即將被覆蓋的作品。

[查看完整更新紀錄](CHANGELOG.md) · [前往本版下載](https://github.com/Teafox113/novel-studio/releases/tag/v0.19.0)

## 下載並安裝（一般使用者）

> **v0.19.0 採用 C「稿紙・留白」介面。** 新增三模式、目錄抽屜、明暗主題、選文變數／便條，以及 Windows 寫入保護與跨作品還原安全快照。[更新紀錄](docs/RELEASE_0.19.0.md) · [開發清單](docs/ROADMAP.md)。

**目前版本：0.19.0 · Windows 10／11 x64**

### 推薦：下載安裝版

**[⬇ 下載 Windows 安裝版 EXE](https://github.com/Teafox113/novel-studio/releases/download/v0.19.0/Novel-Studio-0.19.0-Windows-x64-Setup.exe)**

1. 點上方連結，下載 `Novel-Studio-0.19.0-Windows-x64-Setup.exe`。
2. 開啟下載的檔案，依安裝畫面指示完成安裝。
3. 從 Windows 開始功能表開啟 **Novel Studio**，即可開始使用。

一般使用者不需要安裝 Node.js、Rust 或輸入指令，也不需要 GitHub 帳號。

### 不想安裝：下載免安裝版

**[⬇ 下載 Windows 免安裝 ZIP](https://github.com/Teafox113/novel-studio/releases/download/v0.19.0/Novel-Studio-0.19.0-Windows-x64-NoInstall.zip)**

下載後按右鍵選「解壓縮全部」，再進入解壓後的資料夾，開啟 `Novel-Studio.exe`。請完整解壓後再執行。

免安裝版需要 WebView2 Runtime；若電腦缺少此執行環境，可改用上方安裝版。**資料仍保存在 Windows 使用者目錄，不會跟著 ZIP 或 EXE 搬移**；安裝版與免安裝版共用本機資料，請勿同時開啟編輯。

[其他下載：MSI、更新紀錄與 SHA-256 校驗碼](https://github.com/Teafox113/novel-studio/releases/tag/v0.19.0) · [查看最新版本](https://github.com/Teafox113/novel-studio/releases/latest)

> 上方 GitHub 的「Code → Download ZIP」與 Releases 的「Source code」是原始碼。要直接使用軟體，請選本頁的 **安裝版 EXE** 或 **免安裝 ZIP**。

### 第一次開啟，要怎麼開始寫？

1. 首次開啟會看到「霧港十三夜」示範作品。
2. 點右上角 **「⋯」→「我的小說專案」**。
3. 輸入小說名稱與作者，按 **「新建空白小說」**。
4. 在「第一章」輸入正文，等右上角顯示 **「已儲存」**。

想專心寫作可按正文下方的「專注」，按 `Esc` 返回；想保留一份檔案，使用「⋯ → 匯出專案」保存 `.novel` 備份。

### 隨手開啟便條紙

在寫作邊欄點 **便條紙**，可新增多張、修改標題、切換及收合；也能反白正文後選「在旁邊寫便條」。內容隨作品自動儲存，關閉只隱藏便條；也能在手稿靈感清單找到。請等「已儲存於本作品」再退出。可用 `Ctrl+Shift+N` 開啟／關閉；移到回收區後可以復原。收合狀態與選取便條會在這台裝置上依作品記住。

### 同時備份到本機與 Google Drive

開啟 **「⋯ → 資料夾與同步備份」**，分別選擇本機資料夾與 Google Drive 電腦版中的資料夾，可只啟用一處或兩處同時備份。選定後先備份一版，之後每分鐘檢查已儲存的變更，也可按「立即備份」。每次新增 `.novel` 版本，不覆寫舊備份。

**Drive 電腦版負責雲端上傳**，請在該程式確認同步完成；Novel Studio 尚未直接提供 Google 登入或雙向合併。可展開「備份歷史與還原預覽」讀取最近 200 份備份，預覽作品及差異後還原；目前作品會先建立安全快照。也可用「匯入專案」選取備份檔。[備份說明與限制](docs/STORAGE_AND_COMMERCIAL_PLAN.md)

### 寫到關鍵詞，先收集再設定

在正文反白文字，按右鍵 **「加入互動變數」**，即可存成待設定項目並繼續寫作。同名項目會沿用既有變數。稍後從寫作區或「互動書籍」開啟 **變數庫**，搜尋、設定類型與初始值，或定位原文。[變數庫操作指南](docs/WRITING_VARIABLES.md)

### 讓讀者選擇劇情

左側開啟 **互動書籍 → 互動分支模式**。每個手稿場景會取得固定編號，新增選項後選擇跳往哪一塊，將最後一塊設為「在此結束」，即可從起點試讀並回退。也可在手稿正文下方直接編輯選項。展開「條件與變化」，即可使用已設定變數限制選項、消耗物品或調整數值；試讀回退會還原狀態。[互動書籍操作指南](docs/INTERACTIVE_BOOK.md)

### 像遊戲一樣整理角色

開啟 **世界觀 → 選擇人物**，在「人物狀態卡」按分類旁的＋新增關鍵字。可設定物品數量、數值上限，或連結世界觀資料與來源場景；點卡片即可修改，完成後按「儲存關鍵字」。目前是作者手動設定，尚未依分支自動運算。[人物卡使用說明](docs/CHARACTER_PROFILE.md)

### 字太小？調整介面與正文

點左側 **設定 → 顯示與字級**，可選介面字型與 **100%～175%** 縮放。小說正文另有字型與 **15～36px** 字級，介面放大不會改變正文字級。寫作區上方的「正文字級」也可直接調整，打字機模式同樣適用。

### 安裝與升級提醒

- 安裝程式目前尚未簽署數位簽章，Windows 可能顯示來源未驗證提示。請確認下載來源是本專案的 GitHub Releases。
- 升級前先匯出 `.novel` 備份並關閉舊版，再安裝新版。
- 搬到另一台電腦時，請將 `.novel` 檔帶過去，使用「匯入專案」開啟作品。

[📖 完整使用指南：下載、建立小說、備份與升級](docs/USER_GUIDE.md)

## 功能

| 創作需求 | 已有功能 |
| --- | --- |
| 寫作與編排 | 樹狀手稿、場景編輯、卡片牆、大綱表格、摘要、狀態與目標字數 |
| 沉浸寫作 | 暖色紙張、深色書房、游標行跟隨、Esc 返回、四角參考浮窗與收合 |
| 互動書籍 | 固定劇情塊編號、文字選項、目標跳轉、起點／結局與可回退試讀 |
| 人物狀態卡 | 遊戲式關鍵字卡、身分／身體／背包／資訊／能力／數值、世界觀與來源連結 |
| 世界觀管理 | 人物、地點、勢力、物品、設定、專有名詞、別名、屬性與關係 |
| 架空歷史 | 自訂曆法、紀元、月份與週日，虛構日期排序及場景／世界觀連結 |
| 故事時間線 | 分開管理故事發生順序與閱讀順序，連結場景與人物 |
| 靈感與研究 | 隨手記事、Tag、網址、筆記、圖片與 PDF 附件、快速貼上或拖入 |
| 搜尋 | 跨手稿與資料庫搜尋，支援詞組、`#Tag`、`type:人物` 與快速跳轉 |
| 專案管理 | 新建空白小說、開啟本機作品、另存獨立副本、切換前安全快照 |
| 備份 | 自動備份、手動快照、還原前安全備份、備份與目前版本欄位比較 |
| 專案交換 | 匯入／匯出 `.novel`，在瀏覽器與 Windows 之間手動搬移 |
| 書稿輸出 | DOCX、EPUB 3、HTML、UTF-8 文字，以及系統列印為 PDF |
| 本機審核 | 摘要與事實候選、缺漏與一致性提示、來源引文、接受／略過紀錄 |

「成書 → 審核」提供本機規則檢查，尚未串接大型語言模型或雲端問答。

[完整使用指南：下載、免安裝、建立小說、備份與升級](docs/USER_GUIDE.md)

## 資料保存與搬移

- 瀏覽器模式使用目前瀏覽器、目前來源網址的 localStorage；清除網站資料會影響手稿與備份。
- Windows 桌面模式使用本機 SQLite。
- 小說與內嵌附件不會因為開啟本機審核而傳送到模型服務；自行開啟外部來源連結會連線到該網站。
- 請定期透過「專案與備份」匯出 `.novel`，另存到自己的備份位置。
- `.novel` 包含專案內容及附件，請勿把私人小說放進公開儲存庫。
- 目前沒有帳號或即時雲端同步；跨電腦需手動交換專案。

## 使用提示

- `Ctrl+K`：全專案搜尋。
- `Ctrl+Shift+R`：研究浮窗。
- 選取場景後按「打字機」：進入專注模式；`Esc` 返回。
- 備份列表的「比較」：檢查備份到目前內容的新增、刪除與欄位修改。

## 尚在規劃

- 作品刪除、直接綁定檔案與更多作品庫整理方式。
- 逐字差異標色、單一場景還原與選擇性合併。
- 人物關係圖、自訂書稿輸出範本。
- PDF 全文擷取、OCR 與頁碼引用。
- 可選語言模型供應器、行動伴侶與跨裝置同步。

參考浮窗目前是四角定位，尚無任意拖曳及多份文件並排。版本比較目前為欄位級對照。中文實體輸入法、桌面 PDF 預覽與不同裝置仍需要更多實機驗證。

## 文件與回饋

- [架空歷史與曆法設定](docs/FICTIONAL_HISTORY.md)

- [開發路線圖](docs/ROADMAP.md)
- [打字機模式](docs/TYPEWRITER_MODE.md)
- [專案架構](docs/ARCHITECTURE.md)
- [專案搜尋](docs/PROJECT_SEARCH.md)
- [研究浮窗與快速收集](docs/QUICK_CAPTURE_AND_RESEARCH_PEEK.md)
- [書稿匯出](docs/COMPILE_EXPORT.md)
- [本機審核](docs/AI_REVIEW.md)

歡迎透過 GitHub Issues 回報問題或提出構想，請附上重現步驟、作業系統與使用模式。範例請使用虛構或去識別內容，避免附上私人稿件。

## 開發者專區

以下內容適合想修改原始碼或自行建置的開發者。一般使用者使用上方下載連結即可。

<details>
<summary>展開開發環境、建置指令與專案結構</summary>

以 React、TypeScript、Tiptap 與 Tauri 2 建立，提供瀏覽器開發模式與 Windows 桌面應用程式。

### 開發環境與本機啟動

需要 Node.js 22 或更新的相容 LTS 版本，以及 npm。

```bash
git clone https://github.com/Teafox113/novel-studio.git
cd novel-studio
npm ci
npm run dev
```

依終端機顯示的網址開啟瀏覽器；預設為 `http://127.0.0.1:4173/`。首次使用會載入虛構示範專案「霧港十三夜」。

```bash
npm test          # 執行 Vitest 測試
npm run build     # TypeScript 檢查與正式網頁建置
npm run preview   # 預覽建置結果
```

SQLite schema 檢查另需 Python 3：

```bash
npm run test:schema
```

### 自行建置 Windows 桌面版

需要 Windows、Rust（MSVC 工具鏈）、Microsoft C++ Build Tools、Windows SDK 與 WebView2 Runtime。安裝前置工具後，在專案目錄執行：

```powershell
npm ci
npm run desktop:dev
# 或建立安裝程式
npm run desktop:build
```

建置腳本會尋找 Visual Studio C++ 工具與目前使用者 `.cargo/bin` 的 Rust 工具鏈；下載快取預設位於專案 `release/cargo-home`，也可設定 `CARGO_HOME`。安裝包輸出至 `src-tauri/target/release/bundle/`。

目前桌面發布以 Windows 為主；儲存庫中的其他平台圖示不代表已支援該平台。

### 專案結構

```text
src/components/   React 介面與編輯器
src/domain/       資料模型、遷移與版本比較
src/storage/      瀏覽器與 SQLite 儲存
src/ai/           本機審核
src/compile/      書稿組裝與輸出
src-tauri/        Windows 原生殼、權限及資料庫 migration
scripts/          建置輔助與 schema 驗證
docs/             功能說明與路線圖
```

</details>

## 授權

目前尚未指定開源授權，公開原始碼不等於授予任意使用、修改或再散布的許可。若有再利用需求，請先聯絡專案維護者。第三方依賴依各自授權條款使用。

## 創作者與版本資訊

製作人：[FloofyFox](https://github.com/Teafox113)。Copyright (c) 2026 FloofyFox。

[完整更新紀錄](CHANGELOG.md) · [第三方函式庫、版本與授權](THIRD_PARTY_LICENSES.md)

0.19.0 改善備份預覽與安全還原、關閉提示及便條紙回收操作，提供 EXE、MSI 與免安裝 ZIP。升級前請匯出 `.novel` 備份、關閉舊版，再執行新版安裝檔。

## C 稿紙介面操作（v0.19.0）

- **寫作**：左上目錄鈕開啟章節抽屜；可釘住，方向鍵選取、Enter 開場景、Esc 返回正文。卡片牆／大綱在目錄底部。
- **版面與專注**：稿紙底部開啟版面設定；行距、字級、拼字、稿紙行線與變數標記都在這裡。介面字型與縮放在「⋯ → 介面與字型」，與正文分開。
- **邊寫邊記**：反白正文出現格式工具列，可記成變數或在邊欄寫便條。便條保留摘錄與場景連結，目前不會自動跟隨段落移動。
- **設定**：世界觀、時間線、架空歷史與研究集中於此。人物以辭條與狀態列整理。
- **成書**：本機審核、互動分支與匯出。匯出前提示空白場景、未完成稿與待處理審核，仍可自行決定匯出。
- 點**作品名**可切換／建立作品；「⋯」內有主題切換、快照、備份狀態與關於。

開發預覽使用瀏覽器本機儲存，與已安裝 Windows 程式的 SQLite 不同；正式作品請先匯出 .novel，避免只留在預覽環境。
