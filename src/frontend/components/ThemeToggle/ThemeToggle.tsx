// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { useCallback, useEffect, useState } from 'react';
import { CypressFields } from '../../utils/Cypress';
import * as S from './ThemeToggle.styled';

type Mode = 'light' | 'dark';

const STORAGE_KEY = 'theme';

const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
  </svg>
);

const ThemeToggle = () => {
  // The server always renders light; the saved preference is read after mount to avoid a hydration mismatch.
  const [mode, setMode] = useState<Mode>('light');

  useEffect(() => {
    if (document.documentElement.getAttribute('data-theme') === 'dark') setMode('dark');
  }, []);

  const toggle = useCallback(() => {
    const next: Mode = mode === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private browsing can block storage; the toggle still works for this page view.
    }
    setMode(next);
  }, [mode]);

  const label = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <S.ThemeToggle type="button" onClick={toggle} aria-label={label} title={label} data-cy={CypressFields.ThemeToggle}>
      {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
    </S.ThemeToggle>
  );
};

export default ThemeToggle;
