import mysql from 'mysql2/promise';

// Support both local DB_* variables and managed providers' MYSQL_* variables
const pool = mysql.createPool({
  host:
    process.env.MYSQL_HOST ||
    (process.env as any).MYSQLHOST ||
    process.env.DB_HOST ||
    'localhost',
  user:
    process.env.MYSQL_USER ||
    process.env.MYSQL_ROOT_USER ||
    (process.env as any).MYSQLUSER ||
    process.env.DB_USER ||
    'root',
  password:
    process.env.MYSQL_PASSWORD ||
    process.env.MYSQL_ROOT_PASSWORD ||
    (process.env as any).MYSQLPASSWORD ||
    process.env.DB_PASSWORD ||
    '',
  database:
    process.env.MYSQL_DATABASE ||
    (process.env as any).MYSQLDB ||
    process.env.DB_NAME ||
    'fantasy_db',
  port: Number(process.env.MYSQL_PORT || process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // Enable SSL for providers that require it via MYSQL_SSL=true
  ssl:
    String(process.env.MYSQL_SSL || '').toLowerCase() === 'true'
      ? { rejectUnauthorized: false }
      : undefined,
});

export default pool;
