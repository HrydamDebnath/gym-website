import React, { useState } from "react";


const CalorieCalculator = () => {


  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [activity, setActivity] = useState(1.2);

  const [maintenance, setMaintenance] = useState(null);



  const calculateCalories = () => {

    if (!age || !weight || !height) return;


    let bmr;


    if (gender === "male") {

      bmr =
        10 * weight +
        6.25 * height -
        5 * age +
        5;

    } else {

      bmr =
        10 * weight +
        6.25 * height -
        5 * age -
        161;

    }


    const calories = Math.round(
      bmr * activity
    );


    setMaintenance(calories);

  };



  return (

<div className="
min-h-screen
bg-[#0b0b0b]
text-white
pt-28
px-6
pb-20
">


<div className="
max-w-5xl
mx-auto
">





{/* HEADER */}


<div className="
text-center
mb-14
">


<h1 className="
text-5xl
font-semibold
tracking-tight
">

Calorie Calculator

</h1>


<p className="
text-gray-400
mt-4
text-lg
">

Find your daily calorie requirement based on your lifestyle

</p>


</div>








{/* MAIN CARD */}



<div className="
bg-[#121212]
rounded-3xl
p-10
border
border-white/10
shadow-xl
">





<div className="
grid
md:grid-cols-2
gap-6
">







<input

type="number"

placeholder="Age"

value={age}

onChange={(e)=>setAge(e.target.value)}

className="
bg-[#0b0b0b]
border
border-gray-800
rounded-xl
px-5
py-4
outline-none
focus:border-green-500
transition
"

/>






<select

value={gender}

onChange={(e)=>setGender(e.target.value)}

className="
bg-[#0b0b0b]
border
border-gray-800
rounded-xl
px-5
py-4
outline-none
focus:border-green-500
transition
"


>


<option value="male">

Male

</option>


<option value="female">

Female

</option>


</select>









<input

type="number"

placeholder="Weight (kg)"

value={weight}

onChange={(e)=>setWeight(e.target.value)}

className="
bg-[#0b0b0b]
border
border-gray-800
rounded-xl
px-5
py-4
outline-none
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
bg-[#0b0b0b]
border
border-gray-800
rounded-xl
px-5
py-4
outline-none
focus:border-green-500
transition
"

/>










<select

value={activity}

onChange={(e)=>setActivity(Number(e.target.value))}

className="
bg-[#0b0b0b]
border
border-gray-800
rounded-xl
px-5
py-4
outline-none
focus:border-green-500
transition
md:col-span-2
"


>


<option value="1.2">

Sedentary

</option>


<option value="1.375">

Lightly Active

</option>


<option value="1.55">

Moderately Active

</option>


<option value="1.725">

Very Active

</option>


<option value="1.9">

Extra Active

</option>


</select>



</div>









<button

onClick={calculateCalories}

className="
mt-8
w-full
bg-green-500
text-black
font-semibold
py-4
rounded-xl
text-lg
hover:bg-green-400
transition
"

>

Calculate Calories

</button>










{
maintenance &&

<div className="
mt-10
grid
md:grid-cols-3
gap-5
">





<div className="
bg-[#0b0b0b]
border
border-gray-800
rounded-2xl
p-7
text-center
">


<p className="
text-gray-400
text-sm
">

Maintenance

</p>


<h3 className="
text-4xl
font-bold
text-green-500
mt-3
">

{maintenance}

</h3>


<p className="text-gray-500 mt-2">

kcal/day

</p>


</div>









<div className="
bg-[#0b0b0b]
border
border-gray-800
rounded-2xl
p-7
text-center
">


<p className="
text-gray-400
text-sm
">

Weight Loss

</p>


<h3 className="
text-4xl
font-bold
text-red-500
mt-3
">

{maintenance - 500}

</h3>


<p className="text-gray-500 mt-2">

kcal/day

</p>


</div>










<div className="
bg-[#0b0b0b]
border
border-gray-800
rounded-2xl
p-7
text-center
">


<p className="
text-gray-400
text-sm
">

Muscle Gain

</p>


<h3 className="
text-4xl
font-bold
text-green-500
mt-3
">

{maintenance + 300}

</h3>


<p className="text-gray-500 mt-2">

kcal/day

</p>


</div>








</div>

}



</div>





</div>


</div>


  );

};


export default CalorieCalculator;