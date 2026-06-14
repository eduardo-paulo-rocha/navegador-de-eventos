// js/ui/components/event-card.js — Single event row/card component
import { showToast } from './toast.js';
import { showModal } from './modal.js';
import * as EventStore from '../../data/event-store.js';
import { navigate } from '../router.js';

/**
 * Create an event card DOM element.
 * @param {Object} evento - Event data
 * @param {Object} options - { onRefresh: Function }
 * @returns {HTMLElement}
 */
export function createEventCard(evento, { onRefresh } = {}) {
    const card = document.createElement('div');
    card.className = `card ${evento.ativo ? '' : 'card--inactive'}`;

    const tipoClass = evento.tipo === 'Sorte' ? 'event-card__tipo--sorte' : 'event-card__tipo--reves';
    const truncDesc = evento.descricao.length > 50
        ? evento.descricao.substring(0, 50) + '…'
        : evento.descricao;

    card.innerHTML = `
    <div class="event-card">
      <div class="event-card__meta">
        <span class="event-card__grau">${evento.grau}</span>
        <span class="event-card__tipo ${tipoClass}">${escapeHtml(evento.tipo)}</span>
      </div>
      <div class="event-card__body">
        <span class="event-card__nome">${escapeHtml(evento.nome)}</span>
        <span class="event-card__categoria">${escapeHtml(evento.categoria)}</span>
        <span class="event-card__descricao">${escapeHtml(truncDesc)}</span>
      </div>
      <div class="event-card__actions">
        <button class="btn btn--ghost btn--sm" data-action="toggle" title="${evento.ativo ? 'Inativar' : 'Ativar'}">
          ${evento.ativo ? '🚫' : '✅'}
        </button>
        <button class="btn btn--ghost btn--sm${!evento.ativo ? ' btn--disabled' : ''}" data-action="edit" title="Editar" ${!evento.ativo ? 'disabled' : ''}>✏️</button>
        <button class="btn btn--ghost btn--sm" data-action="delete" title="Excluir">🗑️</button>
      </div>
    </div>
  `;

    // Click card body to navigate to detail
    card.querySelector('.event-card__body').addEventListener('click', () => {
        navigate(`#/eventos/${evento.id}`);
    });

    card.querySelector('.event-card__meta').addEventListener('click', () => {
        navigate(`#/eventos/${evento.id}`);
    });

    // Action buttons
    card.querySelector('[data-action="edit"]').addEventListener('click', (e) => {
        e.stopPropagation();
        navigate(`#/eventos/${evento.id}/editar`);
    });

    card.querySelector('[data-action="toggle"]').addEventListener('click', async (e) => {
        e.stopPropagation();
        const newStatus = !evento.ativo;
        await EventStore.setAtivo(evento.id, newStatus);
        showToast(newStatus ? 'Evento ativado' : 'Evento inativado', 'success');
        if (onRefresh) onRefresh();
    });

    card.querySelector('[data-action="delete"]').addEventListener('click', async (e) => {
        e.stopPropagation();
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
            if (onRefresh) onRefresh();
        }
    });

    return card;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
