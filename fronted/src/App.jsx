import { Route, Routes } from "react-router-dom";
import ThemeProvider from "./context/ThemeProvider";
import Portfolio from "./pages/Portfolio";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";

const App = () => {
    return (
        <ThemeProvider>
            <Routes>
                <Route path="/" element={<Portfolio />} />
                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
        </ThemeProvider>
    );
};

export default App;