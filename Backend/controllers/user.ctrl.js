import { message } from "antd";
import * as userService from "../services/user.service.js";

export const patient = async (req, res) => {
    const patient = await userService.getPatientById(req.params.id);

    if(!patient) {
        return res.status(404).json({ message: "Patient not found"});
    }
    res.status(200).json(patient.toJSON());
};

export const bookAppointment = async(req, res) => {
    console.log("req", req.body);
    
    const appointment = await userService.createAppointment(req.body);
    res.status(201).json(appointment);
}

export const fetchAppointment = async(req, res) => {
    const list = await userService.getAppointments(req.params.id);
    res.status(200).json(list);
}

export const updatePatient = async(req, res) => {
    
    const appointment = await userService.updatePatient(req.params.id, req.body);
    res.json({message: "Patient updated"});
}

export const delappointment = async(req, res) => {
    try {
        const deleted = await userService.delappointment(req.params.id);
        
        if(!deleted) {
            return res.status(404).json({ message: "Appointment not found"})
        }
        
        return res.status(200).json({ message: "Appointment delete successfully" })
    } catch(error) {
        return res.status(500).json({ message: "server error", error: error.message })
    }
}

// export const appointmentPdf = async(req, res) => {
//     try {
//         const pdf = await userService.appointmentPdf(req.params.id);

//         if(!pdf) {
//             return res.status(404).json({ message: "PDF not created"})
//         }
//     } catch (error) {
//         return res.status(500).json({ message: "server error", error: error.message })
//     }
// }
