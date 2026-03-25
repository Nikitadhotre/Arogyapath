import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        fullname: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        phone: {
            type: Number,
            required: true,
            trim: true,
        },
        telegramChatId: {
            type: String,
        },
        dob: {
            type: Date,
            required: true,
        },
        gender: {
            type: String,
        },
        bloodGroup: {
            type: String,
        },
        height: {
            type: Number,
        },
        weight: {
            type: Number,
        },
        profilePic: {
            type: String,
        },
        vaccinations: [
            {
                vaccine: {
                    type: String,
                    required: true,
                },
                dueAfterDays: {
                    type: Number,
                    required: true,
                },
                isCompleted: {
                    type: Boolean,
                    default: false,
                },
                isVerified: {
                    type: Boolean,
                    default: false,
                },
            },
        ],
        userType: {
            type: String,
            enum: ['children','pregnant women'],
            required: true,
        },
        password: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

 const User = mongoose.model('User', userSchema);
 export default User;
