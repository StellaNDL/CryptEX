import React from 'react';
import { FaChartLine, FaExchangeAlt, FaWallet, FaCog, FaSignOutAlt, FaHome } from "react-icons/fa";

const Sidebar = () => {
const menu = [
    {icon: <FaHome />, label: "Overview"},
    {icon: <FaChartLine />, label: "Chart"},
    {icon: <FaExchangeAlt />, label: "Transactions"},
    {icon: <FaWallet />, label: "Wallet"},
    {icon: <FaCog />, label: "Settings"},
    {icon: <FaSignOutAlt />, label: "Logout"},
];

return (
    <div className="bg-gray-900 text-gray-300 h-screen w-64 p-6 flex flex-col">
       <h1 className="text-2xl font-bold text-white mb-10">CryptX</h1>
       <ul className="space-y-6 flex-1">
         {menu.map((item, index) => (
         <li key={index} className="flex items-center space-x-3 cursor-pointer hover:text-white">
            {item.icon}
            <span>{item.label}</span>
            </li>
            ))}
       </ul>
    </div>
);
};
export default Sidebar;
