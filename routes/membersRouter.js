const { Router } = require("express");
const membersController = require("../controllers/membersController");
const { login } = require("../controllers/loginValidation");
const membersRouter = Router();

membersRouter.get("/", membersController.getMessages);
membersRouter.get('/login', membersController.getLogin);
membersRouter.get('/signup', membersController.getSignup);
membersRouter.post('/login', login);
membersRouter.post('/signup', membersController.postSignup);

module.exports = { membersRouter };