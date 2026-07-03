import React, { useState, useMemo } from "react";

function App() {
  const [search, setSearch] = useState("");

  const items = [
    "apple",
    "banana",
    "mango",
    "orange",
    "grape",
    "pineapple",
    "watermelon"
  ];

  // useMemo optimization
  const filteredItems = useMemo(() => {
    console.log("Filtering running...");
    return items.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Fruit Search (useMemo)</h2>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;