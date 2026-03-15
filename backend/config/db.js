import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";
import path from "path";

dotenv.config();
const { DATABASE_URL } = process.env;

export const sql = neon(DATABASE_URL);
