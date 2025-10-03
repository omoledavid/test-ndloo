import GiftsList from "@/components/dashboard/wallet/giftsList";
import TransactionList from "@/components/dashboard/wallet/transactionList";
import WalletBalanceCard from "@/components/dashboard/wallet/wallet";

function WalletPage() {
  return (
    <div className="py-10 w-full px-4 md:px-8">
      <div className="grid grid-cols-1 gap-8">
       
          <WalletBalanceCard />
       

        <GiftsList />
        <TransactionList />
      </div>
    </div>
  );
}

export default WalletPage;
