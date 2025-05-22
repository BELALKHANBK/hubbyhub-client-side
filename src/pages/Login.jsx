import { useState } from "react";

import { signInWithEmailAndPassword } from "firebase/auth";
import auth from "../firebase/firebase.config"; 
import { Link, useNavigate } from "react-router";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa6";

const Login = () => {
  const [error, setError] = useState("");
   const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("User logged in:", result.user);
        setError("");
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        setError("Invalid email or password");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <form onSubmit={handleLogin} className="bg-white text-black p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Login to HobbyHub</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <input type="email" name="email" placeholder="Email" required className="w-full mb-3 px-3 py-2 border rounded" />
         <div className='relative bg-white border rounded-md'>
                        <input
                        type={showPassword ? 'text' : 'password'}
                        name='password'
                        className="input bg-white border"
                         placeholder="Password"
                          required
                            minLength="6"
                  pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
                  title="Must be more than 6 characters, lowercase letter, uppercase letter"
                          />
             <button onClick={() => { setShowPassword(!showPassword) }} className='absolute top-2 right-6 btn btn-xs'>
                       {
                        showPassword ? <FaRegEyeSlash/> : <FaRegEye />
                       }
               </button>
          </div>
        <button type="submit" className="bg-blue-500 mt-2 text-white py-2 px-4 rounded w-full">Login</button>
     <Link to='/register'>
     <button className="ml-40 mt-5 underline">Register</button>
     </Link>
      </form>
    </div>
  );
};

export default Login;
