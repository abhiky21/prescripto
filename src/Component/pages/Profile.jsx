import { useEffect, useState } from "react";
import doc1 from "../../assets/doc1.png";
import { useNavigate } from "react-router-dom";
import zustand from "../Store/zustand";
import { Upload, Form, Avatar } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import * as userService from "../../service/user.service.js";

function Profile() {
  const { user, userid, setUser } = zustand();
  let navigateLogin = useNavigate();

  const [name, setName] = useState(user !== null ? user.name : "");
  const [email, setEmail] = useState(
    user !== null ? user.authSchema.email : "",
  );
  const [phone, setPhone] = useState(user !== null ? user.phone : "");
  const [address, setAddress] = useState(
    user !== null ? user.address : "",
  );
  const [gender, setGender] = useState(user !== null ? user.gender : "");
  const [birthday, setBirthday] = useState(user !== null ? user.birthday : "");
  const [isProfileEditable, setIsProfileEditable] = useState(false);
  const [file, setFile] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigateLogin("/login");
    }
  }, []);

  const EditProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("address", address);
      formData.append("gender", gender);
      formData.append("birthday", birthday);

      if (file) {
        formData.append("profilePicture", file);
      }
      const data = JSON.stringify({name: name, phone: phone, address: address, birthday: birthday})

      const updateuser = await userService.updateUser(user.id, data);
       if (updateuser.success) {
      const updatedUser = await userService.listUser(userid);
      setUser(updatedUser.result);  
      setIsProfileEditable(false);
      console.log(updatedUser);
    }
    } catch (error) {
      console.error("Error updating profile: ", error);
    }
  };

  function perseDmy(datestr) {
    const [date, month, year] = datestr.split("/");
    return new Date(`${year}-${month}-${date}`);
  }
  function formateBirthday(birth) {
    const date = perseDmy(birth);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  return (
    <div className="flex flex-col my-5 ">
      <form action="/profile" method="post" autoComplete="on">
        <div className="border border-gray-400 w-30 h-30 rounded-2xl flex items-center justify-center">
          <img src={doc1} alt="" />
          <Form.Item>
            <Upload
              showUploadList={false}
              onChange={(info) => setFile(info.fileList[0].originFileObj)}
              beforeUpload={() => false}
              disabled={!isProfileEditable}
            >
              {!isProfileEditable ? (
                " "
              ) : (
                <Avatar
                  size="small"
                  style={{
                    backgroundColor: "blue",
                    cursor: "pointer",
                    position: "relative",
                    top: "50px",
                    right: "5px",
                  }}
                  icon={<UploadOutlined />}
                />
              )}
            </Upload>
          </Form.Item>
        </div>
        <div className="border-b-2 my-4 py-2 max-w-[400px] border-gray-500">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            readOnly={!isProfileEditable}
            className={`${isProfileEditable ? "bg-gray-200" : "bg-transparent"} text-3xl w-[200px] font-semibold outline-none `}
          />
        </div>
        <p className="text-sm font-medium underline text-gray-500">
          CONTACT INFORMATION
        </p>
        <div className="flex flex-col gap-2 my-2 text-neutral-700">
          <div className="flex flex-row gap-18 font-medium text-sm">
            <label className=" font-medium" htmlFor="emailfor">
              Email id:
            </label>
            <input
              type="email"
              value={email}
              name="emailfor"
              id="emailfor"
              readOnly
              className=" outline-none bg-transparent text-blue-500 font-normal"
            />
          </div>
          <div className="flex flex-row gap-20 font-medium text-sm">
            <label htmlFor="phone">Phone:</label>
            <input
              type="tel"
              value={phone}
              id="phone"
              name="phone"
              onChange={(e) => setPhone(e.target.value)}
              readOnly={!isProfileEditable}
              className={`${
                isProfileEditable
                  ? "bg-gray-200 text-gray-500"
                  : "bg-transparent"
              } outline-none text-blue-500 font-normal`}
            />
          </div>
          <div className="flex flex-row gap-18 font-medium text-sm">
            <label htmlFor="addresses">Address:</label>
            <textarea
              type="text"
              name="addresses"
              id="addresses"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              readOnly={!isProfileEditable}
              className={`${
                isProfileEditable
                  ? "bg-gray-200 text-gray-500"
                  : "bg-transparent"
              } outline-none `}
            />
          </div>
          <p className="text-sm font-medium underline text-gray-500">
            BASIC INFORMATION
          </p>
          <div className="flex flex-row gap-18 text-sm">
            <label htmlFor="gender" className="font-medium">
              Gender:
            </label>
            <select
              id="gender"
              name="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              disabled={!isProfileEditable}
              className={`${
                isProfileEditable
                  ? "bg-gray-200 text-gray-500"
                  : "bg-transparent"
              } outline-none `}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer_not">Prefer not to say</option>
            </select>
          </div>
          <div className="flex flex-row gap-18 text-sm">
            <label htmlFor="birthday" className="font-medium">
              Birthday
            </label>
            <input
              type="date"
              id="birthday"
              onChange={(e) => setBirthday(e.target.value)}
              readOnly={!isProfileEditable}
              value={birthday ? formateBirthday(birthday) : ""}
              name="birthday"
              className={`${
                isProfileEditable
                  ? "bg-gray-200 text-gray-500"
                  : "bg-transparent"
              } outline-none `}
            />
          </div>
          <div className="flex flex-row my-10 mx-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                if (isProfileEditable) {
                  EditProfile();
                } else {
                  setIsProfileEditable((prev) => !prev);
                }
              }}
              className="border border-b-indigo-500 rounded-3xl py-1 px-8 font-medium hover:bg-indigo-500 hover:text-white cursor-pointer"
            >
              {isProfileEditable ? "Save Information" : "Edit"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Profile;
