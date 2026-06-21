import React from "react";
import { Dumbbell, Clock, Flame, CalendarDays } from "lucide-react";


const Workouts = () => {


const plans = [


{
title:"Beginner Workout 🟢",
level:"Beginner",
duration:"45 Minutes",
days:"3 Days / Week",

exercises:[
"Push Ups - 3x12",
"Squats - 3x15",
"Plank - 3x30 sec",
"Light Cardio - 15 min"
]

},



{
title:"Muscle Building 💪",
level:"Intermediate",
duration:"60 Minutes",
days:"5 Days / Week",

exercises:[
"Bench Press - 4x10",
"Deadlift - 4x8",
"Bicep Curl - 3x12",
"Shoulder Press - 4x10"
]

},




{
title:"Athlete Program 🔥",
level:"Advanced",
duration:"90 Minutes",
days:"6 Days / Week",

exercises:[
"Heavy Squats - 5x5",
"Power Clean - 5x5",
"Pull Ups - 4x12",
"HIIT Cardio - 20 min"
]

}


];






return (


<div className="


min-h-screen


bg-gradient-to-br


from-black


via-[#0b0b0b]


to-red-950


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


Workout Plans 💪


</h1>





<p className="

text-gray-400

text-lg

mt-4

">


Choose a training program designed for your fitness goal


</p>



</div>









<div className="

grid

md:grid-cols-3

gap-8

">







{


plans.map((plan,index)=>(



<div


key={index}



className="



group



bg-white/5



backdrop-blur-xl



border



border-white/10



rounded-3xl



p-8



shadow-xl



hover:-translate-y-3



hover:border-red-500/40



transition-all



duration-300



"


>







{/* Icons */}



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


<Dumbbell

size={38}

className="text-green-400"

/>


</div>






<div className="

bg-red-500/20

p-3

rounded-xl

">


<Flame

size={38}

className="text-red-400"

/>


</div>





</div>









{/* Title */}



<h2 className="


text-3xl


font-bold


mt-7


">


{plan.title}


</h2>







{/* Level */}



<span className="


inline-block


mt-4


bg-green-500/20


text-green-400


px-4


py-2


rounded-full


font-semibold


text-sm


">


{plan.level}


</span>









{/* Details */}



<div className="

mt-6

space-y-4

">





<div className="

flex

items-center

gap-3

bg-black/40

p-4

rounded-xl

">



<Clock

size={20}

className="text-red-400"

/>


<div>


<p className="text-gray-400 text-sm">

Duration

</p>


<p className="font-semibold">

{plan.duration}

</p>


</div>



</div>








<div className="

flex

items-center

gap-3

bg-black/40

p-4

rounded-xl

">



<CalendarDays

size={20}

className="text-green-400"

/>


<div>


<p className="text-gray-400 text-sm">

Schedule

</p>


<p className="font-semibold">

{plan.days}

</p>


</div>



</div>






</div>









{/* Exercises */}



<h3 className="

text-xl

font-bold

mt-8

">


Exercises


</h3>







<ul className="

mt-4

space-y-3

text-gray-300

">


{


plan.exercises.map((item,i)=>(



<li

key={i}

className="

flex

items-center

gap-3

"


>


<div className="

w-2

h-2

rounded-full

bg-red-500

">


</div>


{item}



</li>



))


}



</ul>









<button


className="



mt-8



w-full



py-4



rounded-xl



font-bold



bg-gradient-to-r



from-red-500



to-orange-500



hover:scale-105



transition



shadow-lg



shadow-red-500/30



"



>


Start Workout 🚀


</button>







</div>



))


}





</div>







</div>



</div>



)

}



export default Workouts;