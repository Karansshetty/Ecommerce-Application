import styled, { ThemeProvider } from "styled-components";
import { lightTheme } from "./utils/Themes";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { useState, useEffect } from "react";
import Authentication from "./pages/Authentication";
import ShopListing from "./pages/ShopListing";
import Favourite from "./pages/Favourite";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import { useSelector } from "react-redux";
import ToastMessage from "./components/ToastMessage";
import { CircularProgress } from "@mui/material";
import BuyNow from './pages/BuyNow';

const Container = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  overflow-x: hidden;
  overflow-y: hidden;
  transition: all 0.2s ease;
`;

const PageContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  transition: opacity 0.3s ease;
  opacity: ${({ $isLoading }) => ($isLoading ? "0.5" : "1")};
`;

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking auth status
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "20px" }}>
        <CircularProgress />
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  const { currentUser } = useSelector((state) => state.user);
  const { open, message, severity } = useSelector((state) => state.snackbar);
  const [openAuth, setOpenAuth] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);

  // Listen for unauthorized events to open the login modal
  useEffect(() => {
    const handleUnauthorized = () => setOpenAuth(true);
    window.addEventListener("unauthorized", handleUnauthorized);
    return () => window.removeEventListener("unauthorized", handleUnauthorized);
  }, []);

  // Handle page transitions
  useEffect(() => {
    const handleStart = () => setPageLoading(true);
    const handleComplete = () => setPageLoading(false);

    window.addEventListener('beforeunload', handleStart);
    window.addEventListener('load', handleComplete);

    return () => {
      window.removeEventListener('beforeunload', handleStart);
      window.removeEventListener('load', handleComplete);
    };
  }, []);

  return (
    <ThemeProvider theme={lightTheme}>
      <BrowserRouter>
        <Container>
          <Navbar setOpenAuth={setOpenAuth} currentUser={currentUser} openAuth={openAuth} />
          <PageContainer $isLoading={pageLoading}>
            <Routes>
              <Route path="/" exact element={<Home />} />
              <Route path="/shop" exact element={<ShopListing />} />
              <Route path="/shop/:id" exact element={<ProductDetails />} />
              <Route
                path="/favorite"
                element={
                  <ProtectedRoute>
                    <Favourite />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/cart"
                element={
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                }
              />
              <Route path="/contact" exact element={<Contact />} />
              <Route path="/buy-now" element={<BuyNow />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageContainer>
          {openAuth && (
            <Authentication openAuth={openAuth} setOpenAuth={setOpenAuth} />
          )}
          {open && (
            <ToastMessage open={open} message={message} severity={severity} />
          )}
        </Container>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
