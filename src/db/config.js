import pkg from "pg";
const { Pool } = pkg;
import { config } from "dotenv";
config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT,
});

async function db_connect() {
  try {
    const client = await pool.connect()
    console.log("✅Database successfull connected");
    client.release()
  } catch (error) {
    console.log("❌Connection field: ", error.message);
  }
} 
db_connect();

export default pool;
