import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
export default function Signup() {
  const nav = useNavigate();
const [token,setToken]=useState("");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  function containsHTML(value) {
    const regex = /<[^>]*>/;

    return regex.test(value);
  }

  function validate() {
    if (!data.name || !data.email || !data.password) {
      return "All fields required";
    }

    if (
      containsHTML(data.name) ||
      containsHTML(data.email) ||
      containsHTML(data.password)
    ) {
      return "HTML tags not allowed";
    }

    if (!/^[A-Za-z ]+$/.test(data.name)) {
      return "Name only letters allowed";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return "Enter valid email";
    }

    if (data.password.length < 6) {
      return "Password minimum 6 characters";
    }

    return "";
  }

  async function signup() {
    const msg = validate();

    if (msg) {
      setError(msg);

      return;
    }

    try {
      await axios.post("http://localhost:3000/auth/signup", data);

      alert("Signup Success");

      nav("/login");
    } catch (err) {
      setError(err.response?.data || "Signup Failed");
    }
  }

  return (
    <div>
      <h1>Signup</h1>

      <input
        type="text"
        placeholder="Name"
        value={data.name}
        onChange={(e) =>
          setData({
            ...data,
            name: e.target.value,
          })
        }
      />

      <input
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={(e) =>
          setData({
            ...data,
            email: e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={data.password}
        onChange={(e) =>
          setData({
            ...data,
            password: e.target.value,
          })
        }
      />

      {error && (
        <p
          style={{
            color: "red",
          }}
        >
          {error}
        </p>
      )}
            <ReCAPTCHA
            sitekey="6LcBVPMsAAAAAH1CPvhTwt5_xU0sp6IL4HX9_M8T"
              onChange={(value)=>
             setToken(value)
                   }
/>
      <button onClick={signup}>Signup</button>
    </div>
  );
}
