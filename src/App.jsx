import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import PostView from './pages/PostView';

// Asegúrate de usar basename con el nombre de tu repo para GitHub Pages
const repoBaseName = '/mi-blog-informatica/';

function App() {
  return (
    <Router basename={repoBaseName}>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8 min-h-screen">
        <Routes>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/post/:slug"
            element={
              <PageTransition>
                <PostView />
              </PageTransition>
            }
          />
          {/* Puedes agregar aquí /crear, /editar, /buscar */}
        </Routes>
      </main>
    </Router>
  );
}

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

export default App;
