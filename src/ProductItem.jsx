import React from "react";

function ProductItem({ item, onChangeCount, onDelete }) {
  return (
    <div
      onDoubleClick={() => onDelete(item.id)}
      style={{
        border: "1px solid black",
        padding: 20,
        width: 200,
        textAlign: "center",
        cursor: "pointer"
      }}
    >
      <h3>{item.name}</h3>
      <p>Price: {item.price}</p>

      <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
        <button onClick={() => onChangeCount(item.id, -1)}>-</button>
        <b>{item.count}</b>
        <button onClick={() => onChangeCount(item.id, 1)}>+</button>
      </div>
    </div>
  );
}

export default ProductItem;
