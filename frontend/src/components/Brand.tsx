import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/about" className="flex items-center gap-2.5">
      <Image src="/juniando-logo.svg" alt="" width={34} height={34} unoptimized />
      <span>
        <span className="block font-display text-[17px] leading-5 font-bold">Juniando</span>
        <span className="block font-mono text-[10px] leading-3 text-highlight">comunidade dev</span>
      </span>
    </Link>
  );
}
