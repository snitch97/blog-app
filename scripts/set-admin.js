const { MongoClient } = require('mongodb');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const uri = process.env.MONGODB_URI;

if (!uri) {
    console.error('Error: MONGODB_URI not found in .env.local');
    process.exit(1);
}

const email = process.argv[2];

if (!email) {
    console.error('Please provide an email address used for registration.');
    console.error('Usage: node scripts/set-admin.js <email>');
    process.exit(1);
}

async function setAdmin() {
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const db = client.db(); // Uses the database from the URI
        const users = db.collection('users');

        const result = await users.updateOne(
            { email: email },
            { $set: { role: 'admin' } }
        );

        if (result.matchedCount === 0) {
            console.log(`No user found with email: ${email}`);
        } else if (result.modifiedCount === 0) {
            console.log(`User ${email} is already an admin.`);
        } else {
            console.log(`Successfully updated ${email} to admin role!`);
            console.log('Please Sign Out and Sign In again for changes to take effect.');
        }
    } catch (error) {
        console.error('Error updating user:', error);
    } finally {
        await client.close();
    }
}

setAdmin();
