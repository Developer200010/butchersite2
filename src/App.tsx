import { Link, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import { OrderDetail, OrdersList } from './pages/Orders'
import Auth from './pages/Auth'
import Stores from './pages/Stores'
import Farm from './pages/Farm'
import StorePage from './pages/StorePage'
import Category from './pages/Category'

function StoreRoute() {
  const { id } = useParams()
  return <StorePage key={id} />
}

function ProductRoute() {
  const { id } = useParams()
  return <Product key={id} />
}

function CategoryRoute() {
  const { slug } = useParams()
  return <Category key={slug} />
}

function NotFound() {
  return (
    <section className="container narrow page-pad center">
      <h1 className="page-title">Page not found</h1>
      <p className="muted">The page you're looking for has moved or no longer exists.</p>
      <Link to="/" className="btn btn-maroon">Back home</Link>
    </section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="category/:slug" element={<CategoryRoute />} />
        <Route path="product/:id" element={<ProductRoute />} />
        <Route path="stores" element={<Stores />} />
        <Route path="stores/:id" element={<StoreRoute />} />
        <Route path="our-farm" element={<Farm />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders" element={<OrdersList />} />
        <Route path="orders/:id" element={<OrderDetail />} />
        <Route path="signin" element={<Auth key="signin" mode="signin" />} />
        <Route path="register" element={<Auth key="register" mode="register" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
