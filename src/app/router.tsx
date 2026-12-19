import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '../components/layout/RootLayout';
import { HomePage } from '../pages/HomePage';
import { CollectionsPage } from '../pages/CollectionsPage';
import { ProjectDetailPage } from '../pages/ProjectDetailPage';
import { EducationPage } from '../pages/EducationPage';
import { AwardsPage } from '../pages/AwardsPage';
import { ContactPage } from '../pages/ContactPage';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/collections', element: <CollectionsPage /> },
      { path: '/collections/:slug', element: <ProjectDetailPage /> },
      { path: '/education', element: <EducationPage /> },
      { path: '/awards', element: <AwardsPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <HomePage /> },
    ],
  },
]);
