import React, { useState } from "react";
import { Target, Trophy, Flame, CheckCircle } from "lucide-react";


const FitnessGoals = () => {


const [goal,setGoal] = useState("");



const goals = [


{
title:"Build Muscle",
emoji:"💪",
description:"Increase muscle size and strength",
progress:70
},


{
title:"Lose Fat",
emoji:"🔥",
description:"Reduce body fat and improve fitness",
progress:55
},


{
title:"Improve Strength",
emoji:"🏋️",
description:"Increase lifting capacity",
progress:80
},


];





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



<div className="max-w-7xl mx-auto">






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

Fitness Goals 🎯

</h1>


<p className="

text-gray-400

text-lg

mt-4

">

Set targets, track progress and transform your body

</p>


</div>









{/* Goal Selector */}



<div className="

bg-white/5

backdrop-blur-lg

border

border-white/10

rounded-3xl

p-8

mb-12

shadow-xl

">



<h2 className="

text-2xl

font-bold

mb-6

">

Choose Your Fitness Goal

</h2>




<div className="flex flex-wrap gap-4">





<button


onClick={()=>setGoal("Muscle Gain")}


className={`

px-7

py-3

rounded-xl

font-bold

transition

${

goal==="Muscle Gain"

?

"bg-red-500 shadow-lg shadow-red-500/30"

:

"bg-white/10 hover:bg-red-500"

}

`}

>

💪 Muscle Gain

</button>






<button


onClick={()=>setGoal("Fat Loss")}


className={`

px-7

py-3

rounded-xl

font-bold

transition

${

goal==="Fat Loss"

?

"bg-green-500 text-black shadow-lg shadow-green-500/30"

:

"bg-white/10 hover:bg-green-500 hover:text-black"

}

`}

>


🔥 Fat Loss


</button>






</div>





{

goal &&

<div className="

mt-6

flex

items-center

gap-2

text-green-400

font-bold

">


<CheckCircle size={20}/>

Selected Goal: {goal}


</div>


}



</div>









{/* Goal Cards */}



<div className="

grid

md:grid-cols-3

gap-8

">





{


goals.map((item,index)=>(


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


hover:-translate-y-3


hover:border-red-500/50


transition-all


duration-300


"

>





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


<Target

size={38}

className="text-green-400"

/>


</div>





<div className="text-4xl">


{item.emoji}


</div>



</div>









<h2 className="

text-2xl

font-bold

mt-6

">

{item.title}


</h2>





<p className="

text-gray-400

mt-3

">


{item.description}


</p>









{/* Progress */}



<div className="mt-7">



<div className="

flex

justify-between

mb-3

">


<span className="font-semibold">

Progress

</span>



<span className="text-green-400 font-bold">

{item.progress}%

</span>


</div>







<div className="

w-full

h-3

bg-gray-700

rounded-full

overflow-hidden

">



<div


className="

h-full

bg-gradient-to-r

from-red-500

to-orange-400

rounded-full

transition-all

duration-700

"

style={{

width:`${item.progress}%`

}}


/>



</div>



</div>









<div className="

mt-7

flex

items-center

gap-3

text-gray-300

">


<Trophy

size={20}

className="text-yellow-400"

/>


Keep pushing 🚀


</div>








</div>


))


}




</div>







</div>



</div>


)

}



export default FitnessGoals;