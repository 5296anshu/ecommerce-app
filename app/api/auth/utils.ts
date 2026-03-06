import { promises as fs } from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'users.json');

export async function readUsers() {
  try {
    const json = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(json);
  } catch (err) {
    return [];
  }
}

export async function writeUsers(data: unknown) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}
