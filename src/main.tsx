import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ReleasesProvider } from './lib/releases';
import { About } from './pages/About';
import { Download } from './pages/Download';
import { Guide } from './pages/Guide';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Releases } from './pages/Releases';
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
            <Route path="download" element={<Download />} />
            <Route path="guide" element={<Guide />} />
            <Route path="releases" element={<Releases />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ReleasesProvider>
  </StrictMode>,
);
