import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import InfoPage from "./pages/InfoPage";
import SetPassword from "./pages/SetPassword"

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Login />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/set-password" element ={<SetPassword />}/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;