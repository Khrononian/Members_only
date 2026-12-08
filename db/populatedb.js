require('dotenv').config();
const { Client } = require('pg');

const SQL = `
CREATE TABLE IF NOT EXISTS members (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    username VARCHAR (100) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    title TEXT NOT NULL UNIQUE,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INTEGER REFERENCES members(id)
);

INSERT INTO members (firstName, lastName, username, password, is_admin)
    VALUES 
        ('Jane', 'Smith', 'janesmith', 'password456', FALSE)
    ON CONFLICT (username) DO NOTHING;

INSERT INTO messages (title, message, user_id)
    VALUES 
        ('Welcome', 'Hi, this is my first message here!', 1)
    ON CONFLICT (title) DO NOTHING;
`;

const main = async () => {
    const client = new Client({
        connectionString: 'postgresql://postgres:005522@localhost:5432/members_only',
        // connectionString: process.env.DATABASE_URL,
    })

    await client.connect();
    await client.query(SQL);
    await client.end();
}

main();