"use client";
import { useState } from "react";
import axios from "axios";
import useCheckout, { BaniPopUpType, EventResponse } from "bani-react";

const PaymentComponent = () => {
  const { BaniPopUp } = useCheckout();
  const [loading, setLoading] = useState(false);

  const handleOnClose = (response: EventResponse) => {
    console.log("On close: ", response);
  };

  const handleOnSuccess = (response: EventResponse) => {
    console.log("On Success: ", response);
  };

  const initializePayment = async () => {
    try {
      setLoading(true);

      // Replace BASE_URL with your actual backend proxy or Bani API endpoint
      const res = await axios.post(
        "https://dev-api.ndloo.com/v1/user/payments/initialize",
        {
          amount: "200",
          currency: "NGN",
          customer: {
            email: "omolekessiena@gmail.com",
            first_name: "Kessiena",
            last_name: "Omole",
            phone: "+2348062765353",
          },
          country_code: "NG",
          payment_method: "bank_transfer",
          bank_name: "wema",
        },
        {
          headers: {
            Accept: "application/json",
          },
        }
      );

      const data = res.data?.data;
      console.log("Initialized Payment: ", data);

      // Now pass this to the Bani Widget
      const baniData: BaniPopUpType = {
        amount: data.amount,
        phoneNumber: data.customer?.phone ?? "+2348000000000",
        email: data.customer?.email ?? "default@email.com",
        firstName: data.customer?.first_name ?? "Default",
        lastName: data.customer?.last_name ?? "User",
        merchantKey: "pub_test_EGB9QD8TQPV0ZD", // replace with your public key
        metadata: { custom_ref: data.reference },
        // onClose: handleOnClose,
        // callback: handleOnSuccess,+
      };

      BaniPopUp(baniData);
    } catch (error) {
      console.error("Payment init error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={initializePayment}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-400">
        {loading ? "Initializing..." : "Pay with Bani"}
      </button>
    </div>
  );
};

export default PaymentComponent;
