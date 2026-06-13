// js/ui/components/filter-panel.js — Filter controls component
import * as EventStore from '../../data/event-store.js';

/**
 * Create the filter panel DOM element.
 * @param {Object} options
 * @param {Function} options.onChange - Called with current filter values when any filter changes
 * @returns {{ element: HTMLElement, getFilters: Function }}
 */
export async function createFilterPanel({ onChange }) {
    const categories = await EventStore.getCategories();

    const panel = document.createElement('div');
    panel.className = 'filter-panel';

    panel.innerHTML = `
    <!-- Grau Range -->
    <div class="filter-group">
      <label class="filter-group__label">Grau</label>
      <div class="filter-range">
        <input type="number" class="form-input filter-range__input" id="filter-grau-min"
               min="1" max="12" value="1" aria-label="Grau mínimo">
        <span class="filter-range__sep">—</span>
        <input type="number" class="form-input filter-range__input" id="filter-grau-max"
               min="1" max="12" value="12" aria-label="Grau máximo">
      </div>
    </div>

    <!-- Tipo -->
    <div class="filter-group">
      <label class="filter-group__label">Tipo</label>
      <div>
        <label class="filter-radio">
          <input type="radio" name="filter-tipo" value="" checked> Todos
        </label>
        <label class="filter-radio">
          <input type="radio" name="filter-tipo" value="Sorte"> Sorte
        </label>
        <label class="filter-radio">
          <input type="radio" name="filter-tipo" value="Revés"> Revés
        </label>
      </div>
    </div>

    <!-- Categorias -->
    <div class="filter-group">
      <label class="filter-group__label">Categorias</label>
      <div class="filter-checkboxes" id="filter-categorias">
        ${categories.map(cat => `
          <label class="filter-checkbox">
            <input type="checkbox" value="${escapeAttr(cat)}" checked> ${escapeHtml(cat)}
          </label>
        `).join('')}
      </div>
    </div>

    <!-- Text Search -->
    <div class="filter-group filter-search">
      <label class="filter-group__label">Buscar</label>
      <input type="search" class="form-input" id="filter-texto"
             placeholder="Buscar em nome e descrição…" aria-label="Buscar eventos">
    </div>

    <!-- Show Inactive Toggle -->
    <div class="filter-group">
      <label class="filter-group__label">Visibilidade</label>
      <label class="filter-checkbox">
        <input type="checkbox" id="filter-show-inactive"> Mostrar inativos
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

        return {
            grauMin,
            grauMax,
            tipo: tipo || null,
            categorias: allCatsChecked ? [] : checkedCats,
            texto,
            ativo: showInactive ? null : true
        };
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
