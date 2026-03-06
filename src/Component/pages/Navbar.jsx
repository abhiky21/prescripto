import { useState } from "react";
import logo from "../../assets/logo.svg"
import { NavLink, useNavigate } from "react-router-dom";
import { Avatar, Space, Dropdown } from 'antd';
import { LogOut } from "../../utils/LogOut";

function Navbar() {
  const [value, setValue] = useState("");
  let navigateToHome = useNavigate()

  function handleBtn(fal) {
    setValue(fal);
  }
  function handleLogin(tru) {
    setValue(tru);
  }
  const handleLogout = () => {
    LogOut()
    navigateToHome('/')
  }

  const items = [
  {
    label: (
      <NavLink to="/profile" >
        Profile
      </NavLink>
    ),
    key: '0',
  },
  {
    label: (
      <NavLink to="/appointment-page" >
        appointment
      </NavLink>
    ),
    key: '1',
  },
  {
    label: (
      <button onClick={handleLogout} >
        Logout
      </button>
    ),
    key: '2',
  },
  
 
];


  return (
    <div className="flex flex-col sticky">
      <div className="flex flex-row justify-between items-center  border-b border-b-gray-400 py-4">
        <img
          className="w-44"
          src={logo}
          alt="Logo"
        />

        <ul className="hidden md:flex flex-row gap-4 text-sm ">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${
                  isActive ? "border-blue-600 border-b-2 " : "text-gray-800"
                } py-1 transform active:-translate-y-2 transition-transform duration-300`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/doctors"
              className={({ isActive }) =>
                `${
                  isActive ? "border-b-blue-600 border-b-2" : "text-gray-800"
                } py-1 `
              }
            >
              All Doctors
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/aboutus"
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-blue-600 border-b-2 "
                    : "text-gray-800 pb-1"
                } py-1`
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `${
                  isActive ? "border-b-blue-600 border-b-2 " : "text-gray-800"
                } py-1`
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>

        <div
        >
          {localStorage.getItem('token') ? (
            <Dropdown menu={{ items }} trigger={['click']}>
              <Space className="text-xs px-2 sm:px-0 sm:text-sm">
                <NavLink
                to="/profile"
                onClick={e => e.preventDefault()}>
                    <Avatar size="large"  />
                  {/* icon={<DownOutlined style={{width: "10px", position: "relative", top: "10px"}} size={"small"} onClick={e => e.stopPropagation()}/>} */}
                </NavLink>
              </Space>
            </Dropdown>
          ) : value == true?(
            <NavLink
              type="primary"
              shape="round"
              className="sm:w-30 rounded-4xl py-2 px-2 sm:text-sm bg-blue-600 text-white text-center"

              to="/login"
              onClick={() => handleLogin(false)}
            >
              Login
            </NavLink>
          ):(
            <NavLink
              to="/signup"
              onClick={() => handleBtn(true)}
               type="primary"
              shape="round"
              className="sm:w-30 rounded-4xl py-2 bg-blue-600 text-white text-center text-xs px-2 sm:px-2 sm:text-sm"
            >
              Create Account
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
