import React from "react";
import { CalendarDays, Clock, Dumbbell, UserRound } from "lucide-react";


const Schedule = () => {



const schedule = [


{
day:"Monday",
workout:"Chest + Triceps",
time:"6:00 AM - 7:30 AM",
trainer:"Alex"
},


{
day:"Tuesday",
workout:"Back + Biceps",
time:"6:00 AM - 7:30 AM",
trainer:"John"
},


{
day:"Wednesday",
workout:"Leg Workout",
time:"7:00 AM - 8:30 AM",
trainer:"Mike"
},


{
day:"Thursday",
workout:"Shoulder + Core",
time:"6:00 PM - 7:30 PM",
trainer:"Alex"
},


{
day:"Friday",
workout:"Full Body Training",
time:"5:00 PM - 6:30 PM",
trainer:"John"
},


{
day:"Saturday",
workout:"Cardio + HIIT",
time:"8:00 AM - 9:00 AM",
trainer:"Mike"
},


{
day:"Sunday",
workout:"Rest & Recovery",
time:"No Training",
trainer:"-"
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


Workout Schedule 📅


</h1>





<p className="

text-gray-400

text-lg

mt-4

">


Stay consistent and complete your weekly transformation plan


</p>




</div>









<div className="


grid


md:grid-cols-2


lg:grid-cols-3


gap-8


">







{

schedule.map((item,index)=>(



<div


key={index}



className="



group



bg-white/5



backdrop-blur-xl



border



border-white/10



rounded-3xl



p-7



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



<CalendarDays

size={35}

className="text-green-400"

/>



</div>








<div className="


bg-red-500/20


p-3


rounded-xl


">



<Dumbbell

size={35}

className="text-red-400"

/>


</div>







</div>









{/* Day */}



<div className="mt-7">



<span className="


bg-red-500/20


text-red-400


px-4


py-1


rounded-full


font-semibold


text-sm


">


{item.day}


</span>




<h2 className="


text-3xl


font-bold


mt-5


">


{item.workout}


</h2>



</div>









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

className="text-green-400"

/>


<div>


<p className="text-gray-400 text-sm">

Timing

</p>


<p className="font-semibold">

{item.time}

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



<UserRound

size={20}

className="text-red-400"

/>


<div>


<p className="text-gray-400 text-sm">

Trainer

</p>


<p className="font-semibold">

{item.trainer}

</p>


</div>



</div>







</div>









<button


className="



mt-7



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



shadow-red-500/30



"



>


Join Session 🚀


</button>






</div>



))



}






</div>








</div>





</div>



)

}


export default Schedule;