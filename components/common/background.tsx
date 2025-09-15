import Image from "next/image";

function BackgroundImageGradient() {
  return (
    <div className="w-1/2 h-full hidden md:block relative">
      <Image
        src="/images/ndlooBg.svg"
        alt="Background"
        fill
        priority
        quality={75}
        className="object-cover"
      />
    </div>
  );
}

export default BackgroundImageGradient;
