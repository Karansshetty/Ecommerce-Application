import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Button from "../components/Button";
import { addToCart, deleteFromCart, getCart, placeOrder } from "../api";
import { useNavigate } from "react-router-dom";
import { CircularProgress, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import { DeleteOutline } from "@mui/icons-material";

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
  width: 100%;
  max-width: 1400px;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 22px;
  gap: 28px;
`;
const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  display: flex;
  justify-content: ${({ center }) => (center ? "center" : "space-between")};
  align-items: center;
`;

const Wrapper = styled.div`
  display: flex;
  gap: 32px;
  width: 100%;
  padding: 12px;
  @media (max-width: 750px) {
    flex-direction: column;
  }
`;
const Left = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (max-width: 750px) {
    flex: 1.2;
  }
`;
const Table = styled.div`
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 30px;
  ${({ head }) => head && `margin-bottom: 22px`}
`;
const TableItem = styled.div`
  ${({ flex }) => flex && `flex: 1; `}
  ${({ bold }) =>
    bold &&
    `font-weight: 600; 
  font-size: 18px;`}
`;
const Counter = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.text_secondary + 40};
  border-radius: 8px;
  padding: 4px 12px;
`;

const Product = styled.div`
  display: flex;
  gap: 16px;
`;
const Img = styled.img`
  height: 80px;
`;
const Details = styled.div``;
const Protitle = styled.div`
  color: ${({ theme }) => theme.primary};
  font-size: 16px;
  font-weight: 500;
`;
const ProDesc = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
const ProSize = styled.div`
  font-size: 14px;
  font-weight: 500;
`;

const Right = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (max-width: 750px) {
    flex: 0.8;
  }
`;
const Subtotal = styled.div`
  font-size: 22px;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
`;
const Delivery = styled.div`
  font-size: 18px;
  font-weight: 500;
  display: flex;
  gap: 6px;
  flex-direction: column;
`;

const FormContainer = styled.div`
  width: 100%;
  max-width: 600px;
  padding: 20px;
  background: ${({ theme }) => theme.bg};
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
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

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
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

  const getProducts = async () => {
    setLoading(true);
    try {
      await getCart().then((res) => {
        setProducts(res.data);
      });
    } catch (err) {
      const errorMessage = err.message || "Failed to fetch cart products";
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

  const addCart = async (id) => {
    await addToCart({ productId: id, quantity: 1 })
      .then((res) => {
        getProducts();
      })
      .catch((err) => {
        const errorMessage = err.message || "Failed to add product to cart";
        dispatch(
          openSnackbar({
            message: errorMessage,
            severity: "error",
          })
        );
      });
  };

  const removeCart = async (id, quantity, type) => {
    let qnt = quantity > 0 ? 1 : null;
    if (type === "full") qnt = null;
    await deleteFromCart({
      productId: id,
      quantity: qnt,
    })
      .then((res) => {
        getProducts();
      })
      .catch((err) => {
        const errorMessage = err.message || "Failed to remove product from cart";
        dispatch(
          openSnackbar({
            message: errorMessage,
            severity: "error",
          })
        );
      });
  };

  const calculateSubtotal = () => {
    return products.reduce(
      (total, item) => total + item.quantity * item?.product?.price?.org,
      0
    );
  };

  useEffect(() => {
    getProducts();
  }, []);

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
        dispatch(
          openSnackbar({
            message: `Please fill in the following fields: ${missingFields.join(', ')}`,
            severity: "warning",
          })
        );
        setButtonLoad(false);
        return;
      }

      const orderDetails = {
        products: products.filter(item => item.product).map(item => ({
          product: item.product._id,
          quantity: item.quantity
        })),
        totalAmount: calculateSubtotal().toFixed(2),
        address: userDetails,
      };

      await placeOrder(orderDetails);

      dispatch(
        openSnackbar({
          message: "Order placed successfully",
          severity: "success",
        })
      );
      setButtonLoad(false);
      navigate('/orders');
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
      {loading ? (
        <CircularProgress />
      ) : (
        <Section>
          <Title>Your Shopping Cart</Title>
          {products.length === 0 ? (
            <>Cart is empty</>
          ) : (
            <>
              <Wrapper>
                <Left>
                  <Table>
                    <TableItem bold flex>
                      Product
                    </TableItem>
                    <TableItem bold>Price</TableItem>
                    <TableItem bold>Quantity</TableItem>
                    <TableItem bold>Subtotal</TableItem>
                    <TableItem></TableItem>
                  </Table>
                  {products?.map((item) => (
                    <Table>
                      <TableItem flex>
                        <Product>
                          <Img src={item?.product?.img} />
                          <Details>
                            <Protitle>{item?.product?.title}</Protitle>
                            <ProDesc>{item?.product?.desc}</ProDesc>
                            <ProSize>Size: Standard</ProSize>
                          </Details>
                        </Product>
                      </TableItem>
                      <TableItem>${item?.product?.price?.org}</TableItem>
                      <TableItem>
                        <Counter>
                          <div
                            style={{
                              cursor: "pointer",
                              flex: 1,
                            }}
                            onClick={() =>
                              removeCart(item?.product?._id, item?.quantity - 1)
                            }
                          >
                            -
                          </div>
                          {item?.quantity}
                          <div
                            style={{
                              cursor: "pointer",
                              flex: 1,
                            }}
                            onClick={() => addCart(item?.product?._id)}
                          >
                            +
                          </div>
                        </Counter>
                      </TableItem>
                      <TableItem>
                        ${(item.quantity * item?.product?.price?.org).toFixed(2)}
                      </TableItem>
                      <TableItem>
                        <DeleteOutline
                          sx={{ color: "red" }}
                          onClick={() =>
                            removeCart(
                              item?.product?._id,
                              item?.quantity - 1,
                              "full"
                            )
                          }
                        />
                      </TableItem>
                    </Table>
                  ))}
                </Left>
                <Right>
                  <FormContainer>
                    <FormTitle>Shipping Details</FormTitle>
                    <FormGrid>
                      <TextField
                        required
                        fullWidth
                        label="Full Name"
                        name="fullName"
                        value={userDetails.fullName}
                        onChange={handleInputChange}
                      />
                      <TextField
                        required
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        value={userDetails.email}
                        onChange={handleInputChange}
                      />
                      <TextField
                        required
                        fullWidth
                        label="Phone"
                        name="phone"
                        value={userDetails.phone}
                        onChange={handleInputChange}
                      />
                      <FullWidthField>
                        <TextField
                          required
                          fullWidth
                          label="Address"
                          name="address"
                          value={userDetails.address}
                          onChange={handleInputChange}
                        />
                      </FullWidthField>
                      <TextField
                        required
                        fullWidth
                        label="City"
                        name="city"
                        value={userDetails.city}
                        onChange={handleInputChange}
                      />
                      <TextField
                        required
                        fullWidth
                        label="State"
                        name="state"
                        value={userDetails.state}
                        onChange={handleInputChange}
                      />
                      <TextField
                        required
                        fullWidth
                        label="ZIP Code"
                        name="zipCode"
                        value={userDetails.zipCode}
                        onChange={handleInputChange}
                      />
                      <TextField
                        required
                        fullWidth
                        label="Country"
                        name="country"
                        value={userDetails.country}
                        onChange={handleInputChange}
                      />
                    </FormGrid>
                  </FormContainer>
                  <Subtotal>
                    <span>Subtotal:</span>
                    <span>${calculateSubtotal().toFixed(2)}</span>
                  </Subtotal>
                  <Delivery>
                    <span>Delivery:</span>
                    <span>Free</span>
                  </Delivery>
                  <Button
                    onClick={PlaceOrder}
                    disabled={buttonLoad}
                    loading={buttonLoad}
                    text="Place Order"
                  />
                </Right>
              </Wrapper>
            </>
          )}
        </Section>
      )}
    </Container>
  );
};

export default Cart;
