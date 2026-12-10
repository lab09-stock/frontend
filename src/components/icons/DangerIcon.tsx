import Image from "next/image";
import boxIcon from "./danger.png";

export function DangerIcon() {
  return (
    <Image
      src={boxIcon}
      alt="Ícone de Perigo"
      width={32}
      height={32}
    />
  );
}