import React from "react";
import {Link } from 'react-router-dom';
import './Navbar.css';
import axios from 'axios';
import { useState ,useEffect } from "react";

const Navbar = () => {
     const [links,setLinks] = useState(false);
     const [isAuthenticated ,setIsAuthenticated] =useState(false);
     useEffect(() => {
          axios.get("http://localhost:3001/check-auth", { withCredentials: true })
          .then(res => setIsAuthenticated(res.data.isAuthenticated))
          .catch(err => {
               console.error("Auth check failed:" ,err);
               setIsAuthenticated(false);
          })
     },[]);
     
     return(

         <nav className ="nav">
           <h1>Quizy Learn</h1>
           <button className ="quizhead" onClick ={() =>setLinks(!links)}>☰</button>
           <ul className={links ? 'shownavlinks' : 'navlinks'}>
            <li><Link to ="/" >Home</Link></li>
            <li><Link to ="/generatequiz">Create Quiz</Link></li>
            <li><Link to ="/quizsearch" >Quiz Categories</Link></li>
           {!isAuthenticated ? (
               <>
            <li><Link to ="/login" >Login</Link></li>
            <li><Link to ="/register" >Register</Link></li>
            </>
           ):(
            <li><Link to ="/logout" >Logout</Link></li>
           )}
           </ul>

         </nav>
    );
};

export default Navbar;