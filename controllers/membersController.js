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

exports.getMessages = async (req, res) => {
    const messages = await db.getMessages();
    
    res.render('index', { messages, user: req.user });
};

exports.getLogin = (req, res) => {
    res.render('login');
};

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
            res.status(500).render('signup', { errors: [{ msg: 'Error creating user.' }] });
        }
    }
]
