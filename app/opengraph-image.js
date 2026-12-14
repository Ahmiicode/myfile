import { renderOgImage, ogSize } from "@/lib/ogImage";

export const alt = "Ahmad Naeem – MERN Stack Web Developer | Builds By Ahmad";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
