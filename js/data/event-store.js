// js/data/event-store.js — Data access layer (CRUD + queries) per contracts/modules.md
import db from './db.js';
import { seedDatabase } from './seed.js';
import { validate } from './event-validator.js';

/**
 * Initialize the database. Seeds data on first run.
 */
export async function init() {
    await seedDatabase();
}

/**
 * Get events matching the given filters. Returns active events by default.
 * @param {Object} filters - { grauMin, grauMax, tipo, categorias, texto, ativo }
 * @returns {Promise<Object[]>}
 */
export async function queryEvents(filters = {}) {
    const {
        grauMin = 1,
        grauMax = 12,
        tipo = null,
        categorias = [],
        texto = '',
        ativo = true
    } = filters;

    let collection = db.eventos.where('ativo').equals(ativo ? 1 : 0);

    // Dexie stores booleans as 0/1 in indexes — use toArray and filter in memory
    let results = await db.eventos.toArray();

    results = results.filter(e => {
        // Ativo filter (null = show all)
        if (ativo !== null && ativo !== undefined && e.ativo !== ativo) return false;

        // Grau range
        if (e.grau < grauMin || e.grau > grauMax) return false;

        // Tipo filter
        if (tipo && e.tipo !== tipo) return false;

        // Categorias filter (multi-select)
        if (categorias.length > 0 && !categorias.includes(e.categoria)) return false;

        // Text search (nome + descricao, case-insensitive)
        if (texto) {
            const search = texto.toLowerCase();
            const inNome = e.nome.toLowerCase().includes(search);
            const inDescricao = e.descricao.toLowerCase().includes(search);
            if (!inNome && !inDescricao) return false;
        }

        return true;
    });

    // Sort by grau ascending, then nome
    results.sort((a, b) => a.grau - b.grau || a.nome.localeCompare(b.nome));

    return results;
}

/**
 * Get a single event by ID.
 * @param {number} id
 * @returns {Promise<Object|undefined>}
 */
export async function getById(id) {
    return db.eventos.get(Number(id));
}

/**
 * Create a new event. Returns the generated ID.
 * @param {Object} data - { grau, tipo, nome, categoria, descricao }
 * @returns {Promise<number>}
 */
export async function create(data) {
    const result = validate(data);
    if (!result.valid) {
        const err = new Error('Validation failed');
        err.errors = result.errors;
        throw err;
    }

    return db.eventos.add({
        grau: Number(data.grau),
        tipo: data.tipo,
        nome: String(data.nome).trim(),
        categoria: String(data.categoria).trim(),
        descricao: String(data.descricao).trim(),
        ativo: true
    });
}

/**
 * Update an existing event.
 * @param {number} id
 * @param {Object} data - Fields to update
 */
export async function update(id, data) {
    const existing = await db.eventos.get(Number(id));
    if (!existing) {
        const err = new Error('Evento não encontrado');
        err.code = 'NOT_FOUND';
        throw err;
    }

    const result = validate(data);
    if (!result.valid) {
        const err = new Error('Validation failed');
        err.errors = result.errors;
        throw err;
    }

    await db.eventos.update(Number(id), {
        grau: Number(data.grau),
        tipo: data.tipo,
        nome: String(data.nome).trim(),
        categoria: String(data.categoria).trim(),
        descricao: String(data.descricao).trim()
    });
}

/**
 * Toggle the active status of an event.
 * @param {number} id
 * @param {boolean} ativo
 */
export async function setAtivo(id, ativo) {
    await db.eventos.update(Number(id), { ativo: Boolean(ativo) });
}

/**
 * Permanently delete an event.
 * @param {number} id
 */
export async function remove(id) {
    await db.eventos.delete(Number(id));
}

/**
 * Get all distinct categories from existing events.
 * @returns {Promise<string[]>}
 */
export async function getCategories() {
    const keys = await db.eventos.orderBy('categoria').uniqueKeys();
    return keys;
}

/**
 * Export all events as JSON string.
 * @returns {Promise<string>}
 */
export async function exportData() {
    const eventos = await db.eventos.toArray();
    return JSON.stringify({
        version: 1,
        exportedAt: new Date().toISOString(),
        eventos
    }, null, 2);
}

/**
 * Import events from JSON string. Upserts by ID.
 * @param {string} json
 * @returns {Promise<{added: number, updated: number}>}
 */
export async function importData(json) {
    let parsed;
    try {
        parsed = JSON.parse(json);
    } catch {
        const err = new Error('JSON inválido');
        err.code = 'IMPORT_ERROR';
        throw err;
    }

    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.eventos)) {
        const err = new Error('Formato de exportação inválido');
        err.code = 'IMPORT_ERROR';
        throw err;
    }

    let added = 0;
    let updated = 0;

    for (const evento of parsed.eventos) {
        const existing = evento.id ? await db.eventos.get(evento.id) : null;
        if (existing) {
            updated++;
        } else {
            added++;
        }
    }

    await db.eventos.bulkPut(parsed.eventos);

    return { added, updated };
}
