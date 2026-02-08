import { Route, Routes, Link } from 'react-router'
import React from 'react'
import './App.css'
import { SignupPage } from './pages/SignupPage'
import { SigninPage } from './pages/SigninPage'
import { Forgot } from './pages/Forgot'
import { Layout } from './pages/Layout'
import { Analytics } from './pages/dashboard/Analytics'
import { Marketting } from './pages/dashboard/Marketting'
import { Ecommerce } from './pages/dashboard/Ecommerce'
// import { NotFound } from './pages/NotFound'
const LazyNotFound = React.lazy(() => import('./pages/NotFound'))
import Loader from './components/Loader'

function App() {

  return (
    <>
      <Routes>
        <Route index element={<SignupPage />} />
        <Route path="signin" element={<SigninPage />} />
        <Route path="forgotpassword" element={<Forgot />} />

        {/* parent route */}
        <Route path="dashboard" element={<Layout />} >

          {/* child routes */}
          <Route path="ecommerce" element={<Ecommerce />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="marketting" element={<Marketting />} />


          <Route path='*' element={
            <React.Suspense fallback={<Loader />}>
              <LazyNotFound />
            </React.Suspense>} />
        </Route>
        

        <Route path='*' element={
          <React.Suspense fallback="Loading...">
            <LazyNotFound />
          </React.Suspense>} />
      </Routes>
    </>

  )
}

export default App
