import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });


const BASE_URL = process.env.BASE_URL;
const HEADLESS = process.env.HEADLESS === 'true';
const RETRIES = process.env.RETRIES
const TIMEOUT = process.env.TIMEOUT

export { BASE_URL, HEADLESS, RETRIES, TIMEOUT };