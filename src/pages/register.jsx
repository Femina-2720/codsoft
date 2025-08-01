import {React ,useState} from "react";
import {useNavigate} from 'react-router-dom'
import style from './register.module.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import insta from '../assets/insta.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';


const Register = () => {
    const [email ,setEmail] =useState('');
    const [password,setPassword] =useState('');
    const [confirmPassword ,setConfirmPassword] =useState(''); 

    const navigate = useNavigate();

    const handleSubmit = async(e) => {
        e.preventDefault();
        
        if (password !== confirmPassword){
            window.alert("Password do not match");
            return;
        }

        try{
             const response =await axios.post('http://localhost:3001/register',{email:email.trim().toLowerCase(),password});
             if(response.status === 200){
                   window.alert("Regitration was successful");
                  navigate('/login')
             }
             
        }
        catch (error){
             console.log("Registration was failed :",error);
             window.alert(`Registration failed: ${error.response.data.message}`);
            }
    };



return (
    <>
<div className={style.register}>
    <h2 className={style.reg}>Register here !</h2>
    <h5>Register to continue your journey.</h5>
    <form className={style.quizlog1} onSubmit = {handleSubmit}>
            <div>
            <label className={style.email1}>Email </label>
            <input type="email"name="email" className={style.email} placeholder="email@example.com" value={email} onChange = {
                (e) => setEmail(e.target.value)}/>
            
            </div>

        <div>
            <label className={style.password1}>Password</label>
            <input type="password" name="password"value={password} placeholder="password123@" className={style.password} onChange = {
                (e) => setPassword(e.target.value)}/>

            </div>
            
        <div>
            <label className={style.confirm}>Confirm password</label>
            <input type="password" name="confirmPassword"value={confirmPassword} placeholder="password123@" className={style.confirmPass} onChange ={
                (e) =>setConfirmPassword(e.target.value)}/>
        </div>
    <button type ="submit" className={style.regbutton}>Register</button>

    <h5>Already Registered?</h5>
    <Link to="/login" className={style.otheroption}>Login</Link>


    </form>
</div>
 <footer className={style.footer}>
              
              <div className={style.headFooter}>
                <ul className={style.Foottext}>
                       <h1>JQuizy learn</h1>
                    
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
                  <li>Quizy learn@gmail.com</li>

                </ul>
         </div>
         <hr className={style.Line}></hr>
         <h1 className={style.Terms}>&copy; 2025 Quizy learn .All rights are reserved.</h1>
         </footer>
       
</>
);
};
    
export default Register;