// models/Vaccination.js
import mongoose from 'mongoose';

const vaccinationSchema = new mongoose.Schema({
    childrenVaccinations: [
        {
            name: String,
            targetGroup: String,
            daysAfterBirth: Number,
        }
    ],
    pregnantVaccinations: [
        {
            name: String,
            targetGroup: String,
            daysAfterPregnancyStart: Number,
            condition: { type: String, default: null }
        }
    ]
} ,{ collection: 'Vaccination' });

const Vaccination = mongoose.model('Vaccination', vaccinationSchema,'Vaccination');
export default Vaccination;
