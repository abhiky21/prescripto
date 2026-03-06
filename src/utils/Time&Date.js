import { useState } from "react";
import zustand from "../Component/Store/zustand";


export const appointmentDate = () => {
     const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    //   const [dayes, setDayes] = useState([]);
    //   const [date, setDate] = useState();
    //   const [newDate, setNewDate] = useState();
    //   const [time, setTime] = useState([]);
    //   const [isActiveDate, setIsActiveDate] = useState(false);
    //   const [isActiveTime, setIsActiveTime] = useState(false);
      const { setDate, setDays, setTime } = zustand.getState();

    const today = new Date();
    const nextDays = [];

    for (let i = 0; i < 7; i++) {
      const nextday = new Date();
      nextday.setDate(today.getDate() + i);
      nextDays.push(days[nextday.getDay()]);
    }
    console.log(nextDays);
    setDays(nextDays)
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
  }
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
