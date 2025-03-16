import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./components/pages/Dashboard";
import Login from "./components/pages/Login";
import Mentorship from "./components/pages/Mentorship";
import Resource from "./components/pages/Resource";
import User from "./components/pages/User";
import Upload from "./components/pages/upload";

function App() {

  const ProtectedRoute = ({ children }) =>{
    // usecontextt to implement protected route
    return children;
  };

  return (

    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin" element={<Dashboard />}>
        <Route path="user" element={<User />} />
        <Route path="mentorship" element={<Mentorship />} />
        <Route path="resources" element={<Resource />} /> {/* Resource page */}
        <Route path="resources/upload" element={<Upload />} /> {/* Upload page (replaces Resource) */}
      </Route>
    </Routes>
  </BrowserRouter>

  )
};

export default App;