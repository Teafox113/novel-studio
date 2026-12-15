// Offline experiment using synthetic data only. No user projects or backup files are opened.
import { createHash } from "node:crypto";
import { createServer } from "vite";

const MiB = 1024 * 1024;
const vite = await createServer({
  configFile: false, appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { sampleProject } = await vite.ssrLoadModule("/src/data/sampleProject.ts");
  const { serializePortableProject, parsePortableProject } = await vite.ssrLoadModule("/src/portable/projectArchive.ts");
  const project = structuredClone(sampleProject);
  const docs = Object.values(project.documents);
  function writeText(doc, text) {
    doc.plainText = text;
    doc.content = { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text }] }] };
  }
  docs.forEach((doc, i) => writeText(doc, Array.from({ length: 16000 }, (_, j) => "霧港" + i + "第" + j + "夜鐘聲再起。").join("")));
  function blocks() {
    const raw = serializePortableProject(project);
    parsePortableProject(raw);
    const bytes = Buffer.from(raw);
    const result = [];
    for (let i = 0; i < bytes.length; i += MiB) {
      const block = bytes.subarray(i, i + MiB);
      result.push({ hash: createHash("sha256").update(block).digest("hex"), size: block.length });
    }
    return result;
  }
  for (const attachmentMiB of [0, 6]) {
    if (attachmentMiB) {
      const bytes = createHash("shake256", { outputLength: attachmentMiB * MiB }).update("sample").digest("base64");
      project.researchItems[0].dataUrl = "data:application/octet-stream;base64," + bytes;
    }
    const baseline = new Set(blocks().map(block => block.hash));
    for (const [label, doc, edit] of [
      ["篇首插字", docs[0], t => "新" + t],
      ["篇首換字", docs[0], t => "新" + t.slice(1)],
      ["篇尾插字", docs.at(-1), t => t + "新"],
    ]) {
      const original = doc.plainText;
      writeText(doc, edit(original));
      const next = blocks();
      const reused = next.filter(block => baseline.has(block.hash));
      const size = list => list.reduce((sum, block) => sum + block.size, 0);
      console.log(attachmentMiB, "MiB 附件", label, reused.length + "/" + next.length,
        "重用位元組比例", (100 * size(reused) / size(next)).toFixed(1) + "%");
      writeText(doc, original);
    }
  }
} finally {
  await vite.close();
}
