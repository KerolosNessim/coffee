import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import PublicRoute from "./components/ProtectedRoute/PublicRoute";
import { Toaster } from "./components/ui/sonner";
import CalculatorPage from "./pages/CalculatorPage/CalculatorPage";
import ExternalMaterialsPage from "./pages/ExternalMaterialsPage/ExternalMaterialsPage";
import InventoryPage from "./pages/InventoryPage/InventoryPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import LoyaltyPage from "./pages/LoyaltyPage/LoyaltyPage";
import OrdersPage from "./pages/OrdersPage/OrdersPage";
import ProductsPage from "./pages/ProductsPage/ProductsPage";
import MaterialsPage from "./pages/RawMaterialsPage/MaterialsPage";
import ReportsPage from "./pages/ReportsPage/ReportsPage";
import ReturnsPage from "./pages/ReturnsPage/ReturnsPage";
import SettingsPage from "./pages/SettingsPage/SettingsPage";
import SingleOrderPage from "./pages/SingleOrderPage/SingleOrderPage";
import SingleProductPage from "./pages/singleProductPage/SingleProductPage";
import LandingPage from "./pages/LandingPage/LandingPage";


const queryClient = new QueryClient()

function App() {
  const router = createBrowserRouter([
    {
      path: '/login',
      element: <LoginPage />
    },
    {
      path: '/',
      element: <LandingPage />
    },
    {
      element: <Layout />,
      children: [
        {
          path: '/products',
          element: <ProductsPage />
        },
        {
          path: '/products/:id',
          element: <SingleProductPage />
        },
        {
          path: '/orders',
          element: <OrdersPage />
        },
        {
          path: '/orders/:id',
          element: <SingleOrderPage />
        },
        {
          path: '/calculator',
          element: <CalculatorPage />
        },
        {
          path: '/reports',
          element: <ReportsPage />
        },
        // {
        //   path: '/inventory',
        //   element: <ProtectedRoute><InventoryPage /></ProtectedRoute>
        // },
        {
          path: '/returns',
          element: <ReturnsPage />
        },
        {
          path: '/loyalty',
          element: <LoyaltyPage />
        },
        {
          path: '/raw-materials',
          element: <MaterialsPage />
        },
        {
          path: '/external-materials',
          element: <ExternalMaterialsPage />
        },
        {
          path: '/settings',
          element: <SettingsPage />
        }
      ]

    },
  ]);


  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="top-center" richColors />
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App

