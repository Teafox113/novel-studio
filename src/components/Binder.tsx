import { useMemo, useState } from "react";
import {
  ChevronDown,
  FileText,
  FolderOpen,
  Lightbulb,
  MessageSquareQuote,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { childrenOf } from "../domain/project";
import { emptyInspirationFilter, filterInspirations, inspirationTagNames, type InspirationFilter } from "../domain/inspirationSearch";
import type {
  InspirationItem,
  ProjectNode,
  StoryTag,
  TagLink,
} from "../domain/models";

interface BinderProps {
  blockNumbers?: Record<string, string>;
  nodes: ProjectNode[];
  selectedId: string;
  inspirations: InspirationItem[];
  tags: StoryTag[];
  tagLinks: TagLink[];
  selectedInspirationId: string | null;
  onSelect: (id: string) => void;
  onAddScene: () => void;
  onSelectInspiration: (id: string) => void;
  onAddInspiration: () => void;
}

function TreeBranch({
  nodes,
  parentId,
  selectedId,
  onSelect,
  depth = 0,
  blockNumbers,
}: Pick<BinderProps, "nodes" | "selectedId" | "onSelect" | "blockNumbers"> & {
  parentId: string | null;
  depth?: number;
}) {
  return (
    <>
      {childrenOf(nodes, parentId).map((node) => {
        const children = childrenOf(nodes, node.id);
        const isFolder = node.kind === "folder";
        return (
          <div key={node.id}>
            <button
              className={`binder-row ${selectedId === node.id ? "selected" : ""}`}
              style={{ paddingLeft: `${14 + depth * 16}px` }}
              onClick={() => onSelect(node.id)}
            >
              {isFolder ? (
                <>
                  <ChevronDown size={13} className="binder-chevron" />
                  <FolderOpen size={15} />
                </>
              ) : (
                <>
                  <span className="binder-spacer" />
                  <FileText size={14} />
                </>
              )}
              <span className="binder-title">{blockNumbers?.[node.id] ? `${blockNumbers[node.id]} ` : ""}{node.title}</span>
              {node.kind === "scene" && (
                <span className="binder-count">{node.wordCount.toLocaleString()}</span>
              )}
              {node.kind === "scene" && (
                <span title={node.status} className={`status-dot status-${node.status}`} />
              )}
            </button>
            {children.length > 0 && (
              <TreeBranch
                blockNumbers={blockNumbers}
                nodes={nodes}
                parentId={node.id}
                selectedId={selectedId}
                onSelect={onSelect}
                depth={depth + 1}
              />
            )}
          </div>
        );
      })}
    </>
  );
}

export function Binder({
  blockNumbers,
  nodes,
  selectedId,
  inspirations,
  tags,
  tagLinks,
  selectedInspirationId,
  onSelect,
  onAddScene,
  onSelectInspiration,
  onAddInspiration,
}: BinderProps) {
  const [filter, setFilter] = useState<InspirationFilter>(emptyInspirationFilter);
  const ideaQuery = filter.query;
  const tagNamesByInspiration = useMemo(() => {
    return inspirationTagNames(tags, tagLinks);
  }, [tagLinks, tags]);
  const visibleInspirations = useMemo(() => {
    return filterInspirations(inspirations, tagNamesByInspiration, filter);
  }, [filter, inspirations, tagNamesByInspiration]);
  const availableTags = [...new Set(inspirations.flatMap(item => tagNamesByInspiration.get(item.id) ?? []))].sort((a, b) => a.localeCompare(b, "zh-TW"));

  return (
    <aside className="binder">
      <section className="binder-manuscript">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">MANUSCRIPT</span>
            <h2>手稿</h2>
          </div>
          <button
            className="icon-button quiet"
            title="新增場景"
            onClick={onAddScene}
          >
            <Plus size={17} />
          </button>
        </div>
        <div className="binder-tree">
          <TreeBranch
                blockNumbers={blockNumbers}
            nodes={nodes}
            parentId={null}
            selectedId={selectedInspirationId ? "" : selectedId}
            onSelect={onSelect}
          />
        </div>
      </section>

      <section className="inspiration-shelf">
        <div className="inspiration-heading">
          <div>
            <span className="eyebrow">IDEA INBOX</span>
            <h3>
              <Lightbulb size={15} />
              隨手靈感庫
            </h3>
          </div>
          <button
            className="icon-button quiet"
            title="新增靈感"
            onClick={onAddInspiration}
          >
            <Plus size={16} />
          </button>
        </div>
        <label className="idea-search">
          <Search size={13} />
          <input
            value={ideaQuery}
            aria-label="搜尋靈感"
            placeholder="搜尋標題、內容、標籤…"
            onChange={(event) => setFilter(value => ({ ...value, query: event.target.value }))}
          />
        </label>
        <details className="idea-filters"><summary>篩選與整理 · {visibleInspirations.length} 則</summary>
          <label>類型<select aria-label="靈感類型篩選" value={filter.kind} onChange={e => setFilter(value => ({ ...value, kind: e.target.value as InspirationFilter["kind"] }))}><option value="all">全部類型</option>{Object.entries(kindLabel).map(([kind, label]) => <option key={kind} value={kind}>{label}</option>)}</select></label>
          <label>狀態<select aria-label="靈感狀態篩選" value={filter.status} onChange={e => setFilter(value => ({ ...value, status: e.target.value as InspirationFilter["status"] }))}><option value="active">未封存</option><option value="inbox">待整理</option><option value="developing">發展中</option><option value="used">已採用</option><option value="archived">已封存</option></select></label>
          <label>標籤<select aria-label="靈感標籤篩選" disabled={filter.untagged} value={filter.tag} onChange={e => setFilter(value => ({ ...value, tag: e.target.value }))}><option value="">全部標籤</option>{availableTags.map(name => <option key={name}>{name}</option>)}</select></label>
          <label><input type="checkbox" checked={filter.untagged} onChange={e => setFilter(value => ({ ...value, untagged: e.target.checked, tag: "" }))} />只看未加標籤</label>
          <button onClick={() => setFilter(emptyInspirationFilter)}>清除搜尋與篩選</button>
        </details>
        <div className="idea-list">
          {visibleInspirations.length === 0 ? (
            <button className="idea-empty" onClick={onAddInspiration}>
              <Sparkles size={16} />
              {inspirations.length ? "沒有符合的靈感；新增一則" : "記下第一個靈感"}
            </button>
          ) : (
            visibleInspirations.map((item) => (
              <button
                key={item.id}
                className={`idea-row ${selectedInspirationId === item.id ? "selected" : ""} ${item.status === "used" ? "used" : ""}`}
                onClick={() => onSelectInspiration(item.id)}
              >
                {item.kind === "dialogue" ? (
                  <MessageSquareQuote size={14} />
                ) : (
                  <Lightbulb size={14} />
                )}
                <span>
                  <strong>{item.title}</strong>
                  <small>
                    {item.status === "used"
                      ? "已採用"
                      : (tagNamesByInspiration.get(item.id)?.[0] ??
                        kindLabel[item.kind])}
                  </small>
                </span>
              </button>
            ))
          )}
        </div>
      </section>
      <div className="binder-footer">
        <span>{nodes.filter((node) => node.kind === "scene").length} 個場景</span>
        <span>{inspirations.filter((item) => item.status !== "archived").length} 則靈感</span>
      </div>
    </aside>
  );
}

const kindLabel: Record<InspirationItem["kind"], string> = {
  plot: "劇情構思",
  scene: "場景草稿",
  dialogue: "對白",
  character: "人物",
  world: "世界觀",
  note: "隨手筆記",
};
