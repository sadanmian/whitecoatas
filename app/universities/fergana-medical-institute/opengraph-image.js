import { OG_SIZE, ogCard } from "@/lib/ogCard";

export const alt = "Fergana Medical Institute of Public Health. Admissions open for 2026-27.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    tag: "Fergana",
    after: "Medical Institute of Public Health",
    fontSize: 74,
    line: "Admissions open for 2026-27. MBBS / MD in English, six years including the internship.",
  });
}
