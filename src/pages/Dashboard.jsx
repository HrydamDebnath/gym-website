import React from "react";

import {
  Dumbbell,
  Flame,
  Calendar,
  Target,
  Apple,
  TrendingUp,
  Clock,
  Trophy,
  Activity
} from "lucide-react";


const Dashboard = () => {


const cards = [

{
title:"Today's Workout",
value:"Chest + Triceps",
icon:Dumbbell,
color:"from-red-500 to-orange-500"
},

{
title:"Calories Burned",
value:"650 kcal",
icon:Flame,
color:"from-orange-500 to-yellow-500"
},

{
title:"Workout Streak",
value:"15 Days",
icon:Target,
color:"from-purple-500 to-pink-500"
},

{
title:"Next Session",
value:"Tomorrow 6 AM",
icon:Calendar,
color:"from-blue-500 to-cyan-500"
}

];



return (


<div className="
min-h-screen
bg-[#050505]
text-white
pt-28
px-6
pb-10
">


<div className="
max-w-7xl
mx-auto
">



{/* HEADER */}

<div className="mb-12">


<h1 className="
text-5xl
font-black
tracking-tight
bg-gradient-to-r
from-red-500
via-orange-400
to-yellow-300
bg-clip-text
text-transparent
">

Welcome Back, Athlete 💪

</h1>


<p className="
mt-4
text-gray-400
text-lg
">

Your fitness dashboard to track progress, workouts and goals.

</p>


</div>







{/* TOP CARDS */}


<div className="
grid
sm:grid-cols-2
lg:grid-cols-4
gap-6
">



{
cards.map((item,index)=>{


const Icon=item.icon;


return (


<div

key={index}

className="
relative
overflow-hidden
bg-white/[0.04]
backdrop-blur-xl
border
border-white/10
rounded-3xl
p-6
group
hover:scale-[1.03]
transition-all
duration-300
shadow-2xl
"


>


<div className="
absolute
inset-0
bg-gradient-to-br
opacity-0
group-hover:opacity-10
transition
"
>


</div>



<div className={`
w-14
h-14
rounded-2xl
flex
items-center
justify-center
bg-gradient-to-br
${item.color}
mb-5
`}>



<Icon size={28}/>


</div>




<p className="
text-gray-400
font-medium
">

{item.title}

</p>



<h2 className="
text-2xl
font-bold
mt-2
group-hover:text-orange-400
transition
">

{item.value}

</h2>



</div>


)


})

}



</div>









{/* MAIN GRID */}


<div className="
grid
lg:grid-cols-3
gap-8
mt-12
">







{/* WORKOUT */}


<div className="
lg:col-span-2
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-8
backdrop-blur-xl
">



<div className="
flex
items-center
gap-3
mb-8
">


<div className="
p-3
rounded-xl
bg-yellow-400/10
">

<Trophy
className="text-yellow-400"
/>

</div>


<h2 className="
text-2xl
font-bold
">

Today's Training Plan

</h2>


</div>





<div className="
space-y-4
">


{
[
["Warm Up","10 min"],
["Bench Press","4 Sets"],
["Shoulder Press","3 Sets"],
["Stretching","10 min"]

].map((x,i)=>(


<div

key={i}

className="
flex
justify-between
items-center
bg-black/40
rounded-2xl
px-5
py-4
hover:bg-white/10
transition
"

>


<span className="text-gray-300">

{x[0]}

</span>


<span className="
text-orange-400
font-semibold
">

{x[1]}

</span>



</div>


))


}


</div>


</div>









{/* NUTRITION */}


<div className="
bg-white/[0.04]
border
border-white/10
rounded-3xl
p-8
backdrop-blur-xl
">



<div className="
flex
items-center
gap-3
mb-8
">


<div className="
p-3
rounded-xl
bg-green-400/10
">


<Apple className="text-green-400"/>


</div>


<h2 className="
text-2xl
font-bold
">

Nutrition

</h2>


</div>





<div className="
bg-black/40
rounded-2xl
p-6
">


<h3 className="
text-xl
font-bold
">

High Protein Diet

</h3>


<p className="
text-gray-400
mt-2
">

2200 Calories • 180g Protein

</p>



<div className="
mt-6
">


<div className="
flex
justify-between
text-sm
mb-2
">


<span>
Weekly Goal
</span>


<span className="
text-green-400
">

75%

</span>


</div>



<div className="
h-3
bg-gray-800
rounded-full
overflow-hidden
">


<div className="
h-full
w-[75%]
rounded-full
bg-gradient-to-r
from-green-400
to-emerald-500
">

</div>


</div>


</div>


</div>


</div>






</div>









{/* QUICK STATS */}



<div className="
grid
md:grid-cols-3
gap-6
mt-10
">


{


[
["Training Time","45 min",Clock],
["Progress","+12%",TrendingUp],
["Status","On Track",Activity]

].map((x,i)=>{


const Icon=x[2];


return (

<div
key={i}

className="
bg-white/[0.04]
border
border-white/10
rounded-2xl
p-6
flex
items-center
gap-5
hover:bg-white/10
transition
"

>


<Icon
className="text-orange-400"
size={32}
/>


<div>

<p className="
text-gray-400
">

{x[0]}

</p>


<h3 className="
text-2xl
font-bold
">

{x[1]}

</h3>


</div>


</div>

)


})


}


</div>




</div>


</div>


)

}



export default Dashboard;