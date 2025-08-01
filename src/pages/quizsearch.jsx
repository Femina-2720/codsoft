import React, { useCallback } from 'react';
import style from './quizsearch.module.css';
import search from '../assets/search.png';
import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import insta from '../assets/insta.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';


const QuizSearch = () => {

    const [category ,setCategory] =useState('');
    const [searchTerm ,setSearchTerm] =useState('');
    const [type ,setType] =useState('');
    const [language ,setLanguage] =useState('');
    const [quizs,setQuizs] =useState([]);
    const [loading,setLoading] =useState(true);
    const [error,setError] =useState(null);

    const navigate =useNavigate();
 
       
    const fetchQuiz =useCallback (async () => {
        setLoading(true);
        

        try{
            const {data}=await axios.get("http://localhost:3001/api/quizzes",{
                params : {searchTerm,category,type,language}
        });
          setQuizs(data);
          setError(null);
        }catch(err){
            console.log("Error Fetching Quiz:",err);
            setError("Failed to fetch Quiz");
        }finally{
            setLoading(false);
        }
    } , [searchTerm ,category,type,language]);
        useEffect(() => {
            fetchQuiz();
        },[fetchQuiz]);


    return (
        <>
        <h1>Learn and win with Quizy Learn.</h1>
        <div className={style.search1}>
              <img src={search} alt ="search icon"></img>
              <input type="text"className={style.search2} placeholder="Search here..." value={searchTerm} onChange = {(e) => setSearchTerm(e.target.value)}/>       
               <select  placeholder="Search by Categories" value ={category} className={style.search3} onChange ={ (e) => setCategory(e.target.value)}>
                     <option value ="" >All Categories</option>
                     <option>Python</option>
<option>JavaScript</option>
<option>C</option>

                
               </select>
               
                <select  placeholder="Search by Difficulties" value ={type} className={style.search4} onChange ={ (e) => setType(e.target.value)}>
                     <option value ="" >Quiz Types</option>
                     <option>Easy</option>
                            <option>Medium</option>
                            <option>Difficult</option>
               </select>
                 
                  <select  placeholder="Search by Language" value ={language} className={style.search5} onChange ={ (e) => setLanguage(e.target.value)}>
                     <option value ="" >Language</option>
                     <option>English</option>
                    <option>German</option>
                    <option>Spanish</option>
               </select>

               <div className={style.search5}>

    </div>
</div>
<div className={style.search6}>
                   {loading && <p>Loading...</p>}
                            {error && <p className={style.error}>{error}</p>}
                            <ul className={style.list}>
                            {quizs.map(q => (
                            <li key={q._id} className={style.quizBox}onClick={() => navigate(`/quizplay/${q._id}`)}>
                            <h3 className={style.tit}>{q.title}</h3>
                            <p className={style.catl}>{q.category} | {q.type} | {q.language}</p>
                            </li>
                            ))}
                            </ul>
                            {!loading && quizs.length === 0 && <p className={style.notfound}>No quizzes found.</p>}
                            
      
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

export default QuizSearch;