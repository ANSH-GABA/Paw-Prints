import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

import HomePage from '../pages/HomePage'
import FeedPage from '../pages/FeedPage'
import BlogsPage from '../pages/BlogsPage'
import CataurantPage from '../pages/CataurantPage'
import ClinicsPage from '../pages/ClinicsPage'
import HostelsPage from '../pages/HostelsPage'
import NotFoundPage from '../pages/NotFoundPage'
/**
 * AppRouter
 * Wraps all pages with a persistent Navbar + Footer layout.
 * Uses React Router DOM v6 page-based routing.
 */
export default function AppRouter() {
    return (
        <BrowserRouter>
            {/* Skip to content for accessibility */}
            <a href="#main-content" className="skip-link">
                Skip to main content
            </a>
            <Navbar />
            <main id="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/feed" element={<FeedPage />} />
                    <Route path="/blogs" element={<BlogsPage />} />
                    <Route path="/cataurant" element={<CataurantPage />} />
                    <Route path="/clinics" element={<ClinicsPage />} />
                    <Route path="/hostels" element={<HostelsPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    )
}