const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },

    email: { 
        type: String, 
        required: true, 
        unique: true 
    },

    phone: {
        type: String,
        required: true,
        match: /^[0-9]{10}$/
    },

    role:{
        type: String,
        required:true
    },

    address: {
        type: String,
        required: true,
        minlength: 5
    },

    password: { 
        type: String, 
        required: true 
    }
});

module.exports = mongoose.model("User", userSchema);
