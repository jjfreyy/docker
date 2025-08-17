import express from 'express';
import mariadb from 'mariadb';
import dotenv from 'dotenv';
dotenv.config();

const pool = mariadb.createPool({
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT!),
  user: process.env.DB_USER!,
  password: process.env.DB_PWD!,
  database: process.env.DB_NAME!,
  connectionLimit: 5,
});

const app = express();
app.use(express.json());

app.get('/', async (req, res) => {
  let con: mariadb.PoolConnection | undefined;
  try {
    con = await pool.getConnection();
    const result = await con.query(`SHOW DATABASES`);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).send('DB Error');
  } finally {
    if (con) await con.end();
  }
});

app.listen(3000, () => console.log('Listening on port 3000'));
2
