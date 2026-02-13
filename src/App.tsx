import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import HomePage from "./pages/HomePage";
import TreatmentPage from "./pages/TreatmentPage";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:slug" element={<TreatmentPage />} />
      </Routes>
    </BrowserRouter>
  );
}
