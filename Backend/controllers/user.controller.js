import  User  from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/email.js";
import QRCode from "qrcode";

export const register = async (req, res) => {
      try {
            const { fullname, email, phone, dob, userType, password } = req.body;

            if (!fullname || !email || !phone || !dob || !userType || !password) {
                  return res.status(400).json({
                        message: "All fields are required",
                        success: false
                  });
            }

            const userExists = await User.findOne({ email });
            if (userExists) {
                  return res.status(400).json({
                        message: "Email already exists",
                        success: false
                  });
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = await User.create({
                  fullname,
                  email,
                  phone,
                  dob,
                  userType,
                  password: hashedPassword
            });

            // Populate vaccinations array based on vaccination schedule
            const Vaccination = (await import('../models/Vaccination.js')).default;
            const vaccinationSchedule = await Vaccination.findOne({});
            if (vaccinationSchedule && vaccinationSchedule.childrenVaccinations) {
                const userVaccinations = vaccinationSchedule.childrenVaccinations
                    .filter(vaccine => vaccine.targetGroup === userType)
                    .map(vaccine => ({
                        vaccine: vaccine.name,
                        dueAfterDays: vaccine.daysAfterBirth,
                        isCompleted: false
                    }));
                newUser.vaccinations = userVaccinations;
                await newUser.save();
            }

            // Send welcome email after successful registration
            const welcomeMessage = `Welcome to Arogyapath, ${fullname}! Thank you for signing up.`;
            const welcomeSubject = `Hello ${fullname}, Welcome to Arogyapath!`;
            try {
                  await sendEmail(email, welcomeSubject, welcomeMessage);
                  console.log(`Welcome email sent to ${email}`);
            } catch (err) {
                  console.error(`Failed to send welcome email to ${email}:`, err.message);
            }

            res.status(201).json({
                  message: "Account created successfully",
                  success: true
            });
      } catch (error) {
            console.error("Error in register", error);
            return res.status(500).json({
                  message: "Internal server error",
                  success: false,
                  error: error.message,
            });
      }
};

export const login = async (req, res) => {
      try {
            const { email, password } = req.body;
          
            if (!email || !password) {
                  return res.status(400).json({
                        message: "All fields are required",
                        success: false,
                  });
            }

            const user = await User.findOne({ email });
          
            if (!user) {
                  return res.status(400).json({
                        message: "Incorrect email or password",
                        success: false,
                  });
            }
           
            const isPasswordMatch = await bcrypt.compare(password, user.password);
            
            if (!isPasswordMatch) {
                  return res.status(400).json({
                        message: "Incorrect email or password",
                        success: false,
                  });
            }

            // Generate token with userId and userRole (userType from user schema)
            const token = jwt.sign(
                  { userId: user._id, userRole: user.userType },
                  process.env.SECRET_KEY,
                  { expiresIn: '1h' }
            );

            const userResponse = {
                  _id: user._id,
                  fullname: user.fullname,
                  email: user.email,
                  phone: user.phone,
                  dob: user.dob,
                  userType: user.userType,
            };

            const welcomeMessage = `Welcome back ${user.fullname}`;

            return res.cookie('token', token, {
                  httpOnly: true,
                  secure: process.env.NODE_ENV === 'production',
                  sameSite: 'Strict',
            })
                  .json({
                        message: welcomeMessage,
                        success: true,
                        user: userResponse,
                        token,
                  });
      } catch (error) {
            console.error("Login Error:", error.message);
            return res.status(500).json({
                  message: "Internal server error",
                  success: false,
            });
      }
};

export const logout = async (req, res) => {
      try {
            return res.status(200).cookie("token", "", { maxAge: 0 }).json({
                  message: "Logged out successfully",
                  success: true,
            });
      } catch (error) {
            console.log(error);
            return res.status(500).json({
                  message: "Internal server error during logout",
                  success: false,
                  error: error.message,
            });
      }
};

export const updateUserProfile = async (req, res) => {
      try {
            const userId = req.user.userId;

            const {
                  fullName,
                  phoneNumber,
                  dateOfBirth,
                  gender,
                  bloodGroup,
                  height,
                  weight,
                  telegramChatId,
            } = req.body;

            const updateData = {
                  fullname: fullName,
                  phone: phoneNumber,
                  dob: dateOfBirth,
                  gender,
                  bloodGroup,
                  height,
                  weight,
                  telegramChatId,
            };

            if (req.file) {
                  updateData.profilePic = req.file.path;
            }

            const updatedUser = await User.findByIdAndUpdate(
                  userId,
                  { $set: updateData },
                  { new: true }
            );

            if (!updatedUser) {
                  return res.status(404).json({
                        message: "User not found",
                        success: false,
                  });
            }

            res.status(200).json({
                  message: "Profile updated successfully",
                  success: true,
                  ...updatedUser._doc,
            });
      } catch (error) {
            console.error("Error updating profile:", error);
            res.status(500).json({
                  message: "Internal server error",
                  success: false,
                  error: error.message,
            });
      }
};

export const getUserProfile = async (req, res) => {
      try {
            const userId = req.user.userId;
            const user = await User.findById(userId).select("-password");
            if (!user) {
                  return res.status(404).json({
                        message: "User not found",
                        success: false,
                  });
            }
            // Generate QR code for fixed vaccination certificate PDF in frontend assets
            const certificateUrl = `${process.env.FRONTEND_URL}/src/assets/Aarogyapath_Vaccination_Certificate.pdf`;
            const qrCodeDataUrl = await QRCode.toDataURL(certificateUrl);

            res.status(200).json({ ...user.toObject(), qrCodeDataUrl });
      } catch (error) {
            console.error("Error fetching user profile:", error);
            res.status(500).json({
                  message: "Internal server error",
                  success: false,
                  error: error.message,
            });
      }
};
