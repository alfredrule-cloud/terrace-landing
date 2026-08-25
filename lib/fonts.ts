import { Poppins } from "next/font/google";

// Self-hosted via next/font — downloaded at build time, served from our own
// origin (no request to Google Fonts at runtime).
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});
