import { useMemo, useState } from "react";
import { backupCatalog, formatBackupSize, type BackupEntry } from "../storage/backupCatalog";
import { invoke } from "@tauri-apps/api/core";
import type { StoryProject } from "../domain/models";
import type { BackupSlot } from "../storage/folderBackup";
import { parsePortableProject } from "../portable/projectArchive";
import { compareProjectVersions } from "../domain/snapshotComparison";

export function BackupHistory({ slot, project, onRestore }: { slot: BackupSlot; project: StoryProject | null; onRestore: (project: StoryProject, name: string) => Promise<boolean> }) {
  const [entries, setEntries] = useState<BackupEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const catalog = useMemo(() => backupCatalog(entries, query, page), [entries, query, page]);
  const [preview, setPreview] = useState<{ project: StoryProject; name: string } | null>(null);
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  const load = async () => {
    setBusy(true); setError(""); setPreview(null); setLoaded(false); setEntries([]); setPage(0);
    try { setEntries(await invoke<BackupEntry[]>("backup_list", { slot })); setLoaded(true); }
    catch (e) { setError(String(e)); }
    finally { setBusy(false); }
  };
  const read = async (name: string) => {
    setBusy(true); setError(""); setPreview(null);
    try { setPreview({ name, project: parsePortableProject(await invoke<string>("backup_read", { slot, name })) }); }
    catch (e) { setError(`無法預覽：${e instanceof Error ? e.message : String(e)}`); }
    finally { setBusy(false); }
  };
  const sameProject = preview && project && preview.project.id === project.id;
  const changes = sameProject ? compareProjectVersions(preview.project, project) : [];
  return <details className="backup-history"><summary>備份歷史與還原預覽</summary>
    <button disabled={busy} onClick={() => void load()}>讀取／重新整理歷史</button>
    <p>先預覽核對作品，再還原；不會刪除備份檔。容量為此資料夾內可讀取的 Novel Studio 備份總和，不代表雲端已完成同步。</p>
    {loaded && <>
      <p role="status">共 {catalog.total.toLocaleString()} 份備份 · {formatBackupSize(catalog.bytes)}</p>
      <label className="backup-history-search">搜尋備份檔名<input type="search" value={query} disabled={busy} placeholder="輸入作品名稱或檔名" onChange={event => { setQuery(event.target.value); setPage(0); setPreview(null); }} /></label>
      {catalog.total === 0 ? <p>此資料夾尚無可讀取的備份。可以先按「立即備份到已選位置」。</p> : catalog.matches === 0 ? <p role="status">找不到符合的備份，請換個關鍵字。</p> : <p>符合 {catalog.matches.toLocaleString()} 份 · 第 {catalog.page + 1}／{catalog.pages} 頁（每頁最多 50 份）</p>}
    </>}
    <div className="backup-history-list">{catalog.entries.map(e => <button key={e.name} aria-pressed={preview?.name === e.name} disabled={busy} onClick={() => void read(e.name)}>{new Date(e.modified * 1000).toLocaleString("zh-TW")} · {formatBackupSize(e.size)}<br /><small>{e.name}</small></button>)}</div>
    {loaded && catalog.pages > 1 && <nav className="backup-history-pages" aria-label="備份歷史分頁">
      <button disabled={busy || catalog.page === 0} onClick={() => { setPage(catalog.page - 1); setPreview(null); }}>上一頁</button>
      <button disabled={busy || catalog.page === catalog.pages - 1} onClick={() => { setPage(catalog.page + 1); setPreview(null); }}>下一頁</button>
    </nav>}
    {preview && <section aria-label="備份預覽"><h4>{preview.project.title}</h4><p>{preview.project.nodes.filter(n => n.kind === "scene").length} 個場景 · {preview.project.inspirations.length} 則靈感／便條</p>
      <p className="backup-path">{preview.name}</p>
      {project && preview.project.id !== project.id && <p>這是另一部作品的備份，不與目前作品比較差異。還原後將切換作品；若本機已有同一部作品，會先保存它的安全快照再覆蓋。</p>}
      {sameProject && <><p>備份與目前已儲存版本有 {changes.length} 項差異{changes.length > 12 ? "（以下列出前 12 項）" : ""}：</p><ul>{changes.slice(0, 12).map((c,i) => <li key={i}>{c.category} · {c.title} · {c.kind}</li>)}</ul></>}
      <p>還原前會保存目前作品的安全快照。安全快照失敗時不會進行還原。</p>
      <button disabled={busy} onClick={async () => { setBusy(true); try { if (await onRestore(preview.project, preview.name)) setPreview(null); } catch(e) { setError(String(e)); } finally { setBusy(false); } }}>還原這份備份…</button>
    </section>}
    {error && <p role="alert">{error}</p>}
  </details>;
}
