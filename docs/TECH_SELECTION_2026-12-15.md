# Novel Studio 技術選型評估

2026-12-15，依據 Novel Studio `0434fe7`、Teafox Technology Library v1.2.0（2026-12-14，`5f48b37`）與 [Teafox Skills](https://github.com/Teafox113/Teafox-Skills/tree/4dfe120) 的 technology-selection 流程。評估以 Windows 離線寫作、既有作品可復原、避免新增必要服務為優先。以下是建議，尚未導入新的執行環境。

## 優先順序

| 階段與技術卡 | 現況與建議 | 成本、資料與撤回方式 |
| --- | --- | --- |
| M1 驗收，AUTO-01、AUTO-04、OPS-01 | 將現有手動備份測試頁轉為 [Playwright](https://playwright.dev/docs/test-snapshots) 回歸。先測離線後清掉舊還原按鈕、跨作品警告、便條切場景與重載，再固定 Windows 字型、明暗與 100%／150%／175% 畫面。用 [GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) 執行單元測試與建置 | 中。只有示範作品可進 CI，截圖及紀錄也要排除私人內容。可單獨移除測試依賴。原生磁碟錯誤、繁中輸入法、安裝升級另測 |
| M1 版本管理，OPS-02 | [version-backup](https://github.com/Teafox113/Teafox-Skills/tree/4dfe120/skills/version-backup) 適合修改程式前保存未提交工作。作品端保留完整 .novel，優先補清理預覽、可復原移出、保留每部作品最近可讀版本。另試附件按雜湊共用 | 開發端低，作品端高。技能預設備份為本機明文，不能作為運作中 SQLite 的一致性保證。試驗用獨立目錄，可撤回且不改舊格式。再散布技能需確認授權 |
| M2、M3，ENG-03、UI-02 | 保留 [Tauri](https://v2.tauri.app/concept/process-model/)、SQLite、TipTap、React 和 CSS。用 React 共用場景選取狀態，小地圖先試 SVG 線與可鍵盤操作的節點。段落定位先測撤銷、拆合段與來源移除 | 低至中。沿用本機資料與既有編號跳轉，可關閉小地圖。未有 WebView2 阻斷證據，暫不改 Electron。檢查外掛、圖示與字型隨附聲明 |
| 本機審核，AI-01、AUTO-02 | 先用既有人物、場景、便條連結列出證據，另以 [LM Studio](https://lmstudio.ai/docs/developer/core/server) 或 [Ollama](https://docs.ollama.com/api/introduction) 擇一試做時序與人物知情範圍檢查 | 中至高。預設關閉，只把作者勾選的片段送到已核對的本機模型服務，顯示來源，作者確認才改稿。另查模型權重授權與記憶體。停用後保留既有規則審核 |
| 效能，ENG-01 | 先量測整本 JSON 序列化、主執行緒停頓與檔案寫入。桌面已有 Rust，尚無引入 Wasm 的效能證據 | 暫緩。避免增加資料複製和第二套建置。未有跨工具需求時也先不建 MCP 或向量資料庫 |

卡片查核日期為 2026-12-13，OPS-02 為 2026-12-14。日期來自[技術庫索引](https://github.com/Teafox113/Teafox-Technology-Library/blob/5f48b37/technology-index.json)。卡片採用條件與上游連結供追查，尚未在本專案完成上述候選套件的相容性和授權驗收。M4／M5 維持收集助手獨立、Drive 電腦版資料夾備份。上述工具沒有解決跨裝置衝突。

## 固定區塊實驗

在專案根目錄執行 `node scripts/measure-backup-reuse.mjs`。以示範作品的四份正文各產生 16,000 個編號短句，同步填入富文字與純文字。使用實際 .novel 序列化與解析器，逐次與原版比對 1 MiB 區塊 SHA-256。附件情境額外嵌入 6 MiB 合成資料的 Base64。未讀取私人作品。

| 相對原稿的單次修改 | 無附件的重用位元組 | 含附件的重用位元組 |
| --- | --- | --- |
| 篇首插入一字 | 0.0% | 0.0% |
| 篇首等長換字 | 74.8% | 91.6% |
| 篇尾插入一字 | 50.5% | 16.7% |

篇尾仍有純文字副本與附件等欄位，插字會改變後續位元組位置。此處只測固定切塊的可重用比例，未計入 SQLite 負擔、壓縮、耗時或雲端傳輸。這不是整套備份技能的執行結果。

**下一個決策測試**　用相同稿件與附件做 100 次分散增刪，比較完整快照與附件獨立儲存。建議採用門檻為每版皆可還原且內容相符、損壞或缺塊時現稿不變、含附件總占用降低至少 50%、備份耗時第 95 百分位增加不超過 20%。若未達標，維持完整快照。即使採用，對外匯出仍須單檔可攜。

## 技能分工

大改前可用 version-backup 預覽範圍並驗證還原點。跨對話用 project-handoff 記錄未提交內容與驗收缺口。發布前用 app-release-check 對安裝版、免安裝版分別記錄乾淨啟動、舊版升級、離線保存與重開。technology-library-update 留待技術庫維護任務使用。
