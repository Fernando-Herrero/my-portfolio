import { shareImage } from "@/components/share-image";

export const alt = "Fernando Herrero, desarrollador full stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Con web estática, la imagen se genera al compilar.
export const dynamic = "force-static";

export default function Image() {
	return shareImage("es");
}
