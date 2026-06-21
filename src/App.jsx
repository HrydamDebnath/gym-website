import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";


import Navbar from "./components/Navbar/Navbar";


import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Trainers from "./pages/Trainers";
import ExerciseLibrary from "./pages/ExerciseLibrary";
import BMI from "./pages/BMI";
import CalorieCalculator from "./pages/CalorieCalculator";
import Diet from "./pages/Diet";
import Progress from "./pages/Progress";
import Schedule from "./pages/Schedule";
import FitnessGoals from "./pages/FitnessGoals";
import Membership from "./pages/Membership";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Workouts from "./pages/Workouts";




function App() {


const location = useLocation();


// Hide navbar on login page

const hideNavbar = location.pathname === "/login";



return (


<>


{

!hideNavbar && <Navbar />

}



<Routes>



<Route path="/" element={<Home />} />


<Route path="/home" element={<Home />} />


<Route path="/login" element={<Login />} />



<Route path="/dashboard" element={<Dashboard />} />


<Route path="/trainers" element={<Trainers />} />


<Route path="/exercise-library" element={<ExerciseLibrary />} />


<Route path="/bmi" element={<BMI />} />


<Route 
path="/calorie-calculator" 
element={<CalorieCalculator />} 
/>



<Route path="/diet" element={<Diet />} />


<Route path="/progress" element={<Progress />} />


<Route path="/schedule" element={<Schedule />} />



<Route 
path="/fitness-goals" 
element={<FitnessGoals />} 
/>



<Route 
path="/membership" 
element={<Membership />} 
/>



<Route 
path="/profile" 
element={<Profile />} 
/>



<Route 
path="/workouts" 
element={<Workouts />} 
/>



</Routes>


</>


)

}


export default App;