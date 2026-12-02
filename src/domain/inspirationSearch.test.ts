import { expect, it } from "vitest";
import { sampleProject } from "../data/sampleProject";
import { emptyInspirationFilter as base, filterInspirations, inspirationTagNames, parseInspirationTags } from "./inspirationSearch";
import type { InspirationItem, StoryTag, TagLink } from "./models";

const items: InspirationItem[] = [
  { ...sampleProject.inspirations[0], id: "a", title: "鐘樓", content: "Silver key", kind: "plot", status: "inbox", updatedAt: "2026-12-01" },
  { ...sampleProject.inspirations[0], id: "b", title: "舊稿", content: "鐘樓", kind: "note", status: "archived", updatedAt: "2026-12-02" },
  { ...sampleProject.inspirations[0], id: "c", title: "續章", content: "待完成", kind: "note", status: "developing", updatedAt: "2026-12-03" },
];
const names = new Map([["a", ["伏筆", "第二部"]], ["b", ["伏筆"]]]);

it("combines kind, status and tag filters without including archived ideas by default", () => {
  expect(filterInspirations(items, names, base).map(i => i.id)).toEqual(["c", "a"]);
  expect(filterInspirations(items, names, { ...base, kind: "plot", status: "inbox", tag: "伏筆" }).map(i => i.id)).toEqual(["a"]);
  expect(filterInspirations(items, names, { ...base, kind: "note", tag: "伏筆" })).toEqual([]);
  expect(items.map(i => i.id)).toEqual(["a", "b", "c"]);
});
it("searches titles, content and tags, including archived notes only when requested", () => {
  for (const query of ["鐘樓", " SILVER ", "第二部"]) expect(filterInspirations(items, names, { ...base, query }).map(i => i.id)).toEqual(["a"]);
  expect(filterInspirations(items, names, { ...base, status: "archived", query: "伏筆" }).map(i => i.id)).toEqual(["b"]);
});
it("finds untagged ideas and normalizes duplicate tag input", () => {
  expect(filterInspirations(items, names, { ...base, untagged: true }).map(i => i.id)).toEqual(["c"]);
  expect(parseInspirationTags(" 伏筆、第二部,伏筆， ，待查證 ")).toEqual(["伏筆", "第二部", "待查證"]);
});
it("ignores dangling links and tags for non-inspiration targets", () => {
  const tags = [{ id: "t", name: "伏筆" }] as StoryTag[];
  const links = [{ tagId: "t", targetId: "a", targetType: "inspiration" }, { tagId: "t", targetId: "a", targetType: "inspiration" }, { tagId: "missing", targetId: "c", targetType: "inspiration" }, { tagId: "t", targetId: "c", targetType: "entity" }] as TagLink[];
  expect([...inspirationTagNames(tags, links)]).toEqual([["a", ["伏筆"]]]);
});
