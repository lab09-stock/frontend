import Image from "next/image";
import boxIcon from "./box.png";

export function BoxIcon() {
  return (
    <Image
      src={boxIcon}
      alt="Ícone de caixa"
      width={32}
      height={32}
    />
  );
}