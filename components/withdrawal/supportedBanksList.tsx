"use client";

import React, { useState, useMemo } from "react";
import { useSupportedBanks } from "@/hooks/useSupportedBanks";

const SupportedBanksList = () => {
  const { banks, loading, error, refetch } = useSupportedBanks();
  const [searchTerm, setSearchTerm] = useState("");

  // Filter banks by name or code
  const filteredBanks = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return banks;

    return banks.filter(
      (bank) =>
        bank.bank_name.toLowerCase().includes(term) ||
        bank.bank_code.toLowerCase().includes(term)
    );
  }, [banks, searchTerm]);

  if (loading) return <p>Loading supported banks...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="max-w-md mx-auto p-4 bg-white dark:bg-gray-900 rounded-2xl shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Supported Banks</h3>
        <button
          onClick={refetch}
          className="text-sm px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
          Refresh
        </button>
      </div>

      <input
        type="text"
        placeholder="Search bank by name or code..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-transparent"
      />

      {filteredBanks.length === 0 ? (
        <p className="text-sm text-gray-500">No banks found.</p>
      ) : (
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {filteredBanks.map((bank) => (
            <li
              key={bank.bank_code}
              className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              <p className="font-medium">{bank.bank_name}</p>
              <p className="text-sm text-gray-500">{bank.bank_code}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SupportedBanksList;
