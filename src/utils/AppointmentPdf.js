import React from 'react'
import jsPDF from 'jspdf';
import zustand from '../Component/Store/zustand';


export const AppointmentPdf = () => {
    const { userdata } = zustand.getState();
    const appointment = userdata?.[0];
      
    const doc = new jsPDF();
    
    doc.setFontSize(16);
    doc.text("Appointment Details", 20, 20);
    console.log("user", userdata);
    
    doc.setFontSize(12);
    doc.text(`Doctor: ${appointment.doctor}`, 20, 40);
    doc.text(`Department: ${appointment.department}`, 20, 50);
    doc.text(`Date: ${appointment.date}`, 20, 60);
    doc.text(`Time: ${appointment.time}`, 20, 70);
    doc.text(`Status: ${appointment.status}`, 20, 80);
  
    window.open(doc.output("bloburl"), "_blank");
}
