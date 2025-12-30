import React, { useEffect, useState } from "react";
import styled from "styled-components";
import ProductCard from "../components/cards/ProductCard";
import { getFavourite } from "../api";
import { CircularProgress } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
  background: ${({ theme }) => theme.bg};
`;
const Section = styled.div`
  max-width: 1400px;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  display: flex;
  justify-content: ${({ center }) => (center ? "center" : "space-between")};
  align-items: center;
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  @media (max-width: 750px) {
    gap: 14px;
  }
`;

const Favourite = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const currentUser = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const [authChecked, setAuthChecked] = useState(false);

  const getProducts = async () => {
    setLoading(true);
    try {
      const res = await getFavourite();
      setProducts(res.data);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || "Failed to fetch favorites";
      dispatch(
        openSnackbar({
          message: errorMessage,
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Simulate auth check (if you have a real one, use that)
    setAuthChecked(true);
  }, []);

  useEffect(() => {
    if (authChecked && currentUser) {
      getProducts();
    }
  }, [authChecked, currentUser]);

  return (
    <Container>
      <Section>
        <Title>Your favourites</Title>
        {!currentUser ? (
          <div>Please log in to view your favorites.</div>
        ) : loading ? (
          <CircularProgress />
        ) : products.length === 0 ? (
          <div>No Products</div>
        ) : (
          <CardWrapper>
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onFavoriteRemoved={() =>
                  setProducts((prev) => prev.filter((p) => p._id !== product._id))
                }
              />
            ))}
          </CardWrapper>
        )}
      </Section>
    </Container>
  );
};

export default Favourite;
