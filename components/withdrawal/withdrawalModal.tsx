"use client";

import { useState } from "react";
import { useVerifyAccount } from "@/hooks/useVerifyAccount";
import { useWithdraw } from "@/hooks/useWithdraw";
import { ChevronDown, ChevronUp } from "lucide-react";

interface WithdrawModalProps {
  onClose: () => void;
  supportedBanks: { bank_name: string; bank_code: string; list_code: string }[];
}

export default function WithdrawModal({
  onClose,
  supportedBanks,
}: WithdrawModalProps) {
  const {
    verifyAccount,
    result: verifiedResult,
    loading: verifying,
    error: verifyError,
  } = useVerifyAccount();
  const {
    withdraw,
    loading: withdrawing,
    error: withdrawError,
  } = useWithdraw();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountVerified, setAccountVerified] = useState(false);
  const [amount, setAmount] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const filteredBanks = supportedBanks.filter((bank) =>
    bank.bank_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBankSelect = (bank_code: string, bank_name: string) => {
    setSelectedBank(bank_code);
    setSearchQuery(bank_name);
    setDropdownOpen(false);
  };

  const handleVerify = async () => {
    if (!selectedBank || !accountNumber) return;

    const selectedBankDetails = supportedBanks.find(
      (b) => b.bank_code === selectedBank
    );

    const data = await verifyAccount({
      list_code: selectedBankDetails?.list_code || "NGSQGT",
      bank_code: selectedBank,
      country_code: "NG",
      account_number: accountNumber,
    });

    if (data?.status === "success" && data.data?.status) {
      setAccountVerified(true);
    }
  };

  const handleWithdraw = async () => {
    if (!amount || !verifiedResult) return;

    await withdraw({
      sender_amount: Number(amount),
      sender_currency: "NGN",
      receiver_currency: "NGN",
      receiver_amount: amount,
      receiver_account_num: verifiedResult.data.account_number,
      receiver_sort_code: selectedBank,
      receiver_account_name: verifiedResult.data.account_name,
      transfer_receiver_type: "personal",
      receiver_country_code: "NG",
      transfer_method: "bank",
    });

    onClose(); // close modal after success
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-center text-black items-center">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-lg relative">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">Withdrawal</h2>

        {/* Step 1: Bank selection with custom dropdown */}
        <div className="mb-4 relative">
          <label className="block text-sm font-medium mb-1">Select Bank</label>

          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Search bank..."
              className="w-full border border-[#FF0000] outline-none rounded-md px-4 py-3 text-sm"
              disabled={accountVerified}
              onFocus={() => setDropdownOpen(true)}
            />
            {!accountVerified && (
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-500"
                onClick={() => setDropdownOpen(!dropdownOpen)}>
                {dropdownOpen ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
            )}

            {dropdownOpen && !accountVerified && (
              <ul className="absolute z-10 mt-1 max-h-56 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-md">
                {filteredBanks.length > 0 ? (
                  filteredBanks.map((bank) => (
                    <li
                      key={bank.bank_code}
                      onClick={() =>
                        handleBankSelect(bank.bank_code, bank.bank_name)
                      }
                      className="px-4 py-2 text-sm hover:bg-[#FFEAEA] cursor-pointer">
                      {bank.bank_name}
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-2 text-sm text-gray-500">
                    No banks found
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>

        {/* Step 2: Account number */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Account Number
          </label>
          <input
            type="text"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            className="w-full border border-[#FF0000] outline-none rounded-md px-4 py-3 text-sm"
            placeholder="Enter account number"
            disabled={accountVerified}
          />
        </div>

        {/* Verify button */}
        {!accountVerified && (
          <button
            onClick={handleVerify}
            disabled={verifying}
            className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] cursor-pointer text-white text-sm font-medium px-4 py-2 rounded-md w-full mb-4">
            {verifying ? "Verifying..." : "Verify Account"}
          </button>
        )}

        {verifyError && <p className="text-red-500 text-sm">{verifyError}</p>}
        {verifiedResult?.status === "success" && accountVerified && (
          <div className="mb-4 rounded-md p-3 text-sm text-[#191919]">
            Account name:{" "}
            <span className="text-[#FF0000]">
              {verifiedResult.data.account_name}
            </span>
          </div>
        )}

        {/* Step 3: Show amount input only after verification */}
        {accountVerified && (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Withdrawal Amount
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border border-[#FF0000] outline-[#FF0000] rounded-md px-4 py-3 text-sm"
                placeholder="Enter Withdrawal amount"
              />
            </div>

            <button
              onClick={handleWithdraw}
              disabled={withdrawing}
              className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] cursor-pointer text-white text-sm font-medium px-4 py-2 rounded-md w-full">
              {withdrawing ? "Processing..." : "Withdraw"}
            </button>

            {withdrawError && (
              <p className="text-red-500 text-sm mt-2">{withdrawError}</p>
            )}
          </>
        )}

        <button
          onClick={onClose}
          className="absolute top-2 cursor-pointer right-3 text-gray-500 hover:text-gray-700 text-xl">
          ×
        </button>
      </div>
    </div>
  );
}
