const express=require('express');
const router=express.Router();
const ngoController=require('../controller/ngo');  

router.get('/browseDonations',ngoController.browseDonations);
router.get('/myRequests',ngoController.myRequests);
router.get('/dashboard',ngoController.dashboard);

module.exports=router;