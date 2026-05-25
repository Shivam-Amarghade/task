import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Profile(){

const nav =
useNavigate();

async function logout(){

try{

await axios.post(

"http://localhost:3000/auth/logout",

{},

{
withCredentials:true
}

);

localStorage.removeItem(
"email"
);

alert(
"Logout Successful"
);

nav(
"/login"
);

}

catch{

alert(
"Logout Failed"
);

}

}

return(

<div>

<h1>
Profile Page
</h1>

<p>
Login Success
</p>

<button
onClick={
logout
}
>

Logout

</button>

</div>

);

}