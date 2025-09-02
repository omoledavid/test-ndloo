"use client";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import PaymentComponent from "@/components/dashboard/wallet/payment";

export default function DashboardHome() {
  const { token } = useAuthStore();

  
const initializePayment = async (token: string) => {
  try {
    const formData = new FormData();
    formData.append("amount", "200");
    formData.append("currency", "NGN");
    formData.append("customer[email]", "omolekessiena@gmail.com");
    formData.append("customer[first_name]", "Kessiena");
    formData.append("customer[last_name]", "Omole");
    formData.append("country_code", "NG");

    // Use same valid Nigerian MTN number
    const phone = "+2348062765353";
    formData.append("customer[phone]", phone);
    formData.append("payment_method", "mobile_money");
    formData.append("mobile_money[network]", "mtn"); // try "MTN-NG" if this fails
    formData.append("mobile_money[phone]", phone);

    const response = await axios.post(
      "https://dev-api.ndloo.com/api/v1/user/payments/initialize",
      formData,
      {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log("✅ Payment Initialized:", response.data);
  } catch (error: any) {
    if (error.response) {
      console.error("❌ Error Response:", error.response.data);
    } else {
      console.error("❌ Error:", error.message);
    }
  }
};



  console.log("Token in DashboardHome:", token);

  return (
    <div className=" w-full">
      <button
        className="text-orange-700 p-4 rounded-md bg-gray-300"
        onClick={()=>{
          initializePayment(token)
        }}>
        make request
      </button>
      <PaymentComponent/>
    </div>
  );
}
