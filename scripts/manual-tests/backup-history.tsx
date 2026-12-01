import React from "react";
import { createRoot } from "react-dom/client";
import { mockIPC } from "@tauri-apps/api/mocks";
import { BackupHistory } from "../../src/components/BackupHistory";
import { sampleProject } from "../../src/data/sampleProject";
import "../../src/gaozhi-tokens.css";
import "../../src/styles.css";
import "../../src/gaozhi.css";

// Manual UI fixture only: no filesystem commands and no actual restore.
let failList = false;
mockIPC((command, args) => {
  if (command === "backup_list") {
    if (failList) throw new Error("模擬資料夾離線");
    return Array.from({ length: 251 }, (_, i) => ({ name: `Novel-${i === 250 ? "另一部作品" : "霧港"}-${i}.novel`, modified: 1796000000 - i * 60, size: 1024 }));
  }
  if (command === "backup_read") {
    const other = String((args as { name: string }).name).includes("另一部作品");
    return JSON.stringify({ format: "novel-studio-project", formatVersion: 1, project: { ...sampleProject, ...(other ? { id: "other-project", title: "另一部作品" } : {}) } });
  }
  throw new Error(`Unexpected command: ${command}`);
});
createRoot(document.getElementById("root")!).render(<main style={{ maxWidth: 720, padding: 24, margin: "auto" }}>
  <h1>備份清單驗收（模擬資料）</h1>
  <p>251 份測試資料；不讀寫真實備份。還原按鈕僅顯示模擬完成。</p>
  <label><input type="checkbox" onChange={e => { failList = e.target.checked; }} />模擬讀取失敗</label>
  <BackupHistory slot="local" project={sampleProject} onRestore={async () => { alert("模擬還原完成，未寫入任何作品"); return true; }} />
</main>);
