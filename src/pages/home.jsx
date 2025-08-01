import React from "react";
import style from './home.module.css';
import { useNavigate } from "react-router-dom";
import vision from '../assets/vision.png';
import mission from '../assets/mission.png'
import value from '../assets/value.png';
import QuizLearn from '../assets/Quiz Learn.png';
import insta from '../assets/insta.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';

const Home =() => {
    const navigate =useNavigate();
    const handleClick  = () => {
        navigate("/quizsearch");
    }
    return (
        <>
        <div className={style.home}>
           <h1 className ={style.home1}>Create Your quiz with</h1>
           <h1 className={style.home11}>Quizy Learn</h1>
           <p className={style.home2}>Dive In,Discover,and Dominate the Quizzes.Challenge your mind,conquer your goals.Level up your learning.Your knowledge,your victory.Unlock your full potential.</p>
           <button className={style.home3} onClick={handleClick}><span>Play quiz and Win</span></button>
        </div>
        <img src={QuizLearn} alt="Hero" className={style.herosec}></img>
        <h3 className={style.beni}>Benifits of Quizy Learn</h3>
        <div className={style.para}>
            <p>🥇 QuizApp helps you master any subject with engaging quizzes and personalized feedback."</p>
            <p>🥇 QuizApp adapts to your learning style, ensuring deeper understanding and lasting knowledge."</p>
          </div>
          <div className={style.para1}>  
            <p>🥇 "Beyond rote learning: Our interactive quizzes leverage active recall and spaced repetition to solidify your knowledge for the long term."</p>
            <p>🥇 QuizApp makes mastering new subjects both fun and effective with interactive quizzes designed for everyone."</p>
        </div>
        <h4 className={style.heart}>The heart of Quizy Learn</h4>
        <div className={style.vission}>
            <img src={vision} alt="vision"></img>
            <img src={mission} alt="mission"></img>
            <img src={value} alt="value"></img>
        </div>


        <footer className={style.footer}>
              
              <div className={style.headFooter}>
                <ul className={style.Foottext}>
                       <h1>Quizy Learn</h1>
                    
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
                  <li>create quiz</li>
                  <li>Quiz categories</li>
                  <li>Register</li>
                </ul>

                <ul className={style.footContent}>
                     <h1>Legal</h1>
                    <li>Terms</li>
                    <li>Privacy</li>
                </ul>

                <ul className={style.contact}> 
                  <h1>Contact</h1>
                  <li>quizylearn@gmail.com</li>

                </ul>
         </div>
         <hr className={style.Line}></hr>
         <h1 className={style.Terms}>&copy; 2025 Quizy Learn .All rights are reserved.</h1>
         </footer>
       
        
        </>
    );
}
export default Home;