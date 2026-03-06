import React from "react";
import { doctors, specialityData } from "../Assets/assets";
import { useNavigate, useParams } from "react-router-dom";

function Category() {
  const { sp } = useParams();
  const navigat = useNavigate();
  const doctor_data = doctors.filter((data) => data.speciality === sp);
  // console.log(doctor_data);

  const handleSpecialist = (sp) => {
    const special = doctors.filter((id) => id.speciality === sp);

    // setSelected(special);
    // navigat(`/doctors/${id}`)
    console.log(sp);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2 my-2">
      <p className="text-gray-600">Browse through the doctors specialist</p>
      <div className="flex flex-col md:flex-row justify-between mx-20 sm:mx-0">
        <div>
          {specialityData.map((spe) => (
            <p
              key={spe.dept_id}
              onClick={() => handleSpecialist(spe.speciality)}
              className="border border-black/10 py-2 pr-16 pl-2 cursor-pointer rounded my-2 mx-4 text-sm text-gray-800 hover:bg-blue-100"
            >
              {spe.speciality}
            </p>
          ))}
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 my-5 sm:mx-0">
          {spec.map((name) => (
            <div
              key={name._id}
              onClick={() => handleClick(name.dept_id)}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
            >
              <img
                src={name.image}
                alt={name.name}
                className="bg-blue-100 w-full object-cover"
              />
              <div className="px-4 my-2">
                <p className="text-green-400 text-sm">&#9679; Available</p>
                <h1 className="text-xl font-semibold">{name.name}</h1>
                <p className="text-sm">{name.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Category;
