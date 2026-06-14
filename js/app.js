// js/app.js — Entry point: SW registration, EventStore init, router start
import * as EventStore from './data/event-store.js';
import { route, initRouter } from './ui/router.js';
import { renderEventList } from './ui/views/event-list.js';
import { renderEventDetail } from './ui/views/event-detail.js';
import { renderEventForm } from './ui/views/event-form.js';
import { renderSettings } from './ui/views/settings.js';
import { showToast } from './ui/components/toast.js';

const THEME_KEY = 'appTheme';

function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const theme = saved || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = theme === 'dark' ? '🌙' : '☀️';
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeIcon(next);
}

async function main() {
    // 0. Initialize theme
    initTheme();

    // Theme toggle button
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // 1. Register Service Worker
    if ('serviceWorker' in navigator) {
        try {
            await navigator.serviceWorker.register('sw.js');
        } catch (err) {
            console.warn('Service Worker registration failed:', err);
        }
    }

    // 2. Initialize EventStore (triggers seed on first run)
    try {
        await EventStore.init();
    } catch (err) {
        console.error('Failed to initialize database:', err);
        showToast('Erro ao inicializar banco de dados', 'error');
    }

    // 3. Register routes
    route('/', async () => renderEventList());
    route('/eventos', async () => renderEventList());
    route('/eventos/novo', async () => renderEventForm());
    route('/eventos/:id', async (params) => renderEventDetail(params));
    route('/eventos/:id/editar', async (params) => renderEventForm(params));
    route('/configuracoes', async () => renderSettings());

    // 4. Hide loading, start router
    const loading = document.getElementById('app-loading');
    if (loading) loading.style.display = 'none';

    initRouter();
}

main();
