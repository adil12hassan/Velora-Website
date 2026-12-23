import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ReleasesProvider } from './lib/releases';
import { About } from './pages/About';
import { Download } from './pages/Download';
import { Guide } from './pages/Guide';
import { Design } from './pages/Design';
import { Features } from './pages/Features';
import { Home } from './pages/Home';
import { Performance } from './pages/Performance';
import { NotFound } from './pages/NotFound';
import { Releases } from './pages/Releases';
import { Changelog } from './pages/Changelog';
import './index.css';

const root = document.getElementById('root');
if (!root) throw new Error('Velora site: #root is missing from index.html');

createRoot(root).render(
  <StrictMode>
    <ReleasesProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="design" element={<Design />} />
            <Route path="features" element={<Features />} />
            <Route path="performance" element={<Performance />} />
            <Route path="download" element={<Download />} />
            <Route path="guide" element={<Guide />} />
            <Route path="releases" element={<Releases />} />
            <Route path="changelog" element={<Changelog />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ReleasesProvider>
  </StrictMode>,
);
