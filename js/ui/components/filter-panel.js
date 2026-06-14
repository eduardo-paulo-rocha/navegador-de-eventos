// js/ui/components/filter-panel.js — Filter controls component
import * as EventStore from '../../data/event-store.js';

const FILTER_STORAGE_KEY = 'eventFilters';

/**
 * Save current filters to sessionStorage.
 */
function saveFilters(filters) {
    sessionStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filters));
}

/**
 * Load saved filters from sessionStorage.
 * @returns {Object|null}
 */
function loadSavedFilters() {
    const stored = sessionStorage.getItem(FILTER_STORAGE_KEY);
    if (!stored) return null;
    try {
        return JSON.parse(stored);
    } catch {
        return null;
    }
}

/**
 * Create the filter panel DOM element.
 * @param {Object} options
 * @param {Function} options.onChange - Called with current filter values when any filter changes
 * @returns {{ element: HTMLElement, getFilters: Function }}
 */
export async function createFilterPanel({ onChange }) {
    const categories = await EventStore.getCategories();
    const saved = loadSavedFilters();

    const panel = document.createElement('div');
    panel.className = 'filter-panel';

    const savedTipo = saved?.tipo || '';
    const savedGrauMin = saved?.grauMin ?? 1;
    const savedGrauMax = saved?.grauMax ?? 12;
    const savedTexto = saved?.texto || '';
    const savedShowInactive = saved?.ativo === null;
    // If saved categorias is empty array, all are checked; otherwise only the saved ones
    const savedCategorias = saved?.categorias || [];
    const allCatsChecked = savedCategorias.length === 0;

    panel.innerHTML = `
    <!-- Grau Range -->
    <div class="filter-group">
      <label class="filter-group__label">Grau</label>
      <div class="filter-range">
        <input type="number" class="form-input filter-range__input" id="filter-grau-min"
               min="1" max="12" value="${savedGrauMin}" aria-label="Grau mínimo">
        <span class="filter-range__sep">—</span>
        <input type="number" class="form-input filter-range__input" id="filter-grau-max"
               min="1" max="12" value="${savedGrauMax}" aria-label="Grau máximo">
      </div>
    </div>

    <!-- Tipo -->
    <div class="filter-group">
      <label class="filter-group__label">Tipo</label>
      <div>
        <label class="filter-radio">
          <input type="radio" name="filter-tipo" value="" ${savedTipo === '' ? 'checked' : ''}> Todos
        </label>
        <label class="filter-radio">
          <input type="radio" name="filter-tipo" value="Sorte" ${savedTipo === 'Sorte' ? 'checked' : ''}> Sorte
        </label>
        <label class="filter-radio">
          <input type="radio" name="filter-tipo" value="Revés" ${savedTipo === 'Revés' ? 'checked' : ''}> Revés
        </label>
      </div>
    </div>

    <!-- Categorias -->
    <div class="filter-group">
      <label class="filter-group__label">Categorias</label>
      <div class="filter-checkboxes" id="filter-categorias">
        ${categories.map(cat => {
        const isChecked = allCatsChecked || savedCategorias.includes(cat);
        return `
          <label class="filter-checkbox">
            <input type="checkbox" value="${escapeAttr(cat)}" ${isChecked ? 'checked' : ''}> ${escapeHtml(cat)}
          </label>
        `;
    }).join('')}
      </div>
    </div>

    <!-- Text Search -->
    <div class="filter-group filter-search">
      <label class="filter-group__label">Buscar</label>
      <input type="search" class="form-input" id="filter-texto"
             placeholder="Buscar em nome e descrição…" aria-label="Buscar eventos" value="${escapeAttr(savedTexto)}">
    </div>

    <!-- Show Inactive Toggle -->
    <div class="filter-group">
      <label class="filter-group__label">Visibilidade</label>
      <label class="filter-checkbox">
        <input type="checkbox" id="filter-show-inactive" ${savedShowInactive ? 'checked' : ''}> Mostrar inativos
      </label>
    </div>
  `;

    function getFilters() {
        const grauMin = parseInt(panel.querySelector('#filter-grau-min').value, 10) || 1;
        const grauMax = parseInt(panel.querySelector('#filter-grau-max').value, 10) || 12;
        const tipoRadio = panel.querySelector('input[name="filter-tipo"]:checked');
        const tipo = tipoRadio?.value || null;
        const checkedCats = [...panel.querySelectorAll('#filter-categorias input:checked')].map(cb => cb.value);
        const allCatsChecked = checkedCats.length === categories.length;
        const texto = panel.querySelector('#filter-texto').value.trim();
        const showInactive = panel.querySelector('#filter-show-inactive').checked;

        const filters = {
            grauMin,
            grauMax,
            tipo: tipo || null,
            categorias: allCatsChecked ? [] : checkedCats,
            texto,
            ativo: showInactive ? null : true
        };

        saveFilters(filters);
        return filters;
    }

    // Attach change listeners
    panel.addEventListener('input', () => onChange(getFilters()));
    panel.addEventListener('change', () => onChange(getFilters()));

    return { element: panel, getFilters };
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function escapeAttr(str) {
    return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}
