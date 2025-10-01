import Image from "next/image";
import logo from "@/public/images/ndlooRed.svg";

function NdlooLogo() {
  return (
    <div className="flex items-center space-x-2">
      <Image
        src={logo}
        alt="Ndloo Logo"
        className="w-1/2 h-auto mb-4 mx-auto"
        width={10}
        height={10}
      />
    </div>
  );
}
export default NdlooLogo;
