"use client";

import Link from "next/link";
import { useState } from "react";

interface StockHolding {
  id: number;
  company: string;
  quantity: number;
  boughtFor: number;
  currentValue: number;
}

export default function PortfolioPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", href: "/dashboard" },
    { id: "portfolio", label: "Portfolio", href: "/Portfolio" },
    { id: "history", label: "History", href: "/History" },
    { id: "analyze", label: "Analyze Stocks", href: "/AnalyzeStocks" },
    { id: "sentiments", label: "Test Sentiments", href: "/dashboard" },
    { id: "chatbot", label: "Chatbot", href: "/chatbot" },
  ];

  const stockHoldings: StockHolding[] = [
    { id: 1, company: "ITC", quantity: 11, boughtFor: 350, currentValue: 600 },
    { id: 2, company: "ITC", quantity: 11, boughtFor: 350, currentValue: 600 },
    { id: 3, company: "ITC", quantity: 11, boughtFor: 350, currentValue: 600 },
    { id: 4, company: "ITC", quantity: 11, boughtFor: 350, currentValue: 600 },
  ];

  return (
    <div
      className={`min-h-screen transition-colors ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      {/* Top Navigation Bar */}
      <nav
        className={`border-b px-6 py-4 transition-colors ${
          isDarkMode
            ? "bg-gray-800 border-gray-700"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span
              className={`text-xl font-bold transition-colors ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              SignalSync
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? "bg-gray-700 text-yellow-400 hover:bg-gray-600"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              title={
                isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
              }
            >
              {isDarkMode ? (
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            <span
              className={`transition-colors ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Hi David Smith
            </span>
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                isDarkMode ? "bg-gray-700" : "bg-gray-200"
              }`}
            >
              <svg
                className={`w-6 h-6 transition-colors ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`w-64 border-r min-h-[calc(100vh-73px)] p-6 transition-colors ${
            isDarkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-200"
          }`}
        >
          <nav className="space-y-3">
            {menuItems.map((item) => (
              <Link key={item.id} href={item.href} className="block">
                <button
                  className={`w-full text-left px-6 py-3 rounded-lg transition ${
                    item.id === "portfolio"
                      ? "bg-primary text-white font-medium"
                      : isDarkMode
                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {item.label}
                </button>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <h1
            className={`text-4xl font-bold mb-8 transition-colors ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Portfolio
          </h1>

          {/* Portfolio Table */}
          <div
            className={`rounded-xl border shadow-sm overflow-hidden transition-colors ${
              isDarkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr
                    className={`border-b transition-colors ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600"
                        : "bg-gray-50 border-gray-200"
                    }`}
                  >
                    <th className="px-6 py-4 text-left">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 rounded-full transition-colors ${
                            isDarkMode ? "bg-gray-600" : "bg-gray-300"
                          }`}
                        ></div>
                        <span
                          className={`font-semibold transition-colors ${
                            isDarkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          Company
                        </span>
                      </div>
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold transition-colors ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Quantity
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold transition-colors ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Bought for
                    </th>
                    <th
                      className={`px-6 py-4 text-left font-semibold transition-colors ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Current Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stockHoldings.map((holding, index) => (
                    <tr
                      key={holding.id}
                      className={`border-b transition-colors hover:bg-opacity-50 ${
                        index === 2
                          ? "bg-primary/10 border-primary"
                          : isDarkMode
                          ? "border-gray-700 hover:bg-gray-700/50"
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                              isDarkMode ? "bg-gray-600" : "bg-gray-200"
                            }`}
                          >
                            <span
                              className={`font-semibold text-sm transition-colors ${
                                isDarkMode ? "text-gray-300" : "text-gray-700"
                              }`}
                            >
                              {holding.company[0]}
                            </span>
                          </div>
                          <span
                            className={`font-medium transition-colors ${
                              isDarkMode ? "text-gray-200" : "text-gray-900"
                            }`}
                          >
                            {holding.company}
                          </span>
                        </div>
                      </td>
                      <td
                        className={`px-6 py-4 transition-colors ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        {holding.quantity}
                      </td>
                      <td
                        className={`px-6 py-4 transition-colors ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        ₹{holding.boughtFor}
                      </td>
                      <td
                        className={`px-6 py-4 transition-colors ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        ₹{holding.currentValue}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

