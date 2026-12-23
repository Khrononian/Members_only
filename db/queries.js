const pool = require('./pool')

exports.getMessages = async () => {
    const { rows } = await pool.query('SELECT * FROM messages ORDER BY created_at DESC');

    return rows;
}

exports.createUser = async (data) => {
    const { firstname, lastname, username, password } = data;

    console.log('Creating user with data:', data);
    const { rows } = await pool.query(
        'INSERT INTO members (firstname, lastname, username, password, is_admin) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [firstname, lastname, username, password, false]
    );

    return rows[0];
}

exports.createMessage = async (data) => {
    const { title, message, userId, currentDate } = data;

    const { rows } = await pool.query(
        'INSERT INTO messages (title, message, user_id, created_at) VALUES ($1, $2, $3, $4) RETURNING *',
        [title, message, userId, currentDate]
    );

    return rows[0];
}

exports.getUserByUsername = async (username) => {
    const { rows } = await pool.query(
        'SELECT * FROM members WHERE username = $1',
        [username]
    );

    return rows[0];
};

exports.getUserById = async (id) => {
    const { rows } = await pool.query(
        'SELECT * FROM members WHERE id = $1',
        [id]
    );

    return rows[0];
};

exports.changeUserAdminStatus = async (userId, isAdmin) => {
    const { rows } = await pool.query(
        'UPDATE members SET is_admin = $1 WHERE id = $2 RETURNING *',
        [isAdmin, userId]
    );

    return rows[0];
}

exports.changeUserClubStatus = async (userId, isClubMember) => {
    const { rows } = await pool.query(
        'UPDATE members SET is_club = $1 WHERE id = $2 RETURNING *',
        [isClubMember, userId]
    );

    return rows[0];
}

exports.deleteMessageById = async (messageId) => {
    const { rows } = await pool.query(
        'DELETE FROM messages WHERE id = $1 RETURNING *',
        [messageId]
    );

    return rows[0];
}