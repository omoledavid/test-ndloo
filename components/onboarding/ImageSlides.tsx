import { useOnboarding } from "@/hooks";
import Image from "next/image";

export default function ImageSlides() {
  const { images } = useOnboarding();

  const validImages = images.filter((img): img is File => img instanceof File);

  const generateUrl = (file: File | string) => {
    if (file instanceof File) {
      return URL.createObjectURL(file);
    }
    return file;
  };

  return (
    <div className="py-5">
      {validImages.map((image, key) => (
        <Image
          width={61}
          height={53}
          alt="profile image"
          src={generateUrl(image)}
          key={key}
          className="rounded-lg"
        />
      ))}
    </div>
  );
}
