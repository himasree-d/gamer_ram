const StarRating = ({ rating }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill={i < Math.floor(rating) ? "#F59E0B" : "none"}
        stroke={i < Math.floor(rating) ? "#F59E0B" : "#CBD5E1"}
        strokeWidth="2"
      >
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    ))}
    <span
      style={{
        fontSize: 11,
        color: "#94A3B8",
        marginLeft: 3,
        fontFamily: "'DM Sans',sans-serif",
      }}
    >
      {rating}
    </span>
  </div>
);

export default StarRating;
