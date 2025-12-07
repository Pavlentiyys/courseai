import pkg from "jsonwebtoken";

const { verify } = pkg;

export const authToken = (req, res, next) => {
    const SECRET_KEY = process.env.SECRET_KEY || "importantsecret"
    
    try {
    let accessToken = req.cookies.authToken;

    if (accessToken && accessToken.startsWith("Bearer ")) {
        accessToken = accessToken.slice(7); 
    }    

    if (!accessToken) {
        return res.status(401).json({ error: "User is not authenticated" });
    }

        const validToken = verify(accessToken, SECRET_KEY);
        req.user = validToken;
        if (validToken) return next();
    } catch (err) {
        return res.status(403).json({ err: "Invalid token" })
    } 
};