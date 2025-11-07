import React from 'react';

const LiveMarket = () => {
    const coins = [
       {name: 'Ethereum', price: '39,786 USD', change: '+14,02%'},
       {name: 'Bitcoin', price: '21,786 USD', change: '+4,02%'},
       {name: 'Litecoin', price: '9,786 USD', change: '-4,02%'},
       {name: 'Cardano', price: '4,786 USD', change: '+0,02%'},
    ];


  return (
    <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="font-semi-bold mb-4">Live Markets</h2>
        <ul>
            {coins.map((coin, i) => (
                <li key={i} className="flex justify-between py-2 border-b last:border-none">
                    <span>{coin.name}</span>
                    <span className="font-semibold">${coin.price}</span>
                    <span className="text-green-500">{coin.change}</span>
                </li>
            ))}
        </ul>
    </div>
  );
};
export default LiveMarket;
