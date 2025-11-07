import React from 'react'

const CryptoCard = ({ name, symbol, price, change, color }) => {
    const changeColor = change > 0 ? 'text-green-500' : text-red-500;
  return (
    <div className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center hover:shadow-lg transition">
      <div>
        <h2 className="font-semibold text-gray-600">{name}</h2>
        <p className="text-2xl font-bold">${price}</p>
        <p className={changeColor}>{change}%</p>
      </div>
      <div className={`w-12 h-12 rounded-lg flex items-center text-white ${color}`}>
        {symbol}
      </div>
    </div>
  );
};
export default CryptoCard;
