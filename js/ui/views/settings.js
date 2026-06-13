// js/ui/views/settings.js — Settings view with export/import (US8)
import * as EventStore from '../../data/event-store.js';
import { showToast } from '../components/toast.js';

/**
 * Render the settings view.
 */
export async function renderSettings() {
    const main = document.getElementById('app-main');

    main.innerHTML = `
    <div class="settings">
      <h2 class="settings__title">Configurações</h2>

      <div class="settings__section">
        <h3 class="settings__subtitle">Exportar Dados</h3>
        <p class="settings__description">
          Exporte todos os seus eventos como um arquivo JSON. Use para fazer backup ou transferir dados para outro navegador.
        </p>
        <button class="btn btn--primary" id="btn-export">📥 Exportar JSON</button>
      </div>

      <div class="settings__section">
        <h3 class="settings__subtitle">Importar Dados</h3>
        <p class="settings__description">
          Importe eventos de um arquivo JSON exportado anteriormente. Eventos com o mesmo ID serão atualizados; novos eventos serão adicionados.
        </p>
        <div style="display: flex; gap: var(--space-3); align-items: center; flex-wrap: wrap;">
          <input type="file" id="import-file" accept=".json" class="form-input" style="max-width: 300px;">
          <button class="btn btn--secondary" id="btn-import" disabled>📤 Importar</button>
        </div>
        <div id="import-result" style="margin-top: var(--space-3);"></div>
      </div>
    </div>
  `;

    // Export
    document.getElementById('btn-export').addEventListener('click', async () => {
        try {
            const json = await EventStore.exportData();
            const blob = new Blob([json], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `navegador-eventos-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('Dados exportados com sucesso', 'success');
        } catch (err) {
            showToast('Erro ao exportar dados', 'error');
        }
    });

    // Import
    const fileInput = document.getElementById('import-file');
    const importBtn = document.getElementById('btn-import');

    fileInput.addEventListener('change', () => {
        importBtn.disabled = !fileInput.files.length;
    });

    importBtn.addEventListener('click', async () => {
        const file = fileInput.files[0];
        if (!file) return;

        try {
            const text = await file.text();
            const result = await EventStore.importData(text);
            const resultEl = document.getElementById('import-result');
            resultEl.innerHTML = `
        <p style="color: var(--color-success); font-size: var(--text-sm);">
          ✓ Importação concluída: ${result.added} adicionado(s), ${result.updated} atualizado(s)
        </p>
      `;
            showToast('Dados importados com sucesso', 'success');
            fileInput.value = '';
            importBtn.disabled = true;
        } catch (err) {
            showToast(err.message || 'Erro ao importar dados', 'error');
        }
    });
}
