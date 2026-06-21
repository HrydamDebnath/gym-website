import React, { useState } from "react";
import { Calculator, Flame } from "lucide-react";


const BMI = () => {


const [weight,setWeight] = useState("");
const [height,setHeight] = useState("");
const [bmi,setBmi] = useState(null);



const calculateBMI = () => {

const heightMeter = height / 100;

const result = weight / (heightMeter * heightMeter);

setBmi(result.toFixed(1));

};



const getStatus = () => {


if(bmi < 18.5)

return "Underweight";


else if(bmi < 25)

return "Normal Weight";


else if(bmi < 30)

return "Overweight";


else

return "Obese";


};



return (

<div className="
min-h-screen
bg-[#0b0b0b]
text-white
pt-24
px-6
">


<div className="
max-w-6xl
mx-auto
">



<div className="
text-center
mb-14
">


<h1 className="
text-5xl
font-semibold
tracking-tight
">

Fitness Calculator

</h1>


<p className="
text-gray-400
mt-4
text-lg
">

Track your health metrics and maintain your fitness goals

</p>


</div>





<div className="
grid
md:grid-cols-2
gap-8
">





{/* BMI CARD */}



<div className="
bg-[#121212]
rounded-3xl
p-10
border
border-white/10
shadow-xl
">



<div className="
flex
items-center
gap-4
mb-8
">


<div className="
bg-green-500/10
p-4
rounded-xl
">


<Calculator
size={38}
className="text-green-500"
/>


</div>



<div>


<h2 className="
text-2xl
font-semibold
">

BMI Calculator

</h2>


<p className="
text-gray-400
text-sm
">

Calculate your body mass index

</p>


</div>


</div>






<input

type="number"

placeholder="Weight (kg)"

value={weight}

onChange={(e)=>setWeight(e.target.value)}

className="
w-full
bg-[#0b0b0b]
border
border-gray-700
rounded-xl
px-5
py-4
mb-5
text-white
focus:outline-none
focus:border-green-500
transition
"

/>






<input

type="number"

placeholder="Height (cm)"

value={height}

onChange={(e)=>setHeight(e.target.value)}

className="
w-full
bg-[#0b0b0b]
border
border-gray-700
rounded-xl
px-5
py-4
text-white
focus:outline-none
focus:border-green-500
transition
"

/>






<button

onClick={calculateBMI}

className="
mt-6
w-full
bg-green-500
text-black
font-semibold
py-4
rounded-xl
hover:bg-green-400
transition
"

>

Calculate BMI

</button>






{

bmi &&


<div className="
mt-8
bg-[#0b0b0b]
rounded-2xl
p-6
border
border-gray-800
">


<div className="
flex
justify-between
items-center
">


<h3 className="
text-lg
text-gray-400
">

BMI Result

</h3>


<span className="
text-3xl
font-bold
text-green-500
">

{bmi}

</span>


</div>



<p className="
mt-4
text-gray-300
">

Status :

<span className="
ml-2
text-white
font-medium
">

{getStatus()}

</span>

</p>



</div>


}



</div>









{/* CALORIES */}





<div className="
bg-[#121212]
rounded-3xl
p-10
border
border-white/10
shadow-xl
">





<div className="
flex
items-center
gap-4
mb-8
">


<div className="
bg-red-500/10
p-4
rounded-xl
">


<Flame

size={38}

className="text-red-500"

/>


</div>




<div>


<h2 className="
text-2xl
font-semibold
">

Daily Calories

</h2>


<p className="
text-gray-400
text-sm
">

Recommended daily intake

</p>


</div>



</div>






<div className="
bg-[#0b0b0b]
rounded-2xl
p-8
border
border-gray-800
">


<h3 className="
text-5xl
font-bold
">

2200

<span className="
text-lg
text-gray-400
ml-2
">

kcal/day

</span>


</h3>


</div>







<div className="
mt-8
space-y-4
">



<div className="
flex
justify-between
bg-[#0b0b0b]
p-5
rounded-xl
border
border-gray-800
">

<span>

🔥 Fat Loss

</span>

<span className="text-gray-400">

1800 kcal

</span>


</div>





<div className="
flex
justify-between
bg-[#0b0b0b]
p-5
rounded-xl
border
border-gray-800
">


<span>

💪 Muscle Gain

</span>


<span className="text-gray-400">

2800 kcal

</span>


</div>





<div className="
flex
justify-between
bg-[#0b0b0b]
p-5
rounded-xl
border
border-gray-800
">


<span>

⚡ Maintenance

</span>


<span className="text-gray-400">

2200 kcal

</span>


</div>





</div>





</div>





</div>



</div>


</div>


)

}


export default BMI;