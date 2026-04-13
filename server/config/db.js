import { neon } from '@neondatabase/serverless';
import { PGUSER, PGPASSWORD, PGHOST, PGDATABASE, NODE_ENV } from './env.js';


const sql = neon(
  `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require&channel_binding=require`
)

export default sql;