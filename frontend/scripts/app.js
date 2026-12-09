/**
 * app.js — SemPilot application initialisation
 *
 * Responsibilities (Task 4 scope only):
 *  1. Wait for the pywebview bridge to become available.
 *  2. Detect and apply the system/user theme on load.
 *  3. Listen for OS-level theme changes and re-apply.
 *  4. Stub out navigate(view) for future use.
 *  5. Log "SemPilot UI initialised" once ready.
 *
 * Navigation routing is NOT implemented here — that belongs to a future task.
 */

'use strict';

// ── Theme management ───────────────────────────────────────────────────────

/**
 * Valid theme preferences stored in the app.
 * 'system' means "follow the OS preference" (the default).
 * @type {'system'|'light'|'dark'}
 */
let currentThemePreference = 'system';

/**
 * Apply the given theme preference to the <html> element.
 *
 * - 'system' removes the data-theme attribute so the CSS media query takes over.
 * - 'light' or 'dark' sets data-theme to force a specific appearance.
 *
 * @param {'system'|'light'|'dark'} preference
 */
function applyTheme(preference) {
  const root = document.documentElement;

  if (preference === 'system') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', preference);
  }

  currentThemePreference = preference;
}

/**
 * Read the saved appearance preference and apply it.
 *
 * In Task 4 there is no database yet, so we always start with the system
 * default.  Future tasks will read the preference from SQLite via the bridge.
 */
function initTheme() {
  // Default: follow OS preference
  applyTheme('system');

  // Listen for OS-level dark/light changes so the UI updates without reload.
  // This only fires when the user has not manually overridden the theme
  // (because a data-theme attribute on <html> takes priority in CSS).
  const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');

  darkModeQuery.addEventListener('change', function () {
    // Only react when we are in system mode — manual overrides stay fixed.
    if (currentThemePreference === 'system') {
      // Removing the attribute is enough; the CSS media query re-applies.
      document.documentElement.removeAttribute('data-theme');
    }
  });
}


// ── Navigation stub ────────────────────────────────────────────────────────

/**
 * Stub navigation function.
 *
 * Future tasks will implement view routing by showing/hiding view sections
 * and updating the active nav item in the sidebar.
 *
 * @param {string} view - The identifier of the view to navigate to
 *                        (e.g. 'dashboard', 'settings').
 */
function navigate(view) {
  // TODO (Task 5+): implement view routing
  console.log('[SemPilot] navigate called with view:', view);
}


// ── Sidebar nav: active state ──────────────────────────────────────────────

/**
 * Set the active nav item by view name.
 * Finds all .nav-item__link elements and toggles the is-active class.
 *
 * @param {string} view - Matches the data-view attribute on each nav link.
 */
function setActiveNavItem(view) {
  document.querySelectorAll('.nav-item__link').forEach(function (link) {
    if (link.dataset.view === view) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    }
  });
}


// ── Application ready ──────────────────────────────────────────────────────

/**
 * Called once the pywebview bridge is confirmed available.
 * Removes the loading state so the full UI becomes visible.
 */
function onAppReady() {
  const app = document.getElementById('app');
  if (app) {
    app.classList.remove('is-loading');
  }

  // Activate the default view (dashboard)
  setActiveNavItem('dashboard');

  console.log('SemPilot UI initialised');
}


// ── Bridge detection ───────────────────────────────────────────────────────

/**
 * Wait for the pywebview bridge then call onAppReady().
 *
 * pywebview fires the 'pywebviewready' event once the js_api object is
 * injected into the page.  In some builds the bridge may already be
 * available synchronously; we handle both cases.
 */
function waitForBridge() {
  if (window.pywebview && window.pywebview.api) {
    // Bridge already available (some pywebview configurations inject it
    // before the DOMContentLoaded event completes).
    onAppReady();
  } else {
    window.addEventListener('pywebviewready', onAppReady);
  }
}


// ── Entry point ────────────────────────────────────────────────────────────

/**
 * Runs when the DOM is fully parsed.
 *
 * Order matters:
 *  1. Apply theme first so there is no flash of unstyled content.
 *  2. Then wait for the bridge so heavy operations don't block the first paint.
 */
document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  waitForBridge();
});
