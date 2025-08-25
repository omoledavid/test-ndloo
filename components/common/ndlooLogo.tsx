import Image from "next/image";
function NdlooLogo() {
  return (
    <div className="flex items-center space-x-2">
      <Image
        src="/images/ndlooRed.svg"
        alt="Ndloo Logo"
        className="w-1/2 h-auto mb-4 mx-auto"
        width={10}
        height={10}
      />
      {/* <span className="text-xl font-bold text-gray-800">Ndloo</span> */}
    </div>
  );
}
export default NdlooLogo;
