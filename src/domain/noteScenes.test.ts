import { expect, it } from "vitest";
import { sampleProject } from "../data/sampleProject";
import { filterNoteScenes } from "./noteScenes";
import { parsePortableProject, serializePortableProject } from "../portable/projectArchive";

const scene = sampleProject.nodes.find(node => node.kind === "scene")!;
const notes = [
  { ...sampleProject.inspirations[0], id: "sticky-linked", linkedNodeIds: [scene.id, "deleted-scene"] },
  { ...sampleProject.inspirations[0], id: "sticky-unlinked", linkedNodeIds: [] },
  { ...sampleProject.inspirations[0], id: "sticky-deleted", linkedNodeIds: ["deleted-scene"] },
];
it("separates current, unlinked and missing sources without discarding stale references", () => {
  expect(filterNoteScenes(notes, sampleProject.nodes, "current", scene.id).map(n => n.id)).toEqual(["sticky-linked"]);
  expect(filterNoteScenes(notes, sampleProject.nodes, "unlinked").map(n => n.id)).toEqual(["sticky-unlinked"]);
  expect(filterNoteScenes(notes, sampleProject.nodes, "missing").map(n => n.id)).toEqual(["sticky-linked", "sticky-deleted"]);
  expect(filterNoteScenes(notes, sampleProject.nodes, "current", "deleted-scene")).toEqual([]);
  expect(filterNoteScenes(notes, sampleProject.nodes, "all")).toEqual(notes);
});
it("keeps note content and multiple scene links through backup and restore", () => {
  const linked = { ...notes[0], linkedNodeIds: sampleProject.nodes.filter(n => n.kind === "scene").slice(0, 2).map(n => n.id) };
  const restored = parsePortableProject(serializePortableProject({ ...sampleProject, inspirations: [...sampleProject.inspirations, linked] }));
  expect(restored.inspirations.find(n => n.id === linked.id)).toEqual(linked);
  expect(filterNoteScenes([linked], [], "missing")).toHaveLength(1);
});
