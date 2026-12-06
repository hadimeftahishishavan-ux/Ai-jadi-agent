import * as SQLite from 'expo-sqlite';

export interface Lead {
  id: number;
  name: string;
  phone: string;
  stage: string;
  notes?: string;
  created_at: string;
}

export interface Idea {
  id: number;
  title: string;
  description: string;
  status: string;
  created_at: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  created_at: string;
}

let dbInstance: SQLite.SQLiteDatabase | null = null;

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync('ai_jadi.db');
    await initDb(dbInstance);
  }
  return dbInstance;
}

async function initDb(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT,
      stage TEXT DEFAULT 'جدید',
      notes TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS ideas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'ایده خام',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      price REAL DEFAULT 0,
      category TEXT DEFAULT 'عمومی',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

export async function getLeads(): Promise<Lead[]> {
  const db = await getDb();
  return await db.getAllAsync<Lead>('SELECT * FROM leads ORDER BY id DESC');
}

export async function addLead(name: string, phone: string, stage: string, notes: string) {
  const db = await getDb();
  return await db.runAsync(
    'INSERT INTO leads (name, phone, stage, notes) VALUES (?, ?, ?, ?)',
    [name, phone, stage, notes]
  );
}

export async function getIdeas(): Promise<Idea[]> {
  const db = await getDb();
  return await db.getAllAsync<Idea>('SELECT * FROM ideas ORDER BY id DESC');
}

export async function addIdea(title: string, description: string, status: string) {
  const db = await getDb();
  return await db.runAsync(
    'INSERT INTO ideas (title, description, status) VALUES (?, ?, ?)',
    [title, description, status]
  );
}

export async function getProducts(): Promise<Product[]> {
  const db = await getDb();
  return await db.getAllAsync<Product>('SELECT * FROM products ORDER BY id DESC');
}

export async function addProduct(title: string, price: number, category: string) {
  const db = await getDb();
  return await db.runAsync(
    'INSERT INTO products (title, price, category) VALUES (?, ?, ?)',
    [title, price, category]
  );
}
