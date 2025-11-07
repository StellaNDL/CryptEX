import React from 'react';

const Transactions = () => {
    const data = [
        {coin: 'Ethereum', action: 'Received', amount: '$24,102', date: 'today, 19;30'},
        {coin: 'Bitcoin', action: 'Buy', amount: '$4,157', date: 'today, 14:32'},
        {coin: 'Bitcoin', action: 'Buy', amount: '$64,784', date: 'today, 13:30'},
        {coin: 'Bitcoin', action: 'Buy', amount: '$14,265', date: 'today, 09:38'},
    ];


  return (
    <div className="bg-white shadow-mb rounded-xl p-6">
        <h2 className="font-semibold mb-4">Transactions</h2>
        <ul>
            {data.map((tx, i) => (
                <li key={i} className="flex justify-between py-2 border-b last:border-none">
                    <span>{tx.coin}</span>
                    <span>{tx.action}</span>
                    <span className="font-semibold">{tx.amount}</span>
                    <span>{tx.date}</span>
                </li>
            ))}
        </ul>
    </div>
  );
};
export default Transactions;