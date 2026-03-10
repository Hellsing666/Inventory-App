import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
const { DATABASE_URL } = process.env;

export const sql = neon(DATABASE_URL);
