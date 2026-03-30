import { pool } from "../config/database.config.js";

export async function createPayment(req, res) {
    const { amount, sender_id, receiver_phone } = req.body;

    // validation check start

    const { rows: receiver } = await pool.query(
        `SELECT id, first_name, last_name FROM users WHERE phone_number = $1;`,
        [receiver_phone],
    );

    const receiverId = receiver[0]?.id;
    const receiverFirstName = receiver[0]?.first_name;
    const receiverLastName = receiver[0]?.last_name;

    if (!receiver[0]) {
        return res.status(404).json({
            message: "Qabul qiluvchi mavjud emas",
        });
    }

    if (amount < 1000) {
        res.status(400).json({
            status: 400,
            message: "Eng kam o'tkazma miqdori 1000 so'm",
        });
    }

    const { rows: senderBalance } = await pool.query(
        `SELECT balance, phone_number FROM users WHERE id = $1;`,
        [sender_id],
    );

    if (String(receiver_phone) === senderBalance[0].phone_number) {
        return res.status(400).json({
            status: 400,
            message: "O'zingizni hisobingizda o'tkazish mumkun emas",
        });
    }

    if (Number(amount) > Number(senderBalance[0].balance)) {
        return res.status(400).json({
            status: 400,
            message: "Hisobda pul yetarli emas",
        });
    }

    // validation check end

    // transaction begin

    const client = await pool.connect();

    try {
        await client.query(`BEGIN`);

        await client.query(
            `UPDATE users SET balance = balance - $1 WHERE id = $2;`,
            [amount, sender_id],
        );

        await client.query(
            `INSERT INTO p2p_history (sender_id, receiver_id, amount) VALUES ($1, $2, $3);`,
            [sender_id, receiverId, amount],
        );

        await client.query(
            `UPDATE users SET balance = balance + $1 WHERE id = $2`,
            [amount, receiverId],
        );

        await client.query(`COMMIT;`);

        res.status(201).json({
            status: 201,
            message: `${receiverFirstName} ${receiverLastName} ${amount} so'm qabul qildi`,
        });
    } catch (error) {
        await client.query(`ROLLBACK;`);
        console.log(error);
    } finally {
        client.release();
    }

    // transaction end
}
