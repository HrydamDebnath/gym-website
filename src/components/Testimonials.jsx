import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const TestimonialData = [
    {
        id: 1,
        name: "Payal Sharma",
        text: "FitBody completely transformed my fitness journey. The workout plans, guidance, and motivation helped me stay consistent and achieve my goals faster.",
        img: "https://picsum.photos/101/101",
    },
    {
        id: 2,
        name: "Rohit Verma",
        text: "The trainers are extremely supportive and the personalized fitness approach made my workouts more effective and enjoyable.",
        img: "https://picsum.photos/102/102",
    },
    {
        id: 3,
        name: "Aman Singh",
        text: "From nutrition guidance to daily workouts, everything is perfectly structured. I have improved my strength, confidence, and overall lifestyle.",
        img: "https://picsum.photos/104/104",
    },
    {
        id: 4,
        name: "Ankit Kumar",
        text: "A great fitness platform for anyone looking to build discipline, improve health, and achieve long-term results with expert support.",
        img: "https://picsum.photos/103/103",
    },
];


const Testimonials = () => {


    const settings = {

        dots: true,
        arrows: true,
        infinite: true,
        speed: 500,

        slidesToScroll: 1,

        autoplay: true,
        autoplaySpeed: 2000,

        cssEase: "linear",

        pauseOnHover: true,
        pauseOnFocus: true,


        responsive: [

            {
                breakpoint: 10000,

                settings: {

                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,

                },

            },


            {
                breakpoint: 1024,

                settings: {

                    slidesToShow: 2,
                    slidesToScroll: 1,
                    initialSlide: 2,

                },

            },


            {
                breakpoint: 640,

                settings: {

                    slidesToShow: 1,
                    slidesToScroll: 1,

                },

            },


        ],


    };



    return (


        <div
            id="testimonials"
            className="
            py-20
            overflow-x-hidden
            px-7
            md:px-0
            dark:bg-black
            bg-white
            dark:text-white
            "
        >


            <div className="max-w-7xl mx-auto">


                {/* Header */}


                <div
                    className="
                    text-center
                    mb-10
                    max-w-[600px]
                    mx-auto
                    "
                >


                    <h2
                        className="
                        text-3xl
                        md:text-4xl
                        font-bold
                        text-primary
                        mb-4
                        "
                    >

                        What Our Members Say

                    </h2>



                    <p
                        className="
                        text-gray-600
                        dark:text-gray-300
                        max-w-xl
                        mx-auto
                        "
                    >

                        Real experiences from people who improved their
                        strength, confidence, and lifestyle with our
                        professional fitness programs.

                    </p>



                </div>





                {/* Cards */}



                <div>


                    <Slider {...settings}>


                        {


                        TestimonialData.map((data)=>(



                            <div
                                className="my-6"
                                key={data.id}
                            >



                                <div
                                    className="
                                    flex
                                    flex-col
                                    gap-4
                                    shadow-lg
                                    py-8
                                    px-6
                                    mx-4
                                    rounded-xl
                                    dark:bg-dark
                                    bg-slate-100
                                    relative
                                    hover:scale-105
                                    transition
                                    duration-300
                                    "
                                >



                                    <div className="mb-4">


                                        <img

                                            src={data.img}

                                            alt={data.name}

                                            className="
                                            rounded-full
                                            w-20
                                            h-20
                                            object-cover
                                            "

                                        />


                                    </div>




                                    <div
                                        className="
                                        flex
                                        flex-col
                                        items-center
                                        gap-4
                                        "
                                    >


                                        <div className="space-y-3">


                                            <p
                                                className="
                                                text-sm
                                                text-gray-500
                                                dark:text-gray-300
                                                text-start
                                                "
                                            >

                                                {data.text}

                                            </p>




                                            <h1

                                                className="
                                                text-xl
                                                font-bold
                                                text-black/80
                                                dark:text-primary
                                                "
                                            >

                                                {data.name}


                                            </h1>


                                        </div>



                                    </div>





                                    <p

                                        className="
                                        text-primary/20
                                        text-9xl
                                        font-serif
                                        absolute
                                        top-0
                                        right-0
                                        "

                                    >

                                        ,,

                                    </p>




                                </div>



                            </div>



                        ))



                        }



                    </Slider>



                </div>




            </div>


        </div>


    )

}


export default Testimonials;