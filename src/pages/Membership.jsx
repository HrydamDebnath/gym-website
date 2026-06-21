import React from "react";
import { Check, Crown, Sparkles } from "lucide-react";


const Membership = () => {



const plans = [


{
name:"Basic",
price:"₹999",
duration:"Monthly",
features:[
"Gym Equipment Access",
"Locker Room",
"Basic Workout Plan"
]
},



{
name:"Pro",
price:"₹1999",
duration:"Monthly",
popular:true,
features:[
"Everything in Basic",
"Trainer Guidance",
"Diet Plan",
"Group Classes"
]
},



{
name:"Elite",
price:"₹2999",
duration:"Monthly",
features:[
"Personal Trainer",
"Custom Diet",
"Premium Workout",
"24/7 Access"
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







{/* HEADER */}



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


Premium Membership 💳


</h1>



<p className="

text-gray-400

text-lg

mt-4

">


Choose the perfect plan and upgrade your fitness journey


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



className={`


relative


group


bg-white/5


backdrop-blur-xl


rounded-3xl


p-8


border


shadow-xl


transition-all


duration-300


hover:-translate-y-3


${

plan.popular

?

"border-red-500 scale-105 shadow-red-500/30"

:

"border-white/10 hover:border-green-500/40"

}


`}



>










{


plan.popular &&



<div className="

absolute

-top-4

left-1/2

-translate-x-1/2

bg-gradient-to-r

from-red-500

to-orange-500

px-5

py-2

rounded-full

flex

items-center

gap-2

font-bold

text-sm

shadow-lg

">


<Crown size={18}/>


Most Popular


</div>



}









<div className="

flex

justify-between

items-center

">



<h2 className="

text-3xl

font-bold

">


{plan.name}


</h2>





<div className="

bg-green-500/20

p-3

rounded-xl

">


<Sparkles

className="text-green-400"

size={25}

/>



</div>




</div>









<h3 className="

text-5xl

font-extrabold

mt-8

text-green-400

">


{plan.price}


<span className="

text-gray-400

text-sm

font-normal

">


/month


</span>


</h3>









<ul className="

mt-8

space-y-4

">


{


plan.features.map((feature,i)=>(



<li


key={i}



className="

flex

items-center

gap-3

text-gray-300

"


>



<div className="

bg-green-500/20

p-1

rounded-full

">


<Check

size={16}

className="text-green-400"

/>


</div>




{feature}



</li>



))


}



</ul>









<button


className="



mt-10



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


Choose Plan 🚀


</button>








</div>




))


}






</div>







</div>




</div>


)


}


export default Membership;