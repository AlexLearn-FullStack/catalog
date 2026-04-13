import { config } from "dotenv";


config({
  path: '.env'
})


export const {
  PORT,
  PGUSER, PGPASSWORD, PGHOST, PGDATABASE,
  ARCJET_KEY, ARCJET_ENV,
  NODE_ENV
} = process.env;