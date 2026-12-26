import { useState, useRef } from "react";
import Header from "./Header";
import { ValidateData } from "../assets/ValidateData";
import { auth } from "../firebase/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../redux/UserSlice";

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [isErrorMessage, setIsErrorMessage] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const name = useRef(null);
  const email = useRef(null);
  const pass = useRef(null);

  function handleSignUp() {
    setIsSignIn(!isSignIn);
  }

  function handleValidate(e) {
    e.preventDefault();
    const message = ValidateData(email.current.value, pass.current.value);
    setIsErrorMessage(message);

    if (message) return;
    // sign-in/up logic

    if (!isSignIn) {
      // sign-up
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        pass.current.value
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          console.log(user);
          updateProfile(user, {
            displayName: name.current.value,
            photoURL: "https://example.com/jane-q-user/profile.jpg",
          })
            .then(() => {
              // Profile updated!

              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                })
              );
              navigate("/browse");
            })
            .catch((error) => {
              setIsErrorMessage(error.message);
            });

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setIsErrorMessage(errorCode + "-" + errorMessage);
          // ..
        });
    } else {
      //sign-in
      signInWithEmailAndPassword(auth, email.current.value, pass.current.value)
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          console.log(user);
          navigate("/browse");

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setIsErrorMessage(errorCode + "-" + errorMessage);
        });
    }
  }

  return (
    <>
      <Header />
      <div className="w-full h-screen overflow-hidden">
        <picture>
          <source media="(max-width: 640px)" srcSet="https://res.cloudinary.com/plnfd48r/image/upload/w_640,h_1500,c_fill,q_auto/v1798281369/Background.avif" 
          fetchPriority="high"
          />
          {/* <source media="(min-width: 641px max-width: 768px)" srcSet="https://res.cloudinary.com/plnfd48r/image/upload/w_1080,h_1920,c_fill,q_auto/v1798281369/Background.avif" /> */}

           <img
          src="https://res.cloudinary.com/plnfd48r/image/upload/c_fill,q_auto,f_auto/v1798281369/Background.avif"
          alt="background-image"
          className="absolute w-full h-full object-cover"
          fetchPriority="high"
        />
        </picture>
       
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black text-white  p-8 w-[80%] max-w-120  rounded">
        <h1 className="mb-6 text-3xl font-bold">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h1>
        <form onSubmit={(e) => e.preventDefault()}>
          {!isSignIn && (
            <>
              <input
                ref={name}
                type="text"
                placeholder="Username"
                className="  bg-white p-3 mt-3 w-full text-black rounded"
              />
              <br />
            </>
          )}

          <input
            type="text"
            placeholder="Email Address"
            ref={email}
            className="  bg-white p-3 mt-3 w-full text-black rounded"
          />
          <br />
          <input
            type="password"
            placeholder="Password"
            ref={pass}
            className="bg-white p-3 mt-3 w-full text-black rounded"
          />
          <br />
          <button
            onClick={handleValidate}
            className=" bg-red-700 hover:bg-red-800 mb-5 mt-5 p-2 w-full"
          >
            {isSignIn ? "Sign In" : "Sign Up"}
          </button>

          <p className="text-red-700 font-bold">{isErrorMessage}</p>

          <p className="mb-5">
            {isSignIn ? "New to Netflix?  " : "Already Sign Up?  "}
            <button
              type="button"
              onClick={handleSignUp}
              className="text-red-700 hover:underline"
            >
              {!isSignIn ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
