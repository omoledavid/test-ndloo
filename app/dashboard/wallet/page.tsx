"use client";

import GiftsList from "@/components/dashboard/wallet/giftsList";
import TransactionList from "@/components/dashboard/wallet/transactionList";
import WalletBalanceCard from "@/components/dashboard/wallet/wallet";

function WalletPage() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* Fixed Wallet Card */}
      <div className="sticky md:top-0 z-20 bg-white md:pt-4 pb-6 px-4 md:px-8 lg:px-0">
        <WalletBalanceCard />
      </div>

      {/* Scrollable content (inside DashboardLayout's scroll area) */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 text-black lg:px-0 space-y-8 pt-6">
        <GiftsList />
        <TransactionList />
      </div>
    </div>
  );
}

export default WalletPage;
