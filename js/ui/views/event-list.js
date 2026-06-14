// js/ui/views/event-list.js — List view with filters (US1)
import * as EventStore from '../../data/event-store.js';
import { createFilterPanel } from '../components/filter-panel.js';
import { createEventCard } from '../components/event-card.js';

const SORT_ORDER_KEY = 'grauSortOrder';
const FILTER_COLLAPSED_KEY = 'filterPanelCollapsed';

function getSortOrder() {
    return localStorage.getItem(SORT_ORDER_KEY) || 'asc';
}

function setSortOrder(order) {
    localStorage.setItem(SORT_ORDER_KEY, order);
}

function isFilterCollapsed() {
    return localStorage.getItem(FILTER_COLLAPSED_KEY) === 'true';
}

function setFilterCollapsed(collapsed) {
    localStorage.setItem(FILTER_COLLAPSED_KEY, String(collapsed));
}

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

    // Filter panel with collapsible wrapper
    const { element: filterEl, getFilters } = await createFilterPanel({
        onChange: () => loadEvents(getFilters())
    });

    const filterWrapper = document.createElement('div');
    filterWrapper.className = `filter-panel-wrapper${isFilterCollapsed() ? ' filter-panel-wrapper--collapsed' : ''}`;

    const filterToggle = document.createElement('button');
    filterToggle.className = 'filter-panel-toggle';
    filterToggle.innerHTML = `<span class="filter-panel-toggle__icon">▼</span> Filtros`;
    filterToggle.addEventListener('click', () => {
        const collapsed = filterWrapper.classList.toggle('filter-panel-wrapper--collapsed');
        setFilterCollapsed(collapsed);
    });

    filterWrapper.appendChild(filterToggle);
    filterWrapper.appendChild(filterEl);
    container.appendChild(filterWrapper);

    // Sort controls
    let sortOrder = getSortOrder();
    const sortControls = document.createElement('div');
    sortControls.className = 'sort-controls';
    sortControls.innerHTML = `
    <span class="sort-controls__label">Ordenar Grau:</span>
    <button class="sort-controls__btn" id="sort-grau-btn">
      ${sortOrder === 'asc' ? '↑ Crescente' : '↓ Decrescente'}
    </button>
  `;
    sortControls.querySelector('#sort-grau-btn').addEventListener('click', () => {
        sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
        setSortOrder(sortOrder);
        sortControls.querySelector('#sort-grau-btn').innerHTML =
            sortOrder === 'asc' ? '↑ Crescente' : '↓ Decrescente';
        loadEvents(getFilters());
    });
    container.appendChild(sortControls);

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
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state__icon">🏴‍☠️</div>
          <h3 class="empty-state__title">Nenhum evento encontrado</h3>
          <p class="empty-state__description">Tente ajustar os filtros ou criar um novo evento.</p>
        </div>
      `;
            countEl.textContent = '0 eventos';
            return;
        }

        countEl.textContent = `${events.length} evento${events.length !== 1 ? 's' : ''}`;

        // Group by Grau
        const groups = new Map();
        events.forEach(evento => {
            const key = evento.grau;
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(evento);
        });

        // Sort groups by Grau (asc or desc)
        const sortedKeys = [...groups.keys()].sort((a, b) =>
            sortOrder === 'asc' ? a - b : b - a
        );

        // Sort events within each group alphabetically by nome
        for (const [, groupEvents] of groups) {
            groupEvents.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
        }

        sortedKeys.forEach(grau => {
            const groupEvents = groups.get(grau);
            const groupEl = document.createElement('div');
            groupEl.className = 'event-group';

            const groupHeader = document.createElement('div');
            groupHeader.className = 'event-group__header';
            groupHeader.innerHTML = `
          <span class="event-group__toggle">▼</span>
          <span class="event-group__title">Grau ${grau}</span>
          <span class="event-group__count">${groupEvents.length} evento${groupEvents.length !== 1 ? 's' : ''}</span>
        `;

            groupHeader.addEventListener('click', () => {
                groupEl.classList.toggle('event-group--collapsed');
            });

            const groupItems = document.createElement('div');
            groupItems.className = 'event-group__items';

            groupEvents.forEach(evento => {
                const card = createEventCard(evento, { onRefresh: () => loadEvents() });
                groupItems.appendChild(card);
            });

            groupEl.appendChild(groupHeader);
            groupEl.appendChild(groupItems);
            list.appendChild(groupEl);
        });
    }

    await loadEvents();
}
