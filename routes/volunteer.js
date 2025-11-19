const express=require('express');
const router=express.Router();
const volunteerController=require('../controller/volunteer');

router.get('/tasks',volunteerController.tasks);
router.get('/dashboard',volunteerController.dashboard);

module.exports=router;