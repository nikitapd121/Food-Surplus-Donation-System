const express=require('express');
const router=express.Router();
const adminController=require('../controller/admin');

router.get('/dashboard',adminController.dashboard);
router.get('/manageRequests',adminController.manageRequests);
router.get('/manageuser',adminController.manageUsers);
router.get('/reports',adminController.reports);

module.exports=router;