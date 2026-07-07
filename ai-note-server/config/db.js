// const mysql = require("mysql2/promise");
import { createPool } from "mysql2";

const db = createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

export default db.promise();

// module.exports = pool;
