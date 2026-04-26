import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from "react-router-dom";
import Mainlayout from "./layouts/Mainlayout";
import LoggedInLayout from "./layouts/LoggedInLayout";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Create from "./pages/SignUp";
import Users from "./components/Users";
import Dashboard from "./components/Dashboard";


const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Mainlayout />} >
        <Route index element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<Create />} />
      </Route>
      <Route path="/dashboard" element={<LoggedInLayout />}> 
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
      </Route>
    </>
  ),
);

const App = () => {
  return (
    <RouterProvider router={router}/>
  )
}

export default App