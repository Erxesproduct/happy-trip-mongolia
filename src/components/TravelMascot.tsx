import Image from "next/image";

/**
 * Optional signature travel mascot slot.
 * The project intentionally renders nothing until a licensed, professional
 * 3D suitcase-character asset is available. No placeholder art is shown.
 */
export function TravelMascot({
  src,
  alt = "Дөлгөөн Далай аяллын чимэг",
  size = 120,
}: {
  src?: string;
  alt?: string;
  size?: number;
}) {
  if (!src) return null;

  return (
    <span className="pointer-events-none inline-block shrink-0" aria-hidden={!alt}>
      <Image src={src} alt={alt} width={size} height={size} className="object-contain" />
    </span>
  );
}
