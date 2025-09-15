export interface TransactionAttributes {
  transaction_id: string;
  type: "deposit" | "withdrawal" | string; // could be extended
  status: "completed" | "pending" | "failed" | string;
  amount: string;
  formatted_amount: string;
  signed_amount: string;
  currency: string;
  description: string;
  payment_method: string;
  balance_before: string;
  balance_after: string;
  created_at: string;
  updated_at: string;
  processed_at: string;
  is_completed: boolean;
  is_pending: boolean;
  is_failed: boolean;
  is_credit: boolean;
  is_debit: boolean;
  is_deposit: boolean;
  is_withdrawal: boolean;
}

export interface Transaction {
  type: string;
  id: number;
  attributes: TransactionAttributes;
}

export interface Pagination {
  current_page: number;
  total_pages: number;
  total_count: number;
  per_page: number;
  has_more: boolean;
}

export interface SummaryByType {
  [key: string]: {
    count: number;
    total_amount: string;
    formatted_amount: string;
  };
}

export interface Summary {
  total_transactions: number;
  total_credits: string;
  total_debits: number;
  net_amount: string;
  by_type: SummaryByType;
}

export interface TransactionsResponse {
  status: string;
  message: string;
  data: {
    transactions: Transaction[];
    pagination: Pagination;
    summary: Summary;
    // filters: any[];
    sorting: {
      sort_by: string;
      sort_direction: string;
    };
  };
}
