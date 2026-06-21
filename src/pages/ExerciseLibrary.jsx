import React, { useState } from "react";
import { Dumbbell, Flame, Target, CheckCircle } from "lucide-react";


const ExerciseLibrary = () => {


const [category,setCategory] = useState("All");



const exercises = [


{
name:"Bench Press",
type:"Chest",
sets:"4 Sets",
reps:"10-12 Reps",
level:"Intermediate"
},


{
name:"Squats",
type:"Legs",
sets:"5 Sets",
reps:"8-10 Reps",
level:"Advanced"
},


{
name:"Deadlift",
type:"Back",
sets:"4 Sets",
reps:"6-8 Reps",
level:"Advanced"
},


{
name:"Bicep Curl",
type:"Arms",
sets:"3 Sets",
reps:"12 Reps",
level:"Beginner"
},


{
name:"Shoulder Press",
type:"Shoulder",
sets:"4 Sets",
reps:"10 Reps",
level:"Intermediate"
}


];





const filtered = category==="All"

? exercises

: exercises.filter(
(item)=>item.type===category
);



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

Exercise Library 🏋️

</h1>


<p className="

text-gray-400

mt-4

text-lg

">

Explore workouts and build your perfect training plan

</p>


</div>








{/* Categories */}


<div className="

flex

flex-wrap

justify-center

gap-4

mb-12

">


{


["All","Chest","Back","Legs","Arms","Shoulder"]

.map((item)=>(


<button


key={item}


onClick={()=>setCategory(item)}



className={`

px-6

py-2.5

rounded-full

font-semibold

transition-all

duration-300

border

${

category===item

?

"bg-red-500 text-white border-red-500 shadow-lg shadow-red-500/30"

:

"bg-white/5 text-gray-300 border-white/10 hover:bg-green-500 hover:text-black"

}

`}



>


{item}


</button>


))


}


</div>









{/* Cards */}



<div className="

grid

md:grid-cols-3

gap-8

">





{


filtered.map((exercise,index)=>(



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





<div className="text-4xl">


🔥


</div>



</div>








<h2 className="

text-2xl

font-bold

mt-6

">


{exercise.name}


</h2>





<p className="

text-red-400

font-semibold

mt-2

">


{exercise.type}


</p>









{/* Stats */}


<div className="

mt-6

space-y-3

">



<div className="

flex

items-center

gap-3

bg-black/40

rounded-xl

p-3

">


<Flame

size={18}

className="text-red-400"

/>


<span>

{exercise.sets}

</span>


</div>





<div className="

flex

items-center

gap-3

bg-black/40

rounded-xl

p-3

">


<Target

size={18}

className="text-green-400"

/>


<span>

{exercise.reps}

</span>


</div>







<div className="

flex

items-center

gap-3

bg-black/40

rounded-xl

p-3

">


<CheckCircle

size={18}

className="text-yellow-400"

/>


<span>

{exercise.level}

</span>


</div>



</div>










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



export default ExerciseLibrary;