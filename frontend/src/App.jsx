
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Signup from "./pages/login/Signup";
import SignIn from "./pages/login/Signin";
import { Dashboard } from "./pages/profiles/Dashboards";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signin" />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/developer-dashboard" element={<Dashboard role="DEVELOPER" />} />
        <Route path="/developer-dashboard/developers/:id?" element={<Dashboard role="DEVELOPER" />} />
        <Route path="/recruiter-dashboard" element={<Dashboard role="RECRUITER" />} />
        <Route path="/recruiter-dashboard/developers/:id" element={<Dashboard role="RECRUITER" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

