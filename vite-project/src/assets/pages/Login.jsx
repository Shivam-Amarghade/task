import axios from "axios";
import ReCAPTCHA from "react-google-recaptcha";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){

const [email,setEmail]=useState("");
const [token,setToken]=useState("");
const [loading,setLoading]=useState(false);

const navigate=useNavigate();

async function login(){

if(!token){
alert("Complete captcha");
return;
}

try{

setLoading(true);

await axios.post(
"http://localhost:3000/auth/login",
{
email,
captchaToken:token
}
);

alert("OTP Sent");

navigate("/verify");

}
catch{

alert("Captcha Failed");

}
finally{

setLoading(false);

}

}

return(

<div>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>
setEmail(e.target.value)
}
/>

<br/><br/>

<ReCAPTCHA
sitekey="6LcBVPMsAAAAAH1CPvhTwt5_xU0sp6IL4HX9_M8T"
onChange={(value)=>
setToken(value)
}
/>

<br/><br/>

<button
onClick={login}
disabled={loading}
>

{
loading
?
"Sending..."
:
"Send OTP"
}

</button>

</div>

);

}