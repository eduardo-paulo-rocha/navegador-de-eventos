// js/ui/components/modal.js — Confirmation modal component

/**
 * Show a confirmation modal dialog.
 * @param {Object} options
 * @param {string} options.title - Modal title
 * @param {string} options.message - Modal body text
 * @param {string} [options.confirmText='Confirmar'] - Confirm button label
 * @param {string} [options.cancelText='Cancelar'] - Cancel button label
 * @param {boolean} [options.danger=false] - Use danger styling for confirm button
 * @returns {Promise<boolean>} Resolves true if confirmed, false if cancelled
 */
export function showModal({ title, message, confirmText = 'Confirmar', cancelText = 'Cancelar', danger = false }) {
    return new Promise(resolve => {
        const container = document.getElementById('modal-container');
        if (!container) { resolve(false); return; }

        const backdrop = document.createElement('div');
        backdrop.className = 'modal-backdrop';

        const btnClass = danger ? 'btn btn--danger' : 'btn btn--primary';

        backdrop.innerHTML = `
      <div class="modal">
        <h2 class="modal__title">${escapeHtml(title)}</h2>
        <p class="modal__message">${escapeHtml(message)}</p>
        <div class="modal__actions">
          <button class="btn btn--secondary" data-action="cancel">${escapeHtml(cancelText)}</button>
          <button class="${btnClass}" data-action="confirm">${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;

        function close(result) {
            backdrop.remove();
            resolve(result);
        }

        backdrop.querySelector('[data-action="confirm"]').addEventListener('click', () => close(true));
        backdrop.querySelector('[data-action="cancel"]').addEventListener('click', () => close(false));
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) close(false);
        });

        container.appendChild(backdrop);

        // Focus confirm button for accessibility
        backdrop.querySelector('[data-action="cancel"]').focus();
    });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
