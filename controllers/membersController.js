const db = require('../db/queries');
const { body, validationResult, matchedData } = require('express-validator');
const bcrypt = require('bcrypt');

const sanitizeAndValidate = [
    body('firstname')
        .trim()
        .notEmpty()
        .withMessage('First name is required.')
        .isLength({ min: 2, max: 12 })
        .withMessage('First name must be between 2 and 12 characters long.'),
    body('lastname')
        .trim()
        .notEmpty()
        .withMessage('Last name is required.')
        .isLength({ min: 2, max: 12 })
        .withMessage('Last name must be between 2 and 12 characters long.'),
    body('username')
        .trim()
        .notEmpty()
        .withMessage('Username is required.')
        .isLength({ min: 3 })
        .withMessage('Username must be at least 3 characters long.'),
    body('password')
        .trim()
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long.')
        .notEmpty()
        .withMessage('Password cannot be empty.'),
    body('confirmPassword')
        .trim()
        .notEmpty()
        .withMessage('Confirming Password is required.')
        .custom((value, { req }) => value === req.body.password)
        .withMessage('Passwords do not match.')
]

const authorizeUser = async (req, res, next, env, file) => {
    const { passcode, adminPasscode } = req.body;
    const correctPasscode = env;

    if (adminPasscode === correctPasscode && file === 'admin') {
        await db.changeUserAdminStatus(req.user.id, true);

        res.redirect('/');
    } else if (passcode === correctPasscode && file === 'club') {
        await db.changeUserClubStatus(req.user.id, true);

        res.redirect('/');
    } else {
        res.status(400).render(file, { user: req.user, errors: [{ msg: 'Invalid passcode' }] });
    }
}

exports.getMessages = async (req, res) => {
    const messages = await db.getMessages();
    
    res.render('index', { messages, user: req.user });
};

exports.getLogin = (req, res) => {
    res.render('login');
};

exports.logout = (req, res) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        res.redirect('/');
    })
}

exports.getSignup = (req, res) => {
    res.render('signup');
};
    
exports.postSignup = [
    sanitizeAndValidate,
    async (req, res) => {
        const errors = validationResult(req);
        const data = matchedData(req);
        const hashedPassword = await bcrypt.hash(data.password, 10);
        data.password = hashedPassword;
        delete data.confirmPassword;

        if (!errors.isEmpty()) {
            return res.status(400).render('signup', { 
                errors: errors.array(),
                data: data
            });
        }
        
        try {
            await db.createUser(data);
            console.log('User created successfully.');
            res.redirect('/login');
        } catch (err) {
            console.error('Error creating user:', err);
            res.status(500).render('signup', { data: data, errors: [{ msg: err.detail.replace(/^Key \((.+)\)=\((.+)\) /, (_, field, value) => {
                const capField = field.charAt(0).toUpperCase() + field.slice(1);
                
                return `${capField} "${value}" `;
            }) }] });
        }
    }
]

exports.postMessage = async (req, res) => {
    const { title, message } = req.body;
    console.log('User', req.user);
    const userId = req.user.id;
    const currentDate = new Date();

    try {
        await db.createMessage({ title, message, userId, currentDate });
        console.log('Message created successfully.');
        res.redirect('/');
    } catch (err) {
        console.error('Error creating message:', err);
        res.status(500).render('index', { errors: [{ msg: 'Error creating message.' }] });
    }
}

exports.getAdmin = (req, res) => {
    res.render('admin', { user: req.user });
}

exports.postAdmin = async (req, res) => {
    await authorizeUser(req, res, null, process.env.ADMIN_PASSCODE, 'admin');
}

exports.getClub = (req, res) => {
    res.render('club', { user: req.user });
}

exports.postClub = async (req, res) => {
    await authorizeUser(req, res, null, process.env.CLUB_PASSCODE, 'club');
}

exports.deleteMessage = async (req, res) => {
    await db.deleteMessageById(req.params.id);

    res.redirect('/');
}