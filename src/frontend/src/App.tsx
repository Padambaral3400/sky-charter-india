import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect } from "react";
import { Layout } from "./components/Layout";
import BlogCategoryPage from "./pages/BlogCategoryPage";

// Lazy-loaded pages
const HomePage = lazy(() => import("./pages/HomePage"));
const PrivateJetsPage = lazy(() => import("./pages/PrivateJetsPage"));
const HelicoptersPage = lazy(() => import("./pages/HelicoptersPage"));
const WeddingHelicopterPage = lazy(
  () => import("./pages/WeddingHelicopterPage"),
);
const AirAmbulancePage = lazy(() => import("./pages/AirAmbulancePage"));
const LuxuryTourismPage = lazy(() => import("./pages/LuxuryTourismPage"));
const VipConciergePage = lazy(() => import("./pages/VipConciergePage"));
const EmptyLegDealsPage = lazy(() => import("./pages/EmptyLegDealsPage"));
const FleetCategoriesPage = lazy(() => import("./pages/FleetCategoriesPage"));
const PopularRoutesPage = lazy(() => import("./pages/PopularRoutesPage"));
const OperatorPartnersPage = lazy(() => import("./pages/OperatorPartnersPage"));
const BlogListingPage = lazy(() => import("./pages/BlogListingPage"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const JodhpurHelicopterPage = lazy(
  () => import("./pages/JodhpurHelicopterPage"),
);
const WeddingHelicopterRajasthanPage = lazy(
  () => import("./pages/WeddingHelicopterRajasthanPage"),
);
const JaisalmerHelicopterPage = lazy(
  () => import("./pages/JaisalmerHelicopterPage"),
);
const JaipurHelicopterPage = lazy(() => import("./pages/JaipurHelicopterPage"));
const UdaipurCharterPage = lazy(() => import("./pages/UdaipurCharterPage"));
const KedarnathHelicopterPage = lazy(
  () => import("./pages/KedarnathHelicopterPage"),
);
const VaishnoDeviHelicopterPage = lazy(
  () => import("./pages/VaishnoDeviHelicopterPage"),
);
const RajasthanHelicopterPage = lazy(
  () => import("./pages/RajasthanHelicopterPage"),
);
const HelicopterBaaratPage = lazy(() => import("./pages/HelicopterBaaratPage"));
const AirAmbulanceLandingPage = lazy(
  () => import("./pages/AirAmbulanceLandingPage"),
);
const MedicalAirTransferPage = lazy(
  () => import("./pages/MedicalAirTransferPage"),
);
const PrivateJetCharterLandingPage = lazy(
  () => import("./pages/PrivateJetCharterLandingPage"),
);
const CustomerDashboardPage = lazy(
  () => import("./pages/CustomerDashboardPage"),
);
const OperatorDashboardPage = lazy(
  () => import("./pages/OperatorDashboardPage"),
);
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const PageFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center space-y-4">
      <div className="w-10 h-10 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin mx-auto" />
      <p className="text-muted-foreground font-body text-sm tracking-widest uppercase">
        Loading
      </p>
    </div>
  </div>
);

// Root layout wrapper
function RootComponent() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);
  return <Outlet />;
}

// Public layout wrapper
function PublicLayout() {
  return (
    <Layout>
      <Suspense fallback={<PageFallback />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

// Dashboard layout (no shared Layout)
function DashboardLayout() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Outlet />
    </Suspense>
  );
}

// Route tree
const rootRoute = createRootRoute({ component: RootComponent });

const publicLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "public-layout",
  component: PublicLayout,
});

const dashboardLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "dashboard-layout",
  component: DashboardLayout,
});

// Public pages
const homeRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/",
  component: () => <HomePage />,
});
const privateJetsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/private-jets",
  component: () => <PrivateJetsPage />,
});
const helicoptersRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/helicopters",
  component: () => <HelicoptersPage />,
});
const weddingHelicopterRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/wedding-helicopter",
  component: () => <WeddingHelicopterPage />,
});
const airAmbulanceRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/air-ambulance",
  component: () => <AirAmbulancePage />,
});
const luxuryTourismRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/luxury-tourism",
  component: () => <LuxuryTourismPage />,
});
const vipConciergeRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/vip-concierge",
  component: () => <VipConciergePage />,
});
const emptyLegDealsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/empty-leg-deals",
  component: () => <EmptyLegDealsPage />,
});
const fleetCategoriesRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/fleet-categories",
  component: () => <FleetCategoriesPage />,
});
const popularRoutesRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/popular-routes",
  component: () => <PopularRoutesPage />,
});
const operatorPartnersRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/operator-partners",
  component: () => <OperatorPartnersPage />,
});
const blogListingRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/blog",
  component: () => <BlogListingPage />,
});
const blogDetailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/blog/$id",
  component: () => <BlogDetailPage />,
});
const blogCategoryRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/blog/category/$slug",
  component: () => <BlogCategoryPage />,
});
const aboutRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/about",
  component: () => <AboutPage />,
});
const contactRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/contact",
  component: () => <ContactPage />,
});
const jodhpurHelicopterRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/jodhpur-helicopter-booking",
  component: () => <JodhpurHelicopterPage />,
});
const weddingHelicopterRajasthanRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/wedding-helicopter-rajasthan",
  component: () => <WeddingHelicopterRajasthanPage />,
});
const jaisalmerHelicopterRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/jaisalmer-helicopter-tour",
  component: () => <JaisalmerHelicopterPage />,
});
const jaipurHelicopterRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/jaipur-helicopter-ride",
  component: () => <JaipurHelicopterPage />,
});
const udaipurCharterRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/udaipur-luxury-charter",
  component: () => <UdaipurCharterPage />,
});
const kedarnathHelicopterRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/kedarnath-helicopter-booking",
  component: () => <KedarnathHelicopterPage />,
});
const vaishnoDeviHelicopterRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/vaishno-devi-helicopter",
  component: () => <VaishnoDeviHelicopterPage />,
});

const rajasthanHelicopterRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/rajasthan-helicopter-tourism",
  component: () => <RajasthanHelicopterPage />,
});
const helicopterBaaratRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/helicopter-baraat-booking",
  component: () => <HelicopterBaaratPage />,
});
const airAmbulanceLandingRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/air-ambulance-india",
  component: () => <AirAmbulanceLandingPage />,
});
const medicalAirTransferRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/medical-air-transfer",
  component: () => <MedicalAirTransferPage />,
});
const privateJetCharterLandingRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/private-jet-charter-india",
  component: () => <PrivateJetCharterLandingPage />,
});

// Dashboard pages (no shared Layout chrome)
const customerDashboardRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/dashboard/customer",
  component: () => <CustomerDashboardPage />,
});
const operatorDashboardRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/operator/dashboard",
  component: () => <OperatorDashboardPage />,
});
const operatorLoginRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/admin/operator-login",
  component: () => <OperatorDashboardPage />,
});
const adminDashboardRoute = createRoute({
  getParentRoute: () => dashboardLayoutRoute,
  path: "/admin/sky-control",
  component: () => <AdminDashboardPage />,
});

// Catch-all 404 route (outside layouts)
const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "$",
  component: () => <NotFoundPage />,
});

const routeTree = rootRoute.addChildren([
  publicLayoutRoute.addChildren([
    homeRoute,
    privateJetsRoute,
    helicoptersRoute,
    weddingHelicopterRoute,
    airAmbulanceRoute,
    luxuryTourismRoute,
    vipConciergeRoute,
    emptyLegDealsRoute,
    fleetCategoriesRoute,
    popularRoutesRoute,
    operatorPartnersRoute,
    blogListingRoute,
    blogDetailRoute,
    blogCategoryRoute,
    aboutRoute,
    contactRoute,
    jodhpurHelicopterRoute,
    weddingHelicopterRajasthanRoute,
    jaisalmerHelicopterRoute,
    jaipurHelicopterRoute,
    udaipurCharterRoute,
    kedarnathHelicopterRoute,
    vaishnoDeviHelicopterRoute,
    rajasthanHelicopterRoute,
    helicopterBaaratRoute,
    airAmbulanceLandingRoute,
    medicalAirTransferRoute,
    privateJetCharterLandingRoute,
  ]),
  dashboardLayoutRoute.addChildren([
    customerDashboardRoute,
    operatorDashboardRoute,
    operatorLoginRoute,
    adminDashboardRoute,
  ]),
  notFoundRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
