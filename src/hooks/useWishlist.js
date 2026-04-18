import { useState } from "react";

export function useWishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [showWishlist, setShowWishlist] = useState(false);

  const toggleWishlist = (id) =>
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
    );

  return { wishlist, showWishlist, setShowWishlist, toggleWishlist };
}
