import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, updateProfile } from "firebase/auth";
import auth from "../firebase/firebase.config"; 
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa6";
import { FcGoogle } from 'react-icons/fc';

const Register = () => {
  const [error, setError] = useState("");
   const [showPassword, setShowPassword] = useState(false)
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

  const belal=new GoogleAuthProvider
const signInGoogle=()=>{
  signInWithPopup(auth,belal)
   .then(result=>{
    console.log(result)
  
  })
  .catch(error =>{
    console.log(error)
  }) 

}

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <form onSubmit={handleRegister} className="bg-white text-black p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Register to HobbyHub</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <input type="text" name="name" placeholder="Full Name" required className="w-full mb-3 px-3 py-2 border rounded" />
        <input type="text" name="photo" placeholder="Photo URL" required className="w-full mb-3 px-3 py-2 border rounded" />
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
             
        <button type="submit" className="bg-green-500 text-white py-2 px-4 rounded w-full mt-2">
          Register
        </button>
         <div className='max-11/12 mx-auto mt-4 ml-45'>
         <h1 className="-ml-8">Sign In Google</h1>
<Link to='/'>
          <button onClick={signInGoogle} className='text-center  '><FcGoogle size={33}/></button>

</Link>         </div>
      </form>
     
    </div>
  );
};

export default Register;
