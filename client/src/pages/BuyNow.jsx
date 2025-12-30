import React, { useState } from "react";
import styled from "styled-components";
import Button from "../components/Button";
import { placeOrder } from "../api";
import { useLocation, useNavigate } from "react-router-dom";
import { CircularProgress, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";

const Container = styled.div`
  padding: 20px 30px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  background: ${({ theme }) => theme.bg};
`;
const Section = styled.div`
  width: 100%;
  max-width: 600px;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 22px;
  gap: 28px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;
const FormTitle = styled.h2`
  margin-bottom: 20px;
  color: ${({ theme }) => theme.text_primary};
`;
const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;
const FullWidthField = styled.div`
  grid-column: 1 / -1;
`;
const ProductBox = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
`;
const Img = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
`;
const Details = styled.div`
  display: flex;
  flex-direction: column;
`;
const Protitle = styled.div`
  font-size: 16px;
  font-weight: 600;
`;
const ProDesc = styled.div`
  font-size: 14px;
  color: #555;
`;
const ProSize = styled.div`
  font-size: 14px;
  color: #888;
`;
const Price = styled.div`
  font-size: 18px;
  font-weight: 600;
  margin-top: 6px;
`;

const BuyNow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { product, size } = location.state || {};
  const [buttonLoad, setButtonLoad] = useState(false);
  const [userDetails, setUserDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  if (!product) {
    return <Container><Section>Product not found.</Section></Container>;
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const PlaceOrder = async () => {
    setButtonLoad(true);
    try {
      const requiredFields = ['fullName', 'email', 'phone', 'address', 'city', 'state', 'zipCode', 'country'];
      const missingFields = requiredFields.filter(field => !userDetails[field]);
      if (missingFields.length > 0) {
        dispatch(openSnackbar({ message: `Please fill in the following fields: ${missingFields.join(', ')}`, severity: "warning" }));
        setButtonLoad(false);
        return;
      }
      const orderDetails = {
        products: [{ productId: product._id, quantity: 1, size }],
        totalAmount: product.price.org,
        shippingDetails: userDetails
      };
      await placeOrder(orderDetails);
      dispatch(openSnackbar({ message: "Order placed successfully", severity: "success" }));
      setButtonLoad(false);
      window.location.href = '/orders';
    } catch (error) {
      const errorMessage = error.message || "Failed to place order";
      dispatch(
        openSnackbar({
          message: errorMessage,
          severity: "error",
        })
      );
      setButtonLoad(false);
    }
  };

  return (
    <Container>
      <Section>
        <FormTitle>Buy Now</FormTitle>
        <ProductBox>
          <Img src={product.img} alt={product.title} />
          <Details>
            <Protitle>{product.title}</Protitle>
            <ProDesc>{product.name}</ProDesc>
            {size && <ProSize>Size: {size}</ProSize>}
            <Price>${product.price.org}</Price>
          </Details>
        </ProductBox>
        <form style={{ width: '100%' }} onSubmit={e => { e.preventDefault(); PlaceOrder(); }}>
          <FormGrid>
            <TextField required fullWidth label="Full Name" name="fullName" value={userDetails.fullName} onChange={handleInputChange} />
            <TextField required fullWidth label="Email" name="email" type="email" value={userDetails.email} onChange={handleInputChange} />
            <TextField required fullWidth label="Phone" name="phone" value={userDetails.phone} onChange={handleInputChange} />
            <FullWidthField>
              <TextField required fullWidth label="Address" name="address" value={userDetails.address} onChange={handleInputChange} />
            </FullWidthField>
            <TextField required fullWidth label="City" name="city" value={userDetails.city} onChange={handleInputChange} />
            <TextField required fullWidth label="State" name="state" value={userDetails.state} onChange={handleInputChange} />
            <TextField required fullWidth label="ZIP Code" name="zipCode" value={userDetails.zipCode} onChange={handleInputChange} />
            <TextField required fullWidth label="Country" name="country" value={userDetails.country} onChange={handleInputChange} />
          </FormGrid>
          <Button
            text="Place Order"
            onClick={PlaceOrder}
            disabled={buttonLoad}
            loading={buttonLoad}
            fullWidth
          />
        </form>
      </Section>
    </Container>
  );
};

export default BuyNow; 