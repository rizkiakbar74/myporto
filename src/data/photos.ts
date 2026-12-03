import type { StaticImageData } from "next/image";
import p01 from "../../public/images/instagram/instagram-01.jpg";
import p02 from "../../public/images/instagram/instagram-02.jpg";
import p03 from "../../public/images/instagram/instagram-03.jpg";
import p04 from "../../public/images/instagram/instagram-04.jpg";
import p05 from "../../public/images/instagram/instagram-05.jpg";
import p06 from "../../public/images/instagram/instagram-06.jpg";
import p07 from "../../public/images/instagram/instagram-07.jpg";
import p08 from "../../public/images/instagram/instagram-08.jpg";
import p09 from "../../public/images/instagram/instagram-09.jpg";
import p10 from "../../public/images/instagram/instagram-10.jpg";
import p11 from "../../public/images/instagram/instagram-11.jpg";
import p12 from "../../public/images/instagram/instagram-12.jpg";
import p13 from "../../public/images/instagram/instagram-13.jpg";
import p14 from "../../public/images/instagram/instagram-14.jpg";
import p15 from "../../public/images/instagram/instagram-15.jpg";
import portrait from "../../public/images/rizki-profile.png";

export type Plate = { src: StaticImageData; alt: string; plate: string };

const plate = (src: StaticImageData, n: number, alt: string): Plate => ({
  src,
  alt,
  plate: `Plate ${String(n).padStart(2, "0")}`,
});

/** Static imports give every photo its real width and height, so nothing shifts while it loads. */
export const heroPhoto = plate(p01, 1, "Rizki looking out over a sea of clouds from a mountain ridge");
export const portraitPhoto: Plate = { src: portrait, alt: "Portrait of Muhammad Rizki Akbar", plate: "Portrait" };
export const summitPhoto = plate(p06, 6, "Rizki beside the summit sign of Gunung Cikuray, 2,821 metres above sea level");

export const galleryPlates: Plate[] = [
  plate(p03, 3, "Rizki on a ridge at sunrise with volcanoes on the horizon"),
  plate(p02, 2, "Rizki sitting at a crater rim holding the Indonesian flag"),
  plate(p04, 4, "Rizki standing in a valley under heavy cloud"),
  plate(p05, 5, "Rizki with a pack at a trailhead"),
  plate(p07, 7, "Rizki resting on a fallen tree in mountain forest"),
  plate(p08, 8, "Rizki with a finisher medal at Papandayan Trail Run 2025"),
  plate(p09, 9, "Rizki in a meadow with a mountain peak behind him"),
  plate(p10, 10, "Rizki among tea terraces below a cloud-covered mountain"),
  plate(p11, 11, "Rizki at a viewpoint above a bay"),
  plate(p12, 12, "Rizki on a crater rim facing a forested peak"),
  plate(p13, 13, "Rizki leaning on a lookout rail in thick mist"),
  plate(p14, 14, "Rizki with arms open toward a sea of clouds"),
  plate(p15, 15, "Rizki on a bridge over a river at sunset"),
];
