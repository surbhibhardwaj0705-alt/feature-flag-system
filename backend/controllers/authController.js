import bcrypt from "bcryptjs";
import User from "../models/UserModel.js";
import ganerateToken from "../middleware/generateToken.js";

export const signup = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            organizationId
        } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "ORG_ADMIN",
            organizationId,
        });
        res.status(201).json({ message: "User create succesfully" });
    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};




export const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required."
        });
    }
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        return res.status(401).json({ message: "Invalid Password" });
    }

    const token = ganerateToken({
        id: user._id,
        role: user.role,
        organizationId: user.organizationId,
    });
    res.json({ token });
};
