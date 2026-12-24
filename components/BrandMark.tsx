import Image from "next/image";

export default function BrandMark({ size = 44 }: { size?: number }) {
  return <Image className="brand-mark" src="/one-for-grind-emblem.png" width={size} height={size} alt="" />;
}

