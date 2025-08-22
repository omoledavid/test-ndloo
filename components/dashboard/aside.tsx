"use client";
import { useState } from "react";
import Image from "next/image";
import logo from "@/public/images/ndlooWhite.svg";
import heart from "@/public/icons/heart.svg";
import diamond from "@/public/icons/diamonds.svg";
import wallet from "@/public/icons/wallet-money.svg";
import matches from "@/public/icons/lovely.svg";
import logout from "@/public/icons/logout.svg";
import goLive from "@/public/icons/video-play.svg";
import gifts from "@/public/icons/gift.svg";
import settings from "@/public/icons/setting.svg";
import messages from "@/public/icons/messages.svg";

function Aside() {
  const [active, setActive] = useState("My matches");
  const menuItems = [
    { label: "My matches", icon: <Image src={matches} alt="matches" /> },
    { label: "Go live", icon: <Image src={goLive} alt="Go live" /> },
    { label: "Messages", icon: <Image src={messages} alt="messages" /> },
    { label: "My Circles", icon: <Image src={heart} alt="my circle" /> },
    { label: "Wallet", icon: <Image src={wallet} alt="wallet" /> },
    { label: "Upgrade", icon: <Image src={diamond} alt="upgrade" /> },
    { label: "Gifts", icon: <Image src={gifts} alt="gifts" /> },
    { label: "Settings", icon: <Image src={settings} alt="settings" /> },
    { label: "Log out", icon: <Image src={logout} alt="logout" /> },
  ];

  return (
    <div className="h-screen w-[20%] hidden md:block  bg-[url('/images/asideBg.svg')] bg-center bg-no-repeat bg-cover text-white flex flex-col py-6">
      {/* Logo */}
      <div className="px-6 mb-5">
        <Image src={logo} alt="Logo" width={120} height={40} />
      </div>

      {/* Menu */}
      <nav className="flex flex-col space-y-4 px-4 flex-1 ">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActive(item.label)}
            className={`flex items-center space-x-3 cursor-pointer rounded-xl px-3 py-2 transition-colors ${
              active === item.label ? "bg-white/8 text-white" : "hover"
            }`}>
            {item.icon}
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default Aside;
