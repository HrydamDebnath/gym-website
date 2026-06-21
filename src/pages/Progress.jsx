import React from "react";
import { TrendingUp, Weight, Ruler, Dumbbell, Trophy } from "lucide-react";


const Progress = () => {


const data = [


{
title:"Weight Loss",
current:"72 kg",
target:"65 kg",
progress:65
},


{
title:"Muscle Gain",
current:"42 kg Muscle",
target:"50 kg Muscle",
progress:75
},


{
title:"Workout Completion",
current:"120 Workouts",
target:"200 Workouts",
progress:60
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


Progress Tracker 📈


</h1>




<p className="

text-gray-400

text-lg

mt-4

">


Track your transformation and achieve your goals


</p>



</div>









{/* Progress Cards */}




<div className="

grid

md:grid-cols-3

gap-8

">





{


data.map((item,index)=>(



<div


key={index}



className="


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


<TrendingUp

className="text-green-400"

size={35}

/>


</div>





<div className="

bg-red-500/20

p-3

rounded-xl

">


<Dumbbell

className="text-red-400"

size={35}

/>


</div>



</div>








<h2 className="

text-2xl

font-bold

mt-7

">


{item.title}


</h2>









<div className="mt-6 space-y-3">



<div className="

bg-black/40

p-4

rounded-xl

">


<p className="text-gray-400 text-sm">

Current

</p>


<p className="

text-green-400

font-bold

text-lg

">


{item.current}


</p>


</div>








<div className="

bg-black/40

p-4

rounded-xl

">


<p className="text-gray-400 text-sm">

Target

</p>


<p className="

text-red-400

font-bold

text-lg

">


{item.target}


</p>


</div>






</div>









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







</div>



))


}




</div>









{/* Body Details */}




<div className="

mt-12

bg-white/5

backdrop-blur-xl

border

border-white/10

rounded-3xl

p-8

shadow-xl

">





<div className="flex items-center gap-3 mb-7">


<Trophy

className="text-yellow-400"

size={30}

/>



<h2 className="

text-3xl

font-bold

">


Body Details


</h2>



</div>










<div className="

grid

md:grid-cols-3

gap-6

">







<div className="

bg-black/40

p-6

rounded-2xl

flex

items-center

gap-4

">



<div className="

bg-green-500/20

p-3

rounded-xl

">


<Weight

className="text-green-400"

/>


</div>



<div>


<p className="text-gray-400">

Weight

</p>


<h3 className="text-2xl font-bold">

72 KG

</h3>


</div>



</div>








<div className="

bg-black/40

p-6

rounded-2xl

flex

items-center

gap-4

">


<div className="

bg-red-500/20

p-3

rounded-xl

">


<Ruler

className="text-red-400"

/>


</div>



<div>


<p className="text-gray-400">

Height

</p>


<h3 className="text-2xl font-bold">

178 CM

</h3>


</div>



</div>









<div className="

bg-black/40

p-6

rounded-2xl

flex

items-center

gap-4

">


<div className="

bg-green-500/20

p-3

rounded-xl

">


<Dumbbell

className="text-green-400"

/>


</div>



<div>


<p className="text-gray-400">

Training Days

</p>


<h3 className="text-2xl font-bold">

5 / Week

</h3>


</div>



</div>









</div>




</div>








</div>



</div>



)

}



export default Progress;