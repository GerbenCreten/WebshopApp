import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ChakraProvider, extendTheme, OrderedList } from '@chakra-ui/react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import NotFound from './pages/NotFound.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products/Products.jsx'
import CategoryList from './pages/Categories/CategoryList.jsx'
import theme from './theme';
import Layout from './pages/Layout.jsx'
import { Navigate } from 'react-router-dom'
import About from './pages/About.jsx'
import Orders from './pages/Orders/Orders.jsx'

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
        element: <Products />,
      },
      {
        path: '/categories',
        element: <CategoryList />,
      },
      {
        path: '/orders',
        element: <Orders />,
      },
      {
        path: '/about',
        element: <About />,
      },

      { path: '*', element: <NotFound /> },

]},
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChakraProvider theme={theme}>
    <RouterProvider router={router} />
    </ChakraProvider>
  </StrictMode>,

)
