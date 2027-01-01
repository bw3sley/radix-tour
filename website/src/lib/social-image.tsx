import { ImageResponse } from "takumi-js/response";
import { OgImage } from "../components/og-image";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export const SOCIAL_IMAGE_ALT =
  "radix-tour, product tours for React. A tour step highlights the New order button.";

export function createSocialImageResponse() {
  return new ImageResponse(<OgImage />, { ...SOCIAL_IMAGE_SIZE, format: "png" });
}
