import Patient from './users.models.js';
import Auth from './auth.models.js';
import Appointment from './appointment.models.js';

Patient.hasMany(Appointment, {foreignKey: "patientId"});
Appointment.belongsTo(Patient, {foreignKey: "patientId"});

Auth.hasOne(Patient, {foreignKey: "userId"});
Patient.belongsTo(Auth, {foreignKey: "userId"});

export  {Patient, Auth, Appointment};