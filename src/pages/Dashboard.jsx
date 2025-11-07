import React from 'react';
import CryptoCard from '../components/CryptoCard';
import BTCChart from '../components/BTCChart';
import LiveMarket from '../components/LiveMarket';
import Transactions from '../components/Transactions';
import { color } from 'chart.js/helpers';

const Dashboard = () => {
    const cards =[
        {name: 'Bitcoin', symbol: '', price: '40,291', change: 0.25, color: 'bg-orange-500' },
        {name: 'Ethereum', symbol: '', price: '18,291', change: 0.25, color: 'bg-blue-500' },
        {name: 'Litecoin', symbol: '', price: '8,291', change: 0.25, color: 'bg-orange-400' },
        {name: 'Cardano', symbol: '', price: '3,291', change: 2.08, color: 'bg-green-500' },
    ];


  return (
    <div className="flex-1 p-8 bg-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {cards.map ((c, i) => <CryptoCard key={i} {...c} />
        )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <BTCChart />
            <Transactions />
        </div>

        <div className="mt-6">
            <LiveMarket />
        </div>
    </div>
  );
};
export default Dashboard
