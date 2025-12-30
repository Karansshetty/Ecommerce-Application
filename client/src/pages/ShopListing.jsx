import React, { useEffect, useState, useCallback } from "react";
import ProductCard from "../components/cards/ProductCard";
import styled from "styled-components";
import { category, filter } from "../utils/data";
import { CircularProgress, Slider } from "@mui/material";
import { getAllProducts } from "../api";
import debounce from "../utils/debounce";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";

const Container = styled.div`
  padding: 20px 30px;
  height: 100vh;
  overflow-y: hidden;
  display: flex;
  align-items: center;
  gap: 30px;
  @media (max-width: 768px) {
    padding: 20px 12px;
    flex-direction: column;
    overflow-y: scroll;
  }
  background: ${({ theme }) => theme.bg};
`;
const Filters = styled.div`
  width: 100%;
  height: fit-content;
  overflow-y: hidden;
  padding: 20px 16px;
  @media (min-width: 768px) {
    height: 100%;
    width: 230px;
    overflow-y: scroll;
  }
`;
const FilterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 12px;
`;
const Title = styled.div`
  font-size: 20px;
  font-weight: 500;
`;
const Menu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
const Products = styled.div`
  padding: 12px;
  overflow: hidden;
  height: fit-content;
  @media (min-width: 768px) {
    width: 100%;
    overflow-y: scroll;
    height: 100%;
  }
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

const Item = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SelectableItem = styled.div`
  cursor: pointer;
  display: flex;
  border: 1px solid ${({ theme }) => theme.text_secondary + 50};
  color: ${({ theme }) => theme.text_secondary + 90};
  border-radius: 8px;
  padding: 2px 8px;
  font-size: 16px;
  width: fit-content;
  ${({ selected, theme }) =>
    selected &&
    `
  border: 1px solid ${theme.text_primary};
  color: ${theme.text_primary};
  background: ${theme.text_primary + 30};
  font-weight: 500;
  `}
`;

const ShopListing = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedSizes, setSelectedSizes] = useState([]); // Default selected sizes
  const [selectedCategories, setSelectedCategories] = useState([]); // Default selected categories
  const [selectedDiscounts, setSelectedDiscounts] = useState([]); // Selected discount ranges
  const [error, setError] = useState(null);

  // Create a debounced version of the API call
  const debouncedGetProducts = useCallback(
    debounce(async (filterParams) => {
      setLoading(true);
      setError(null);
      try {
        const res = await getAllProducts(filterParams);
        setProducts(res.data);
      } catch (err) {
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
    }, 500), // 500ms debounce
    [dispatch]
  );

  // Function to build filter parameters
  const buildFilterParams = useCallback(() => {
    const params = new URLSearchParams();
    params.append("minPrice", priceRange[0]);
    params.append("maxPrice", priceRange[1]);
    if (selectedSizes.length) {
      params.append("sizes", selectedSizes.join(","));
    }
    if (selectedCategories.length) {
      params.append("categories", selectedCategories.join(","));
    }
    if (selectedDiscounts.length) {
      params.append("discounts", selectedDiscounts.join(","));
    }
    return params.toString();
  }, [priceRange, selectedSizes, selectedCategories, selectedDiscounts]);

  // Effect to trigger the debounced API call when filters change
  useEffect(() => {
    debouncedGetProducts(buildFilterParams());
  }, [priceRange, selectedSizes, selectedCategories, selectedDiscounts, debouncedGetProducts, buildFilterParams]);

  // Function to handle price range selection from predefined ranges
  const handlePriceRangeSelection = (range) => {
    switch (range) {
      case "Under $25":
        setPriceRange([0, 25]);
        break;
      case "$25 - $50":
        setPriceRange([25, 50]);
        break;
      case "$50 - $100":
        setPriceRange([50, 100]);
        break;
      case "$100 - $200":
        setPriceRange([100, 200]);
        break;
      case "Over $200":
        setPriceRange([200, 1000]);
        break;
      default:
        break;
    }
  };

  return (
    <Container>
      {loading ? (
        <CircularProgress />
      ) : (
        <>
          <Filters>
            <Menu>
              {filter.map((filters) => (
                <FilterSection key={filters.value}>
                  <Title>{filters.name}</Title>
                  {filters.value === "price" ? (
                    <>
                      <Slider
                        aria-label="Price"
                        defaultValue={priceRange}
                        min={0}
                        max={1000}
                        valueLabelDisplay="auto"
                        marks={[
                          { value: 0, label: "$0" },
                          { value: 1000, label: "$1000" },
                        ]}
                        onChange={(e, newValue) => setPriceRange(newValue)}
                      />
                      <Item>
                        {filters.items.map((item) => (
                          <SelectableItem
                            key={item}
                            selected={
                              (item === "Under $25" && priceRange[0] === 0 && priceRange[1] === 25) ||
                              (item === "$25 - $50" && priceRange[0] === 25 && priceRange[1] === 50) ||
                              (item === "$50 - $100" && priceRange[0] === 50 && priceRange[1] === 100) ||
                              (item === "$100 - $200" && priceRange[0] === 100 && priceRange[1] === 200) ||
                              (item === "Over $200" && priceRange[0] === 200 && priceRange[1] === 1000)
                            }
                            onClick={() => handlePriceRangeSelection(item)}
                          >
                            {item}
                          </SelectableItem>
                        ))}
                      </Item>
                    </>
                  ) : filters.value === "size" ? (
                    <Item>
                      {filters.items.map((item) => (
                        <SelectableItem
                          key={item}
                          selected={selectedSizes.includes(item)}
                          onClick={() =>
                            setSelectedSizes((prevSizes) =>
                              prevSizes.includes(item)
                                ? prevSizes.filter(
                                    (size) => size !== item
                                  )
                                : [...prevSizes, item]
                            )
                          }
                        >
                          {item}
                        </SelectableItem>
                      ))}
                    </Item>
                  ) : filters.value === "category" ? (
                    <Item>
                      {filters.items.map((item) => (
                        <SelectableItem
                          key={item}
                          selected={selectedCategories.includes(item)}
                          onClick={() =>
                            setSelectedCategories((prevCategories) =>
                              prevCategories.includes(item)
                                ? prevCategories.filter(
                                    (category) => category !== item
                                  )
                                : [...prevCategories, item]
                            )
                          }
                        >
                          {item}
                        </SelectableItem>
                      ))}
                    </Item>
                  ) : filters.value === "discount" ? (
                    <Item>
                      {filters.items.map((item) => (
                        <SelectableItem
                          key={item}
                          selected={selectedDiscounts.includes(item)}
                          onClick={() =>
                            setSelectedDiscounts((prevDiscounts) =>
                              prevDiscounts.includes(item)
                                ? prevDiscounts.filter(
                                    (discount) => discount !== item
                                  )
                                : [...prevDiscounts, item]
                            )
                          }
                        >
                          {item}
                        </SelectableItem>
                      ))}
                    </Item>
                  ) : null}
                </FilterSection>
              ))}
            </Menu>
          </Filters>
          <Products>
            {error ? (
              <div style={{ textAlign: "center", color: "red" }}>{error}</div>
            ) : (
              <CardWrapper>
                {products?.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </CardWrapper>
            )}
          </Products>
        </>
      )}
    </Container>
  );
};

export default ShopListing;
