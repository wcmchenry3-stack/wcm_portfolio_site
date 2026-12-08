import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './test/i18nTestInstance.js';
import { AppRoutes } from './App.jsx';

function renderAt(path) {
  return render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </I18nextProvider>
  );
}

describe('AppRoutes — resume feature flag', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('renders the resume page at /resume by default', async () => {
    renderAt('/resume');
    expect(
      await screen.findByRole('heading', { level: 1, name: /resume/i })
    ).toBeInTheDocument();
  });

  it('renders NotFound at /resume when VITE_ENABLE_RESUME=false', async () => {
    vi.stubEnv('VITE_ENABLE_RESUME', 'false');
    renderAt('/resume');
    expect(
      await screen.findByRole('heading', { level: 1, name: /not found/i })
    ).toBeInTheDocument();
  });
});
