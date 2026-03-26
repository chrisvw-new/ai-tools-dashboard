import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext';
import { ComparisonProvider } from './context/ComparisonContext';
import OverviewPage from './pages/OverviewPage';
import ComparisonPage from './pages/ComparisonPage';
import CategoryPage from './pages/CategoryPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <OverviewPage /> },
      { path: 'compare', element: <ComparisonPage /> },
      { path: 'categories', element: <CategoryPage /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ComparisonProvider>
        <RouterProvider router={router} />
      </ComparisonProvider>
    </ThemeProvider>
  </StrictMode>,
);
