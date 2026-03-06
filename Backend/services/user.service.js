import { Patient, Appointment, Auth } from "../models/associations.js";

export const getPatientById = async (id) => {
  const patient = await Patient.findByPk(id, {
    include: {
      model: Auth,
      attributes: ["email"],
    },
  });
  return patient;
};

export const createAppointment = async (data) => {
    console.log("data", data);
    
  const appoint = await Appointment.create(data);
  console.log("Appointment", appoint);

  return appoint;
};

export const getAppointments = async (patientId) => {
  const appointment = await Appointment.findAll(
    { where: { patientId } },
    {
      include: {
        model: Patient,
        attributes: ["name"],
      },
    }
  );
  return appointment;
};

export const updatePatient = (id, data) => {
  return Patient.update(data, { where: { id } });
};

export const delappointment = (id) => {
  return Appointment.destroy({where: {id}});
}
