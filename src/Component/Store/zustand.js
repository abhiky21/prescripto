import { create } from "zustand";
import { specialityData } from "../Assets/assets";
import { persist } from "zustand/middleware";

 const zustand = create(
    persist(
        (set) => ({
            user: null,
            userdata: null,
            userid: null,
            token: null,
            loading: null,
            days: null,
            date: null,
            time: null,

            setDays: (day) => set({ days: day }),
            setTime: (ti) => set({ time: ti }),
            setDate: (da) => set({ date: da }),
            setLoading: (load) => set({ loading: load }),
            setid : (userId) => set({ userid: userId }),
            setToken: (tokn) => set({token: tokn }),
            setUser: (userData) => set({ user: userData }),
            setAppointment: (userAppointment) => set({ userdata: userAppointment }),

            clearUser: () => set({ user: null })
        }),
        {
            name: "user-store",
        }
    )
);
export default zustand;