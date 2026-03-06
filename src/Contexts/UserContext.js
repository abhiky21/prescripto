// import { useContext, createContext, useState } from "react";
// import group_profiles from "../assets/group_profiles.png";
// import Dermatologist from "../assets/Dermatologist.svg";
// import Gastroenterologist from "../assets/Gastroenterologist.svg";
// import General_physician from "../assets/General_physician.svg";
// import Gynecologist from "../assets/Gynecologist.svg";
// import Neurologist from "../assets/Neurologist.svg";
// import Pediatricians from "../assets/Pediatricians.svg";
// import doc1 from "../assets/doc1.png";
// import doc2 from "../assets/doc2.png";
// import doc3 from "../assets/doc3.png";
// import doc4 from "../assets/doc4.png";
// import doc5 from "../assets/doc5.png";
// import doc6 from "../assets/doc6.png";
// import doc7 from "../assets/doc7.png";
// import doc8 from "../assets/doc8.png";
// import doc9 from "../assets/doc9.png";
// import doc10 from "../assets/doc10.png";
// import doc11 from "../assets/doc11.png";
// import doc12 from "../assets/doc12.png";
// import doc13 from "../assets/doc13.png";
// import doc14 from "../assets/doc14.png";
// import doc15 from "../assets/doc15.png";
// import appointment_img from "../assets/appointment_img.png";
// import logo from "../assets/logo.svg";



// export const specialityData = [
//   {
//     speciality: "General physician",
//     dept_id: 0,
//     image: General_physician,
//   },
//   {
//     speciality: "Gynecologist",
//     dept_id: 1,
//     image: Gynecologist,
//   },
//   {
//     speciality: "Dermatologist",
//     dept_id: 2,
//     image: Dermatologist,
//   },
//   {
//     speciality: "Pediatricians",
//     dept_id: 3,
//     image: Pediatricians,
//   },
//   {
//     speciality: "Neurologist",
//     dept_id: 4,
//     image: Neurologist,
//   },
//   {
//     speciality: "Gastroenterologist",
//     dept_id: 5,
//     image: Gastroenterologist,
//   },
// ];


// export const doctors = [
//   {
//     _id: "doc1",
//     dept_id: 0,
//     name: "Dr. Richard James",
//     image: doc1,
//     speciality: "General physician",
//     degree: "MBBS",
//     experience: "4 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 50,
//     address: {
//       line1: "17th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc2",
//     dept_id: 1,
//     name: "Dr. Emily Larson",
//     image: doc2,
//     speciality: "Gynecologist",
//     degree: "MBBS",
//     experience: "3 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 60,
//     address: {
//       line1: "27th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc3",
//     dept_id: 2,
//     name: "Dr. Sarah Patel",
//     image: doc3,
//     speciality: "Dermatologist",
//     degree: "MBBS",
//     experience: "1 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 30,
//     address: {
//       line1: "37th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc4",
//     dept_id: 3,
//     name: "Dr. Christopher Lee",
//     image: doc4,
//     speciality: "Pediatricians",
//     degree: "MBBS",
//     experience: "2 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 40,
//     address: {
//       line1: "47th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc5",
//     dept_id: 4,
//     name: "Dr. Jennifer Garcia",
//     image: doc5,
//     speciality: "Neurologist",
//     degree: "MBBS",
//     experience: "4 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 50,
//     address: {
//       line1: "57th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc6",
//     dept_id: 4,
//     name: "Dr. Andrew Williams",
//     image: doc6,
//     speciality: "Neurologist",
//     degree: "MBBS",
//     experience: "4 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 50,
//     address: {
//       line1: "57th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc7",
//     dept_id: 0,
//     name: "Dr. Christopher Davis",
//     image: doc7,
//     speciality: "General physician",
//     degree: "MBBS",
//     experience: "4 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 50,
//     address: {
//       line1: "17th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc8",
//     dept_id: 1,
//     name: "Dr. Timothy White",
//     image: doc8,
//     speciality: "Gynecologist",
//     degree: "MBBS",
//     experience: "3 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 60,
//     address: {
//       line1: "27th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc9",
//     dept_id: 2,
//     name: "Dr. Ava Mitchell",
//     image: doc9,
//     speciality: "Dermatologist",
//     degree: "MBBS",
//     experience: "1 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 30,
//     address: {
//       line1: "37th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc10",
//     dept_id: 3,
//     name: "Dr. Jeffrey King",
//     image: doc10,
//     speciality: "Pediatricians",
//     degree: "MBBS",
//     experience: "2 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 40,
//     address: {
//       line1: "47th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc11",
//     dept_id: 4,
//     name: "Dr. Zoe Kelly",
//     image: doc11,
//     speciality: "Neurologist",
//     degree: "MBBS",
//     experience: "4 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 50,
//     address: {
//       line1: "57th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc12",
//     dept_id: 4,
//     name: "Dr. Patrick Harris",
//     image: doc12,
//     speciality: "Neurologist",
//     degree: "MBBS",
//     experience: "4 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 50,
//     address: {
//       line1: "57th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc13",
//     dept_id: 0,
//     name: "Dr. Chloe Evans",
//     image: doc13,
//     speciality: "General physician",
//     degree: "MBBS",
//     experience: "4 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 50,
//     address: {
//       line1: "17th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc14",
//     dept_id: 1,
//     name: "Dr. Ryan Martinez",
//     image: doc14,
//     speciality: "Gynecologist",
//     degree: "MBBS",
//     experience: "3 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 60,
//     address: {
//       line1: "27th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
//   {
//     _id: "doc15",
//     dept_id: 2,
//     name: "Dr. Amelia Hill",
//     image: doc15,
//     speciality: "Dermatologist",
//     degree: "MBBS",
//     experience: "1 Years",
//     about:
//       "Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.",
//     fees: 30,
//     address: {
//       line1: "37th Cross, Richmond",
//       line2: "Circle, Ring Road, London",
//     },
//   },
// ];

// export const Assets = [
//   group_profiles,
//   General_physician,
//   Gynecologist,
//   Dermatologist,
//   Pediatricians,
//   Neurologist,
//   Gastroenterologist,
//   doc1,
//   doc2, 
//   doc3, 
//   doc4 ,
//   doc5 ,
//   doc6 ,
//   doc7 ,
//   doc8 ,
//   doc9 ,
//   doc10,
//   doc11,
//   doc12,
//   doc13,
//   doc14,
//   doc15,
//   appointment_img,
//   logo,
  
  
// ];




// export const UserContext = createContext({
//     images: Assets,
//     doctor: doctors,
//     speciality: specialityData,
//     setId:() => {},
//     setUser: () => {},
//     fetchUser: () => {},
//     addinfo: () => {},
//     updateinfo: () => {},
//     // logOut: () => {},
//     profileinfo: {
//       id: 1,
//       name: "Abhishek",
//       email: "this@gmail.com",
//       phone: "1234567890",
//       address: "address",
//       gender:"male",
//       birthday: "12/01/2005",
//     },
//     clicked: false,      
//   setBtnClicked: () => {},
// });

// export const useMe = () => useContext(UserContext)


