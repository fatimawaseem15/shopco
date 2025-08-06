import React from 'react';
import Header from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandLogos from './components/BrandLogos';
import NewArrivals from './components/NewArrivals';
import TopSelling from './components/TopSelling';
import BrowseByStyle from './components/BrowseByStyle';
import Testimonials from './components/Testimonials';
import NewsletterSubscribe from './components/NewsletterSubscribe';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <HeroSection />
      <BrandLogos />
      <NewArrivals />
      <TopSelling />
      <BrowseByStyle />
      <Testimonials />
      <NewsletterSubscribe />
      <Footer />

      {/* other sections will go here */}
    </div>
  );
}

export default App;
