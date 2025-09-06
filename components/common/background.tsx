import Image from "next/image";
import ndlooBg from "@/public/images/ndlooBg.svg";

function BackgroundImageGradient() {
  return (
    <div className="w-1/2 h-full hidden md:block relative">
      <Image
        src={ndlooBg}
        alt="Background"
        fill
        priority={true}
        className="object-cover"
      />
    </div>
  );
}

export default BackgroundImageGradient;
