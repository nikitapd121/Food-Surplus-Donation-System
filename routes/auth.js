const express=require('express');
const router=express.Router();
const authController=require('../controller/auth');
router.get('/login',authController.login);
router.get('/register',authController.register);
router.post('/register',authController.registerUSer);
router.post('/login',authController.loginUser);
module.exports=router;