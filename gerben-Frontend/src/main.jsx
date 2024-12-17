import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ChakraProvider, extendTheme, OrderedList } from '@chakra-ui/react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import NotFound from './pages/NotFound.jsx'
import Home from './pages/Home.jsx'
import CategoryList from './pages/Categories/CategoryList.jsx'
import theme from './theme';
import Layout from './pages/Layout.jsx'
import { Navigate } from 'react-router-dom'
import About from './pages/About.jsx'
import OrderList from './pages/Orders/OrderList.jsx'
import ProductList from './pages/Products/ProductList.jsx'
import AddOrEditProduct from './pages/Products/AddOrEditProduct.jsx'
import { ThemeProvider } from './contexts/Theme.context'; 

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
        children: [
          {
            index: true, 
            element: <ProductList />,
          },
          {
            path: 'add',
            element: <AddOrEditProduct />,
          },
          {
            path: 'edit/:id',
            element: <AddOrEditProduct />,
          }
        ],
      },
      {
        path: '/categories',
        element: <CategoryList />,
      },
      {
        path: '/orders',
        element: <OrderList />,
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
    <ThemeProvider>

    <ChakraProvider theme={theme}>

    <RouterProvider router={router} />

    </ChakraProvider>
    </ThemeProvider>


  </StrictMode>,

)
