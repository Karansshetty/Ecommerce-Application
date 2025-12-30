import React, { useEffect, useState, useCallback } from "react";
import styled from "styled-components";
import HeaderImage from "../utils/Images/Header.png";
import { category } from "../utils/data";
import ProductCategoryCard from "../components/cards/ProductCategoryCard";
import ProductCard from "../components/cards/ProductCard";
import { getAllProducts } from "../api";
import debounce from "../utils/debounce";
import { useDispatch } from "react-redux";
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
const Img = styled.img`
  width: 90%;
  height: 700px;
  object-fit: cover;
  max-width: 1200px;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  display: flex;
  justify-content: ${({ $isCentered }) => ($isCentered ? "center" : "space-between")};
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

const Home = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  // Create a debounced version of the API call
  const debouncedGetProducts = useCallback(
    debounce(async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getAllProducts("");
        if (Array.isArray(res)) {
          setProducts(res);
        } else if (res.data && Array.isArray(res.data)) {
          setProducts(res.data);
        } else {
          throw new Error("Invalid response format from server");
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err.message || "Failed to fetch products");
        dispatch(
          openSnackbar({
            message: "Failed to fetch products. Please try again later.",
            severity: "error",
          })
        );
      } finally {
        setLoading(false);
      }
    }, 500),
    [dispatch]
  );

  useEffect(() => {
    debouncedGetProducts();
  }, [debouncedGetProducts]);

  return (
    <Container>
      <Section
        style={{
          alignItems: "center",
        }}
      >
        <Img src={HeaderImage} />
      </Section>
      <Section>
        <Title>Shop by Categories</Title>
        <CardWrapper>
          {category.map((category) => (
            <ProductCategoryCard key={category.name} category={category} />
          ))}
        </CardWrapper>
      </Section>
      <Section>
        <Title $isCentered>Our Bestseller</Title>
        {error ? (
          <div style={{ textAlign: "center", color: "red" }}>{error}</div>
        ) : loading ? (
          <div style={{ textAlign: "center" }}>Loading products...</div>
        ) : (
          <CardWrapper>
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </CardWrapper>
        )}
      </Section>
    </Container>
  );
};

export default Home;
