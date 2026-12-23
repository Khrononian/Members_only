const { Router } = require("express");
const membersController = require("../controllers/membersController");
const { login } = require("../controllers/loginValidation");
const membersRouter = Router();

membersRouter.get("/", membersController.getMessages);
membersRouter.get('/login', membersController.getLogin);
membersRouter.get('/signup', membersController.getSignup);
membersRouter.post('/login', login);
membersRouter.post('/signup', membersController.postSignup);
membersRouter.post('/messages', membersController.postMessage);
membersRouter.get('/logout', membersController.logout);
membersRouter.get('/admin', membersController.getAdmin);
membersRouter.post('/admin', membersController.postAdmin);
membersRouter.get('/club', membersController.getClub);
membersRouter.post('/club', membersController.postClub);
membersRouter.post('/messages/delete/:id', membersController.deleteMessage);

module.exports = { membersRouter };