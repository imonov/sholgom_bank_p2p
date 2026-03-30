import { pool } from "../config/database.config.js";

export async function getAllUsers(req, res) {
    const { rows: data } = pool.query(`SELECT * FROM users;`);

    res.status(200).json({
        status: 200,
        data: data,
    });
}

export async function createUser(req, res) {
    const { first_name, last_name, phone_number, birth_date } = req.body;

    const today = new Date();
    const birth = new Date(birth_date);

    let age = today.getFullYear() - birth.getFullYear();

    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
    }

    if (age < 18) {
        return res.status(400).json({
            status: 400,
            message: "minimal age is 18",
        });
    }

    const { rows: data } = await pool.query(
        `SELECT * FROM users WHERE phone_number = $1;`,
        [phone_number],
    );

    // console.log(data);

    if (data.length !== 0) {
        return res.status(400).json({
            status: 400,
            message: "phone already used",
        });
    }

    await pool.query(
        `INSERT INTO users (first_name, last_name, phone_number, birth_date) VALUES ($1, $2, $3, $4);`,
        [first_name, last_name, phone_number, birth_date],
    );

    res.status(201).json({
        status: 201,
        message: "user created",
    });
    res.send();
}
