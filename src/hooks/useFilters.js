import { useState } from "react";
import { PRODUCTS } from "../data/products";

const DEFAULT_FILTERS = { categories: [], colors: [], priceRanges: [] };

function inPriceRange(price, ranges) {
  if (!ranges.length) return true;
  return ranges.some((r) =>
    r === "low" ? price < 10000 : r === "mid" ? price >= 10000 && price <= 20000 : price > 20000
  );
}

export function useFilters(wishlist, showWishlist) {
  const [products] = useState(PRODUCTS);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const clearAll = () => {
    setFilters(DEFAULT_FILTERS);
    setSearch("");
    setSort("default");
  };

  let displayed = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (!filters.categories.length || filters.categories.includes(p.category)) &&
      (!filters.colors.length || filters.colors.includes(p.color)) &&
      inPriceRange(p.price, filters.priceRanges) &&
      (!showWishlist || wishlist.includes(p.id))
  );

  if (sort === "asc") displayed = [...displayed].sort((a, b) => a.price - b.price);
  if (sort === "desc") displayed = [...displayed].sort((a, b) => b.price - a.price);

  const activeFilters =
    filters.categories.length + filters.colors.length + filters.priceRanges.length;

  return { search, setSearch, sort, setSort, filters, setFilters, displayed, activeFilters, clearAll };
}
