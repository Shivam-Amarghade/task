import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function VerifyOTP() {

const [otp,setOtp]=
useState("");

const nav=
useNavigate();

const verify =
async()=>{

try{

const email =
localStorage.getItem(
"email"
);

const res =
await axios.post(

"http://localhost:3000/auth/verify-otp",

{
email,
otp
},

{
withCredentials:true
}

);

alert(
res.data
);

nav(
"/profile"
);

}

catch(err){

console.log(err);

alert(

err.response?.data ||

err.message

);

}

};

return(

<div>

<h1>
Verify OTP
</h1>

<input

type="text"

placeholder="Enter OTP"

value={otp}

onChange={
(e)=>
setOtp(
e.target.value
)
}

/>

<br/>

<button
onClick={
verify
}
>

Verify

</button>

</div>

);

}