// types/payment.ts
export interface PaymentData {
  payment_id: string;
  payment_reference: string;
  account_name: string;
  account_number: string;
  account_type: string;
  bank_name: string;
  amount: string;
  currency: string;

  // optional fields depending on endpoint
  status?: string; // returned when polling
  message?: string; // returned when polling
  expires_at?: string; // returned when initializing
}


export type PaymentOption =
  | {
      type: "bank";
      label: string;
      logo?: string | null;
    }
  | {
      type: "momo";
      label: string;
      logo?: string | null;
    };
