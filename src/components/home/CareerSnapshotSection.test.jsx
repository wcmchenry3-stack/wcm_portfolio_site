import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../../test/i18nTestInstance.js';
import { experience } from '../../data/experience.js';
import { CareerSnapshotSection } from './CareerSnapshotSection.jsx';

function renderCareer() {
  return render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <CareerSnapshotSection />
      </MemoryRouter>
    </I18nextProvider>
  );
}

describe('CareerSnapshotSection', () => {
  it('uses the standardized 13+ years heading', () => {
    renderCareer();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /13\+ years in product, 6 managing product managers/i,
      })
    ).toBeInTheDocument();
  });

  it('lists every employer with a year range, newest first', () => {
    renderCareer();
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(experience.length);
    expect(items[0]).toHaveTextContent('eXp Realty');
    expect(items[0]).toHaveTextContent('2024 – Present');
    // Multi-role employers span their earliest start to latest end.
    const omnitracs = items.find((li) => li.textContent.includes('Omnitracs'));
    expect(omnitracs).toHaveTextContent('2015 – 2020');
  });

  it('adds a scope line to management roles only', () => {
    renderCareer();
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('Manage 4 PMs');
    expect(
      items.find((li) => li.textContent.includes('Virbela'))
    ).toHaveTextContent('Managed 3 PMs');
    expect(
      items.find((li) => li.textContent.includes('project44'))
    ).not.toHaveTextContent(/PMs ·/);
  });

  it('CTA links to the full resume', () => {
    renderCareer();
    expect(screen.getByRole('link', { name: /full resume/i })).toHaveAttribute(
      'href',
      '/resume'
    );
  });

  describe('resume feature flag', () => {
    afterEach(() => {
      vi.unstubAllEnvs();
    });

    it('hides the resume link when VITE_ENABLE_RESUME=false', () => {
      vi.stubEnv('VITE_ENABLE_RESUME', 'false');
      renderCareer();
      expect(
        screen.queryByRole('link', { name: /full resume/i })
      ).not.toBeInTheDocument();
    });
  });
});
