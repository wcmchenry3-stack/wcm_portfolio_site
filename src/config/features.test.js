import { describe, it, expect, afterEach, vi } from 'vitest';
import { resumeEnabled, translationsEnabled } from './features.js';

describe('translationsEnabled', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('is off when the env var is unset', () => {
    expect(translationsEnabled()).toBe(false);
  });

  it('is on only for the exact string "true"', () => {
    vi.stubEnv('VITE_ENABLE_TRANSLATIONS', 'true');
    expect(translationsEnabled()).toBe(true);
    vi.stubEnv('VITE_ENABLE_TRANSLATIONS', '1');
    expect(translationsEnabled()).toBe(false);
  });
});

describe('resumeEnabled', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('is on when the env var is unset', () => {
    expect(resumeEnabled()).toBe(true);
  });

  it('is off only for the exact string "false"', () => {
    vi.stubEnv('VITE_ENABLE_RESUME', 'false');
    expect(resumeEnabled()).toBe(false);
    vi.stubEnv('VITE_ENABLE_RESUME', 'true');
    expect(resumeEnabled()).toBe(true);
    vi.stubEnv('VITE_ENABLE_RESUME', '0');
    expect(resumeEnabled()).toBe(true);
  });
});
