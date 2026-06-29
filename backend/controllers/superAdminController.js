import ganerateToken from "../middleware/generateToken.js";

export const loginSuperAdmin = async (req, res, next)=> {
    const { username, password} = req.body;
    if(
        username === process.env.SUPER_ADMIN_USERNAME &&
        password === process.env.SUPER_ADMIN_PASSWORD
    ){
        const token = ganerateToken({role: "SUPER_ADMIN"});
        return res.json({token});
    }
    res.status(401).json({message: "Invalid Credentials"});

};