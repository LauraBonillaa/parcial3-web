import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from './pages/loginPage';
import AdminPage from './pages/adminPage';
import CartPage from './pages/cartPage';
import CataloguePage from './pages/cataloguePage';

function App() {

  return (
    <>
     <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin/create" element={<AdminPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/store" element={<CataloguePage />} />
          </Routes>
        </Router>
    </>
  )
}

export default App
