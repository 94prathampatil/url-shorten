import { registerUser, loginUser } from "../services/auth.service.js";
import wrapAsync from "../utils/tryCatchWrapper.js"
import { cookieOptions } from "../config/config.js"
import { jsonData } from "../utils/helper.js";

export const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        // Check if all required fields are present
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Create new user
        const user = await User.create({
            name,
            email,
            password
        });

        // Generate JWT token
        const token = generateToken(user._id);

        // Set cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user
        });
    } catch (error) {
        next(error);
    }
};

export const login_user = wrapAsync( async (req, res) => {
    const { email, password } = req.body
    const {token, user} = await loginUser(email, password)
    req.user = user
    console.log(user)
    res.cookie("Cookie_Value", token, cookieOptions)
    res.status(200).json(jsonData(true, user, "Logging Successfull"));
})

export const logout_user = wrapAsync( async (req, res) => {
    res.clearCookie("Cookie_Value", cookieOptions)
    res.status(200).json(jsonData(true, null, "Logout Successfull"));
})

export const get_current_user = wrapAsync( async (req, res) => {
    res.status(200).json(jsonData(true, req.user, "User Found"));
})