import User from '../models/UserModel.js';
import JWT from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export const registerUser = async (req, res) => {

    try{
    const {email, password, name} = req.body;
    const existingUser = await User.findOne({email});
    if (existingUser) {
        return res.status(400).json({message: 'User already exists'});
    }
    const user = new User({email, password, name});
    await user.save();
    const token = JWT.sign({id: user._id}, JWT_SECRET, {expiresIn: '7h'});
    res.status(201).json({ token, message: 'User registered successfully' });
    }catch (error) {
    res.status(500).json({message: ' register Something went wrong'});
   }
};


export  const LoginUser = async (req, res) =>{
    try{

         const {email, password} = req.body;
        const user = await User.findOne({email});
        if (!user) {
            return res.status(404).json({ message: 'User does not exist' });
        }
        if (user.password !== password) {
            return res.status(400).json({message: 'Invalid credentials'});
        }
        const token = JWT.sign({id: user._id}, JWT_SECRET, {expiresIn: '7h'});
        res.status(200).json({ token, message: 'User logged in successfully' });

    }catch (error) {
        res.status(500).json({message: 'login Something went wrong'});
    }
}


export const UpdateUser = async (req, res) => {
       try {
        const { id } = req.params;
        const { email, password, name } = req.body;
        const updatedUser = await UserModel.findByIdAndUpdate(id, { email, password, name }, { new: true }).select("-password");
        
        if (!updatedUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        return res.status(200).json({ success: true, message: "User updated successfully", user: updatedUser });

    } catch (error) {
        console.error("Error in update user controller:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
}