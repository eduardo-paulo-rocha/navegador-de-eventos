// js/ui/components/toast.js — Toast notification component

const TOAST_DURATION = 4000;

/**
 * Show a toast notification.
 * @param {string} message - Text to display
 * @param {'success'|'error'|'info'} type - Toast style
 */
export function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;

    const icons = { success: '✓', error: '✗', info: 'ℹ' };

    toast.innerHTML = `
    <span>${icons[type] || 'ℹ'}</span>
    <span>${escapeHtml(message)}</span>
    <button class="toast__close" aria-label="Fechar">✕</button>
  `;

    toast.querySelector('.toast__close').addEventListener('click', () => {
        dismissToast(toast);
    });

    container.appendChild(toast);

    setTimeout(() => dismissToast(toast), TOAST_DURATION);
}

function dismissToast(toast) {
    if (!toast.parentNode) return;
    toast.style.animation = 'fadeOut 200ms ease forwards';
    setTimeout(() => toast.remove(), 200);
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
