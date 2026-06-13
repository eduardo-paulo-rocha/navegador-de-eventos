// js/data/seed.js — First-run seeding from CSV
import db from './db.js';
import { parseCSV } from './csv-parser.js';

/**
 * Seed the database with events from CSV on first run.
 * Idempotent: skips if eventos table already has records.
 */
export async function seedDatabase() {
    const count = await db.eventos.count();
    if (count > 0) return; // Already seeded

    const response = await fetch('data/eventos.csv');
    const text = await response.text();
    const rows = parseCSV(text);

    // Regex to strip trailing artifact suffixes from descricao
    const artifactSuffix = /\s*\S+\.md(\+\d+)?$/;

    const events = rows.map(row => ({
        id: parseInt(row['Id'], 10),
        grau: parseInt(row['Grau'], 10),
        tipo: row['Tipo'],
        nome: row['Nome do evento'],
        categoria: row['Categoria'],
        descricao: (row['Descrição'] || row['Descricao'] || '').replace(artifactSuffix, ''),
        ativo: true
    }));

    await db.eventos.bulkAdd(events);
}
