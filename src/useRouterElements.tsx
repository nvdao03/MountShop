/* eslint-disable react-refresh/only-export-components */
import { Navigate, Outlet, useRoutes } from 'react-router-dom'
import { memo, useContext } from 'react'

// Variable
import path from './constants/path'

// Global State
import { AppContext } from './contexts/app.context'

// Layouts
import MainLayout from './layouts/MainLayout'
import RegisterLayout from './layouts/RegisterLayout'

// Pages
import ProductList from './pages/ProductList'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import NotFound from './pages/NotFound'

const ProtectedRoute = memo(() => {
  const { isAuthenticated } = useContext(AppContext)
  return isAuthenticated ? <Outlet /> : <Navigate to={path.login} />
})

const RejectedRoute = memo(() => {
  const { isAuthenticated } = useContext(AppContext)
  return !isAuthenticated ? <Outlet /> : <Navigate to={path.home} />
})

export default function useRouterElements() {
  const routerElement = useRoutes([
    {
      index: true,
      path: '',
      element: (
        <MainLayout>
          <Home />
        </MainLayout>
      )
    },
    {
      path: path.productlist,
      element: (
        <MainLayout>
          <ProductList />
        </MainLayout>
      )
    },
    {
      path: path.productDetailPageHome,
      element: (
        <MainLayout>
          <ProductDetail />
        </MainLayout>
      )
    },
    {
      path: path.productDetailPageProductList,
      element: (
        <MainLayout>
          <ProductDetail />
        </MainLayout>
      )
    },
    {
      path: path.cart,
      element: (
        <MainLayout>
          <Cart />
        </MainLayout>
      )
    },
    {
      path: path.cartPageProductList,
      element: (
        <MainLayout>
          <Cart />
        </MainLayout>
      )
    },
    {
      path: path.cartPageProfile,
      element: (
        <MainLayout>
          <Cart />
        </MainLayout>
      )
    },
    {
      path: path.cartPageProductDetailHome,
      element: (
        <MainLayout>
          <Cart />
        </MainLayout>
      )
    },
    {
      path: path.cardPageDetailProductList,
      element: (
        <MainLayout>
          <Cart />
        </MainLayout>
      )
    },
    {
      path: path.home,
      element: <ProtectedRoute />,
      children: [
        {
          path: path.profile,
          element: (
            <MainLayout>
              <Profile />
            </MainLayout>
          )
        }
      ]
    },
    {
      path: path.home,
      element: <RejectedRoute />,
      children: [
        {
          path: path.login,
          element: (
            <RegisterLayout>
              <Login />
            </RegisterLayout>
          )
        },
        {
          path: path.register,
          element: (
            <RegisterLayout>
              <Register />
            </RegisterLayout>
          )
        }
      ]
    },
    {
      path: '*',
      element: (
        <MainLayout>
          <NotFound />
        </MainLayout>
      )
    }
  ])

  return routerElement
}
