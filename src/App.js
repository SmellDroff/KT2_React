import React, { useState } from "react";
import ProductItem from "./ProductItem";

function App() {
  const initialData = [
    { id: 1, name: "Велосипед", price: 1000, count: 1 },
    { id: 2, name: "Самокат", price: 700, count: 1 },
    { id: 3, name: "Ролики", price: 1300, count: 2 },
    { id: 4, name: "Сноуборд", price: 19000, count: 4 },
  ];

  const [products, setProducts] = useState(initialData);

  const addProduct = () => {
    const value = prompt("Введите товар и цену (например: Велосипед 1000)");
    if (!value) return;

    const parts = value.trim().split(" ");
    const price = Number(parts.pop());
    const name = parts.join(" ");

    if (!name || isNaN(price)) {
      alert("Неверный формат. Пример: Велосипед 1000");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price,
      count: 1
    };

    setProducts([...products, newProduct]);
  };

  const updateCount = (id, delta) => {
    setProducts(prev => prev.map(prod => prod.id === id ? { ...prod, count: Math.min(25, Math.max(0, prod.count + delta)) } : prod).filter(prod => prod.count > 0));
  };

  const deleteItem = (id) => {
    setProducts(prev => prev.filter(prod => prod.id !== id));
  };

  return (
    <div style={{ padding: 30 }}>
      <button onClick={addProduct} style={{ marginBottom: 20 }}>
        Добавить новый товар
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {products.map(item => (
          <ProductItem
            key={item.id}
            item={item}
            onChangeCount={updateCount}
            onDelete={deleteItem}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
