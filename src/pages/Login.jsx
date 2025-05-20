import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import auth from "../firebase/firebase.config"; // ✅ এখান থেকে default auth আসবে

const Login = () => {
  const [error, setError] = useState("");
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
        <input type="password" name="password" placeholder="Password" required className="w-full mb-3 px-3 py-2 border rounded" />
        <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded w-full">Login</button>
     <Link to='/register'>
     <button className="ml-40 mt-5 underline">Register</button>
     </Link>
      </form>
    </div>
  );
};

export default Login;
