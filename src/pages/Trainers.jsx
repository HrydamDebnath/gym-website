import React from "react";
import {
  Award,
  Dumbbell,
  HeartPulse,
  Users,
  Star,
  UserRound
} from "lucide-react";



const trainers = [

{
id:1,
name:"Alex Morgan",
role:"Strength Coach",
experience:"12 Years Experience",
image:
"https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=800"
},


{
id:2,
name:"Sarah Lee",
role:"Cardio Specialist",
experience:"8 Years Experience",
image:
"https://images.unsplash.com/photo-1544717305-2782549b5136?w=800"
},


{
id:3,
name:"David Smith",
role:"Nutrition Expert",
experience:"10 Years Experience",
image:
"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800"
}

];





const Trainers = () => {



return (


<div className="

min-h-screen

bg-gradient-to-br

from-black

via-[#0b0b0b]

to-red-950

text-white

">







{/* HERO */}



<section className="

relative

h-[75vh]

flex

items-center

justify-center

overflow-hidden

">



<img


src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600"

alt="gym"

className="

absolute

inset-0

w-full

h-full

object-cover

opacity-25

"


/>





<div className="

absolute

inset-0

bg-gradient-to-b

from-black/40

to-black

">


</div>






<div className="relative z-10 text-center px-5">



<h1 className="


text-5xl


md:text-7xl


font-extrabold


bg-gradient-to-r


from-red-500


to-orange-400


text-transparent


bg-clip-text


">


ELITE TRAINERS


</h1>





<p className="

mt-6

text-gray-300

text-lg

max-w-3xl

mx-auto

">


Train with certified professionals who help you build strength,
confidence and achieve your dream physique.


</p>




<button className="

mt-8

px-8

py-4

rounded-xl

bg-red-500

font-bold

hover:scale-105

transition

shadow-lg

shadow-red-500/30

">


Meet Our Coaches


</button>



</div>




</section>









{/* STATS */}



<section className="py-16 px-5">



<div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">







{

[

{
icon:Users,
number:"5000+",
text:"Members Trained"
},

{
icon:Award,
number:"25+",
text:"Certifications"
},

{
icon:Dumbbell,
number:"15+",
text:"Years Experience"
},

{
icon:HeartPulse,
number:"100%",
text:"Client Satisfaction"
}

].map((item,index)=>{


const Icon=item.icon;


return(


<div

key={index}

className="

bg-white/5

backdrop-blur-xl

border

border-white/10

rounded-3xl

p-7

text-center

hover:-translate-y-2

transition

"


>



<Icon

size={40}

className="

mx-auto

text-green-400

mb-4

"

/>



<h2 className="

text-4xl

font-bold

text-red-500

">


{item.number}


</h2>



<p className="text-gray-400 mt-2">


{item.text}


</p>



</div>



)


})


}




</div>


</section>









{/* TRAINERS */}



<section className="py-20 px-5">


<div className="max-w-7xl mx-auto">





<div className="text-center mb-14">


<h2 className="

text-5xl

font-bold

">


Meet The Team


</h2>


<div className="

w-24

h-1

bg-red-500

mx-auto

mt-5

">


</div>




<p className="

text-gray-400

mt-5

max-w-2xl

mx-auto

">


Expert coaches combining fitness science,
experience and dedication.


</p>



</div>









<div className="grid md:grid-cols-3 gap-8">





{

trainers.map((trainer)=>(



<div


key={trainer.id}



className="


group


bg-white/5


backdrop-blur-xl


border


border-white/10


rounded-3xl


overflow-hidden


shadow-xl


hover:-translate-y-3


transition-all


duration-300


"

>



<div className="overflow-hidden">


<img


src={trainer.image}

alt={trainer.name}

className="

w-full

h-[420px]

object-cover

group-hover:scale-110

transition

duration-700

"


/>


</div>







<div className="p-7 text-center">



<div className="

flex

justify-center

gap-1

text-yellow-400

mb-3

">


<Star fill="currentColor"/>

<Star fill="currentColor"/>

<Star fill="currentColor"/>

<Star fill="currentColor"/>

<Star fill="currentColor"/>


</div>






<h3 className="

text-3xl

font-bold

">


{trainer.name}


</h3>




<p className="

text-green-400

mt-3

font-semibold

">


{trainer.role}


</p>




<p className="

text-gray-400

mt-3

">


{trainer.experience}


</p>








<button

className="

mt-6

flex

items-center

gap-2

mx-auto

bg-gradient-to-r

from-red-500

to-orange-500

px-6

py-3

rounded-xl

font-bold

hover:scale-105

transition

"


>


<UserRound size={18}/>


View Profile


</button>





</div>







</div>



))


}




</div>






</div>


</section>









{/* CTA */}



<section className="py-20 px-5">



<div className="

max-w-5xl

mx-auto

bg-gradient-to-r

from-red-600

to-orange-500

rounded-3xl

p-10

text-center

shadow-xl

">



<h2 className="

text-4xl

font-bold

">


Ready To Transform Your Body?


</h2>



<p className="mt-4 text-lg">


Train with elite coaches and achieve your goals faster.


</p>






<button

className="

mt-8

bg-black

px-8

py-4

rounded-xl

font-bold

hover:scale-105

transition

"


>


Book Free Consultation


</button>



</div>



</section>






</div>


)

}


export default Trainers;