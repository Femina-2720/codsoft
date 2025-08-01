import {React ,useState} from "react";
import {useNavigate} from 'react-router-dom'
import style from './login.module.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import insta from '../assets/insta.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';



const Login =() => {
    const [email ,setEmail] =useState ('');
    const [password ,setPassword] =useState('');
    const navigate =useNavigate();

    const handleSubmit =async(e) => {
        e.preventDefault();
        try{
            const response =await axios.post('http://localhost:3001/login', {email:email.trim().toLowerCase(),password},{withCredentials:true,
            });
        if (response.status === 200) {
            window.alert("Login Successful !");
            navigate('/');
        };
        }catch(err) {
           console.error("LoginFailed :",err);
           window.alert("Invalid email or Password");
        };
        };

    return(
        <>
           <div className={style.login}>
            <h2>Login here !</h2>
            <h5>Login to continue your journey with Quiz.</h5>
            <form className={style.quizlog1} onSubmit = {handleSubmit}>
               <div>
                     <label>Email</label>
                     <input type="email" name="email" id="email" placeholder="Enter your email here." value ={email} onChange = {
                        (e) => setEmail(e.target.value)}/>
               </div>

                <div>
                     <label>Password</label>
                     <input type="password" name="password" id="password" placeholder="password123@" value ={password} onChange = {
                        (e) => setPassword(e.target.value)}/>
               </div>

               <button type="submit" className ={style.loginbut}>Login</button>
               <h5>Don't have an account ?</h5>
               <Link to ="/register" className={style.navreg}>Register</Link>
            </form>

           </div>

            <footer className={style.footer}>
              
              <div className={style.headFooter}>
                <ul className={style.Foottext}>
                       <h1>Job Board</h1>
                    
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
                  <li>quizlearn@gmail.com</li>

                </ul>
         </div>
         <hr className={style.Line}></hr>
         <h1 className={style.Terms}>&copy; 2025 Quizy learn .All rights are reserved.</h1>
         </footer>
       
        </>
    )
};
export default Login;