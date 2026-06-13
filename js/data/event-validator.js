// js/data/event-validator.js — Event validation rules per data-model.md

/**
 * Validate event input data. Returns array of errors (empty if valid).
 * @param {Object} data - { grau, tipo, nome, categoria, descricao }
 * @returns {{ valid: boolean, errors: Array<{ field: string, message: string }> }}
 */
export function validate(data) {
    const errors = [];

    // Grau: integer between 1 and 12 inclusive
    const grau = Number(data.grau);
    if (!Number.isInteger(grau) || grau < 1 || grau > 12) {
        errors.push({ field: 'grau', message: 'O grau deve ser um número entre 1 e 12' });
    }

    // Tipo: exactly "Sorte" or "Revés"
    if (data.tipo !== 'Sorte' && data.tipo !== 'Revés') {
        errors.push({ field: 'tipo', message: "O tipo deve ser 'Sorte' ou 'Revés'" });
    }

    // Nome: non-empty string (trimmed)
    if (!data.nome || String(data.nome).trim().length === 0) {
        errors.push({ field: 'nome', message: 'O nome do evento é obrigatório' });
    }

    // Categoria: non-empty string (trimmed)
    if (!data.categoria || String(data.categoria).trim().length === 0) {
        errors.push({ field: 'categoria', message: 'A categoria é obrigatória' });
    }

    // Descrição: non-empty string (trimmed)
    if (!data.descricao || String(data.descricao).trim().length === 0) {
        errors.push({ field: 'descricao', message: 'A descrição é obrigatória' });
    }

    return { valid: errors.length === 0, errors };
}
