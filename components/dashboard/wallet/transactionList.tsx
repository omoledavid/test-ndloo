// "use client";
// import { Transaction, TransactionsResponse } from "@/types/Transaction";

// interface TransactionListProps {
//   transactions: Transaction[];
// }

// function TransactionList({ transactions }: TransactionListProps) {
//   return (
//     <div className="space-y-3">
//       {transactions.map((tx) => (
//         <div
//           key={tx.id}
//           className="flex justify-between items-center border rounded-lg p-3 shadow-sm">
//           {/* Type */}
//           <span className="capitalize font-medium">{tx.attributes.type}</span>

//           {/* Status */}
//           <span
//             className={`text-sm px-2 py-1 rounded-full ${
//               tx.attributes.status === "completed"
//                 ? "bg-green-100 text-green-600"
//                 : tx.attributes.status === "pending"
//                 ? "bg-yellow-100 text-yellow-600"
//                 : "bg-red-100 text-red-600"
//             }`}>
//             {tx.attributes.status}
//           </span>

//           {/* Amount */}
//           <span
//             className={`font-semibold ${
//               tx.attributes.is_credit ? "text-green-600" : "text-red-600"
//             }`}>
//             {tx.attributes.signed_amount}
//           </span>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default TransactionList;
"use client";
import { useTransactionList } from "@/store/useTransactionStore";
import { useEffect } from "react";
function TransactionList() {
  const { transactions, loading, error, fetchTransactions } =
    useTransactionList();

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  console.log("transactions ", transactions);

  if (loading) return <p>Loading transactions...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="w-full max-w-[95%] mx-auto" >
      <h2 className="text-black font-semibold flex justify-between ">
        Transaction history <span>See all</span>
      </h2>
    </div>
  );
}

export default TransactionList;
