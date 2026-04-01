import { Routes, Route } from "react-router-dom";
import { AppLayout } from "@/components/layouts/AppLayout";
import { HomePage } from "@/pages/HomePage";
import { ProducePage } from "@/pages/ProducePage";
import { AboutUsPage } from "@/pages/AboutUsPage";
import { GaleriePage } from "@/pages/GaleriePage";
import { ContactPage } from "@/pages/ContactPage";
import ProfilPage from "@/pages/ProfilPage";
import TermeniPage from "@/pages/TermeniPage";
import ConfidentialitatePage from "@/pages/ConfidentialitatePage";

export default function AppRouter() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/produse" element={<ProducePage />} />
        <Route path="/despre" element={<AboutUsPage />} />
        <Route path="/galerie" element={<GaleriePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/profil" element={<ProfilPage />} />
        <Route path="/termeni" element={<TermeniPage />} />
        <Route path="/confidentialitate" element={<ConfidentialitatePage />} />
      </Routes>
    </AppLayout>
  );
}