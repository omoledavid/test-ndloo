"use client";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore";

export default function DashboardHome() {
  const { token } = useAuthStore();

  const fetch = async () => {
    try {
      const response = await axios.get(
        "https://dev-api.ndloo.com/api/v1/user/transactions",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = response.data;
      console.log(" Data:", data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  console.log("Token in DashboardHome:", token);

  return (
    <div className=" w-full">
      <button
        className="text-orange-700 p-4 rounded-md bg-gray-300"
        onClick={fetch}>
        make request
      </button>
    </div>
  );
}
