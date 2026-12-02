import type { InspirationItem, StoryTag, TagLink } from "./models";

export function inspirationTagNames(tags: StoryTag[], links: TagLink[]) {
  const names = new Map(tags.map(tag => [tag.id, tag.name]));
  const result = new Map<string, string[]>();
  for (const link of links) {
    const name = names.get(link.tagId);
    if (link.targetType !== "inspiration" || !name) continue;
    result.set(link.targetId, [...new Set([...(result.get(link.targetId) ?? []), name])]);
  }
  return result;
}

export interface InspirationFilter {
  query: string;
  kind: InspirationItem["kind"] | "all";
  status: InspirationItem["status"] | "active";
  tag: string;
  untagged: boolean;
}
export const emptyInspirationFilter: InspirationFilter = { query: "", kind: "all", status: "active", tag: "", untagged: false };

export function filterInspirations(items: InspirationItem[], names: Map<string, string[]>, filter: InspirationFilter) {
  const query = filter.query.trim().toLocaleLowerCase("zh-TW");
  return items.filter(item => {
    const tags = names.get(item.id) ?? [];
    return (filter.status === "active" ? item.status !== "archived" : item.status === filter.status)
      && (filter.kind === "all" || item.kind === filter.kind)
      && (!filter.untagged || tags.length === 0)
      && (!filter.tag || tags.includes(filter.tag))
      && (!query || [item.title, item.content, ...tags].some(value => value.toLocaleLowerCase("zh-TW").includes(query)));
  }).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function parseInspirationTags(value: string) {
  return [...new Set(value.split(/[、,，]/).map(name => name.trim()).filter(Boolean))];
}
