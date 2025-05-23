import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import auth from "../firebase/firebase.config";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../provider/AuthContext";


const Register = () => {
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const { googleLogin } = useContext(AuthContext);

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoURL = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        return updateProfile(result.user, {
          displayName: name,
          photoURL: photoURL,
        });
      })
      .then(() => {
        console.log("User registered and profile updated");
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        setError("Registration failed. Try again.");
      });
  };

  // ✅ Google Sign-In using Context
  const signInGoogle = () => {
    googleLogin()
      .then((result) => {
        console.log("Google sign-in success", result.user);
        navigate("/");
      })
      .catch((error) => {
        console.error("Google sign-in error:", error);
        setError("Google sign-in failed.");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <form
        onSubmit={handleRegister}
        className="bg-white text-black p-6 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Register to HobbyHub</h2>
        {error && <p className="text-red-500 mb-3 text-center">{error}</p>}

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          className="w-full mb-3 px-3 py-2 border rounded"
        />
        <input
          type="text"
          name="photo"
          placeholder="Photo URL"
          required
          className="w-full mb-3 px-3 py-2 border rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full mb-3 px-3 py-2 border rounded"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            required
            minLength="6"
            pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
            title="Must contain at least 6 characters with uppercase and lowercase"
            className="w-full px-3 py-2 border rounded"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-2.5 right-3 text-gray-600"
          >
            {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
          </button>
        </div>

        <button
          type="submit"
          className="bg-green-500 text-white py-2 px-4 rounded w-full mt-4 hover:bg-green-600"
        >
          Register
        </button>

        <div className="text-center mt-6">
          <p className="mb-2 text-gray-700">Or sign in with Google</p>
          <button
            type="button"
            onClick={signInGoogle}
            className="flex items-center justify-center w-full py-2 border rounded hover:bg-gray-100"
          >
            <FcGoogle size={24} className="mr-2" />
            Sign in with Google
          </button>
        </div>

        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
