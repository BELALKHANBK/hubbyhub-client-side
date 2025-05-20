import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import auth from "../firebase/firebase.config"; // ✅ এখানেও default auth

const Register = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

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

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <form onSubmit={handleRegister} className="bg-white text-black p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Register to HobbyHub</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <input type="text" name="name" placeholder="Full Name" required className="w-full mb-3 px-3 py-2 border rounded" />
        <input type="text" name="photo" placeholder="Photo URL" required className="w-full mb-3 px-3 py-2 border rounded" />
        <input type="email" name="email" placeholder="Email" required className="w-full mb-3 px-3 py-2 border rounded" />
        <input type="password" name="password" placeholder="Password" required className="w-full mb-3 px-3 py-2 border rounded" />
        <button type="submit" className="bg-green-500 text-white py-2 px-4 rounded w-full">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
