// js/ui/router.js — Hash-based SPA router

const routes = {};
let currentCleanup = null;

/**
 * Register a route handler.
 * @param {string} path - Route pattern (e.g., '/eventos', '/eventos/:id')
 * @param {Function} handler - async function(params) that renders the view and optionally returns a cleanup function
 */
export function route(path, handler) {
    routes[path] = handler;
}

/**
 * Navigate to a hash route programmatically.
 * @param {string} hash - e.g., '#/eventos' or '#/eventos/5'
 * @param {{ force?: boolean }} options - force: re-render even if hash unchanged
 */
export function navigate(hash, { force = false } = {}) {
    if (force && window.location.hash === hash) {
        handleRoute();
    } else {
        window.location.hash = hash;
    }
}

/**
 * Match current hash to a registered route.
 */
function matchRoute(hash) {
    // Normalize: remove leading # and trailing /
    const path = hash.replace(/^#/, '').replace(/\/$/, '') || '/';

    // Try exact match first
    if (routes[path]) {
        return { handler: routes[path], params: {} };
    }

    // Try parameterized routes
    for (const pattern of Object.keys(routes)) {
        const paramNames = [];
        const regexStr = pattern.replace(/:([^/]+)/g, (_, name) => {
            paramNames.push(name);
            return '([^/]+)';
        });
        const regex = new RegExp(`^${regexStr}$`);
        const match = path.match(regex);
        if (match) {
            const params = {};
            paramNames.forEach((name, i) => {
                params[name] = decodeURIComponent(match[i + 1]);
            });
            return { handler: routes[pattern], params };
        }
    }

    return null;
}

/**
 * Handle route change — called on hashchange and initial load.
 */
async function handleRoute() {
    const hash = window.location.hash || '#/';
    const matched = matchRoute(hash);

    // Cleanup previous view
    if (currentCleanup) {
        currentCleanup();
        currentCleanup = null;
    }

    if (matched) {
        const cleanup = await matched.handler(matched.params);
        if (typeof cleanup === 'function') {
            currentCleanup = cleanup;
        }
    } else {
        // 404 — redirect to events list
        navigate('#/eventos');
    }

    // Update active nav link
    updateNavHighlight(hash);
}

/**
 * Update navigation link highlighting.
 */
function updateNavHighlight(hash) {
    const nav = document.getElementById('app-nav');
    if (!nav) return;

    const links = nav.querySelectorAll('.app-nav__link');
    links.forEach(link => {
        link.classList.remove('app-nav__link--active');
        const route = link.getAttribute('data-route');
        if (route && hash.includes(route)) {
            link.classList.add('app-nav__link--active');
        }
    });
}

/**
 * Initialize the router. Call once after all routes are registered.
 */
export function initRouter() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
}
