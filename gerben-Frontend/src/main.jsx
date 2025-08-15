import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ChakraProvider } from '@chakra-ui/react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import NotFound from './pages/NotFound.jsx';
import Home from './pages/Home.jsx';
import CategoryList from './pages/Categories/CategoryList.jsx';
import theme from './theme';
import Layout from './pages/Layout.jsx';
import { Navigate } from 'react-router-dom';
import About from './pages/About.jsx';
import OrderList from './pages/Orders/OrderList.jsx';
import ProductList from './pages/Products/ProductList.jsx';
import AddOrEditProduct from './pages/Products/AddOrEditProduct.jsx';
import { ThemeProvider } from './contexts/Theme.context'; 
import { AuthProvider } from './contexts/Auth.context';
import Login from './pages/Login.jsx';
import PrivateRoute, { RequireSeller , RequireAdmin} from './Components/PrivateRoute.jsx';
import Logout from './pages/Logout.jsx';
import Cart from './Components/Cart.jsx';
import UserList from './pages/Users/UserList.jsx';
import EditOrderStatus from './pages/Orders/EditOrderStatus.jsx';
import RegistrationForm from './Components/Users/RegistrationForm.jsx';
import UserComplex from './pages/Users/UserComplex.jsx.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { UserSellerApplicationForm, AdminSellerApplicationsList } from './pages/SellerApplications';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Navigate replace to='/home' />,
      },
      {
        path: '/home',
        element: <Home />,
      },
      {
        path: '/products',
        element: <PrivateRoute />,
        children: [
          {
            index: true, 
            element: <ProductList />,
          },
          {
            path: 'add',
            element: <RequireSeller />,
            children: [
              {
                index: true,
                element: <AddOrEditProduct />,
              },
            ],
          },
          {
            path: 'edit/:id',
            element: <RequireSeller />,
            children: [
              {
                index: true,
                element: <AddOrEditProduct />,
              },
            ],
          },
        ],
      },
      {
        path: '/categories',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <CategoryList />,
          },
          {
            path: ':id/products',
            element: <ProductList />,
          },
        ],
      },
      {
        path: '/orders',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <OrderList />,
          },
          {
            path: 'all',
            element: <RequireAdmin />,
            children: [
              {
                index: true,
                element: <OrderList />,
              },
            ],
          },
          {
            path: 'edit/:id',
            element: <RequireSeller />,
            children: [
              {
                index: true,
                element: <EditOrderStatus />,
              },
            ],
          },
        ],
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/cart',
        element: <Cart />,
      },
      {
        path: '/users',
        element: <PrivateRoute />,
        children: [
          {
            element: <RequireAdmin />,
            children: [
              {
                index: true,
                element: <UserList />,
              },
            ],
          },
          {
            path: 'me/complex',
            element: <UserComplex />,
          },
        ],
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <RegistrationForm />,
      },
      {
        path: '/logout',
        element: <Logout />,
      },
      {
        path: '/seller-applications',
        element: <PrivateRoute />, // Only for authed users
        children: [
          {
            index: true,
            element: <UserSellerApplicationForm />, // User page
          },
          {
            path: 'admin',
            element: <RequireAdmin />, // Only for admins
            children: [
              {
                index: true,
                element: <AdminSellerApplicationsList />, // Admin page
              },
            ],
          },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ThemeProvider>
        <ChakraProvider theme={theme}>
          <RouterProvider router={router} />
          <ToastContainer
            position="top-right"
            autoClose={4000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme={typeof window !== 'undefined' && sessionStorage.getItem('themeMode') === 'dark' ? 'dark' : 'light'}
          />
        </ChakraProvider>
      </ThemeProvider>
    </AuthProvider>
  </StrictMode>,
);
