import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import { Email, LocationOn, Phone } from "@mui/icons-material";
import { CircularProgress } from "@mui/material";

const Container = styled.div`
  padding: 40px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
  gap: 30px;
  background: ${({ theme }) => theme.bg};
`;

const Title = styled.div`
  font-size: 32px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 20px;
  text-align: center;
`;

const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ContactForm = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 30px;
  background: ${({ theme }) => theme.card};
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const ContactInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 30px;
  background: ${({ theme }) => theme.card};
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: ${({ theme }) => theme.bg};
  border-radius: 8px;
`;

const InfoText = styled.div`
  display: flex;
  flex-direction: column;
`;

const InfoTitle = styled.div`
  font-size: 18px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;

const InfoValue = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.text_secondary + 50};
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  font-size: 16px;
  resize: vertical;
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.primary};
  }
`;

const LoadingButton = styled.div`
  position: relative;
  width: 100%;
`;

const Contact = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Here you would typically send the form data to your backend
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      dispatch(
        openSnackbar({
          message: "Thank you for your message! We'll get back to you soon.",
          severity: "success",
        })
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      dispatch(
        openSnackbar({
          message: "Failed to send message. Please try again.",
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  return (
    <Container>
      <Title>Contact Us</Title>
      <Wrapper>
        <ContactForm>
          <TextInput
            name="name"
            label="Name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            error={errors.name}
          />
          <TextInput
            name="email"
            label="Email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            type="email"
            error={errors.email}
          />
          <TextInput
            name="subject"
            label="Subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Enter subject"
            error={errors.subject}
          />
          <TextArea
            name="message"
            placeholder="Your message"
            value={formData.message}
            onChange={handleChange}
            style={{ borderColor: errors.message ? "red" : undefined }}
          />
          {errors.message && (
            <div style={{ color: "red", fontSize: "14px", marginTop: "-10px" }}>
              {errors.message}
            </div>
          )}
          <LoadingButton>
            <Button
              text="Send Message"
              onClick={handleSubmit}
              disabled={loading}
              style={{ width: "100%" }}
            />
            {loading && (
              <CircularProgress
                size={24}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  marginTop: "-12px",
                  marginLeft: "-12px",
                }}
              />
            )}
          </LoadingButton>
        </ContactForm>
        <ContactInfo>
          <InfoItem>
            <LocationOn sx={{ fontSize: 30, color: "primary.main" }} />
            <InfoText>
              <InfoTitle>Address</InfoTitle>
              <InfoValue>123 Shopping Street, Fashion City, FC 12345</InfoValue>
            </InfoText>
          </InfoItem>
          <InfoItem>
            <Phone sx={{ fontSize: 30, color: "primary.main" }} />
            <InfoText>
              <InfoTitle>Phone</InfoTitle>
              <InfoValue>+1 234 567 8900</InfoValue>
            </InfoText>
          </InfoItem>
          <InfoItem>
            <Email sx={{ fontSize: 30, color: "primary.main" }} />
            <InfoText>
              <InfoTitle>Email</InfoTitle>
              <InfoValue>support@levelloecommerce.com</InfoValue>
            </InfoText>
          </InfoItem>
        </ContactInfo>
      </Wrapper>
    </Container>
  );
};

export default Contact; 