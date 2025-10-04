"use client";

import React, { useState, useMemo } from "react";
import axios, { AxiosError } from "axios";
import { useSupportedBanks } from "@/hooks/useSupportedBanks";
import { useAuthStore } from "@/store/useAuthStore";

interface WithdrawModalProps {
  onClose: () => void;
}

const WithdrawModal: React.FC<WithdrawModalProps> = ({ onClose }) => {
  const { token } = useAuthStore((state) => ({
    token: state.token,
  }));
  const { banks, loading, error } = useSupportedBanks();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBank, setSelectedBank] = useState<{
    bank_name: string;
    bank_code: string;
    list_code: string;
  } | null>(null);
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  // Filter banks based on search input
  const filteredBanks = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return banks;

    return banks.filter(
      (bank) =>
        bank.bank_name.toLowerCase().includes(term) ||
        bank.bank_code.toLowerCase().includes(term)
    );
  }, [banks, searchTerm]);

  // Verify account number
  const handleVerifyAccount = async () => {
    if (!selectedBank || !accountNumber) return;
    setVerifying(true);
    setVerifyError(null);
    setAccountName(null);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}v1/user/payments/verify-account`,
        {
          list_code: selectedBank.list_code,
          bank_code: selectedBank.bank_code,
          country_code: "NG",
          account_number: accountNumber,
        },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = response.data.data;
      setAccountName(data.account_name);
    } catch (err) {
      const axiosError = err as AxiosError<{ message?: string }>;
      setVerifyError(
        axiosError.response?.data?.message ||
          axiosError.message ||
          "Failed to verify account."
      );
    } finally {
      setVerifying(false);
    }
  };

  // Handle withdrawal request (placeholder for now)
  const handleWithdrawRequest = () => {
    if (!selectedBank || !accountNumber || !amount || !accountName) {
      alert("Please complete all fields and verify account first.");
      return;
    }
    alert(`Withdrawal request submitted for ₦${amount} to ${accountName}.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Withdraw Funds</h2>

        {/* Bank selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Select Bank</label>
          <input
            type="text"
            placeholder="Search bank..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 mb-2 border rounded-md focus:ring-2 focus:ring-blue-500"
          />

          <div className="max-h-40 overflow-y-auto border rounded-md">
            {loading ? (
              <p className="p-2 text-sm">Loading banks...</p>
            ) : error ? (
              <p className="p-2 text-sm text-red-500">{error}</p>
            ) : filteredBanks.length === 0 ? (
              <p className="p-2 text-sm text-gray-500">No banks found.</p>
            ) : (
              filteredBanks.map((bank) => (
                <div
                  key={bank.bank_code}
                  onClick={() => setSelectedBank(bank)}
                  className={`cursor-pointer p-2 text-sm border-b hover:bg-gray-100 dark:hover:bg-gray-800 ${
                    selectedBank?.bank_code === bank.bank_code
                      ? "bg-blue-50 dark:bg-gray-800 font-semibold"
                      : ""
                  }`}>
                  {bank.bank_name} ({bank.bank_code})
                </div>
              ))
            )}
          </div>
        </div>

        {/* Account number input */}
        {selectedBank && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Account Number
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Enter account number"
                className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleVerifyAccount}
                disabled={verifying || !accountNumber}
                className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50">
                {verifying ? "Verifying..." : "Verify"}
              </button>
            </div>
            {verifyError && (
              <p className="text-sm text-red-500 mt-1">{verifyError}</p>
            )}
            {accountName && (
              <p className="text-sm text-green-600 mt-1">
                Account Name: {accountName}
              </p>
            )}
          </div>
        )}

        {/* Amount input */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Amount</label>
          <input
            type="number"
            placeholder="Enter amount to withdraw"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border text-gray-600 hover:bg-gray-100">
            Cancel
          </button>
          <button
            onClick={handleWithdrawRequest}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Request Withdrawal
          </button>
        </div>
      </div>
    </div>
  );
};

export default WithdrawModal;
