import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'users.json');

export interface User {
    id: string;
    name: string;
    email: string;
    password: string; // In a real app, this should be hashed!
}

function ensureDb() {
    if (!fs.existsSync(dbPath)) {
        const dir = path.dirname(dbPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(dbPath, '[]');
    }
}

export function getAllUsers(): User[] {
    ensureDb();
    const data = fs.readFileSync(dbPath, 'utf8');
    try {
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

export function getUserByEmail(email: string): User | undefined {
    const users = getAllUsers();
    return users.find(u => u.email === email);
}

export function createUser(user: User): void {
    const users = getAllUsers();
    users.push(user);
    fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));
}
