import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

const root = new URL("../", import.meta.url);
const types = { html: "text/html", css: "text/css", js: "text/javascript" };
const port = Number(process.env.PORT || 4187);
createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file = path === "/" ? "index.html" : path.slice(1);
  if (!/^(index\.html|gallery\/(scenes\/)?[\w-]+\.(css|js))$/.test(file)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const body = await readFile(new URL(file, root));
    res.writeHead(200, {
      "Content-Type": `${types[file.split(".").pop()]}; charset=utf-8`,
      "Cache-Control": "no-store",
    });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}/`));
