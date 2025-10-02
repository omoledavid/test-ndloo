import GiftsList from "@/components/dashboard/wallet/giftsList";
import TransactionList from "@/components/dashboard/wallet/transactionList";
import WalletBalanceCard from "@/components/dashboard/wallet/wallet";

function WalletPage() {
  return (
    <div className="py-10 w-full px-4 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <WalletBalanceCard />
        </div>

        <GiftsList />
        <TransactionList />
      </div>
    </div>
  );
}

export default WalletPage;
