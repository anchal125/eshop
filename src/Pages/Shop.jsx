import React, { useEffect, useState } from "react";
import styles from "../Components/Products.module.css";
import { useGetProducts } from "../hooks/useGetProducts";
import { Loader, Products } from "../Components";
import { useNavigate } from "react-router-dom";
import { useTextAnimation } from "../hooks/useTextAnimation";

export const Shop = ({ input }) => {
  const { products, loading, error } = useGetProducts();
  const navigate = useNavigate();

  useTextAnimation(!loading);

  const filteredProducts = input.trim()
    ? products.filter((item) =>
        item.title.toLowerCase().includes(input.trim().toLowerCase()),
      )
    : products;

  useEffect(() => {
    if (error) {
      navigate("/error");
    }
  }, [error, navigate]);

  if (error) {
    return null;
  }

  return (
    <div className={styles.products}>
      {loading ? (
        <Loader message="Loading products..." />
      ) : (
        <>
          <h1
            className="animateText"
            style={{ textAlign: "center", fontSize: "1.5em" }}
          >
            Shop
          </h1>
          {filteredProducts.length ? (
            <Products products={filteredProducts} />
          ) : (
            <big
              style={{
                marginTop: "1rem",
                display: "block",
                textAlign: "center",
              }}
            >
              {" "}
              Sorry 😔 we could not find any matching results.{" "}
            </big>
          )}
        </>
      )}
    </div>
  );
};
