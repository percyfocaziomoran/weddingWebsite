import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import PageViewTracker from "./components/PageViewTracker";
import HomePage from "./pages/HomePage";
import OurStoryPage from "./pages/OurStoryPage";
import FAQPage from "./pages/FAQPage";
import SchedulePage from "./pages/SchedulePage";
import HoneymoonFundPage from "./pages/HoneymoonFundPage";
import RSVPPage from "./pages/RSVPPage";
import "./App.css";
import PhotoGalleryPage from "./pages/PhotoGallery";
import AdminPage from "./pages/AdminPage";
import DogsPage from "./pages/DogsPage";
import TravelPage from "./pages/TravelPage";
import VisitingCorkPage from "./pages/VisitingCorkPage";

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <PageViewTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/our-story" element={<OurStoryPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/honeymoon-fund" element={<HoneymoonFundPage />} />
        <Route path="/rsvp" element={<RSVPPage />} />
        <Route path="/photogallery" element={<PhotoGalleryPage />} />
        <Route path="/dogs" element={<DogsPage />} />
        <Route path="/travel" element={<TravelPage />} />
        <Route path="/visiting-cork" element={<VisitingCorkPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
