import { UsersModel } from "../models/Users.js";
import { CoursesModel } from "../models/Courses.js";
import bcrypt from "bcrypt";
import pkg from "jsonwebtoken";
import { PurchaseModel } from "../models/Purchase.js";

export const register = async (req, res) => {
    const { firstname, lastname, dateBirth, email, password } = req.body;
    const image = req.file ? req.file.filename : null;
    
    if (!firstname || !lastname || !dateBirth || !email || !password) {
        return res.status(400).json({ error: "Something data is empty" })
    }
    try {
        const user = await UsersModel.findOne({ email });
        
        if (user) {
            return res.json({message: "User is already exist!"})
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        
        const newUser = new UsersModel({firstname, lastname, dateBirth, image, email, password: hashedPassword})
        await newUser.save();
        
        return res.status(201).json(newUser);
    } catch (err) {
        res.status(500).json({ err: err.message });
    };
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "email or password is empty"})
    }
    try {
        const user = await UsersModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ error: "User doesn't exist"})
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ error: "Wrong email or password"});
        }

        const { sign } = pkg;
        const accessToken = sign(
            { 
                email: user.email, 
                id: user._id.toString() 
            },
            process.env.SECRET_KEY || "importantsecret"
        );

        const fullname = user.firstname + ' ' + user.lastname;

        res.status(201).json({ token: accessToken, email: email, name: fullname, avatar: user.image })
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
};

export const profile = async (req, res) => {
    try {
        const auth = req.user;
        const user = await UsersModel.findOne({ email: auth.email });

        if (!user) {
            return res.status(404).json({ error: "Course not found"});
        }
        res.status(200).json(user)
    } catch (err) {
        res.status(500).json({ err: "Internal Server Error" });
    }
};

export const statistic = async (req, res) => {
    try {
        const auth = req.user;
        const user = await UsersModel.findOne({ email: auth.email });

        const purchasedCourse = await PurchaseModel.find({ userId: user._id });
        
        if (!purchasedCourse) {
            return res.status(204).json("Courses is not found");
        };

        const countCourses = purchasedCourse.length;

        res.status(200).json({countCourses: countCourses})

    } catch (err) {
        res.status(500).json({ err: err.message });
    }
}