/**
 * Builds a clean, shareable deep-link URL for any Reading Passage, Full Reading Mock,
 * Speaking Mock Test, or section tab.
 */
export function buildShareUrl(params: {
  test?: string;
  mock?: string;
  listening?: string;
  listeningPart?: number;
  listeningExercise?: string;
  speaking?: string;
  tab?: string;
}): string {
  const url = new URL(window.location.origin + window.location.pathname);
  if (params.test) {
    url.searchParams.set('test', params.test);
  } else if (params.mock) {
    url.searchParams.set('mock', params.mock);
  } else if (params.listening) {
    url.searchParams.set('listening', params.listening);
  } else if (params.listeningExercise) {
    url.searchParams.set('tab', 'listening');
    url.searchParams.set('part', String(params.listeningPart ?? 1));
    url.searchParams.set('exercise', params.listeningExercise);
  } else if (params.listeningPart) {
    url.searchParams.set('tab', 'listening');
    url.searchParams.set('part', String(params.listeningPart));
  } else if (params.speaking) {
    url.searchParams.set('speaking', params.speaking);
  } else if (params.tab && params.tab !== 'home') {
    url.searchParams.set('tab', params.tab);
  }
  return url.toString();
}

/**
 * Updates the browser URL bar without reloading the page.
 */
export function syncBrowserUrl(
  params: {
    test?: string;
    mock?: string;
    listening?: string;
    listeningPart?: number;
    listeningExercise?: string;
    speaking?: string;
    tab?: string;
  },
  replace = false
): void {
  try {
    const nextUrl = buildShareUrl(params);
    if (window.location.href !== nextUrl) {
      if (replace) {
        window.history.replaceState(params, '', nextUrl);
      } else {
        window.history.pushState(params, '', nextUrl);
      }
    }
  } catch {
    // Ignore history API restrictions in sandboxed environments
  }
}

/**
 * Copies a shareable URL to the user's clipboard with an iframe-safe fallback.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to textarea fallback inside iframes
  }

  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    textArea.style.top = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textArea);
    return ok;
  } catch {
    return false;
  }
}
