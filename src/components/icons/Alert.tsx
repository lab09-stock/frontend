import Image from "next/image";
import boxIcon from "./alert.png";

export function AlertIcon() {
  return (
    <Image
      src={boxIcon}
      alt="Ícone de Alerta"
      width={32}
      height={32}
    />
  );
}