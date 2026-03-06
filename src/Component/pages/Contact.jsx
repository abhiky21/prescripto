import React from "react";
import contact_img from "../../assets/contact_image.png";

function Contact() {
  return (
    <div>
      <div>
        <h1 className="text-center py-6 text-3xl font-bold text-gray-500">
          CONTACT <span className="text-black">US</span>
        </h1>
        <div className="flex flex-col md:flex-row gap-16">
          <img src={contact_img} className="w-[300px]" alt="" />
          <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-semibold">OUR OFFICE</h1>
            <p className="text-gray-500">
              G1 OM Tower <br />
              Alpha I Commercial, Greater Noida, Up, India
            </p>
            <p className="text-gray-500">
              Tel: 1234567890 <br />
              Email: contact@prescripto.com
            </p>
            <h1 className="text-2xl font-semibold">Careers at PRESCRIPTO</h1>
            <p className="text-gray-500">
              Learn more about our teams and job openings
            </p>

            <button className="border-2 py-4 px-6 hover:bg-black hover:text-white transition-all duration-500">
              Explore Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
