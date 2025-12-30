import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { getOrders } from "../api";
import { CircularProgress } from "@mui/material";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import { Button } from "@mui/material";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: ${({ theme }) => theme.bg};
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 20px;
`;

const OrderCard = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background: ${({ theme }) => theme.card};
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid ${({ theme }) => theme.text_secondary + 20};
`;

const OrderDate = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const OrderTotal = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const ProductList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ProductItem = styled.div`
  display: flex;
  gap: 15px;
  padding: 10px;
  background: ${({ theme }) => theme.bg};
  border-radius: 8px;
`;

const ProductImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
`;

const ProductDetails = styled.div`
  flex: 1;
`;

const ProductName = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;

const ProductQuantity = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Address = styled.div`
  margin-top: 15px;
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const LoadingWrapper = styled.div`
  width: 100%;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  text-align: center;
  background: ${({ theme }) => theme.card};
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const EmptyStateText = styled.div`
  font-size: 18px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 10px 0;
`;

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || "Failed to fetch orders";
      if (error?.response?.status !== 401) {
        setError(errorMessage);
        dispatch(
          openSnackbar({
            message: errorMessage,
            severity: "error",
          })
        );
      } else {
        setError("Please log in to view orders.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <LoadingWrapper>
        <CircularProgress />
      </LoadingWrapper>
    );
  }

  if (error) {
    return (
      <Container>
        <EmptyState>
          <EmptyStateText>{error}</EmptyStateText>
          <Button text="Retry" onClick={fetchOrders} />
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Title>My Orders</Title>
      {orders.length === 0 ? (
        <EmptyState>
          <EmptyStateText>You haven't placed any orders yet.</EmptyStateText>
          <Button text="Start Shopping" onClick={() => window.location.href = '/shop'} />
        </EmptyState>
      ) : (
        orders.map((order) => {
          // Compute total dynamically from populated product prices
          const computedTotal = order.products.reduce(
            (sum, item) => sum + (item.product?.price?.org || 0) * item.quantity,
            0
          ).toFixed(2);
          return (
            <OrderCard key={order._id}>
              <OrderHeader>
                <OrderDate>
                  {new Date(order.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </OrderDate>
                <OrderTotal>Total: ${computedTotal}</OrderTotal>
              </OrderHeader>
              <ProductList>
  {order.products.map((item) => {
    const prod = item.product;
    if (!prod) return null;
    return (
      <ProductItem key={prod._id}>
        <ProductImage
          src={prod.img}
          alt={prod.name}
          onError={(e) => (e.target.src = '/placeholder.png')}
        />
        <ProductDetails>
          <ProductName>{prod.name}</ProductName>
          <div>Price: ${prod.price?.org}</div>
          <ProductQuantity>Quantity: {item.quantity}</ProductQuantity>
        </ProductDetails>
      </ProductItem>
    );
  })}
</ProductList>
<Address>
  Shipping Address: {order.address.street}, {order.address.city}, {order.address.state}, {order.address.zipCode}, {order.address.country}
</Address>
            </OrderCard>
          );
        })
      )}
    </Container>
  );
};

export default Orders; 