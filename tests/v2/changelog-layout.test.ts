import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { promisify } from "node:util";
import { test } from "node:test";
import { load } from "cheerio";
import {
  emptyManifest,
  serializeManifest,
  sha256,
  updateCapture,
} from "../../src/v2/domain.js";
import type { Manifest } from "../../src/v2/domain.js";
import { DirectoryFixture } from "./directory-support.js";
import { root } from "./support.js";

const run = promisify(execFile);

const sources = [
  {
    file: "tests/fixtures/minimal/weekly-skills.html",
    source:
      "https://github.blog/changelog/2026-09-25-github-copilot-weekly-releases-september-21/",
    title: "GitHub Copilot weekly releases — September 21",
    publishedAt: "2026-09-25T16:42:48.000Z",
    path: "/posts/2026-09-25-github-copilot-weekly-releases-september-21/",
  },
  {
    file: "tests/fixtures/changelog-layout/platform-limits.html",
    source:
      "https://blog.github.com/changelog/2026-12-01-upcoming-github-platform-updates-to-protect-the-customer-experience/",
    title: "Upcoming GitHub platform limits protect the customer experience",
    publishedAt: "2026-12-01T21:10:28.000Z",
    path: "/posts/2026-12-01-upcoming-github-platform-updates-to-protect-the-customer-experience/",
  },
  {
    file: "tests/fixtures/changelog-layout/issue-timeline.html",
    source:
      "https://blog.github.com/changelog/2026-12-03-focused-issue-timeline-in-public-preview/",
    title: "Focused issue timeline in public preview",
    publishedAt: "2026-12-03T20:26:56.000Z",
    path: "/posts/2026-12-03-focused-issue-timeline-in-public-preview/",
  },
];

function seedArchive(f: DirectoryFixture, indexes: number[]) {
  mkdirSync(join(f.archive, "snapshots"), { recursive: true });
  let manifest = emptyManifest();
  const captured = new Map<string, Buffer>();
  for (const index of indexes) {
    const source = sources[index]!;
    const bytes = readFileSync(join(root, source.file));
    manifest = updateCapture(manifest, source.source, {
      snapshot_sha256: sha256(bytes),
      observed_at: "2026-12-04T00:00:00.000Z",
      discovery_title: source.title,
      discovery_published_at: source.publishedAt,
    });
    const article = Object.values(manifest.articles).find(
      (entry) => entry.source_url === source.source,
    )!;
    captured.set(article.article_id, bytes);
    writeFileSync(
      join(f.archive, `snapshots/${article.article_id}.html`),
      bytes,
    );
  }
  writeFileSync(join(f.archive, "metadata.json"), serializeManifest(manifest));
  return { manifest, captured };
}

function articleIn(output: string, slug: string) {
  return load(readFileSync(join(output, `posts/${slug}/index.html`), "utf8"));
}

function assertArticleMetadata(
  article: ReturnType<typeof load>,
  title: string,
  publishedAt: string,
) {
  assert.equal(article("h1").text(), title);
  assert.equal(article("time").attr("datetime"), publishedAt);
}

test("offline Render and Astro/Pagefind publish saved legacy and changelog layouts", async (t) => {
  const f = new DirectoryFixture(t);
  const { manifest: capturedManifest, captured } = seedArchive(f, [0, 1, 2]);
  const captureCommit = f.persist("Saved production evidence");

  const rendered = await f.cli("render");
  assert.equal(rendered.code, 0, rendered.stderr);
  assert.deepEqual(rendered.result.counts, {
    rendered: 3,
    updated: 3,
    unchanged: 0,
  });
  assert.equal(f.git("rev-parse", "HEAD"), captureCommit);
  const renderedManifest = f.manifest() as Manifest;
  for (const source of sources) {
    const capturedArticle = Object.values(capturedManifest.articles).find(
      (entry) => entry.source_url === source.source,
    )!;
    const renderedArticle =
      renderedManifest.articles[capturedArticle.article_id]!;
    assert.deepEqual(renderedArticle, {
      ...capturedArticle,
      canonical: {
        title: source.title,
        published_at: source.publishedAt,
        publication_path: source.path,
      },
    });
    assert.deepEqual(
      readFileSync(
        join(f.archive, `snapshots/${capturedArticle.article_id}.html`),
      ),
      captured.get(capturedArticle.article_id),
    );
  }
  assert.deepEqual(
    Object.values(renderedManifest.articles).map((article) => article.capture),
    Object.values(capturedManifest.articles).map((article) => article.capture),
  );

  const renderedBytes = readFileSync(join(f.archive, "metadata.json"));
  f.persist("Derived publication");
  const repeated = await f.cli("render");
  assert.equal(repeated.code, 0, repeated.stderr);
  assert.equal(repeated.result.outcome, "no-change");
  assert.deepEqual(
    readFileSync(join(f.archive, "metadata.json")),
    renderedBytes,
  );

  const site = join(f.dir, "site-output");
  const built = await run(
    process.execPath,
    [
      "--import",
      "tsx",
      join(root, "src/v2/native-site-cli.ts"),
      "--archive-dir",
      f.archive,
      "--output",
      site,
    ],
    { cwd: root, maxBuffer: 8 * 1024 * 1024 },
  );
  const build = JSON.parse(built.stdout);
  assert.equal(build.outcome, "success", built.stderr);
  assert.equal(build.article_count, 3);
  assert.ok(existsSync(join(site, "pagefind/pagefind.js")));

  const legacy = articleIn(site, sources[0]!.path.split("/").at(-2)!);
  assertArticleMetadata(legacy, sources[0]!.title, sources[0]!.publishedAt);
  assert.match(
    legacy(".article-body").text(),
    /Shared organization and enterprise skills/,
  );

  const limits = articleIn(site, sources[1]!.path.split("/").at(-2)!);
  const limitsBody = limits(".article-body");
  assertArticleMetadata(limits, sources[1]!.title, sources[1]!.publishedAt);
  assert.deepEqual(
    limitsBody
      .find("table tr")
      .toArray()
      .map((row) =>
        limits(row)
          .children("th,td")
          .toArray()
          .map((cell) => limits(cell).text()),
      ),
    [
      ["Capability", "Soft limit", "Hard limit"],
      ["Users per organization", "25,000", "50,000"],
      ["Teams per organization", "25,000", "50,000"],
      [
        "Organizations per enterprise (GitHub Enterprise Cloud)",
        "500",
        "1,000",
      ],
      ["Users per enterprise (GitHub Enterprise Cloud)", "50,000", "100,000"],
    ],
  );
  assert.equal(limitsBody.find("img").length, 3);
  assert.equal(limitsBody.find("img[alt='']").length, 0);
  assert.ok(
    limitsBody.text().includes("For more information, see the documentation"),
  );

  const timeline = articleIn(site, sources[2]!.path.split("/").at(-2)!);
  const timelineBody = timeline(".article-body");
  assertArticleMetadata(timeline, sources[2]!.title, sources[2]!.publishedAt);
  assert.deepEqual(
    timelineBody
      .find("h2")
      .toArray()
      .map((heading) => timeline(heading).text()),
    [
      "Focus on what matters",
      "Find related work in one place",
      "Dig deeper with Activity",
      "Try the new issue timeline",
      "Let us know what you think",
    ],
  );
  assert.equal(timelineBody.find("ul li").length, 4);
  assert.equal(timelineBody.find("img").length, 2);
  assert.equal(
    timelineBody.find("img").first().attr("src"),
    "https://blog.github.com/media/changelog/focused-issue-timeline-in-public-preview/header_image.png",
  );
  assert.equal(
    timelineBody.find("img").first().attr("alt"),
    "[Issue timeline events against a green grid background",
  );
  assert.equal(timelineBody.find("video").length, 2);
  assert.ok(timelineBody.text().includes("Share your feedback"));
  for (const link of timelineBody.find("a[href^='#']").toArray()) {
    const target = timeline(link).attr("href")!.slice(1);
    assert.equal(timelineBody.find(`[id='${target}']`).length, 1);
  }
});

test("an unusable saved page fails offline Render without promoting partial publication", async (t) => {
  const f = new DirectoryFixture(t);
  const { manifest, captured } = seedArchive(f, [0]);
  const unsupported = Buffer.from(
    "<main><h1>Unsupported page</h1><nav>Site navigation</nav><p>Chrome only.</p></main>",
  );
  const source = "https://blog.github.com/changelog/unsupported-layout/";
  const expanded = updateCapture(manifest, source, {
    snapshot_sha256: sha256(unsupported),
    observed_at: "2026-12-04T00:00:01.000Z",
    discovery_title: "Unsupported page",
    discovery_published_at: null,
  });
  const invalid = Object.values(expanded.articles).find(
    (article) => article.source_url === source,
  )!;
  writeFileSync(
    join(f.archive, `snapshots/${invalid.article_id}.html`),
    unsupported,
  );
  writeFileSync(join(f.archive, "metadata.json"), serializeManifest(expanded));
  f.persist("Saved unusable evidence");
  const metadataBefore = readFileSync(join(f.archive, "metadata.json"));
  const statusBefore = f.git("status", "--porcelain");

  const failed = await f.cli("render");
  assert.equal(failed.code, 1);
  assert.match(
    failed.stderr,
    /Unsupported editorial layout: no recognized article body/,
  );
  assert.deepEqual(
    readFileSync(join(f.archive, "metadata.json")),
    metadataBefore,
  );
  assert.equal(f.git("status", "--porcelain"), statusBefore);
  for (const article of Object.values(expanded.articles)) {
    assert.equal(
      existsSync(join(f.archive, `posts/${article.article_id}.md`)),
      false,
    );
    const original = captured.get(article.article_id);
    if (original)
      assert.deepEqual(
        readFileSync(join(f.archive, `snapshots/${article.article_id}.html`)),
        original,
      );
  }
  assert.deepEqual(
    readFileSync(join(f.archive, `snapshots/${invalid.article_id}.html`)),
    unsupported,
  );
});
