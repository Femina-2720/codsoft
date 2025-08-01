import React from "react";
import {Routes, Route} from 'react-router-dom';
import Navbar from "./components/Navbar";
import Home from './pages/home.jsx';
import Login from './pages/login.jsx';
import Register from './pages/register.jsx';
import LogOut from './pages/logout.jsx';
import GenerateQuiz from './pages/generatequiz.jsx';
import QuizSearch from './pages/quizsearch.jsx';
import QuizPlay from './pages/quizplay.jsx';

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
     <Route path="/" element={<Home/>}/>
     <Route path="/login" element={<Login/>}/>
     <Route path="/register" element={<Register/>}/>
     <Route path="/logout" element={<LogOut/>}/>
     <Route path="/generatequiz" element={<GenerateQuiz/>}/>
     <Route path="/quizsearch" element={<QuizSearch/>}/>
     <Route path="/quizplay/:id" element={<QuizPlay/>}/>
    </Routes>
      </> 
  );
}

export default App;
