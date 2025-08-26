import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ProductCatalog from './pages/product-catalog';
import ProjectShowcase from './pages/project-showcase';
import TradePortal from './pages/trade-portal';
import ContactConsultation from './pages/contact-consultation';
import AboutUs from './pages/about-us';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AboutUs />} />
        <Route path="/product-catalog" element={<ProductCatalog />} />
        <Route path="/project-showcase" element={<ProjectShowcase />} />
        <Route path="/trade-portal" element={<TradePortal />} />
        <Route path="/contact-consultation" element={<ContactConsultation />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
