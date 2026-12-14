import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { Suspense, lazy, useEffect, type ComponentType } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProtectedRoute } from "@/lib/security";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { HealthProvider } from "@/contexts/HealthContext";

// Retry transient chunk load errors on rapid route transitions or redeploys
function lazyWithRetry<T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (err) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      return factory();
    }
  });
}

// Lazy Loaded Public Pages
const Homepage = lazyWithRetry(() => import("@/pages/Homepage").then(m => ({ default: m.Homepage })));
const AboutPage = lazyWithRetry(() => import("@/pages/AboutPage").then(m => ({ default: m.AboutPage })));
const Store = lazyWithRetry(() => import("@/pages/Store").then(m => ({ default: m.Store })));
const WorldsPage = lazyWithRetry(() => import("@/pages/WorldsPage").then(m => ({ default: m.WorldsPage })));
const WorldDetail = lazyWithRetry(() => import("@/pages/WorldDetail").then(m => ({ default: m.WorldDetail })));
const BookDetail = lazyWithRetry(() => import("@/pages/BookDetail").then(m => ({ default: m.BookDetail })));
const AuthorsPage = lazyWithRetry(() => import("@/pages/AuthorsPage").then(m => ({ default: m.AuthorsPage })));
const AuthorDetail = lazyWithRetry(() => import("@/pages/AuthorsPage").then(m => ({ default: m.AuthorDetail })));
const OffersPage = lazyWithRetry(() => import("@/pages/OffersPage").then(m => ({ default: m.OffersPage })));
const MediaPage = lazyWithRetry(() => import("@/pages/MediaPage").then(m => ({ default: m.MediaPage })));
const ReaderPage = lazyWithRetry(() => import("@/pages/ReaderPage").then(m => ({ default: m.ReaderPage })));
const MyLibraryPage = lazyWithRetry(() => import("@/pages/MyLibraryPage").then(m => ({ default: m.MyLibraryPage })));
const Blog = lazyWithRetry(() => import("@/pages/Blog")); // Default export
const BlogPostDetail = lazyWithRetry(() => import("@/pages/BlogPostDetail").then(m => ({ default: m.BlogPostDetail })));
const AuthPage = lazyWithRetry(() => import("@/pages/AuthPage").then(m => ({ default: m.AuthPage })));
const ResetPassword = lazyWithRetry(() => import("@/pages/ResetPassword").then(m => ({ default: m.ResetPassword })));
const CheckoutPage = lazyWithRetry(() => import("@/pages/CheckoutPage").then(m => ({ default: m.CheckoutPage })));
const MyOrdersPage = lazyWithRetry(() => import("@/pages/MyOrdersPage").then(m => ({ default: m.MyOrdersPage })));
const NotFound = lazyWithRetry(() => import("@/pages/not-found")); // Default export

// Lazy Loaded Admin Pages
const AdminDashboard = lazyWithRetry(() => import("@/pages/admin/AdminDashboard").then(m => ({ default: m.AdminDashboard })));
const AdminBooks = lazyWithRetry(() => import("@/pages/admin/AdminBooks").then(m => ({ default: m.AdminBooks })));
const AdminEbookEditor = lazyWithRetry(() => import("@/pages/admin/AdminEbookEditor").then(m => ({ default: m.AdminEbookEditor })));
const AdminAuthors = lazyWithRetry(() => import("@/pages/admin/AdminAuthors").then(m => ({ default: m.AdminAuthors })));
const AdminBlog = lazyWithRetry(() => import("@/pages/admin/AdminBlog").then(m => ({ default: m.AdminBlog })));
const AdminOrders = lazyWithRetry(() => import("@/pages/admin/AdminOrders").then(m => ({ default: m.AdminOrders })));
const AdminAnalytics = lazyWithRetry(() => import("@/pages/admin/AdminAnalytics").then(m => ({ default: m.AdminAnalytics })));
const AdminWorlds = lazyWithRetry(() => import("@/pages/admin/AdminWorlds").then(m => ({ default: m.AdminWorlds })));
const AdminExports = lazyWithRetry(() => import("@/pages/admin/AdminExports").then(m => ({ default: m.AdminExports })));
const AdminMedia = lazyWithRetry(() => import("@/pages/admin/AdminMedia").then(m => ({ default: m.AdminMedia })));


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 60 * 24, // 24 hours - Trust the cache for browsing
      gcTime: 1000 * 60 * 60 * 24 * 7, // Keep in storage for 7 days
      retry: (failureCount, error: any) => {
        if (error?.status === 404) return false;
        return failureCount < 3;
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000),
      refetchOnWindowFocus: false, // Don't hammer DB just because user changed tabs
    },
    mutations: {
      retry: 1,
    },
  },
});

// Purge any bloated offline cache from localStorage to preserve storage quota
try {
  window.localStorage.removeItem('CLICKERS_OFFLINE_CACHE');
} catch {
  // ignore
}

function ScrollToTop() {
  const [pathname] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Admin routes rendered without Navbar/Footer
function AdminRoutes({ location }: { location: string }) {
  return (
    <ProtectedRoute adminOnly>
      <ErrorBoundary context="Admin Dashboard" resetKey={location}>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-transparent"><div className="w-8 h-8 rounded-full border-4 border-accent border-r-transparent animate-spin" /></div>}>
          <Switch>
            <Route path="/admin" component={AdminDashboard} />
            <Route path="/admin/books/:id/ebook" component={AdminEbookEditor} />
            <Route path="/admin/books" component={AdminBooks} />
            <Route path="/admin/authors" component={AdminAuthors} />
            <Route path="/admin/blog" component={AdminBlog} />
            <Route path="/admin/worlds" component={AdminWorlds} />
            <Route path="/admin/orders" component={AdminOrders} />
            <Route path="/admin/analytics" component={AdminAnalytics} />
            <Route path="/admin/exports" component={AdminExports} />
            <Route path="/admin/media" component={AdminMedia} />
          </Switch>
        </Suspense>
      </ErrorBoundary>
    </ProtectedRoute>
  );
}

// Public routes with shared layout
function PublicLayout({ location }: { location: string }) {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <Navbar />
      <CartDrawer />
      <main>
        <ErrorBoundary context="Page" resetKey={location}>
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-transparent"><div className="w-8 h-8 rounded-full border-4 border-accent border-t-transparent animate-spin" /></div>}>
            <Switch>
              <Route path="/" component={Homepage} />
              <Route path="/about" component={AboutPage} />
              <Route path="/store" component={Store} />
              <Route path="/worlds" component={WorldsPage} />
              <Route path="/worlds/:id" component={WorldDetail} />
              <Route path="/book/:id" component={BookDetail} />
              <Route path="/books/:id" component={BookDetail} />
              <Route path="/authors" component={AuthorsPage} />
              <Route path="/authors/:id" component={AuthorDetail} />
              <Route path="/offers" component={OffersPage} />
              <Route path="/media" component={MediaPage} />
              <Route path="/blog/:id" component={BlogPostDetail} />
              <Route path="/blog" component={Blog} />
              <Route path="/my-library" component={MyLibraryPage} />
              <Route path="/auth" component={AuthPage} />
              <Route path="/checkout" component={CheckoutPage} />
              <Route path="/my-orders" component={MyOrdersPage} />
              <Route path="/reset-password" component={ResetPassword} />
              <Route component={NotFound} />
            </Switch>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}

function AppRoutes() {
  const [location] = useLocation();

  if (location.startsWith("/reader/")) {
    return (
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#F8FAFF]"><div className="w-8 h-8 rounded-full border-4 border-[#0F2B6B] border-t-[#F5B841] animate-spin" /></div>}>
        <Switch>
          <Route path="/reader/:id" component={ReaderPage} />
        </Switch>
      </Suspense>
    );
  }

  if (location === "/admin" || location.startsWith("/admin/")) {
    return <AdminRoutes location={location} />;
  }

  return <PublicLayout location={location} />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <CartProvider>
            <LanguageProvider>
              <HealthProvider>
                <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                  <ScrollToTop />
                  <AppRoutes />
                </WouterRouter>
                <Toaster />
              </HealthProvider>
            </LanguageProvider>
          </CartProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
