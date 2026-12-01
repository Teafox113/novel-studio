export interface BackupEntry { name: string; modified: number; size: number }
export const BACKUP_PAGE_SIZE = 50;

export function backupCatalog(entries: BackupEntry[], query: string, requestedPage: number) {
  const term = query.trim().toLocaleLowerCase();
  const matching = entries.filter(entry => entry.name.toLocaleLowerCase().includes(term));
  const pages = Math.max(1, Math.ceil(matching.length / BACKUP_PAGE_SIZE));
  const page = Math.max(0, Math.min(Math.floor(requestedPage), pages - 1));
  return {
    total: entries.length,
    bytes: entries.reduce((sum, entry) => sum + entry.size, 0),
    matches: matching.length, page, pages,
    entries: matching.slice(page * BACKUP_PAGE_SIZE, (page + 1) * BACKUP_PAGE_SIZE),
  };
}

export function formatBackupSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}
