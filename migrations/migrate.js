import { pool } from "../config/database.config.js";

const SCHEME = `

    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        first_name VARCHAR(32) NOT NULL,
        last_name VARCHAR(32) NOT NULL,
        birth_date TIMESTAMP NOT NULL,
        phone_number VARCHAR(9) NOT NULL,
        balance BIGINT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );


    CREATE TABLE IF NOT EXISTS p2p_history (
        id SERIAL PRIMARY KEY,
        amount BIGINT NOT NULL,
        sender_id INT REFERENCES users(id) NOT NULL,
        receiver_id INT REFERENCES users(id) NOT NULL,
        time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

async function migrate() {
    try {
        await pool.query(SCHEME);
        console.log("Tables migrated");
    } catch (error) {
        console.log(`Error: \n${error}`);
    }
}

await migrate();
