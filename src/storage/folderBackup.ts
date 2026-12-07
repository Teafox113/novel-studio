import type { StoryProject } from "../domain/models";
import { serializePortableProject } from "../portable/projectArchive";

export type BackupSlot = "local" | "drive";
export type BackupConfig = Record<BackupSlot, string | null>;
export interface BackupStatus { message: string; error: boolean; filename?: string; projectTitle?: string; projectId?: string }
export type BackupWriter = (slot: BackupSlot, content: string) => Promise<string>;

/** Automatic and manual triggers share the same persisted-revision gate. */
export function canRunFolderBackup(state: { desktop: boolean; loaded: boolean; canBackup: boolean; project: StoryProject | null; working: boolean }) {
  return state.desktop && state.loaded && state.canBackup && !!state.project && !state.working;
}

/** Each destination advances independently; a failed Drive write cannot mask a local success. */
export class FolderBackupRunner {
  private completed = new Map<string, string>();
  private running = false;
  isPending(project: StoryProject | null, config: BackupConfig): boolean {
    if (!project) return false;
    const fingerprint = JSON.stringify(project);
    return (["local", "drive"] as const).some(slot => config[slot] && this.completed.get(`${slot}:${config[slot]}:${project.id}`) !== fingerprint);
  }
  async run(project: StoryProject, config: BackupConfig, write: BackupWriter, report: (slot: BackupSlot, status: BackupStatus) => void, force = false): Promise<void> {
    if (this.running) return;
    this.running = true;
    try {
      const fingerprint = JSON.stringify(project);
      const content = serializePortableProject(project);
      for (const slot of ["local", "drive"] as const) {
        const folder = config[slot];
        if (!folder) continue;
        const key = `${slot}:${folder}:${project.id}`;
        if (!force && this.completed.get(key) === fingerprint) continue;
        report(slot, { message: "正在寫入備份…", error: false, projectTitle: project.title, projectId: project.id });
        try {
          const filename = await write(slot, content);
          this.completed.set(key, fingerprint);
          report(slot, { message: `${new Date().toLocaleString("zh-TW")} · 已寫入${slot === "drive" ? "，雲端進度請查看 Drive 電腦版" : ""}`, error: false, filename, projectTitle: project.title, projectId: project.id });
        } catch (e) {
          report(slot, { message: `備份失敗：${e instanceof Error ? e.message : String(e)}。請確認位置後重試。`, error: true, projectTitle: project.title, projectId: project.id });
        }
      }
    } finally { this.running = false; }
  }
}
