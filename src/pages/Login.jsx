import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaDumbbell } from "react-icons/fa";
import { Mail, Lock, LogIn } from "lucide-react";


const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  const handleLogin = () => {

    const admin =
      JSON.parse(localStorage.getItem("admin")) || [];

    const employees =
      JSON.parse(localStorage.getItem("employees")) || [];


    // ADMIN LOGIN

    const adminUser = admin.find(
      (user) =>
        user.email === email &&
        user.password === password
    );


    if (adminUser) {

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "admin",
          email: adminUser.email,
          name: "Admin",
        })
      );


      navigate("/home");

      return;

    }



    // EMPLOYEE LOGIN


    const employeeUser = employees.find(
      (user) =>
        user.email === email &&
        user.password === password
    );



    if (employeeUser) {


      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "employee",
          name: employeeUser.firstName,
          email: employeeUser.email,
        })
      );


      navigate("/home");

      return;

    }


    alert("Invalid Credentials");

  };





  return (

<div

className="

min-h-screen

flex

items-center

justify-center

bg-gradient-to-br

from-black

via-[#050505]

to-red-950

px-5

relative

overflow-hidden

"

>



{/* Glow Effects */}


<div

className="

absolute

w-[450px]

h-[450px]

bg-red-600

rounded-full

blur-[180px]

opacity-20

"

></div>



<div

className="

absolute

bottom-0

right-0

w-[300px]

h-[300px]

bg-green-500

rounded-full

blur-[180px]

opacity-10

"

></div>







<div

className="

w-full

max-w-md

bg-white/[0.06]

backdrop-blur-3xl

border

border-white/10

rounded-[32px]

p-8

shadow-2xl

relative

"

>






<div className="text-center mb-10">



<div

className="

w-24

h-24

mx-auto

rounded-3xl

bg-gradient-to-br

from-red-600

to-red-900

flex

items-center

justify-center

shadow-xl

shadow-red-500/30

"

>


<FaDumbbell

size={42}

className="text-white"

/>


</div>






<h1

className="

text-4xl

font-extrabold

mt-6

text-white

tracking-wide

"

>

FitBody Gym

</h1>





<p

className="

text-gray-400

mt-3

"

>

Welcome Back! Ready To Train?

</p>




</div>








<div className="space-y-5">





{/* Email */}


<div className="relative">


<Mail

size={20}

className="

absolute

left-4

top-4

text-green-400

"

/>



<input


type="email"

placeholder="Enter Email"


value={email}


onChange={(e)=>
setEmail(e.target.value)
}



className="

w-full

pl-12

p-4

rounded-2xl

bg-black/50

border

border-white/10

text-white

placeholder-gray-500

outline-none

focus:border-green-500

focus:ring-2

focus:ring-green-500/20

transition

"


/>



</div>







{/* Password */}



<div className="relative">


<Lock

size={20}

className="

absolute

left-4

top-4

text-green-400

"

/>





<input


type="password"

placeholder="Enter Password"


value={password}


onChange={(e)=>
setPassword(e.target.value)
}




className="

w-full

pl-12

p-4

rounded-2xl

bg-black/50

border

border-white/10

text-white

placeholder-gray-500

outline-none

focus:border-green-500

focus:ring-2

focus:ring-green-500/20

transition

"


/>



</div>









{/* Login Button */}



<button


onClick={handleLogin}



className="


w-full


py-4


rounded-2xl


bg-gradient-to-r


from-red-600


to-red-500


text-white


font-bold


flex


justify-center


items-center


gap-3


shadow-lg


shadow-red-500/30


hover:scale-105


hover:shadow-red-500/50


transition-all


duration-300



"


>


<LogIn size={22}/>


LOGIN


</button>







</div>









<div className="mt-8 text-center">


<p className="text-gray-400 text-sm">


Train Hard 💪 Stay Consistent 🔥


</p>


</div>







</div>







</div>


  );

};



export default Login;