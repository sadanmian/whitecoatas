import { OG_SIZE, ogCard } from "@/lib/ogCard";

export const alt = "You're still becoming a doctor. White Coat Abroad Studies";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    before: "You're",
    tag: "still",
    after: "becoming a doctor.",
    line: "Medical universities in six countries, with the complete fee in writing before you pay.",
  });
}
