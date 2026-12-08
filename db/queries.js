const pool = require('./pool')

exports.getMessages = async () => {
    const { rows } = await pool.query('SELECT * FROM messages ORDER BY created_at DESC');

    return rows;
}