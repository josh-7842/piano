import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import Layout from './components/Layout/Layout';
import Hero from './components/Hero/Hero';
import Gallery from './components/Gallery/Gallery';
import Contacts from './components/Contacts/Contacts';
import Footer from './components/Footer/Footer';
import Home from './components/Home/Home';
import Testimonials from './components/Testimonials/Testimonials';
import Services from './components/Services/Services';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <div className="d-flex flex-column min-vh-100">
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={
                <>
                  <Home />
                  <Hero />
                  <Services />
                  <Gallery /> 
                  <Testimonials />
                  <Contacts />
                </>
              } />
              <Route path="/hero" element={<Hero />} />
              <Route path="/services" element={<Services />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contacts" element={<Contacts />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Layout>
    </BrowserRouter>
  );
}

export default App;