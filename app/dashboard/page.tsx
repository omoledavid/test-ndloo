"use client";
import axios from "axios";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
export default function DashboardHome() {

const { token } = useAuthStore();

  const fetchCircle = async () => {
    try {

      
      const response = await axios.get(
        "https://dev-api.ndloo.com/api/v1/user/my-circle",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = response.data;
      console.log("Circle Data:", data);
    } catch (error) {
      console.error("Error fetching circle data:", error);
    }
  };

  // useEffect(() => {
  //   fetchCircle();
  // }, []);

  console.log("Token in DashboardHome:", token);
  

  return <div className=" w-full"></div>;
}
