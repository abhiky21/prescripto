import React from "react";
import about_img from "../../assets/about_image.png";

function Aboutus() {
  return (
    <div>
      <div className="">
        <h1 className="text-center text-3xl font-semibold py-6">ABOUT US</h1>
        <div className="flex flex-col mx-5  sm:mx-0 md:flex-row justify-center items-center gap-16 my-6">
          <img src={about_img} className="w-full md:max-w-[300px] " alt="" />
          <div className="flex flex-col justify-center gap-8 md:w-2/4 text-sm text-gray-600 ">
            <p>
              Welcome To Prescripto. Your Trusted Partner In Managing Your
              Healthcare Needs Conviently And Efficiently. At Prescripto, We
              Understand The Challenges Individuals Face When It Comes To
              Scheduling Doctor Appointment And Managing Their Health Records
            </p>
            <p>
              Prescripto Is Committed To Excellence In Healthcare Technology. We
              Continuously Strive To Enhance Our Platform, Integrating The
              Latest Advancements To Improve User Experience And Deliver
              Superior Service. Whether You're Booking Your First Appointment Or
              Managing Ongoing Care, Prescripto Is Here To Support You Every
              Step Of The Way.
            </p>
            <p className="text-gray-950 font-semibold">Our Vision</p>
            <p>
              Our Vision At Prescripto Is To Create A Seamless Healthcare
              Experience For Every User. We Aim To Bridge The Gap Between
              Patients And Healthcare Providers, Making It Easier For You To
              Access The Care You Need, When You Need It.
            </p>
          </div>
        </div>
        <div className="py-6 text-center sm:text-start">
          <p className="text-2xl font-semibold py-4">WHY CHOOSE US ?</p>
          <div className="flex flex-col md:flex-row">
            <div className="border-2 flex flex-col gap-4 hover:bg-blue-400 hover:text-gray-50 transition-all duration-500 py-8 px-8 sm:py-16 sm:px-10">
              <h1 className="text-2xl  font-semibold">Efficiency:</h1>
              <p className="text-gray-500 font-sans text-xl">
                Streamlined Appointment Scheduling That Fits Into Your Busy
                Lifestyle
              </p>
            </div>
            <div className="border-2 flex flex-col gap-4 hover:bg-blue-400 hover:text-gray-50 transition-all duration-500 py-8 px-8 sm:py-16 sm:px-10">
              <h1 className="text-2xl font-semibold">Convenience:</h1>
              <p className="text-gray-500 font-sans text-xl">
                Access To A Network Of Trusted Healthcare Professionals In Your
                Area
              </p>
            </div>
            <div className="border-2 flex flex-col gap-4 hover:bg-blue-400 hover:text-gray-50 transition-all duration-500 py-8 px-8 sm:py-16 sm:px-10">
              <h1 className="text-2xl font-semibold">Personalization:</h1>
              <p className="text-gray-500 font-sans text-xl">
                Tailored Recommendations And Reminders To Help You Stay On Top
                Of Your Health
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Aboutus;
