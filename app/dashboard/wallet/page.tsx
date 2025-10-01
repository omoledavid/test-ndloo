import GiftsList from "@/components/dashboard/wallet/giftsList";
import TransactionList from "@/components/dashboard/wallet/transactionList";
// import TransactionList from "@/components/dashboard/wallet/transactionList";
import WalletBalanceCard from "@/components/dashboard/wallet/wallet";

function WalletPage() {
  return (
    <div className="py-10 w-full ">
      <WalletBalanceCard />
      <GiftsList />
      <TransactionList/>
    </div>
  );
}
export default WalletPage;
