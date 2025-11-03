import React, {useState} from "react";
import './card.css';

const Card = () => {
    const [amount, setAmount] = useState(1);
    const price = 1000;
    const totalPrice = price * amount;
    return (
      <div className="cardForm">
        <p className="text">Велосипед</p>
        <p className="price">Price: {totalPrice}</p>
        <button className="priceDecrement" onClick={() => {setAmount(amount - 1)}}>-</button>
        <p className="count">{amount}</p>
        <button className="priceIncrement" onClick={() => {setAmount(amount + 1)}}>+</button>
      </div>
    )
};

export default Card;
