/**
 * `npm run blog`: starts the site on this Mac and opens the blog editor in the browser.
 *
 * The admin (AI Radar and the blog editor) only exists here, never on www.devize.ai.
 * The server listens on 127.0.0.1 only, so nothing else on the network can reach the
 * editor or its Publish button. Stop it with Ctrl+C or by closing the Terminal window.
 */
import { spawn } from "node:child_process";

const child = spawn("npx", ["next", "dev", "--hostname", "127.0.0.1"], { stdio: ["inherit", "pipe", "inherit"] });
let opened = false;
let base = "http://127.0.0.1:3000";

child.stdout.on("data", (chunk) => {
  const text = chunk.toString();
  process.stdout.write(text);
  const url = text.match(/https?:\/\/(?:127\.0\.0\.1|localhost):\d+/);
  if (url) base = url[0];
  if (!opened && /Ready in|✓ Ready/.test(text)) {
    opened = true;
    console.log(`\nOpening ${base}/admin/blog\n`);
    spawn("open", [`${base}/admin/blog`], { stdio: "ignore" });
  }
});

for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
child.on("exit", (code) => process.exit(code ?? 0));
