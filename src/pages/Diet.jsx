import React from "react";
import { Apple, Clock, Flame, Dumbbell, CheckCircle } from "lucide-react";


const Diet = () => {


const diets = [

{
title:"Muscle Gain Diet",
emoji:"💪",
calories:"2800 kcal",
protein:"180g Protein",
time:"7:00 AM Breakfast",
goal:"Build Muscle",
food:[
"Eggs + Oats",
"Chicken Breast",
"Rice + Vegetables",
"Protein Shake"
]
},


{
title:"Fat Loss Diet",
emoji:"🔥",
calories:"1800 kcal",
protein:"130g Protein",
time:"8:00 AM Breakfast",
goal:"Burn Fat",
food:[
"Greek Yogurt",
"Grilled Chicken",
"Salad Bowl",
"Low Carb Dinner"
]
},


{
title:"Balanced Fitness Diet",
emoji:"⚡",
calories:"2200 kcal",
protein:"150g Protein",
time:"7:30 AM Breakfast",
goal:"Healthy Lifestyle",
food:[
"Fruits",
"Brown Rice",
"Fish / Paneer",
"Nuts"
]
}

]



return (

<div className="
min-h-screen
bg-gradient-to-br
from-black
via-[#0b0b0b]
to-[#111]
text-white
pt-28
px-5
">


<div className="
max-w-7xl
mx-auto
">


{/* Header */}

<div className="text-center mb-14">


<h1 className="
text-5xl
font-extrabold
bg-gradient-to-r
from-red-500
to-orange-400
text-transparent
bg-clip-text
">

Premium Diet Plans 🥗

</h1>


<p className="
mt-4
text-gray-400
text-lg
">

Fuel your body with smart nutrition designed for your goals

</p>


</div>





<div className="
grid
md:grid-cols-3
gap-8
">



{

diets.map((diet,index)=>(


<div

key={index}

className="

group

bg-white/5

backdrop-blur-lg

border
border-white/10

rounded-3xl

p-8

shadow-xl

hover:border-red-500/50

hover:-translate-y-3

transition-all

duration-300

"


>



{/* Top Icons */}


<div className="
flex
justify-between
items-center
">


<div className="
bg-green-500/20
p-3
rounded-xl
">

<Apple

className="text-green-400"

size={35}

/>

</div>



<div className="
text-4xl
">

{diet.emoji}

</div>


</div>





<h2 className="
mt-6
text-2xl
font-bold
">

{diet.title}

</h2>



<p className="
text-gray-400
mt-2
">

{diet.goal}

</p>







{/* Stats */}

<div className="
grid
grid-cols-2
gap-3
mt-6
">


<div className="
bg-black/40
rounded-xl
p-3
">


<p className="
text-red-400
font-bold
">

🔥 {diet.calories}

</p>


<span className="
text-xs
text-gray-500
">

Daily Calories

</span>


</div>





<div className="
bg-black/40
rounded-xl
p-3
">


<p className="
text-green-400
font-bold
">

💪 {diet.protein}

</p>


<span className="
text-xs
text-gray-500
">

Protein Goal

</span>


</div>



</div>





{/* Time */}


<div className="
flex
items-center
gap-2
mt-5
text-gray-300
">


<Clock size={18}/>

{diet.time}


</div>






<h3 className="
mt-7
text-xl
font-bold
">

Meal Plan

</h3>





<ul className="
mt-4
space-y-3
">


{

diet.food.map((item,i)=>(


<li

key={i}

className="
flex
items-center
gap-3
text-gray-300
"

>


<CheckCircle

size={18}

className="
text-green-400
"

/>


{item}


</li>


))


}


</ul>






<button

className="

mt-8

w-full

py-3

rounded-xl

font-bold

bg-gradient-to-r

from-red-500

to-orange-500

hover:scale-105

transition

shadow-lg

"


>

Start Diet Plan 🚀


</button>






</div>



))


}



</div>





</div>


</div>


)

}


export default Diet;