const Database = require("better-sqlite3")

const db = new Database("database.db")

db.pragma("foreign_keys = ON")

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT NOT NULL UNIQUE,
        email TEXT UNIQUE,
        ROLE TEXT NOT NULL DEFAULT 'user' CHECK (role IN('user', 'admin')),
        created_at TEXT NOT NULL DEFAULT(datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        user_id INTEGER, 
        created_at TEXT NOT NULL DEFAULT(datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );  
    

    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cost INTEGER NOT NULL,
        title TEXT NOT NULL,
        weight INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        status INTEGER NOT NULL DEFAULT 0 CHECK (status IN (0, 1))
    );


    CREATE TABLE IF NOT EXISTS plantations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        area INTEGER NOT NULL,
        product TEXT NOT NULL,
        color_priority TEXT NOT NULL DEFAULT('black')
    );




    CREATE TABLE IF NOT EXISTS slaves (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        color TEXT NOT NULL DEFAULT('black'),
        weight INTEGER NOT NULL,
        plantation_id INTEGER NOT NULL,
        FOREIGN KEY (plantation_id) REFERENCES plantations(id) ON DELETE CASCADE
    );


    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        project_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        done INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    );
    `)

module.exports = db
