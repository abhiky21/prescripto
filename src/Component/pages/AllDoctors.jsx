import { useEffect, useState } from "react";
import { doctors, specialityData } from "../Assets/assets";
import { Link, useNavigate, useParams } from "react-router-dom";

function AllDoctors() {
  const navigate = useNavigate();
  const navigat = useNavigate();

  const [selected, setSelected] = useState([]);

  const handleClick = (_id) => {
    navigate(`/appointment/${_id}`);
  };

  const { sp } = useParams();  
  
  useEffect(() => {
    const special = doctors.filter(
        (id) =>  id.speciality === sp);
      // navigat(`/doctors/${sp}`);
      setSelected(special);

      window.scrollTo(0,0)
 
  },[sp])
  
  const handleSpecialist = (spec) => {
    const special = doctors.filter(
      (id) =>  id.speciality === spec
    );
    navigat(`/doctors/${spec}`);
    setSelected(special);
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
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 my-5">
          {selected.length
            ? selected.map((name) => (
           
              <div
              key={name._id}
              onClick={() => handleClick(name._id)}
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
              
              ))
            : doctors.map((doc) => (
                <div
                  key={doc._id}
                  onClick={() => handleClick(doc._id)}
                  className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
                >
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="bg-blue-100 w-full object-cover"
                  />
                  <div className="px-4 my-2">
                    <p className="text-green-400 text-sm">&#9679; Available</p>
                    <h1 className="text-xl font-semibold">{doc.name}</h1>
                    <p className="text-sm">{doc.speciality}</p>
                  </div>
                </div>
              ))}
        </div>
      </div>
        { selected.length? 
        
        <div className="text-center my-10 flex flex-col">
          <Link
            to="/doctors"
            className="bg-gray-200 rounded-4xl px-12 py-2  cursor-pointer active:bg-gray-300 "
            >
            More
          </Link>
      </div>
        : ""
      }
    </div>
  );
}

export default AllDoctors;
