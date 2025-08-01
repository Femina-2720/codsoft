const mongoose = require('mongoose');
const QuizSchema = new mongoose.Schema({
title: { type: String, required: true },
category: { type: String, required: true, trim: true },
type: { type: String, required: true, trim: true },
language: { type: String, required: true, trim: true },
quest: [
{
question: { type: String, required: true },
options: { type: [String], required: true },
correctAnswer: { type: String, required: true }
}
],
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required:
true }
}, { timestamps: true });
module.exports = mongoose.model('Quiz', QuizSchema);