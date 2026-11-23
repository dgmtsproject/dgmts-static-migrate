import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage/HomePage';
import GeotechnicalEngineeringPage from './pages/GeotechnicalEngineeringPage/GeotechnicalEngineeringPage';
import './App.css';
import AboutPage from './pages/AboutPage/AboutPage'; // Importing the AboutPage component
import Geo5Page from './pages/Geo5Page/Geo5Page'; // Importing the Geo5Page component
import ITDigitalServicesPage from './pages/ITDigitalServicesPage/ITDigitalServicesPage'; // Importing the IT & Digital Services page component
import ConstructionInspectionPage from './pages/ConstructionInspectionPage/ConstructionInspectionPage';
import DrillingInSituTestingPage from './pages/DrillingInSituTestingPage/DrillingInSituTestingPage';
import LaboratoryTestingPage from './pages/LaboratoryTestingPage/LaboratoryTestingPage';
import InstrumentationConditionSurveysPage from './pages/InstrumentationConditionSurveysPage/InstrumentationConditionSurveysPage';
import BlogPage from './pages/BlogPage/BlogPage';
import BlogPostPage from './pages/BlogPostPage/BlogPostPage';
import EventsPage from './pages/EventsPage/EventsPage';
import EventDetailPage from './pages/EventsPage/EventDetailPage';
import CareerPage from './pages/CareerPage/CareerPage';
import LocationPage from './pages/LocationPage/LocationPage'; // Importing the LocationPage component
import ContactPage from './pages/ContactPage/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage/TermsAndConditionsPage';
import PublishedPapersPage from './pages/PublishedPapersPage/PublishedPapersPage';
import GalleryPage from './pages/GalleryPage/GalleryPage';
import ChatBot from './components/ChatBot/ChatBot'; // Importing the ChatBot component
import ScrollToTop from './components/ScrollToTop';
import SeoByRoute from './components/SEO/SeoByRoute';
import FloatingQuoteButton from './components/FloatingQuoteButton/FloatingQuoteButton';
import TeamMemberPage from './pages/TeamMemberPage/TeamMemberPage';
import PaymentPage from './pages/PaymentPage/PaymentPage';
import PaymentPortalLogin from './pages/PaymentPortalLogin/PaymentPortalLogin';
import PaymentPortalApproval from './pages/PaymentPortalApproval/PaymentPortalApproval';
import PasswordResetByContact from './pages/PasswordResetByContact/PasswordResetByContact';
import SuccessPage from './pages/SuccessPage/SuccessPage';
import CancelPage from './pages/CancelPage/CancelPage';
import NewsletterModal from './components/Modal/NewsletterModal';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import ProjectsPage from './pages/ProjectsPage/ProjectsPage';
import ProjectDetailPage from './pages/ProjectsPage/ProjectDetailPage';
import EngineeringToolsPage from './pages/EngineeringToolsPage/EngineeringToolsPage';
import ClientsPage from './pages/ClientsPage/ClientsPage';
import UnsubscribePage from './pages/UnsubscribePage/UnsubscribePage';
import PileDrivingPage from './pages/PlileDrivingPage/PileDrivingPage';
import NewsPage from './pages/NewsPage/NewsPage';
import NewsDetailPage from './pages/NewsPage/NewsDetailPage';

// Lazy load admin pages - these won't be in the main bundle
const AdminPage = lazy(() => import('./pages/AdminPage/AdminPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard/AdminDashboard'));
const NewsletterSubscribersList = lazy(() => import('./pages/NewsletterSubscribersList/NewsletterSubscribersList'));
const EmailConfigurationPage = lazy(() => import('./pages/EmailConfigurationPage/EmailConfigurationPage'));
const BlogAdminPage = lazy(() => import('./pages/BlogAdminPage/BlogAdminPage'));
const NewsAdminPage = lazy(() => import('./pages/NewsAdminPage/NewsAdminPage'));
const TeamEmployeesAdminPage = lazy(() => import('./pages/TeamEmployeesAdminPage/TeamEmployeesAdminPage'));
const TeamLeadersAdminPage = lazy(() => import('./pages/TeamLeadersAdminPage/TeamLeadersAdminPage'));
const CredentialsManagement = lazy(() => import('./pages/CredentialsManagement/CredentialsManagement'));
const EventAdminPage = lazy(() => import('./pages/EventAdminPage/EventAdminPage'));
const CareerAdminPage = lazy(() => import('./pages/CareerAdminPage/CareerAdminPage'));
const PaymentsAdminPage = lazy(() => import('./pages/PaymentsAdminPage/PaymentsAdminPage'));
const PaymentPortalUsersPage = lazy(() => import('./pages/PaymentPortalUsersPage/PaymentPortalUsersPage'));



function App() {
  return (
    <Router>
      <ScrollToTop />
      <SeoByRoute />
      <div className="App">
        <Header />
        <main>
          <Routes> {/* Added Fallback routes for old php routes*/}
            <Route path="/" element={<HomePage />} />

            <Route path="/pile-driving" element={<PileDrivingPage />} />


            <Route path="/page/our-services" element={<HomePage />} /> {/* Fallback route for old our-services page */}


            <Route path="/services/geotechnical" element={<GeotechnicalEngineeringPage />} />
            <Route path="/page/geotechnical-engineering" element={<GeotechnicalEngineeringPage />} />


            <Route path="/services/construction-inspection-testing" element={<ConstructionInspectionPage />} />
            <Route path="/page/construction-materials-testing" element={<ConstructionInspectionPage />} /> {/* Fallback route for old construction materials testing page */}
            <Route path="/service/construction-materials-testing" element={<ConstructionInspectionPage />} /> {/* Fallback route for old construction materials testing page */}


            <Route path="/services/drilling-in-situ-testing" element={<DrillingInSituTestingPage />} />
            <Route path="/page/drilling" element={<DrillingInSituTestingPage />} /> {/* Fallback route for old drilling page */}




            <Route path="/services/laboratory-testing" element={<LaboratoryTestingPage />} />
            <Route path="/page/laboratory-testing" element={<LaboratoryTestingPage />} /> {/* Fallback route for old laboratory testing page */}


            <Route path="/services/instrumentation-condition-surveys" element={<InstrumentationConditionSurveysPage />} />
            <Route path="/page/instrumentation" element={<InstrumentationConditionSurveysPage />} /> {/* Fallback route for old instrumentation page */}


            <Route path="/about" element={<AboutPage />} />
            <Route path="/page/meet-the-team" element={<AboutPage />} /> {/* Fallback route for old meet-the-team page */}
            <Route path="/page/who-we-are" element={<AboutPage />} /> {/* Fallback route for old who-we-are page */}



            <Route path="/careers" element={<CareerPage />} />
            <Route path="/page/careers" element={<CareerPage />} /> {/* Fallback route for old careers page */}




            <Route path="/contact" element={<ContactPage />} />
            <Route path="/page/contact" element={<ContactPage />} /> {/* Fallback route for old contact page */}



            <Route path="/geo5-software" element={<Geo5Page />} />
            <Route path="/page/geo5" element={<Geo5Page />} /> {/* Fallback route for old geo5 page */}



            <Route path="/it-services" element={<ITDigitalServicesPage />} />
            <Route path="/page/it-digital-services" element={<ITDigitalServicesPage />} /> {/* Fallback route for old it-digital-services page */}

            <Route path="/blog" element={<BlogPage />} />
            <Route path="/page/blog" element={<BlogPage />} /> {/* Fallback route for old blog page */}

            <Route path="/blog/:id" element={<BlogPostPage />} />

            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:id" element={<EventDetailPage />} />

            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<NewsDetailPage />} />

            {/* Admin routes with lazy loading */}
            <Route path="/admin" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading admin panel...</p></div>}>
                <AdminDashboard />
              </Suspense>
            } />
            <Route path="/admin/legacy" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <AdminPage />
              </Suspense>
            } />
            <Route path="/admin/email_configuration" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <EmailConfigurationPage />
              </Suspense>
            } />
            <Route path="/admin/newsletter-subscribers-list" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <NewsletterSubscribersList />
              </Suspense>
            } />
            <Route path="/admin/blog-management" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <BlogAdminPage />
              </Suspense>
            } />
            <Route path="/admin/news-management" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <NewsAdminPage />
              </Suspense>
            } />
            <Route path="/admin/team-employees" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <TeamEmployeesAdminPage />
              </Suspense>
            } />
            <Route path="/admin/team-leaders" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <TeamLeadersAdminPage />
              </Suspense>
            } />
            <Route path="/admin/event-management" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <EventAdminPage />
              </Suspense>
            } />
            <Route path="/admin/careers" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <CareerAdminPage />
              </Suspense>
            } />
            <Route path="/admin/credentials" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <CredentialsManagement />
              </Suspense>
            } />
            <Route path="/admin/payments" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <PaymentsAdminPage />
              </Suspense>
            } />
            <Route path="/admin/payment-portal-users" element={
              <Suspense fallback={<div className="loading-page"><div className="loading-spinner"></div><p>Loading...</p></div>}>
                <PaymentPortalUsersPage />
              </Suspense>
            } />

            <Route path="/unsubscribe" element={<UnsubscribePage />} />
            <Route path="/published-papers" element={<PublishedPapersPage />} />
            <Route path="/location" element={<LocationPage />} />
            <Route path="/page/location" element={<LocationPage />} /> {/* Fallback route for old location page */}


            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy.php" element={<PrivacyPolicyPage />} /> {/* Fallback route for old privacy policy page */}

            <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
            <Route path="/terms-and-conditions.php" element={<TermsAndConditionsPage />} /> {/* Fallback route for old terms and conditions page */}


            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/page/gallery" element={<GalleryPage />} /> {/* Fallback route for old gallery page */}

            <Route path="/team/:id" element={<TeamMemberPage />} />
            <Route path="/payment-login" element={<PaymentPortalLogin />} />
            <Route path="/payment-portal-approval" element={<PaymentPortalApproval />} />
            <Route path="/password-reset-by-contact" element={<PasswordResetByContact />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/pay" element={<PaymentPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/cancel" element={<CancelPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/engineering-tools" element={<EngineeringToolsPage />} />
            <Route path="/clients" element={<ClientsPage />} />

            {/* Catch-all route for 404 errors - must be last */}
            <Route path="*" element={<NotFoundPage />} />

          </Routes>
        </main>
        <ChatBot />
        <FloatingQuoteButton />
        {/* <NewsletterModal /> */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;