import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";


const Contact = () => {


  return (


    <div
      id="contact"
      className="
      bg-gray-100
      dark:bg-dark
      dark:text-white
      "
    >


      <div
        className="
        max-w-7xl
        mx-auto
        flex
        flex-col
        items-center
        py-20
        px-4
        md:px-8
        "
      >


        {/* Header */}


        <h2
          className="
          text-3xl
          md:text-4xl
          font-bold
          text-primary
          mb-4
          text-center
          "
        >

          Get In Touch With FitBody

        </h2>



        <p
          className="
          text-gray-600
          dark:text-gray-300
          text-center
          max-w-xl
          mb-12
          "
        >

          Have questions about our fitness programs, personal training,
          membership plans, or nutrition guidance? Our team is here to
          help you start your fitness journey with confidence.

        </p>





        <div
          className="
          grid
          md:grid-cols-2
          gap-10
          w-full
          "
        >





          {/* Contact Form */}


          <div
            className="
            bg-white
            dark:bg-[#28282B]
            shadow-lg
            rounded-xl
            p-8
            "
          >


            <form className="flex flex-col space-y-6">


              <div>

                <label
                  className="
                  block
                  text-sm
                  font-medium
                  text-gray-700
                  dark:text-gray-300
                  "
                >

                  Full Name

                </label>


                <input

                  type="text"

                  className="
                  mt-1
                  p-3
                  block
                  w-full
                  border
                  border-gray-300
                  dark:bg-dark
                  rounded-md
                  "

                  placeholder="Enter your name"

                />


              </div>






              <div>


                <label

                  className="
                  block
                  text-sm
                  font-medium
                  text-gray-700
                  dark:text-gray-300
                  "

                >

                  Email Address

                </label>



                <input

                  type="email"

                  className="
                  mt-1
                  p-3
                  block
                  w-full
                  border
                  border-gray-300
                  dark:bg-dark
                  rounded-md
                  "

                  placeholder="example@gmail.com"

                />



              </div>







              <div>


                <label

                  className="
                  block
                  text-sm
                  font-medium
                  text-gray-700
                  dark:text-gray-300
                  "

                >

                  Message

                </label>



                <textarea


                  rows="4"

                  className="
                  mt-1
                  p-3
                  block
                  w-full
                  border
                  border-gray-300
                  dark:bg-dark
                  rounded-md
                  "


                  placeholder="Write your message..."

                />


              </div>







              <button


                className="
                bg-primary
                text-white
                py-3
                rounded-md
                font-semibold
                hover:bg-black
                transition
                "


              >

                Send Message

              </button>




            </form>


          </div>









          {/* Location Section */}


          <div

            className="
            bg-white
            dark:bg-[#28282B]
            shadow-lg
            rounded-xl
            p-8
            flex
            flex-col
            gap-8
            "

          >




            <div>


              <h3

                className="
                text-2xl
                font-semibold
                text-primary
                mb-5
                "

              >

                Visit Our Gym

              </h3>






              <div
                className="
                flex
                gap-3
                items-center
                text-gray-600
                dark:text-gray-300
                mb-5
                "
              >

                <MapPin className="text-primary"/>


                <p>

                  FitBody Fitness Center <br />

                  45 Strength Street,
                  Fitness City

                </p>


              </div>






              <div
                className="
                flex
                gap-3
                items-center
                text-gray-600
                dark:text-gray-300
                mb-5
                "
              >


                <Phone className="text-primary"/>


                <p>

                  +91 98765 43210

                </p>


              </div>






              <div
                className="
                flex
                gap-3
                items-center
                text-gray-600
                dark:text-gray-300
                "
              >


                <Mail className="text-primary"/>


                <p>

                  support@fitbodygym.com

                </p>



              </div>




            </div>









            {/* Map */}



            <div className="w-full h-64">


              <iframe

title="FitBody Gym Location"

className="
w-full
h-full
rounded-lg
"

src="https://www.google.com/maps?q=FitBody%20Fitness%20Center&output=embed"

loading="lazy"

/>


            </div>






          </div>





        </div>





      </div>



    </div>



  )

}


export default Contact;