const { MongoClient } = require('mongodb');
const path = require('path');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const uri = process.env.MONGODB_URI;

if (!uri) { console.error('No MONGODB_URI'); process.exit(1); }

async function createAdmin() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db();
        const users = db.collection('users');

        const email = 'admin@example.com';
        const password = 'adminpassword';
        const username = 'AdminUser';

        // Check if user exists
        const existingUser = await users.findOne({ email });
        if (existingUser) {
            console.log('User already exists. Updating role to admin...');
            await users.updateOne({ email }, { $set: { role: 'admin' } });
            console.log('Role updated to admin.');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await users.insertOne({
            username,
            email,
            password: hashedPassword,
            role: 'admin',
            createdAt: new Date(),
            updatedAt: new Date()
        });

        console.log('Admin user created successfully!');
        console.log(`Username: ${username}`);
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);

    } catch (e) { console.error(e); }
    finally { await client.close(); }
}

createAdmin();
