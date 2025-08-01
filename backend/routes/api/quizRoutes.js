const express = require('express');
const router =express.Router();
const Quiz =require('../../models/Quiz');
const isAuthenticated = require('../../middleware/authmiddleware');


//To create Quiz
router.post('/', isAuthenticated,async(req,res) => {
   try {
          const quiz = await Quiz.create({ ...req.body, createdBy:
          req.session.userId });
          res.status(201).json({ message: 'Quiz created', quiz });
          } catch (err) {
          res.status(500).json({ message: 'Quiz creation failed', error:
          err.message });
          }
          });
//To Fetch Quiz
router.get('/' ,async (req,res) => {
    try{
        const {category ,type, language,searchTerm} =req.query;
        const filter ={};

        if (category) filter.category =category ;
        if (type) filter.type =type ;
        if (language) filter.language =language ;
        if(searchTerm) filter.title ={ $regex: searchTerm, $options: 'i' };


        const quizzes = await Quiz.find(filter);
    res.status(200).json(quizzes);
  } catch (err) {
    console.error("Error fetching quizzes:", err);
    res.status(500).json({ message: "Server error fetching quizzes." });
  }
         
    });


router.get('/:id', async (req, res) => {
  try {
    console.log('Requested quiz ID:', req.params.id);
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    res.status(200).json(quiz);
  } catch (err) {
    console.error('Error fetching quiz by ID:', err);
    res.status(500).json({ message: 'Server error fetching quiz by ID.' });
  }
});

module.exports=router;