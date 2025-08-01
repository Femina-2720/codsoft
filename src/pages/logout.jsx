import React from "react";
import { useNavigate} from "react-router-dom";
import style from "./logout.module.css";
import axios from 'axios';
import insta from '../assets/insta.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';



const LogOut = () => {
const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:3001/logout", {}, { withCredentials: true });
    } catch (error) {
      console.error("Logout error:", error);
      if (error.response) {
        console.error("Server response data:", error.response.data);
        console.error("Server response status:", error.response.status);
    }
           window.alert(`Logout failed: ${error.response ? error.response.data.message || error.response.statusText : error.message}`);
            return; 
    } finally {
      window.alert("Logout successfully.");
      navigate("/login");
    }
  };
     return (
        <>
        <h2 className={style.top}>Quizy Learn</h2>
        <div className={style.mid}>
           <h1 >Are you sure you want to Signout ?</h1>
           <button className={style.out} onClick ={handleLogout}>Logout</button>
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
                  <li>Search job</li>
                  <li>Post job</li>
                  <li>Register</li>
                </ul>

                <ul className={style.footContent}>
                     <h1>Legal</h1>
                    <li>Terms</li>
                    <li>Privacy</li>
                </ul>

                <ul className={style.contact}> 
                  <h1>Contact</h1>
                  <li>Jobboard@gmail.com</li>

                </ul>
         </div>
         <hr className={style.Line}></hr>
         <h1 className={style.Terms}>&copy; 2025 Job Board .All rights are reserved.</h1>
         </footer>
       

    </>
)}

export default LogOut;