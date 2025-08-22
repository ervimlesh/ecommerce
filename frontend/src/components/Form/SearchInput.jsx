import React, { useState, useEffect } from "react";
import { useSearch } from "../../context/Search";
import { useNavigate } from "react-router-dom";
import axios from "axios";

let debounceTimer;

const SearchInput = () => {
  const [values, setValues] = useSearch();
  const navigate = useNavigate();

  const handleSearch = async (keyword) => {
    try {
      const { data } = await axios.get(`/api/v1/product/search/${keyword}`);
      setValues({ ...values, results: data, keyword });
      navigate("/search");
    } catch (error) {
      console.log("Something went wrong");
    }
  };

  const handleChange = (e) => {
    const keyword = e.target.value;
    setValues({ ...values, keyword });

    // Debounce to avoid rapid API calls
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (keyword.trim()) {
        handleSearch(keyword.trim());
      }
    }, 500); // 500ms debounce
  };

  return (
    <div>
      <input
        className="nav-searc-input"
        type="search"
        placeholder="What are you searching for?"
        aria-label="Search"
        value={values.keyword}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchInput;
