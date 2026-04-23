import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('sales.db');

export const init = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS sales (
          id TEXT PRIMARY KEY NOT NULL,
          customer TEXT NOT NULL,
          product TEXT NOT NULL,
          amount REAL NOT NULL,
          dateLabel TEXT NOT NULL
        );`,
        [],
        () => {
          resolve(true);
        },
        (_, error) => {
          reject(error);
        }
      );
    });
  });
};

export const insertSale = (id, customer, product, amount, dateLabel) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `INSERT INTO sales (id, customer, product, amount, dateLabel) VALUES (?, ?, ?, ?, ?);`,
        [id, customer, product, amount, dateLabel],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        }
      );
    });
  });
};

export const fetchSales = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `SELECT * FROM sales;`,
        [],
        (_, result) => {
          resolve(result.rows._array);
        },
        (_, error) => {
          reject(error);
        }
      );
    });
  });
};