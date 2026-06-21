import React, { useState } from "react";
import Logo from "../../assets/logo1.png";
import DarkMode from "./DarkMode";
import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";
import ResponsiveMenu from "./ResponsiveMenu";
import { Link, useNavigate } from "react-router-dom";


export const Navlinks = [

{
id:1,
name:"Dashboard",
link:"/dashboard"
},

{
id:2,
name:"Trainers",
link:"/trainers"
},

{
id:3,
name:"Exercise Library",
link:"/exercise-library"
},

{
id:4,
name:"BMI Calculator",
link:"/bmi"
},

{
id:5,
name:"Calorie Calculator",
link:"/calorie-calculator"
},

{
id:6,
name:"Diet Plans",
link:"/diet"
},

{
id:7,
name:"Workouts",
link:"/workouts"
},

{
id:8,
name:"Progress",
link:"/progress"
},

{
id:9,
name:"Schedule",
link:"/schedule"
},

{
id:10,
name:"Fitness Goals",
link:"/fitness-goals"
},

{
id:11,
name:"Membership",
link:"/membership"
},

{
id:12,
name:"Profile",
link:"/profile"
}

];




const Navbar = () => {


const [showMenu,setShowMenu] = useState(false);


const navigate = useNavigate();



const user = JSON.parse(
localStorage.getItem("loggedInUser")
);





const toggleMenu = ()=>{

setShowMenu(!showMenu);

};





const handleLogout = ()=>{


localStorage.removeItem("loggedInUser");


navigate("/login");


};





return (

<>


<header

className="

fixed

top-0

left-0

w-full

z-50

bg-black/80

backdrop-blur-lg

border-b

border-white/10

text-white

shadow-xl

"

>


<div className="

max-w-7xl

mx-auto

px-5

">


<div className="

flex

items-center

justify-between

h-20

">





{/* LOGO */}


<Link to="/home">


<img

src={Logo}

alt="logo"

className="w-24"

/>


</Link>







{/* WELCOME */}



<div className="hidden md:block">


{

user &&

<h1

className="

text-green-400

font-bold

text-xl

"

>


Welcome {user.name} 👋


</h1>


}


</div>








{/* RIGHT */}



<div className="flex items-center gap-4">





<DarkMode />






{

user &&

<button


onClick={handleLogout}



className="

bg-red-500

px-5

py-2

rounded-xl

font-bold

hover:bg-red-600

transition

hover:scale-105

"


>


Logout


</button>


}







{

showMenu ?


(

<HiMenuAlt1

size={35}

className="cursor-pointer"

onClick={toggleMenu}

/>


)

:


(


<HiMenuAlt3

size={35}

className="cursor-pointer"

onClick={toggleMenu}

/>


)



}






</div>






</div>



</div>



</header>






<ResponsiveMenu

showMenu={showMenu}

setShowMenu={setShowMenu}

/>




</>

)



}



export default Navbar;