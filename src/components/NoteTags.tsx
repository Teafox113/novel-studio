import { useEffect, useState } from "react";
import { parseInspirationTags } from "../domain/inspirationSearch";

export function NoteTags({ names, onChange, readOnly = false }: { names: string[]; onChange: (names: string[]) => void; readOnly?: boolean }) {
  const saved = names.join("、");
  const [draft, setDraft] = useState(saved);
  useEffect(() => { setDraft(saved); }, [saved]);
  const commit = () => {
    const next = parseInspirationTags(draft);
    setDraft(next.join("、"));
    if (next.join("、") !== saved) onChange(next);
  };
  return <label className="note-tags">標籤<input aria-label="便條標籤" readOnly={readOnly} value={draft} placeholder="伏筆、待查證" onChange={e => setDraft(e.target.value)} onBlur={commit} onKeyDown={e => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); commit(); }
  }} /><small>以逗號或頓號分隔，離開欄位即儲存。</small></label>;
}
