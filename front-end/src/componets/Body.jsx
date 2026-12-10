import React, { useEffect } from "react";
import Login from "./Login";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../redux/UserSlice";
import TvShows from ".././componets/browseComponet/TvShows";
import Movies from ".././componets/browseComponet/Movies";

import Mylist from ".././componets/browseComponet/Mylist";

import Layout from "./browseComponet/Layout";
import Home from "./browseComponet/Home";
import Player from "./browseComponet/Player";

const Body = () => {
  const dispatch = useDispatch();
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path :'/player', element: <Player />
    },

    {
      path: "/browse",
      element: <Layout />,
      children: [
        {index: true, element: <Home />},
        { path: "home", element: <Home /> 

        },
        {
          path: "tvshows",
          element: <TvShows />,
        },
        {
          path: "movies",
          element: <Movies />,
        },
        {
          path: "mylist",
          element: <Mylist />,
        },
      ],
    },
  ]);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          })
        );

        // ...
      } else {
        // User is signed out
        // ...
        dispatch(removeUser());
      }
    });
  }, []);

  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
};

export default Body;
