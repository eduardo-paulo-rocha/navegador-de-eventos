// js/ui/views/event-detail.js — Full event detail view (US3)
import * as EventStore from '../../data/event-store.js';
import { navigate } from '../router.js';
import { showToast } from '../components/toast.js';
import { showModal } from '../components/modal.js';

/**
 * Render event detail view.
 * @param {{ id: string }} params
 */
export async function renderEventDetail({ id }) {
    const main = document.getElementById('app-main');
    const evento = await EventStore.getById(Number(id));

    if (!evento) {
        main.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🔍</div>
        <h3 class="empty-state__title">Evento não encontrado</h3>
        <p class="empty-state__description">O evento solicitado não existe ou foi excluído.</p>
        <a href="#/eventos" class="btn btn--primary" style="margin-top: var(--space-4);">Voltar à lista</a>
      </div>
    `;
        return;
    }

    const tipoClass = evento.tipo === 'Sorte' ? 'event-card__tipo--sorte' : 'event-card__tipo--reves';

    main.innerHTML = `
    <div class="event-detail">
      <div class="event-detail__header">
        <h2 class="event-detail__title">${escapeHtml(evento.nome)}</h2>
        ${!evento.ativo ? '<span class="badge badge--inactive">Inativo</span>' : ''}
      </div>

      <div class="event-detail__meta">
        <div class="event-detail__field">
          <span class="event-detail__label">Grau</span>
          <span class="event-detail__value event-card__grau">${evento.grau}</span>
        </div>
        <div class="event-detail__field">
          <span class="event-detail__label">Tipo</span>
          <span class="event-detail__value">
            <span class="event-card__tipo ${tipoClass}">${escapeHtml(evento.tipo)}</span>
          </span>
        </div>
        <div class="event-detail__field">
          <span class="event-detail__label">Categoria</span>
          <span class="event-detail__value">${escapeHtml(evento.categoria)}</span>
        </div>
        <div class="event-detail__field">
          <span class="event-detail__label">Status</span>
          <span class="event-detail__value">${evento.ativo ? '✅ Ativo' : '🚫 Inativo'}</span>
        </div>
      </div>

      <div class="event-detail__field">
        <span class="event-detail__label">Descrição</span>
        <div class="event-detail__descricao">${escapeHtml(evento.descricao)}</div>
      </div>

      <div class="event-detail__actions">
        <a href="#/eventos" class="btn btn--secondary">← Voltar</a>
        <a href="#/eventos/${evento.id}/editar" class="btn btn--primary${!evento.ativo ? ' btn--disabled' : ''}" ${!evento.ativo ? 'aria-disabled="true"' : ''} id="btn-edit">✏️ Editar</a>
        <button class="btn btn--secondary" id="btn-toggle-ativo">
          ${evento.ativo ? '🚫 Inativar' : '✅ Ativar'}
        </button>
        <button class="btn btn--danger" id="btn-delete">🗑️ Excluir</button>
      </div>
    </div>
  `;

    // Prevent edit when inactive
    const editBtn = document.getElementById('btn-edit');
    if (!evento.ativo) {
        editBtn.addEventListener('click', (e) => {
            e.preventDefault();
        });
    }

    // Toggle ativo
    document.getElementById('btn-toggle-ativo').addEventListener('click', async () => {
        const newStatus = !evento.ativo;
        await EventStore.setAtivo(evento.id, newStatus);
        showToast(newStatus ? 'Evento ativado' : 'Evento inativado', 'success');
        navigate(`#/eventos/${evento.id}`, { force: true });
    });

    // Delete
    document.getElementById('btn-delete').addEventListener('click', async () => {
        const confirmed = await showModal({
            title: 'Excluir Evento',
            message: `Tem certeza que deseja excluir "${evento.nome}"? Esta ação não pode ser desfeita.`,
            confirmText: 'Excluir',
            cancelText: 'Cancelar',
            danger: true
        });
        if (confirmed) {
            await EventStore.remove(evento.id);
            showToast('Evento excluído', 'success');
            navigate('#/eventos');
        }
    });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
