import { NavLink } from "react-router-dom";

function About() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col md:flex-row md:justify-between gap-10 my-5 py-4 px-6">
        <div className="">
          <img src="#" alt="" className="py-2" />
          <p className="text-start max-w-[400px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore
            delectus perferendis quod eos quasi porro quis voluptatum. Quas
            necessitatibus sapiente repellat, nobis facere tempore reiciendis,
            ullam odit, aliquid facilis quae nesciunt sed voluptatibus
            repellendus nemo! Quod amet quos reprehenderit. Nihil accusantium
            porro doloribus illum quibusdam voluptas fugit nesciunt ab error.
            vero!
          </p>
        </div>

        <div className="flex flex-col">
          <h1 className="text-xl py-2 font-semibold">COMPANY</h1>
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${isActive ? " text-blue-600" : "text-gray-800"}`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/aboutus"
                className={({ isActive }) =>
                  `${isActive ? "text-blue-600" : "text-gray-800"}`
                }
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `${isActive ? "text-blue-600" : "text-gray-800"} `
                }
              >
                Contact Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/privacy"
                className={({ isActive }) =>
                  `${isActive ? "text-blue-600" : "text-gray-800"} `
                }
              >
                Privacy Policy
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl py-2 font-semibold">GET IN TOUCH</h1>
          <ul>
            <li>+912234322323</li>
            <li>contactat@con.com</li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center my-10">
        <hr className="w-full max-w-[1220px]" />
        <div>
          <p className="py-2">
            Copyright 2025@ Prescripto - All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
