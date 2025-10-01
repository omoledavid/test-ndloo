import { useOnboarding } from "@/hooks";
import Image from "next/image";

export default function ImageSlides() {
  const { images } = useOnboarding();

  return (
    <div className="py-5 flex gap-3">
      {images.map((url, key) => (
        <Image
          key={key}
          width={61}
          height={53}
          alt="profile image"
          src={url}
          className="rounded-lg object-cover"
        />
      ))}
    </div>
  );
}
