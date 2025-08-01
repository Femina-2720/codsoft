const mongoose = require('mongoose');

const QuizSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true,
        match:/.+\..+/
    },

    password:{
        type:String,
        required:true,
        minLength:8
    }
},{timestamps:true

});

const QuizModel = mongoose.model("quizuser" ,QuizSchema ,"quiz1")
module.exports =QuizModel;
