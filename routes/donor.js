const express=require('express');
const router=express.Router();
const donarController=require('../controller/donor');

router.get('/addDonation',donarController.addDonation);
router.get('/manageDonations',donarController.manageDonations);
router.get('/dashboard',donarController.dashboard);

module.exports=router;