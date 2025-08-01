import React from "react";
import { useState } from "react";
import style from './generatequiz.module.css';
import axios from 'axios';
import insta from '../assets/insta.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';

const GenerateQuiz = () => {

    const [title ,setTitle] =useState('');
    const [type ,setType] =useState('');
    const [category ,setCategory] =useState('');
    const [language, setLanguage] = useState('');
    const [quest,setQuest] =useState([{question:'',options:['','',''],correctAnswer:''}]);

    const handleQuestionChange =(index ,field ,value) => {
        const updated = [...quest];
    if (field === 'question') {
      updated[index].question= value;
    } else if (field === 'correctAnswer') {
      updated[index].correctAnswer = value;
    }
    setQuest(updated);
    }
     const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...quest];
    updated[qIndex].options[oIndex] = value;
    setQuest(updated);
  };

    const addQuest =() => {
        setQuest([...quest,{
        question: '',
        options: ['', '', ''],
        correctAnswer: ''
        }]);
    };

    const submitQuiz = async () => {
        const quizdata ={title ,category ,quest};
        try {
      await axios.post('http://localhost:3001/api/quizzes',
{ title, category, type, language, quest },
{ withCredentials: true }
);
      alert('Quiz created successfully!');

    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || 'Failed to create quiz.');
    }
    }
     return ( 
        <>

        <h1 className={style.generate1}>Create Your Quiz</h1>
    <div className={style.top}>
      <div className={style.selectoption}> 
        <select className={style.generate2}value ={category} onChange={(e) => setCategory(e.target.value)}>
           <option>Select Category</option>
           <option>Python</option>
           <option>Javascript</option>
           <option>C</option>
        </select>

         <select value ={type} onChange={(e) => setType(e.target.value)}>
           <option>Select Type</option>
           <option>Easy</option>
           <option>Medium</option>
           <option>Difficult</option>
        </select>

        <select value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="">Language</option>
            <option>English</option>
            <option>German</option>
            <option>Spanish</option>
            </select>
    </div>
            <div className={style.Titlequiz}>
            <label>Title of your Quiz</label>
            <input type="text" placeholder="Quiz Title" value={title} onChange={
                (e) => setTitle(e.target.value)
            }/>
        </div>

        
        {quest.map((q,qIndex) => (
            <div key ={qIndex}>
              <label>Enter Your Question</label>
                <input type="text" className={style.enterquest}placeholder ="Enter your Question" value={q.question} onChange ={(e) => handleQuestionChange(qIndex,'question',e.target.value)}/>
                
                <label>Enter Your Options</label>
                {q.options.map((opt,oIndex) => (
                <input key={oIndex} type="text" className={style.option}placeholder ={`option ${oIndex + 1}`} value={opt} onChange ={(e) => handleOptionChange(qIndex, oIndex,e.target.value)}/>
                ))}
               <label>Enter your Correct Answer</label>
               <input type="text" className={style.correct}placeholder ="Correct Answer" value={q.correctAnswer} onChange ={(e) => handleQuestionChange(qIndex,'correctAnswer',e.target.value)}/>
            
            </div>
        ))}
         <button className={style.button1} onClick={addQuest}>➕ Add Question</button>
         <button className={style.button2}onClick={submitQuiz}>✅ Submit Quiz</button>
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
                  <li>quiz categories</li>
                  <li>quiz create</li>
                  <li>Register</li>
                </ul>

                <ul className={style.footContent}>
                     <h1>Legal</h1>
                    <li>Terms</li>
                    <li>Privacy</li>
                </ul>

                <ul className={style.contact}> 
                  <h1>Contact</h1>
                  <li>Quizylearn@gmail.com</li>

                </ul>
         </div>
         <hr className={style.Line}></hr>
         <h1 className={style.Terms}>&copy; 2025 Quizy learn .All rights are reserved.</h1>
         </footer>
       
        </>
    );
};

export default GenerateQuiz;