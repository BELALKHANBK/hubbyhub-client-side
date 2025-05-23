

import MainLayout from "../components/MainLayout";
import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AllGroup from "../pages/AllGroup";
import CreateGroup from "../pages/CreateGroup";
import MyGroup from "../pages/MyGroup";
import Deatils from "../pages/Deatils";
import Update from "../pages/UpDate";
import UpdateGroup from "../pages/UpdateGroup";
import TestAnimation from "../components/TestAnimation";
import PagesError from "../pages/PagesError";



const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayout,
   
    children: [
      { index:true,
         Component: Home
         },
      {
        path:'login',
        Component:Login
      },
      {
        path:'register',
        Component:Register
      },
      {
        path:'allgroup',
        Component:AllGroup
      },
      {
        path:'creategroup',
        Component:CreateGroup
      },
      {
        path:'mygroup',
        Component:MyGroup
      },
      {
        path:'/deatils/:id',
        Component:Deatils
      },
      {
        path:'/update/:id',
        Component:Update
      },
      {
         path:"/updateGro/:id",
         Component:UpdateGroup

      },
      {
        path:'test',
        Component:TestAnimation
      }
    ]
  
  },
  {
    path:'*',
    Component:PagesError
  }

]);

export default router;
