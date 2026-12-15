import { useEffect, useRef, useState } from "react";
import type { InspirationItem, ProjectNode, StoryTag, TagLink } from "../domain/models";
import { filterNoteScenes, type NoteSceneScope } from "../domain/noteScenes";
import { emptyInspirationFilter, filterInspirations, inspirationTagNames } from "../domain/inspirationSearch";
import { NoteTags } from "./NoteTags";

export function StickyNotes({ onReturn, onReveal, visible, onFocused, docked = false, focusNoteId, projectId, notes, nodes, sceneId, onOpenScene, tags, tagLinks, onTagsChange, saveState, onAdd, onPatch }: {
  onReturn: () => void; onReveal: () => void; visible: boolean; onFocused: () => void;
  docked?: boolean; focusNoteId?: string;
  projectId: string; notes: InspirationItem[]; saveState: string; onAdd: (note: InspirationItem) => void;
  onPatch: (id: string, patch: Partial<InspirationItem>) => void;
  tags: StoryTag[]; tagLinks: TagLink[]; onTagsChange: (id: string, names: string[]) => void;
  nodes: ProjectNode[]; sceneId?: string; onOpenScene: (id: string) => void;
}) {
  const preferenceKey = `novel-studio:sticky:${projectId}`;
  const [preferences] = useState(() => { try { const value = JSON.parse(localStorage.getItem(preferenceKey) ?? "{}"); return value && typeof value === "object" ? value : {}; } catch { return {}; } });
  const [open, setOpen] = useState(docked || preferences.open === true);
  const [collapsed, setCollapsed] = useState(preferences.collapsed === true);
  const [left, setLeft] = useState(preferences.left === true);
  const [selected, setSelected] = useState(typeof preferences.selected === "string" ? preferences.selected : "");
  const [trash, setTrash] = useState(false);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<NoteSceneScope>("all");
  const body = useRef<HTMLTextAreaElement>(null);
  const [pendingFocus, setPendingFocus] = useState("");
  useEffect(() => {
    if (!focusNoteId) return;
    if (focusNoteId !== "show") setSelected(focusNoteId);
    setOpen(true); setCollapsed(false); setTrash(false); setQuery(""); setScope("all");
    setPendingFocus(focusNoteId);
    onFocused();
  }, [focusNoteId, onFocused]);
  useEffect(() => { try { localStorage.setItem(preferenceKey, JSON.stringify({ open, collapsed, left, selected })); } catch { /* Preferences must not block manuscript saving. */ } }, [preferenceKey, open, collapsed, left, selected]);
  const all = notes.filter(n => n.id.startsWith("sticky-") && n.kind === "note");
  const names = inspirationTagNames(tags, tagLinks);
  const items = filterNoteScenes(filterInspirations(all, names, { ...emptyInspirationFilter, query, status: trash ? "archived" : "active" }), nodes, scope, sceneId);
  const current = items.find(n => n.id === selected) ?? items[0];
  const addButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!pendingFocus || !visible || !open || collapsed) return;
    if (pendingFocus !== "show" && current?.id !== pendingFocus) return;
    const field = body.current;
    if (field) {
      field.focus();
      field.setSelectionRange(field.value.length, field.value.length);
    } else addButton.current?.focus();
    setPendingFocus("");
  }, [pendingFocus, visible, open, collapsed, current?.id]);
  const close = () => { setOpen(false); onReturn(); };
  const show = () => {
    onReveal(); setOpen(true); setCollapsed(false);
    setPendingFocus("show");
  };
  const edit = (note: InspirationItem, patch: Partial<InspirationItem>) => {
    setSelected(note.id);
    if (query && !filterInspirations([{ ...note, ...patch }], names, { ...emptyInspirationFilter, query }).length) setQuery("");
    onPatch(note.id, patch);
  };
  const add = () => {
    const now = new Date().toISOString();
    const note: InspirationItem = { id: `sticky-${crypto.randomUUID()}`, title: `便條 ${all.length + 1}`, content: "", kind: "note", status: "inbox", linkedNodeIds: scope === "current" && sceneId ? [sceneId] : [], linkedEntityIds: [], createdAt: now, updatedAt: now };
    onAdd(note); setPendingFocus(note.id); setSelected(note.id); setTrash(false); setQuery(""); if (scope === "missing") setScope("all"); setCollapsed(false); setOpen(true);
  };
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (e.isComposing || e.defaultPrevented) return;
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === "KeyN") {
        if (document.querySelector('dialog[open], [aria-modal="true"]')) return;
        e.preventDefault();
        if (!visible || !open || collapsed) show();
        else close();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  });
  if (!open) return <button className="sticky-launch" title="便條紙 · Ctrl+Shift+N" onClick={show}>便條紙{all.filter(n => n.status !== "archived").length ? ` · ${all.filter(n => n.status !== "archived").length}` : ""}</button>;
  return <aside className={`sticky-notes ${docked ? "margin-notes" : ""} ${left ? "sticky-left" : ""}`} aria-label="隨手便條紙" onKeyDown={e => {
    if (e.key === "Escape" && !e.nativeEvent.isComposing && !e.defaultPrevented) {
      if (e.target instanceof HTMLSelectElement || (e.target instanceof HTMLInputElement && e.target.type === "search" && query)) {
        e.stopPropagation();
        return;
      }
      e.preventDefault(); e.stopPropagation(); onReturn();
    }
  }}>
    <header><strong>便條紙</strong>{!docked && <button onClick={() => setLeft(!left)} aria-label={left ? "移到右側" : "移到左側"}>{left ? "移右" : "移左"}</button>}<button onClick={() => setCollapsed(!collapsed)} aria-expanded={!collapsed}>{collapsed ? "展開" : "收合"}</button><button onClick={close} aria-label="關閉便條紙">×</button></header>
    {!collapsed && <><input type="search" aria-label="搜尋便條紙" placeholder="搜尋標題、內容、標籤…" value={query} onChange={e => { setQuery(e.target.value); setSelected(""); }} /><small role="status">{trash ? "回收區" : "便條紙"} · 符合 {items.length} 則</small><div className="sticky-tools"><select aria-label="選擇便條紙" value={current?.id ?? ""} onChange={e => setSelected(e.target.value)}>{items.map(n => <option key={n.id} value={n.id}>{n.title || "未命名便條"}</option>)}</select><button ref={addButton} onClick={add}>＋新增</button></div>
      {current && <div className="note-writing">
        <input readOnly={trash} aria-label="便條標題" value={current.title} placeholder="便條標題" onChange={e => edit(current, { title: e.target.value })} />
        <textarea ref={body} readOnly={trash} aria-label="便條內容" placeholder="先記下靈感，繼續寫故事…" value={current.content} onChange={e => edit(current, { content: e.target.value })} />
        <div className="note-actions">
          <button onClick={onReturn}>回正文 <kbd>Esc</kbd></button>
          <span role="status">{saveState === "saved" ? "已儲存於本作品" : saveState === "error" ? "儲存失敗" : "儲存中…"}</span>
        </div>
      </div>}
      <div className="note-scope"><label>場景範圍<select aria-label="便條場景篩選" value={scope} onChange={e => { setScope(e.target.value as NoteSceneScope); setSelected(""); }}><option value="all">全部場景</option><option value="current" disabled={!sceneId}>目前場景</option><option value="unlinked">尚未連結</option><option value="missing">來源已移除</option></select></label>
      <button onClick={() => { setTrash(!trash); setSelected(""); }}>{trash ? "返回便條" : `回收區 · ${all.filter(n => n.status === "archived").length}`}</button></div>
      {!current && <p>{query || scope !== "all" ? "沒有符合的便條，請調整搜尋或場景範圍。" : trash ? "回收區是空的。" : "還沒有便條，按新增開始。"}</p>}
      {current && <details className="note-organize" key={current.id}>
        <summary>場景與標籤 · {current.linkedNodeIds.length} 幕 / {names.get(current.id)?.length ?? 0} 個標籤</summary>
        <section className="note-scenes" aria-label="便條關聯場景"><strong>關聯場景</strong>
        {current.linkedNodeIds.length === 0 && <small>尚未連結，可寫完後再整理。</small>}
        {[...new Set(current.linkedNodeIds)].map(id => {
          const scene = nodes.find(node => node.id === id && node.kind === "scene");
          return <div key={id}>{scene ? <button onClick={() => onOpenScene(id)} title="返回此場景；摘錄文字保留在便條內容中">返回：{scene.title || "未命名場景"}</button> : <span>來源已移除（便條內容保留）</span>}
            {!trash && <button aria-label={`解除連結：${scene?.title || id}`} onClick={() => onPatch(current.id, { linkedNodeIds: current.linkedNodeIds.filter(link => link !== id) })}>解除</button>}</div>;
        })}
        {!trash && <select aria-label="連結便條到場景" value="" onChange={e => { if (e.target.value) onPatch(current.id, { linkedNodeIds: [...new Set([...current.linkedNodeIds, e.target.value])] }); }}><option value="">＋連結場景…</option>{nodes.filter(node => node.kind === "scene" && !current.linkedNodeIds.includes(node.id)).map(node => <option key={node.id} value={node.id}>{node.title || "未命名場景"}</option>)}</select>}
      </section>
      <NoteTags key={current.id} names={names.get(current.id) ?? []} readOnly={trash} onChange={next => { setSelected(current.id); setQuery(""); onTagsChange(current.id, next); }} />
      <button onClick={() => { onPatch(current.id, { status: trash ? "inbox" : "archived" }); setSelected(""); }}>{trash ? "復原這張便條" : "移到回收區"}</button>
      </details>}
      {(query || scope !== "all") && <button onClick={() => { setQuery(""); setScope("all"); }}>清除搜尋與篩選</button>}
    </>}
  </aside>;
}
