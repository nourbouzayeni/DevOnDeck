
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Signup from "./pages/login/Signup";
import SignIn from "./pages/login/Signin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signin" />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

