// js/ui/views/event-form.js — Create/edit event form (US2, US3)
import * as EventStore from '../../data/event-store.js';
import { validate } from '../../data/event-validator.js';
import { navigate } from '../router.js';
import { showToast } from '../components/toast.js';

/**
 * Render event form in create or edit mode.
 * @param {Object} [params] - { id } for edit mode, empty for create
 */
export async function renderEventForm(params = {}) {
    const main = document.getElementById('app-main');
    const isEdit = !!params.id;
    let evento = null;

    if (isEdit) {
        evento = await EventStore.getById(Number(params.id));
        if (!evento) {
            main.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">🔍</div>
          <h3 class="empty-state__title">Evento não encontrado</h3>
          <a href="#/eventos" class="btn btn--primary" style="margin-top: var(--space-4);">Voltar à lista</a>
        </div>
      `;
            return;
        }
    }

    const categories = await EventStore.getCategories();

    main.innerHTML = `
    <div class="event-form">
      <h2 class="event-form__title">${isEdit ? 'Editar Evento' : 'Novo Evento'}</h2>

      <form id="event-form-el" novalidate>
        <div class="event-form__fields">

          <div class="event-form__row">
            <div class="form-group">
              <label class="form-label" for="field-grau">Grau (1–12)</label>
              <input type="number" id="field-grau" class="form-input"
                     min="1" max="12" value="${isEdit ? evento.grau : ''}"
                     required>
              <span class="form-error" id="error-grau"></span>
            </div>

            <div class="form-group">
              <label class="form-label" for="field-tipo">Tipo</label>
              <select id="field-tipo" class="form-select" required>
                <option value="">Selecione…</option>
                <option value="Sorte" ${isEdit && evento.tipo === 'Sorte' ? 'selected' : ''}>Sorte</option>
                <option value="Revés" ${isEdit && evento.tipo === 'Revés' ? 'selected' : ''}>Revés</option>
              </select>
              <span class="form-error" id="error-tipo"></span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="field-nome">Nome do Evento</label>
            <input type="text" id="field-nome" class="form-input"
                   value="${isEdit ? escapeAttr(evento.nome) : ''}" required>
            <span class="form-error" id="error-nome"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="field-categoria">Categoria</label>
            <div class="creatable-select" id="categoria-select">
              <input type="text" id="field-categoria" class="form-input creatable-select__input"
                     value="${isEdit ? escapeAttr(evento.categoria) : ''}"
                     placeholder="Selecione ou crie uma categoria…"
                     autocomplete="off" required>
              <div class="creatable-select__dropdown" id="categoria-dropdown" style="display: none;"></div>
            </div>
            <span class="form-error" id="error-categoria"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="field-descricao">Descrição</label>
            <textarea id="field-descricao" class="form-textarea" required>${isEdit ? escapeHtml(evento.descricao) : ''}</textarea>
            <span class="form-error" id="error-descricao"></span>
          </div>

        </div>

        <div class="form-actions">
          <a href="${isEdit ? `#/eventos/${evento.id}` : '#/eventos'}" class="btn btn--secondary">Cancelar</a>
          <button type="submit" class="btn btn--primary">${isEdit ? 'Salvar Alterações' : 'Criar Evento'}</button>
        </div>
      </form>
    </div>
  `;

    // Creatable select for Categoria
    setupCreatableSelect(categories);

    // Form submission
    document.getElementById('event-form-el').addEventListener('submit', async (e) => {
        e.preventDefault();
        clearErrors();

        const data = {
            grau: parseInt(document.getElementById('field-grau').value, 10),
            tipo: document.getElementById('field-tipo').value,
            nome: document.getElementById('field-nome').value,
            categoria: document.getElementById('field-categoria').value,
            descricao: document.getElementById('field-descricao').value
        };

        const result = validate(data);
        if (!result.valid) {
            result.errors.forEach(err => showFieldError(err.field, err.message));
            return;
        }

        try {
            if (isEdit) {
                await EventStore.update(evento.id, data);
                showToast('Evento atualizado com sucesso', 'success');
                navigate(`#/eventos/${evento.id}`);
            } else {
                const newId = await EventStore.create(data);
                showToast('Evento criado com sucesso', 'success');
                navigate(`#/eventos/${newId}`);
            }
        } catch (err) {
            if (err.errors) {
                err.errors.forEach(e => showFieldError(e.field, e.message));
            } else {
                showToast(err.message || 'Erro ao salvar evento', 'error');
            }
        }
    });
}

function setupCreatableSelect(categories) {
    const input = document.getElementById('field-categoria');
    const dropdown = document.getElementById('categoria-dropdown');
    if (!input || !dropdown) return;

    function renderOptions(filter = '') {
        const search = filter.toLowerCase();
        const matches = categories.filter(c => c.toLowerCase().includes(search));

        let html = matches.map(c =>
            `<div class="creatable-select__option" data-value="${escapeAttr(c)}">${escapeHtml(c)}</div>`
        ).join('');

        if (filter && !categories.some(c => c.toLowerCase() === search)) {
            html += `<div class="creatable-select__option creatable-select__option--create" data-value="${escapeAttr(filter)}">
        Criar "${escapeHtml(filter)}"
      </div>`;
        }

        dropdown.innerHTML = html;
        dropdown.style.display = html ? 'block' : 'none';

        dropdown.querySelectorAll('.creatable-select__option').forEach(opt => {
            opt.addEventListener('mousedown', (e) => {
                e.preventDefault();
                input.value = opt.dataset.value;
                dropdown.style.display = 'none';
            });
        });
    }

    input.addEventListener('focus', () => renderOptions(input.value));
    input.addEventListener('input', () => renderOptions(input.value));
    input.addEventListener('blur', () => {
        setTimeout(() => { dropdown.style.display = 'none'; }, 150);
    });
}

function showFieldError(field, message) {
    const errorEl = document.getElementById(`error-${field}`);
    const inputEl = document.getElementById(`field-${field}`);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) inputEl.classList.add('form-input--error', 'form-select--error', 'form-textarea--error');
}

function clearErrors() {
    document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    document.querySelectorAll('.form-input--error, .form-select--error, .form-textarea--error').forEach(el => {
        el.classList.remove('form-input--error', 'form-select--error', 'form-textarea--error');
    });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function escapeAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}
