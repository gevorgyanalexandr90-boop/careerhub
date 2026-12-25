import AccountLayout, { RequireAuth } from '@/components/account/AccountLayout.jsx';
import SiteLayout from '@/components/layout/SiteLayout.jsx';
import { ApplyProvider } from '@/context/ApplyContext.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import AdvicePage from '@/pages/AdvicePage.jsx';
import ApplicationsPage from '@/pages/ApplicationsPage.jsx';
import ArticlePage from '@/pages/ArticlePage.jsx';
import CompaniesPage from '@/pages/CompaniesPage.jsx';
import CompanyPage from '@/pages/CompanyPage.jsx';
import DashboardPage from '@/pages/DashboardPage.jsx';
import ErrorPage from '@/pages/ErrorPage.jsx';
import HomePage from '@/pages/HomePage.jsx';
import JobDetailsPage from '@/pages/JobDetailsPage.jsx';
import JobsPage from '@/pages/JobsPage.jsx';
import LegalPage from '@/pages/LegalPage.jsx';
import LoginPage from '@/pages/LoginPage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import ProfilePage from '@/pages/ProfilePage.jsx';
import RegisterPage from '@/pages/RegisterPage.jsx';
import SavedJobsPage from '@/pages/SavedJobsPage.jsx';

const locked = (page) => <RequireAuth>{page}</RequireAuth>;

export const routes = [
  {
    element: (
      <ApplyProvider>
        <SiteLayout />
      </ApplyProvider>
    ),
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/jobs', element: <JobsPage /> },
      { path: '/jobs/:jobId', element: <JobDetailsPage /> },
      { path: '/companies', element: <CompaniesPage /> },
      { path: '/companies/:slug', element: <CompanyPage /> },
      { path: '/advice', element: <AdvicePage /> },
      { path: '/advice/:slug', element: <ArticlePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/privacy', element: <LegalPage name="privacy" /> },
      { path: '/terms', element: <LegalPage name="terms" /> },
      {
        element: <AccountLayout />,
        children: [
          { path: '/dashboard', element: locked(<DashboardPage />) },
          { path: '/applications', element: locked(<ApplicationsPage />) },
          { path: '/profile', element: locked(<ProfilePage />) },
          { path: '/saved', element: <SavedJobsPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
