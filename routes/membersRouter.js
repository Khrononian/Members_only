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
membersRouter.post('/admin/delete/:id', membersController.deleteMessage);
membersRouter.get('/club', membersController.getClub);
membersRouter.post('/club', membersController.postClub);

module.exports = { membersRouter };