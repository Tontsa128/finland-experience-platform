import Image from "next/image";
import { cardImageFor } from "@/lib/card-images";

export function ThemedCardImage({ topic, alt, className = "mb-5 h-36" }: { topic: string; alt?: string; className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl ${className}`}>
      <Image src={cardImageFor(topic)} alt={alt ?? topic} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
    </div>
  );
}
