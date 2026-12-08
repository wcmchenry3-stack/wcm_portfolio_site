/**
 * Build-time support for the `VITE_ENABLE_RESUME` flag (#263). The
 * sitemap and llms.txt live in `public/` and are copied verbatim, so
 * when the resume is off this plugin strips `/resume` from the copies
 * in `dist/`. The source files stay unchanged.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

/** True unless the value is exactly `'false'` (mirrors `resumeEnabled`). */
export function isResumeEnabled(value) {
  return value !== 'false';
}

/** Removes the `<url>` entry whose `<loc>` is the resume page. */
export function stripResumeFromSitemap(xml) {
  return xml.replace(
    /[ \t]*<url>\s*<loc>[^<]*\/resume<\/loc>[\s\S]*?<\/url>\r?\n?/g,
    ''
  );
}

/** Removes list items in llms.txt that link to the resume page. */
export function stripResumeFromLlms(text) {
  return text.replace(/^- \[[^\]]*\]\([^)]*\/resume\)[^\n]*\r?\n?/gm, '');
}

/**
 * Vite plugin: after a build with the resume off, rewrite the built
 * sitemap and llms.txt.
 *
 * @param {string | undefined} flagValue the `VITE_ENABLE_RESUME` value
 */
export function resumeFlagPlugin(flagValue) {
  let outDir = 'dist';
  return {
    name: 'resume-flag',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    async closeBundle() {
      if (isResumeEnabled(flagValue)) return;
      const files = [
        ['sitemap.xml', stripResumeFromSitemap],
        ['llms.txt', stripResumeFromLlms],
      ];
      for (const [name, strip] of files) {
        const path = join(outDir, name);
        const text = await readFile(path, 'utf8').catch(() => null);
        if (text !== null) await writeFile(path, strip(text));
      }
    },
  };
}
