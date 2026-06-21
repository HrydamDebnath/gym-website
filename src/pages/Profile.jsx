import React from "react";
import { User, Target, Weight, Ruler, Crown, Edit3, Sparkles } from "lucide-react";


const Profile = () => {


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





<div className="max-w-6xl mx-auto">







{/* Header */}



<div className="mb-14">


<h1 className="

text-5xl

font-extrabold

bg-gradient-to-r

from-red-500

to-orange-400

text-transparent

bg-clip-text

">


My Profile 👤


</h1>



<p className="

text-gray-400

mt-3

text-lg

">


Track your fitness journey and progress


</p>



</div>










<div className="

grid

md:grid-cols-3

gap-8

">







{/* Profile Card */}



<div className="


bg-white/5


backdrop-blur-xl


border


border-white/10


rounded-3xl


p-8


shadow-xl


hover:-translate-y-3


transition


">





<div className="flex flex-col items-center text-center">






<div className="

w-28

h-28

rounded-full

bg-gradient-to-br

from-red-500

to-orange-500

flex

items-center

justify-center

shadow-lg

shadow-red-500/30

">


<User

size={65}

className="text-white"

/>


</div>







<h2 className="

text-3xl

font-bold

mt-6

">


John Doe


</h2>





<p className="

text-gray-400

mt-2

">


Fitness Enthusiast


</p>







<button


className="


mt-6


flex


items-center


gap-2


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


<Edit3 size={18}/>


Edit Profile


</button>






</div>







</div>









{/* Body Stats */}



<div className="


bg-white/5


backdrop-blur-xl


border


border-white/10


rounded-3xl


p-8


shadow-xl


hover:-translate-y-3


transition


">



<h2 className="

text-2xl

font-bold

mb-7

">


Body Stats 📊


</h2>






<div className="space-y-5">





<div className="

flex

items-center

gap-4

bg-black/40

p-4

rounded-xl

">


<div className="

bg-green-500/20

p-3

rounded-lg

">


<Weight

className="text-green-400"

/>


</div>



<div>

<p className="text-gray-400 text-sm">

Weight

</p>


<p className="font-bold text-lg">

72 kg

</p>


</div>



</div>








<div className="

flex

items-center

gap-4

bg-black/40

p-4

rounded-xl

">


<div className="

bg-green-500/20

p-3

rounded-lg

">


<Ruler

className="text-green-400"

/>


</div>



<div>


<p className="text-gray-400 text-sm">

Height

</p>


<p className="font-bold text-lg">

175 cm

</p>


</div>


</div>






</div>



</div>









{/* Goal */}



<div className="


bg-white/5


backdrop-blur-xl


border


border-white/10


rounded-3xl


p-8


shadow-xl


hover:-translate-y-3


transition


">



<h2 className="

text-2xl

font-bold

mb-7

">


Fitness Goal 🎯


</h2>







<div className="

flex

items-center

gap-4

bg-black/40

p-5

rounded-xl

">



<div className="

bg-red-500/20

p-3

rounded-lg

">


<Target

className="text-red-400"

/>


</div>




<div>


<p className="text-gray-400 text-sm">

Current Goal

</p>


<p className="font-bold text-lg">

Gain Muscle Mass

</p>



</div>



</div>








<div className="

mt-6

flex

items-center

gap-3

text-green-400

font-semibold

">


<Sparkles size={20}/>


Transformation Mode Active


</div>





</div>






</div>









{/* Membership */}



<div className="


mt-10


bg-gradient-to-r


from-red-500/20


to-orange-500/10


backdrop-blur-xl


border


border-red-500/40


rounded-3xl


p-8


shadow-xl


">






<div className="

flex

items-center

gap-4

">


<div className="

bg-yellow-500/20

p-3

rounded-xl

">


<Crown

className="text-yellow-400"

size={32}

/>


</div>




<div>


<h2 className="

text-3xl

font-bold

">


Elite Membership


</h2>


<p className="

text-gray-400

mt-2

">


Active until December 2026


</p>


</div>



</div>







<button

className="

mt-6

bg-yellow-500

text-black

px-6

py-3

rounded-xl

font-bold

hover:scale-105

transition

"

>


Manage Membership


</button>






</div>







</div>



</div>



)

}


export default Profile;