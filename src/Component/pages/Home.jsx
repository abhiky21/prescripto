import { doctors, specialityData } from "../Assets/assets";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const nav = useNavigate();
  const navigt = useNavigate();

  const handleClick = (_id) => {
    nav(`/appointment/${_id}`);
  };

  // navigt(`/doctors/${sp}`);

  return (
    <div className="flex flex-col">
      {/* <Navbar/> */}
      <div className="flex items-center justify-center my-10">
        <div className="flex gap-5  flex-col lg:flex-row items-center justify-between rounded-lg bg-indigo-500 w-full max-w-[1220px] min-h-[300px] text-white px-10 lg:px-20 md:px-10">
          {/* Left Content */}
          <div className="flex flex-col lg:items-start items-center justify-center gap-4 py-4 text-center lg:text-left">
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold">
              Book Appointments With Trusted Doctors
            </p>

            <div className="flex flex-col lg:flex-row gap-2 items-center">
              <img
                className="w-[20%]"
                src="https://prescripto-eight-tau.vercel.app/assets/group_profiles-BCL6AVF5.png"
                alt=""
              />

              <p className="">
                Simply browse through our extensive list of trusted doctors{" "}
                <br /> schedule your appointments hassle-free
              </p>
            </div>
            <div className="">
              <Link
                to="/doctors"
                className="bg-white rounded-3xl font-semibold px-4 py-2 shadow text-black"
              >
                Book Appointment <span className="text-2xl">&rarr;</span>
              </Link>
            </div>
          </div>
          <div>
            <img
              className="w-[500px]"
              src="https://prescripto-eight-tau.vercel.app/assets/header_img-DhAi3lLA.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center  gap-2 py-2 my-6">
        <p className="text-3xl font-semibold">Find by Speciality</p>
        <p className="text-center text-sm">
          Simply browse through our extensive list of trusted doctors, schedule
          your appointment hassle-free
        </p>
      </div>
      <div
        className="flex flex-row gap-6 md:justify-center py-4 items-center overflow-scroll"
        id="scrollbar-hide"
      >
        {specialityData.map((spe) => (
          <div
            key={spe.dept_id}
            onClick={() => {
              console.log("Speciality : ", spe.speciality);

              navigt(`/doctors/${spe.speciality}`);
            }}
            className="flex flex-col items-center justify-center hover:translate-y-[-10px] transition-all duration-500 cursor-pointer"
          >
            <img
              className="max-w-15 sm:max-w-20 md:max-w-25"
              src={spe.image}
              alt=""
            />
            <p className="text-center text-sm text-gray-600 py-1 whitespace-nowrap">
              {" "}
              {spe.speciality}{" "}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center justify-center gap-2 my-2 mx-20 sm:mx-0 ">
        <h1 className="text-3xl font-semibold p-2">Top Doctors to Book</h1>
        <p className="text-sm ">
          Simply browse through our extensive list of doctors.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 my-4">
          {doctors.slice(0, 10).map((doc) => (
            <div
              key={doc._id}
              onClick={() => handleClick(doc._id)}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
            >
              <img
                className="bg-blue-100 w-full object-cover"
                src={doc.image}
                alt={doc.name}
              />
              <div className="px-4 my-2">
                <p className="text-green-400 text-sm">&#9679; Available</p>
                <h1 className="text-xl font-semibold">{doc.name}</h1>
                <p className="text-sm">{doc.speciality}</p>
              </div>
            </div>
          ))}
        </div>
        <Link
          to="/doctors"
          className="bg-gray-200 rounded-4xl px-12 py-2 cursor-pointer active:bg-gray-300"
        >
          More
        </Link>
        <div>
          <div className="flex gap-5 items-center justify-between rounded-lg bg-indigo-500 w-full max-w-[1200px] max-h-[300px] text-white my-40">
            <div className="px-4 text-center">
              <h1 className="text-5xl font-bold">
                Book Appointment With 100+ <br />
                Trusted Doctors
              </h1>
              <button className="rounded-3xl px-6 py-2 bg-white text-black text-sm my-6">
                Create Account
              </button>
            </div>
            <div className=" hidden md:flex md:justify-center">
              <img
                className=" w-60 md:w-80 lg:w-lg mb-0 lg:mb-40"
                src="#" //24
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
