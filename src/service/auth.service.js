import axios from "axios";
import zustand from "../Component/Store/zustand";
import * as userService from "./user.service.js";

export async function login(value) {
  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(value),
    });
    const data = await response.json();
    if (data.success) {
      localStorage.setItem("token", data.authToken);
      const token = localStorage.getItem("token");
      const { setid, setToken } = zustand.getState();
      setid(data?.user?.id);
      setToken(token);
      userService.listUser(data?.user?.id);
      console.log("Login successful.");
    } else {
      alert(data.message || "Invalid Email or Password");
    }
    return { result: data };
  } catch (err) {
    console.error("FETCH ERROR:", err);
    alert("Server error");
    return { result: null };
  }
}

export const register = async (values) => {
  try {
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    const data = await response.json();
    if (!response.ok) {
      alert(data.message || "Signup failed");
      return;
    }
    if (data.success) {
      localStorage.setItem("token", data.authToken);
      const token = localStorage.getItem("token");
      const { setid, setToken } = zustand.getState();
      setid(data?.user?.id);
      setToken(token);
      userService.listUser(data?.user?.id);
      console.log("Signup successful.");
    } else {
      alert(data.message || "Invalid Email or Password");
    }
    return { result: data };
  } catch (err) {
    console.error("FETCH ERROR:", err);
    alert("Server error");
    return { result: null };
  }
};
