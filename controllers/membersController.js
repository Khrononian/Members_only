const db = require('../db/queries');

exports.getMessages = async (req, res) => {
    const messages = await db.getMessages();
    
    res.render('index', { messages });
};