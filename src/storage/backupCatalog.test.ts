import { expect, it } from "vitest";
import { backupCatalog, formatBackupSize } from "./backupCatalog";

const entries = Array.from({ length: 251 }, (_, index) => ({
  name: `Novel-${index === 250 ? "霧港-FINAL" : "旅程"}-${index}.novel`, modified: 1000 - index, size: 1024,
}));

it("includes older backups beyond 200 in totals, search and final page", () => {
  const all = backupCatalog(entries, "", 5);
  expect(all.total).toBe(251);
  expect(all.bytes).toBe(251 * 1024);
  expect(all.entries).toEqual([entries[250]]);
  const filtered = backupCatalog(entries, "  霧港-final  ", 5);
  expect(filtered.matches).toBe(1);
  expect(filtered.page).toBe(0);
  expect(filtered.entries).toEqual([entries[250]]);
  expect(filtered.total).toBe(251);
});

it("clamps pages after refresh and keeps source order unchanged", () => {
  expect(backupCatalog(entries.slice(0, 12), "", 5).entries).toEqual(entries.slice(0, 12));
  expect(backupCatalog(entries, "", -1).entries).toEqual(entries.slice(0, 50));
  expect(backupCatalog(entries, "不存在", 2)).toMatchObject({ matches: 0, page: 0, pages: 1, entries: [] });
  expect(backupCatalog([], "", 0)).toMatchObject({ total: 0, bytes: 0, entries: [] });
  expect(entries[0].modified).toBe(1000);
});

it("formats small and large backup totals", () => {
  expect(formatBackupSize(0)).toBe("0 B");
  expect(formatBackupSize(1024)).toBe("1.0 KB");
  expect(formatBackupSize(1024 ** 2)).toBe("1.0 MB");
  expect(formatBackupSize(1024 ** 3)).toBe("1.00 GB");
});
