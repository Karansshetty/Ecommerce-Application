import { CircularProgress } from "@mui/material";
import React from "react";
import styled from "styled-components";

const StyledButton = styled.button`
  border-radius: 10px;
  color: white !important;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: min-content;
  padding: 16px 26px;
  box-shadow: 1px 20px 35px 0px ${({ theme }) => theme.primary + 40};
  border: 1px solid ${({ theme }) => theme.primary};
  background: none;
  @media (max-width: 600px) {
    padding: 8px 12px;
  }

  ${({ variant, theme }) =>
    variant === "secondary"
      ? `
  background: ${theme.secondary};
  border: 1px solid ${theme.secondary};
  `
      : `
  background: ${theme.primary};
`}

  ${({ disabled }) =>
    disabled &&
    `
  opacity: 0.8;
  cursor: not-allowed;
  `}
  
  ${({ isLoading }) =>
    isLoading &&
    `
    opacity: 0.8;
    cursor: not-allowed;
`}

  ${({ flex }) =>
    flex &&
    `
    flex: 1;
`}

  ${({ small }) =>
    small &&
    `
    padding: 10px 28px;
`}

  ${({ outlined, theme }) =>
    outlined &&
    `
    background: transparent;
    color: ${theme.primary} !important;
    box-shadow: none;
`}

  ${({ full }) =>
    full &&
    `
    width: 100%;
`}
`;

const Button = ({
  text,
  children,
  isLoading,
  loading,
  isDisabled,
  disabled,
  rightIcon,
  leftIcon,
  type,
  htmlType,
  onClick,
  flex,
  small,
  outlined,
  full,
  fullWidth,
  style,
  className,
}) => {
  const loadingState = isLoading ?? loading ?? false;
  const disabledState = isDisabled ?? disabled ?? false;

  // Keep existing API where `type` acts as a visual variant (e.g. "secondary"),
  // while ensuring the DOM button `type` is a valid HTML value.
  const domType =
    htmlType ??
    (type === "button" || type === "submit" || type === "reset" ? type : "button");

  const handleClick = (e) => {
    if (disabledState || loadingState) {
      e?.preventDefault?.();
      return;
    }
    onClick?.(e);
  };

  return (
    <StyledButton
      onClick={handleClick}
      disabled={disabledState}
      type={domType}
      variant={type}
      isLoading={loadingState}
      flex={flex}
      small={small}
      outlined={outlined}
      full={full ?? fullWidth}
      style={style}
      className={className}
    >
      {loadingState && (
        <CircularProgress
          style={{ width: "18px", height: "18px", color: "white" }}
        />
      )}
      {leftIcon}
      {text ?? children}
      {loadingState && <> . . .</>}
      {rightIcon}
    </StyledButton>
  );
};

export default Button;
