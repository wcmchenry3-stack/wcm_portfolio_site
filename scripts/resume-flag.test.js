import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  isResumeEnabled,
  stripResumeFromSitemap,
  stripResumeFromLlms,
} from './resume-flag.js';

const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const llms = readFileSync('public/llms.txt', 'utf8');

describe('resume flag build helpers', () => {
  it('treats only "false" as off', () => {
    expect(isResumeEnabled(undefined)).toBe(true);
    expect(isResumeEnabled('true')).toBe(true);
    expect(isResumeEnabled('false')).toBe(false);
  });

  it('removes only the /resume entry from the sitemap', () => {
    const out = stripResumeFromSitemap(sitemap);
    expect(out).not.toContain('/resume');
    expect(out).toContain('<loc>https://billmchenry.org/work</loc>');
    expect(out.match(/<url>/g).length).toBe(sitemap.match(/<url>/g).length - 1);
    expect(out.match(/<url>/g).length).toBe(out.match(/<\/url>/g).length);
  });

  it('removes only the Resume line from llms.txt', () => {
    const out = stripResumeFromLlms(llms);
    expect(out).not.toContain('/resume');
    expect(out).toContain('- [Work](https://billmchenry.org/work)');
    expect(out.split('\n').length).toBe(llms.split('\n').length - 1);
  });
});
