"use client";

import Link from "next/link";
import { useState } from "react";

export default function AnalyzeStocksPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const menuItems = [
    { id: "dashboard", label: "Dashboard", href: "/dashboard" },
    { id: "portfolio", label: "Portfolio", href: "/Portfolio" },
    { id: "history", label: "History", href: "/History" },
    { id: "analyze", label: "Analyze Stocks", href: "/AnalyzeStocks" },
    { id: "sentiments", label: "Test Sentiments", href: "/dashboard" },
    { id: "chatbot", label: "Chatbot", href: "/chatbot" },
  ];

  const stockData = {
    companyName: "INFOSYS LTD",
    exchange: "NSE- INFY",
    eps: "15.4",
    pe: "19.2",
    pb: "3",
    price: "1600",
    nim: "5%",
    roce: "12%",
  };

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
                    item.id === "analyze"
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
          {/* Search Bar */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-full max-w-2xl">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your Company"
                className={`w-full px-6 py-3 pr-12 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                    : "bg-white border-gray-200 text-gray-900 placeholder-gray-500"
                }`}
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <svg
                  className={`w-5 h-5 transition-colors ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Stock Information Card */}
          <div
            className={`rounded-xl border shadow-sm p-8 mb-6 transition-colors ${
              isDarkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <h2
              className={`text-3xl font-bold mb-6 transition-colors ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}
            >
              {stockData.companyName}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {stockData.exchange}
                  </span>
                </div>
                <div>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    EPS- {stockData.eps}
                  </span>
                </div>
                <div>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    P/E- {stockData.pe}
                  </span>
                </div>
                <div>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    P/B- {stockData.pb}
                  </span>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Price- ₹{stockData.price}
                  </span>
                </div>
                <div>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    NIM- {stockData.nim}
                  </span>
                </div>
                <div>
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    ROCE- {stockData.roce}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              className={`px-6 py-4 rounded-lg border-2 transition-colors font-medium ${
                isDarkMode
                  ? "bg-gray-800 border-gray-700 text-gray-200 hover:border-primary hover:text-primary"
                  : "bg-white border-gray-300 text-gray-700 hover:border-primary hover:text-primary"
              }`}
            >
              Background Check
            </button>
            <div className="space-y-4">
              <button
                className={`w-full px-6 py-4 rounded-lg border-2 transition-colors font-medium ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-gray-200 hover:border-primary hover:text-primary"
                    : "bg-white border-gray-300 text-gray-700 hover:border-primary hover:text-primary"
                }`}
              >
                Analyze Fundamentals and technicals
              </button>
              <button
                className={`w-full px-6 py-4 rounded-lg border-2 transition-colors font-medium ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-gray-200 hover:border-primary hover:text-primary"
                    : "bg-white border-gray-300 text-gray-700 hover:border-primary hover:text-primary"
                }`}
              >
                Check Suitability to your risk profile
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
