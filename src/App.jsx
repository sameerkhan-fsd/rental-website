import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductLanding from "./pages/ProductLanding";
import Properties from "./pages/Properties";
import Amenities from "./pages/Amenities";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PropertyDetails from "./pages/PropertyDetails";
import Booking from "./pages/Booking";
import BookingStatus from "./pages/BookingStatus";
import {
  getStoredAuthUser,
  setAuthUser,
  clearAuthUser,
} from "./utils/storage";

function ProtectedRoute({ isLoggedIn, children }) {
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

function App() {
  const [authUser, setAuthUserState] = useState(() => {
    if (typeof window === "undefined") {
      return null;
    }

    return getStoredAuthUser();
  });

  const isLoggedIn = Boolean(authUser);

  useEffect(() => {
    if (authUser) {
      setAuthUser(authUser);
    } else {
      clearAuthUser();
    }
  }, [authUser]);

  const handleLogin = (user) => {
    setAuthUserState(user);
  };

  const handleLogout = () => {
    setAuthUserState(null);
  };

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<ProductLanding />} />
        <Route path="/home" element={<Home />} />
        <Route path="/properties" element={<Properties authUser={authUser} />} />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/booking"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Booking authUser={authUser} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking/:id"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Booking authUser={authUser} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/property/:id"
          element={<PropertyDetails isLoggedIn={isLoggedIn} authUser={authUser} />}
        />

        <Route
          path="/booking-status"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <BookingStatus authUser={authUser} />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;