// js/data/db.js — Dexie database instance and schema definition
import { Dexie } from '../lib/dexie.min.mjs';

const db = new Dexie('NavegadorDeEventos');

db.version(1).stores({
    eventos: '++id, grau, tipo, categoria, ativo, nome'
});

export default db;
