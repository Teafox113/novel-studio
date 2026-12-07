import type { InspirationItem, ProjectNode } from "./models";

export type NoteSceneScope = "all" | "current" | "unlinked" | "missing";

export function filterNoteScenes(notes: InspirationItem[], nodes: ProjectNode[], scope: NoteSceneScope, sceneId?: string) {
  const scenes = new Set(nodes.filter(node => node.kind === "scene").map(node => node.id));
  return notes.filter(note => {
    if (scope === "current") return !!sceneId && scenes.has(sceneId) && note.linkedNodeIds.includes(sceneId);
    if (scope === "unlinked") return note.linkedNodeIds.length === 0;
    if (scope === "missing") return note.linkedNodeIds.some(id => !scenes.has(id));
    return true;
  });
}
