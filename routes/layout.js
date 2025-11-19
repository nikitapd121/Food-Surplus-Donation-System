const express = require('express');
const router=express.Router();
const layoutController=require('../controller/layout');

router.get('/',layoutController.layout);

module.exports=router;