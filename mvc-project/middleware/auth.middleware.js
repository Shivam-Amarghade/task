import jwt from "jsonwebtoken"
  function auth(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({message:"No token"});

    }
    try{

        const decode=jwt.verify(token,secretKey)
        req.user=decoded;
        next();
    }
    catch{
        return res.status(403).json({
            message:"Invalid token"
        });
    }
}
export default auth;
