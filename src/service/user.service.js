import { useNavigate } from "react-router-dom";
import zustand from "../Component/Store/zustand";

export const listUser = async (id) => {
  try {
    const { token } = zustand.getState();
    if (token) {
      const response = await fetch(
        `http://localhost:5000/api/user/fetch/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await response.json();
      const { setUser } = zustand.getState();
      setUser(data);

      return { result: data, success: true };
    }
  } catch (err) {
    console.error(err);
    return { result: null, success: false };
  }
};

export const deleteAppointment = async (id) => {
  try {
    const { token } = zustand.getState();
    if (token) {
      console.log(token);

      const result = await fetch(
        `http://localhost:5000/api/user/del-appointment/${id}`,
        {
          method: "DELETE",
        },
      );
      const data = await result.json();
      return { result: data, success: true };
    }
  } catch (err) {
    console.error(err);
    return { result: null, success: false };
  }
};

export const fetchedAppointment = async (id) => {
  try {
    const { token } = zustand.getState();
    if (token) {
      const result = await fetch(
        `http://localhost:5000/api/user/fetch-appointment/${id}`,
        {
          method: "GET",
        },
      );
      const data = await result.json();
      const { setAppointment } = zustand.getState();
      setAppointment(data);
      return { result: data, success: true };
    }
  } catch (err) {
    console.error(err);
    return { result: null, success: false };
  }
};

export const updateUser = async (id, da) => {
  try {
    const { token } = zustand.getState();
    if (token) {
      const result = await fetch(
        `http://localhost:5000/api/user/update/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: da,
        },
      );
      const data = await result.json();
      console.log("User Data", data);

      return { result: data, success: true };
    }
  } catch (err) {
    console.error(err);
    return { result: null, success: false };
  }
};

export const bookAppointment = async (da) => {
  try {
    const { token } = zustand.getState();
    if (!token) {
       console.log("Token missing");
      return { success: false, result: null };
    }
      const res = await fetch(
        "http://localhost:5000/api/user/book-appointment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: da,
        },
      );
      const data = await res.json();
      console.log(data);
      fetchedAppointment(data.patientId);          
      return { success: true, result: data };
    
  } catch (err) {
    console.error(err);
    return { success: false, result: null };
  }
};
