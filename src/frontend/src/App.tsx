import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { LocalCartProvider } from "@/context/LocalCartContext";
import AboutPage from "@/pages/AboutPage";
import CartPage from "@/pages/CartPage";
import ContactPage from "@/pages/ContactPage";
import HomePage from "@/pages/HomePage";
import MenPage from "@/pages/MenPage";
import ShopPage from "@/pages/ShopPage";
import WomenPage from "@/pages/WomenPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5 * 60 * 1000 },
  },
});

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop",
  component: ShopPage,
});
const menRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/men",
  component: MenPage,
});
const womenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/women",
  component: WomenPage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: CartPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  shopRoute,
  menRoute,
  womenRoute,
  aboutRoute,
  contactRoute,
  cartRoute,
]);
const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LocalCartProvider>
        <RouterProvider router={router} />
        <Toaster />
      </LocalCartProvider>
    </QueryClientProvider>
  );
}
