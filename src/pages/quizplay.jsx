import React from 'react';
import axios from 'axios';
import { useState ,useEffect} from 'react';
import style from './quizplay.module.css';
import { useParams } from 'react-router-dom';
import insta from '../assets/insta.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';


const QuizPlay = () => {
  const { id } = useParams(); 
  const [quiz, setQuiz] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAns, setSelectedAns] = useState([]);
  const [error,setError] =useState(null);
  const [showResult, setShowResult] = useState(false);
  const [finalScore,setFinalScore] =useState(null);

  useEffect(() => {
  let hasFetched = false;
  if (!hasFetched) {
    console.log('Requested quiz ID:', id);
    axios.get(`http://localhost:3001/api/quizzes/${id}`)
      .then((res) => {
        setQuiz(res.data);
        setError(null);
      })
      .catch((err) => {
        console.error('Error fetching quiz:', err);
        setError('Quiz not found or failed to load.');
      });
    hasFetched = true;
  }
}, [id]);
 const handleNext = () => {
    if (currentQ < quiz.quest.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      const updated = [...selectedAns];

      quiz.quest.forEach((q, i) => {
        const selectedText = q.options[updated[i]];
        console.log(`Q${i + 1}: selected='${selectedText}', correct='${q.correctAnswer}'`);
      });

      const score = quiz.quest.reduce((acc, q, i) => {
        const selectedText = q.options[updated[i]];
        return selectedText === q.correctAnswer ? acc + 1 : acc;
      }, 0);

      console.log("Final score:", score);
      setFinalScore(score);
      setShowResult(true);
    }
  };

   const handleAnswer = (index) => {
    const updated = [...selectedAns];
    updated[currentQ] = index;
    console.log(`Q${currentQ + 1} selected index: ${index}`);
    setSelectedAns(updated);
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

   useEffect(() => {
    console.log("Selected answers changed:", selectedAns);
  }, [selectedAns]);

   if (error) return <p>{error}</p>;
  if (!quiz || !quiz.quest || quiz.quest.length === 0) return <p>Loading quiz...</p>;
  
  
  if (showResult) {
  return (
    <div className={style.score}>
      <h2>Quiz Completed ✅</h2>
      {finalScore !== null ? (
        <p>🔖Your Score: {finalScore} / {quiz.quest.length}</p>
      ) : (
        <p>Calculating score...</p>
      )}
    </div>
  );
}


  const question = quiz.quest?.[currentQ];
 if (!question || !question.options) return <p>Loading question...</p>;


  return (
    <>
    <div className={style.quizq}>
        <h2 className={style.title}>{quiz.title}</h2>
      <div className={style.box}>
        <h3 className={style.current}>Question {currentQ + 1}</h3>
        <p className={style.question}>{question.question}</p>
       <ul className={style.opt}>
  {question.options.map((opt, index) => (
    <li 
      key={index}
      className={selectedAns[currentQ] === index ? style.selected : ''}
      onClick={() => handleAnswer(index)}
    >
      {opt}
    </li>
  ))}
</ul>
</div>
        <div className={style.prevnext}>
        <button className={style.but1}onClick={handlePrev} disabled={currentQ === 0}>
         👈Previous
        </button>
        <button className={style.but2}onClick={handleNext} >
          {currentQ === quiz.quest.length - 1 ? 'Submit' : 'Next'} Next👉
        </button>
        </div>
   </div>

    <footer className={style.footer}>
              
              <div className={style.headFooter}>
                <ul className={style.Foottext}>
                       <h1>Quizy learn</h1>
                    
                    <ol className={style.footerImage}>
                      <li className={style.footImage}>
                            <img src={facebook} alt="Facebook"></img>
                      </li>
                      
                      <li>
                        <img src={twitter} alt="Twitter"></img>
                      </li>
                      
                      <li>
                        <img src={insta} alt="Insta"></img>
                      </li>
                    
                    </ol>
                  </ul>

                <ul className={style.contents}>
                  <h1>Quick Links</h1>
                  <li>Home</li>
                  <li>quiz create</li>
                  <li>quiz categories</li>
                  <li>Register</li>
                </ul>

                <ul className={style.footContent}>
                     <h1>Legal</h1>
                    <li>Terms</li>
                    <li>Privacy</li>
                </ul>

                <ul className={style.contact}> 
                  <h1>Contact</h1>
                  <li>Quizy learn@gmail.com</li>

                </ul>
         </div>
         <hr className={style.Line}></hr>
         <h1 className={style.Terms}>&copy; 2025 Quizy learn .All rights are reserved.</h1>
         </footer>
       
   </>
  );
};

export default QuizPlay;