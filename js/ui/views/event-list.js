// js/ui/views/event-list.js — List view with filters (US1)
import * as EventStore from '../../data/event-store.js';
import { createFilterPanel } from '../components/filter-panel.js';
import { createEventCard } from '../components/event-card.js';

/**
 * Render the event list view into app-main.
 */
export async function renderEventList() {
    const main = document.getElementById('app-main');
    main.innerHTML = '';

    const container = document.createElement('div');

    // Header
    const header = document.createElement('div');
    header.className = 'event-list__header';
    header.innerHTML = `
    <h2 class="event-list__title">Eventos</h2>
    <div style="display: flex; align-items: center; gap: var(--space-3);">
      <span class="event-list__count" id="event-count"></span>
      <a href="#/eventos/novo" class="btn btn--primary">+ Novo Evento</a>
    </div>
  `;
    container.appendChild(header);

    // Filter panel
    const { element: filterEl, getFilters } = await createFilterPanel({
        onChange: () => loadEvents(getFilters())
    });
    container.appendChild(filterEl);

    // Event list container
    const listEl = document.createElement('div');
    listEl.className = 'event-list';
    listEl.id = 'event-list';
    container.appendChild(listEl);

    main.appendChild(container);

    // Load events with current filters
    async function loadEvents(filters) {
        const events = await EventStore.queryEvents(filters || getFilters());
        const list = document.getElementById('event-list');
        const countEl = document.getElementById('event-count');

        list.innerHTML = '';

        if (events.length === 0) {
            list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">🏴‍☠️</div>
          <h3 class="empty-state__title">Nenhum evento encontrado</h3>
          <p class="empty-state__description">Tente ajustar os filtros ou criar um novo evento.</p>
        </div>
      `;
            countEl.textContent = '0 eventos';
            return;
        }

        countEl.textContent = `${events.length} evento${events.length !== 1 ? 's' : ''}`;

        events.forEach(evento => {
            const card = createEventCard(evento, { onRefresh: () => loadEvents() });
            list.appendChild(card);
        });
    }

    await loadEvents();
}
