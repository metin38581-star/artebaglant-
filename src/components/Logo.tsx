import Image from "next/image";
import { companyInfo } from "@/data/products";

export default function Logo({ className = "h-20 w-auto" }: { className?: string }) {
  return (
    <Image
      src={companyInfo.logo}
      alt={companyInfo.name}
      width={800}
      height={280}
      className={`${className} w-auto max-w-none object-contain`}
      priority
    />
  );
}
