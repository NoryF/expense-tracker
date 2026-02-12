const categories = [
  "طعام",
  "مواصلات",
  "تسوق",
  "فواتير",
  "صحة",
  "ترفيه",
  "تعليم",
  "منزل",
  "شخصي",
  "أخرى"
]

function CategorySelector({ selected, setSelected }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
      gap: "15px",
      marginBottom: "20px"
    }}>
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => setSelected(cat)}
          style={{
            padding: "15px",
            borderRadius: "12px",
            border: selected === cat ? "3px solid white" : "none",
            background: "#444",
            color: "white",
            cursor: "pointer"
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

export default CategorySelector
