const express = require("express");
const validate = require("../../middlewares/validate");
const userValidation = require("../../validations/user.validation");
const userController = require("../../controllers/user.controller");

// TODO: CRIO_TASK_MODULE_UNDERSTANDING_BASICS - Implement a route definition for `/v1/users/:userId`
const auth = require("../../middlewares/auth");

const router = express.Router();

router.get('/:userId', validate(userValidation.getUser), auth, userController.getUser)


module.exports = router;
