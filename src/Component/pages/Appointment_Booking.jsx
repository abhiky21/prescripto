import React, { useEffect, useState } from "react";
import doc1 from "../../assets/doc1.png";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import { doctors } from "../Assets/assets";
// import { useMe } from "../../Contexts/UserContext";
import zustand from "../Store/zustand";
import * as userService from "../../service/user.service.js";

function Appointment() {
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const [dayes, setDayes] = useState([]);
  const [date, setDate] = useState();
  const [newDate, setNewDate] = useState();
  const [time, setTime] = useState([]);
  const [isActiveDate, setIsActiveDate] = useState(false);
  const [isActiveTime, setIsActiveTime] = useState(false);
  // const {fetchUser} = useMe()
  const { userid } = zustand();

  let navigateToLogin = useNavigate()
  let navigateToPage = useNavigate()

  let i = 0;
  let j = 30;
  useEffect(() => {
    const today = new Date();
    const nextDays = [];

    for (let i = 0; i < 7; i++) {
      const nextday = new Date();
      nextday.setDate(today.getDate() + i);
      nextDays.push(days[nextday.getDay()]);
    }
    console.log(nextDays);
    
    setDayes(nextDays);
    setDate(today.getDate());

    const min = today.getMinutes();
    const times = new Date();
    const nextTime = [];
    for (let i = 0; i < 20; i++) {
      var m = 30;

      if (min < 30) {
        var newmin = 30 - min;
        times.setMinutes(min + newmin + m);
        times.toTimeString();
      } else if (min >= 30) {
        var newmin = 60 - min;
        times.setMinutes(min + newmin + m);
        times.toTimeString();
      }
      // if(times.getHours() <= 8)
      nextTime.push(
        times.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );

      setTime(nextTime);
    }
  }, []);
  function handleDate(dat, da) {
    setIsActiveDate(dat);
    setNewDate(da);
    
    setIsActiveTime("");
  }
  function handleTime(tim) {
    if(isActiveDate) {

      setIsActiveTime(tim);
    }
    else {
      alert("Please select date")
    }
    
  }

  const { _id } = useParams();
  const details = doctors.find((id) => id._id === _id);
  const filtered = doctors.filter(
    (doc) => doc.speciality === details.speciality && doc.name !== details.name
  );

  const nave = useNavigate();

  const handleClick = (_id) => {
    nave(`/appointment/${_id}`);
  };

  const handleBookBtn = async () => {
     
        const value = JSON.stringify({doctor: details.name, date: newDate +" "+ isActiveDate + " Time: " + isActiveTime, department: details.speciality, status: "Booked", patientId: userid})
        const  { success, result }  = await userService.bookAppointment(value);
        console.log("data", result);
         if (success) {
          // userService.fetchedAppointment(result.patientId);          
          navigateToPage('/appointment-page')
        }
      
    }

  return (
    <div>
      <div>
        <div className="flex flex-col md:flex-row gap-6 my-8">
          <img
            src={details.image}
            className="bg-blue-600 rounded-2xl w-72"
            alt=""
          />
          <div className="flex flex-col gap-2 border-2 border-gray-600 rounded-xl p-8">
            <h1 className="text-2xl font-semibold">{details.name}</h1>
            <p className="text-sm text-gray-600">{details.speciality}</p>
            <p className=" text-gray-900 font-medium">About</p>
            <p className=" text-sm text-gray-600">{details.about}</p>
            <p className="text-gray-700 font-semibold">Appointment fee: ₹50</p>
          </div>
        </div>
        <div>
          <p className="text-lg p-4 font-medium">Booking slots</p>
          <div className="flex flex-col">
            <div
              className="flex flex-row gap-4 text-center mx-8 overflow-x-scroll"
              id="scrollbar-hide"
            >
              {dayes.map((d, index) => {
                const dat = date + index;
                
                
                
                 
                 return (
                <a
                key={index}
                onClick={() => handleDate(d, dat) }
                to="#"
                className={`${
                  isActiveDate === d ? "bg-blue-600 text-white" : "bg-white"
                } border border-gray-400 text-gray-500 py-8 min-w-16 rounded-full cursor-pointer hover:bg-blue-600 hover:text-white`}
                >
                  {d} <br />
                   
                  {dat}
                </a>
              )})}
            </div>
            <div
              className="flex flex-row my-4 mx-4 overflow-scroll"
              id="scrollbar-hide"
            >
              {time.map((t, index) => (
                <a
                onClick={() => handleTime(t)}
                  key={index}
                  className={`${!isActiveDate ? "bg-white" : isActiveTime === t ? "bg-blue-600 text-white" : "bg-white"} border  text-sm rounded-3xl py-1 px-4 mx-2 whitespace-nowrap border-gray-400 text-gray-500 hover:bg-blue-600 hover:text-white`}
                  href="#"
                >
                  {t}
                </a>
              ))}
            </div>
            <div className="mx-6 my-4">
              <button className="bg-blue-600 text-white py-4 px-8 text-sm font-semibold rounded-4xl" onClick={handleBookBtn}>Book an appointment</button>
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-semibold py-4 text-center">
          Related Doctors
        </h1>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 my-5 sm:mx-0">
          {filtered.map((filt) => (
            <div
              key={filt._id}
              onClick={() => handleClick(filt._id)}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
            >
              <img
                src={filt.image}
                alt={filt.name}
                className="bg-blue-100 w-full object-cover"
              />
              <div className="px-4 my-2">
                <p className="text-green-400 text-sm">&#9679; Available</p>
                <h1 className="text-xl font-semibold">{filt.name}</h1>
                <p className="text-sm">{filt.speciality}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center my-10">
          <Link
            to="/doctors"
            className="bg-gray-200 rounded-4xl px-12 py-2  cursor-pointer active:bg-gray-300 "
          >
            More
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Appointment;
