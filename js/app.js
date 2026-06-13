// js/app.js — Entry point: SW registration, EventStore init, router start
import * as EventStore from './data/event-store.js';
import { route, initRouter } from './ui/router.js';
import { renderEventList } from './ui/views/event-list.js';
import { renderEventDetail } from './ui/views/event-detail.js';
import { renderEventForm } from './ui/views/event-form.js';
import { renderSettings } from './ui/views/settings.js';
import { showToast } from './ui/components/toast.js';

async function main() {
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
