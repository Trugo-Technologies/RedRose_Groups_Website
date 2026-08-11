import { Routes, Route } from "react-router-dom";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import HomePage from "@/pages/home";
import AboutPage from "@/pages/about";
import CompaniesPage from "@/pages/companies";
import NewsPage from "@/pages/news";
import ContactPage from "@/pages/contact";

export default function App() {
  return (
    <div className="flex min-h-full flex-col antialiased">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
