import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar";
import "./index.css";
import Home from "./components/home";
import CreateAds from "./components/developerAcForm";
import LoginForm from "./components/loginForm";
import Callback from "./components/callback";
import GeoRestriction from "./components/NotFound";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/createads" element={<CreateAds />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/callback" element={<Callback />} />
          <Route path="*" element={<GeoRestriction/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
