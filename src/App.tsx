import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ApproachPage from './pages/ApproachPage';
import SectorsPage from './pages/SectorsPage';
import ServicesPage from './pages/ServicesPage';
import EngagementModelsPage from './pages/EngagementModelsPage';
import WorkPage from './pages/WorkPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="approach" element={<ApproachPage />} />
          <Route path="sectors" element={<SectorsPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="engagement-models" element={<EngagementModelsPage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
