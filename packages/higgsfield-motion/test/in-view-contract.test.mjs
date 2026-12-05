import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

test("ImageReveal keeps clip-path off the observed outer shell", () => {
  const src = readFileSync(join(root, "src/components/image-reveal.tsx"), "utf8");
  const css = readFileSync(join(root, "src/styles.css"), "utf8");

  assert.match(src, /hf-image__clip/);
  assert.doesNotMatch(
    src,
    /clipPath:\s*scrollMode\s*\?\s*clipInset/,
    "outer shell must not own the inView clip-path",
  );
  assert.match(css, /\.hf-image\[data-state="hidden"\]\s+\.hf-image__clip/);
  assert.doesNotMatch(
    css,
    /^\.hf-image\[data-state="hidden"\]\s*\{[^}]*clip-path/m,
  );
});

test("Reveal clip variant clips an inner shell, not the observed node", () => {
  const src = readFileSync(join(root, "src/components/reveal.tsx"), "utf8");
  const css = readFileSync(join(root, "src/styles.css"), "utf8");

  assert.match(src, /hf-reveal__clip/);
  assert.match(css, /\.hf-reveal--clip\[data-state="hidden"\]\s+\.hf-reveal__clip/);
});

test("useInView documents immediate layout check and safety timeout", () => {
  const src = readFileSync(join(root, "src/hooks/use-in-view.ts"), "utf8");
  assert.match(src, /safetyTimeoutMs/);
  assert.match(src, /layoutRatioInViewport/);
  assert.match(src, /1200/);
  assert.match(src, /addEventListener\("scroll"/);
});
