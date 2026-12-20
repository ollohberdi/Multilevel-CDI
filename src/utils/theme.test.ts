import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidTheme,
  resolveInitialTheme,
  toggleTheme,
  THEME_STORAGE_KEY,
} from './theme.ts';

describe('theme utilities', () => {
  it('uses a stable storage key', () => {
    assert.equal(THEME_STORAGE_KEY, 'multilevel_theme');
  });

  it('validates supported theme modes strictly', () => {
    assert.equal(isValidTheme('light'), true);
    assert.equal(isValidTheme('dark'), true);
    assert.equal(isValidTheme('system'), false);
    assert.equal(isValidTheme(''), false);
    assert.equal(isValidTheme(null), false);
    assert.equal(isValidTheme(undefined), false);
  });

  it('prefers explicit stored preference over system preference', () => {
    assert.equal(
      resolveInitialTheme({ storedTheme: 'dark', prefersDark: false }),
      'dark'
    );
    assert.equal(
      resolveInitialTheme({ storedTheme: 'light', prefersDark: true }),
      'light'
    );
  });

  it('falls back to system preference when storage is empty or invalid', () => {
    assert.equal(
      resolveInitialTheme({ storedTheme: null, prefersDark: true }),
      'dark'
    );
    assert.equal(
      resolveInitialTheme({ storedTheme: null, prefersDark: false }),
      'light'
    );
    assert.equal(
      resolveInitialTheme({ storedTheme: 'sepia', prefersDark: true }),
      'dark'
    );
    assert.equal(resolveInitialTheme({}), 'light');
  });

  it('toggles between light and dark deterministically', () => {
    assert.equal(toggleTheme('light'), 'dark');
    assert.equal(toggleTheme('dark'), 'light');
  });
});
