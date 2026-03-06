import bcrypt from 'bcrypt';
import { Auth } from '../models/associations.js';
import {Patient} from '../models/associations.js';
// Login

export const loginService = async (email, password) => {
    const user = await Auth.findOne({ where: { email }});
    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    return user;
};

//Register

export const registerService = async (data) => {
    try {
        const {name, email, password, phone} = data;

        const existingUser = await Auth.findOne({ where: { email }});
        if(existingUser) {
            return null;
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const user = await Auth.create({
            email, 
            password: hashedPassword
        });

        await Patient.create({
            userId: user.id,
            name,
            phone
        })
        
        return user;
    } catch (error) {
        console.error("REGISTER SERVICE ERROR:", error);
    throw error
    }
};