import { useGifts } from "@/hooks/useGifts";
import Image from "next/image";
import toast from "react-hot-toast";

export default function GiftModal({
  otherUserId,
  onClose,
}: {
  otherUserId: number;
  onClose: () => void;
}) {
  const {
    gifts,
    loading,
    error,
    selectedGiftId,
    selectGift,
    sendGift,
    sending,
  } = useGifts();

  if (loading) return <p>Loading gifts...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const handleSend = async () => {
    const success = await sendGift(otherUserId);
    if (success) {
      toast.success("Gift sent successfully");
      onClose(); // ✅ close modal
    } else {
      toast.error("Failed to send gift");
    }
  };

  return (
    <div className="flex flex-col space-y-4 p-4">
      <div className="grid grid-cols-2 gap-4">
        {gifts.slice(0, 4).map((gift) => (
          <div
            key={gift.id}
            onClick={() => selectGift(gift.id)}
            className={`cursor-pointer border rounded-lg p-2 ${
              selectedGiftId === gift.id ? "border-red-500" : "border-gray-300"
            }`}>
            <Image
              src={gift.attribute.image_url.replace(/([^:]\/)\/+/g, "$1")}
              width={100}
              height={100}
              alt={gift.attribute.name}
              className="w-full h-24 object-contain"
            />
            <p className="text-sm font-medium">{gift.attribute.name}</p>
            <p className="text-xs text-gray-500">
              {gift.attribute.formatted_price}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={handleSend}
        disabled={!selectedGiftId || sending}
        className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-2 px-4 rounded-lg disabled:opacity-50">
        {sending ? "Sending..." : "Send Gift"}
      </button>
    </div>
  );
}
