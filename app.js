require('dotenv').config();
const port = process.env.PORT || 3000;
const express = require('express');
const passport = require('passport');
const session = require('express-session');
const app = express();
const path = require('node:path');
const { membersRouter } = require('./routes/membersRouter');
const { error } = require('node:console');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());
app.use('/', membersRouter);

app.listen(port, () => {
    if (error) console.error(error);

    console.log(`Server is running on port ${port}`);
});