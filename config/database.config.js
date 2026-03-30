import { Pool } from "pg";

export const pool = new Pool({
    user: "postgres",
    password: "1234",
    host: "127.0.0.1",
    port: 5432,
    database: "payme",
    onConnect: () => {
        console.log("Ulandi");
    },
});
