import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";
import './App.css'

import Signup from "./assets/pages/Signup";
import Login from "./assets/pages/Login";
import VerifyOTP from "./assets/pages/VerifyOTP";
import Profile from "./assets/pages/Profile";

function App(){

return(

<BrowserRouter>

<Routes>

<Route
path="/"
element={<Signup/>}
/>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="/verify"
element={<VerifyOTP/>}
/>

<Route
path="/profile"
element={<Profile/>}
/>

</Routes>

</BrowserRouter>

);

}

export default App;