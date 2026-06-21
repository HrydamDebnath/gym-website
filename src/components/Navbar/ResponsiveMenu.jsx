import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { Navlinks } from "./Navbar";
import { Link } from "react-router-dom";


const ResponsiveMenu = ({ showMenu, setShowMenu }) => {

return (

<div

className={`
${showMenu ? "left-0" : "-left-[100%]"}
fixed
top-20
bottom-0
z-40
w-[80%]
max-w-sm
bg-black
text-white
transition-all
duration-300
shadow-2xl
px-8
pt-8
overflow-y-auto
scrollbar-hide
`}
>


{/* Profile */}


<div className="flex items-center gap-4 mb-10">


<FaUserCircle

size={55}

className="text-green-500"

/>


<div>

<h1 className="text-xl font-bold">

FitBody

</h1>


<p className="text-gray-400">

Premium Member

</p>


</div>


</div>






<ul className="space-y-6">


{

Navlinks.map((item)=>(


<li key={item.id}>


<Link
  to={item.link}
  onClick={() => setShowMenu(false)}
  className="
    flex
    items-center
    gap-3
    text-lg
    font-semibold
    p-3
    rounded-xl
    hover:bg-red-500
    hover:text-white
    transition-all
    duration-300
  "
>


<span className="mr-3">

•

</span>


{item.name}


</Link>


</li>


))


}


</ul>






<div className="absolute bottom-10">


<p className="text-gray-400">


</p>


<p className="text-green-500 font-bold">



</p>


</div>




</div>


)

}


export default ResponsiveMenu;