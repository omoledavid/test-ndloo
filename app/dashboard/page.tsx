"use client";
import axios from "axios";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import GiftsList from "@/components/dashboard/wallet/giftsList";
export default function DashboardHome() {
  const { token } = useAuthStore();

  const fetch = async () => {
    try {
      const response = await axios.get(
        "https://dev-api.ndloo.com/api/v1/user/gifts",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = response.data;
      console.log("gifts Data:", data);
    } catch (error) {
      console.error("Error fetching gift data:", error);
    }
  };

  console.log("Token in DashboardHome:", token);

  return (
    <div className=" w-full">
      <button className="text-orange-700 p-4 rounded-md bg-gray-300" onClick={fetch}>make request</button>
      <GiftsList/>
    </div>
  );
}
