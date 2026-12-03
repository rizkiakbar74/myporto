import type { StaticImageData } from "next/image";
import p01 from "../../public/images/instagram/instagram-01-print.jpg";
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
import rinjani from "../../public/images/instagram/rinjani-summit.jpg";
import portrait from "../../public/images/rizki-profile-print.png";

export type Photo = { src: StaticImageData; alt: string };

const photo = (src: StaticImageData, alt: string): Photo => ({ src, alt });

/**
 * Static imports give every photo its real width and height, so nothing shifts while it loads.
 * The hero and portrait files are already printed in black and white (made with sharp from
 * instagram-01.jpg and rizki-profile.png): they move during the intro and the pinned About,
 * and a CSS filter on them would be redrawn on every frame.
 */
export const heroPhoto = photo(p01, "Rizki looking out over a sea of clouds from a mountain ridge");
export const portraitPhoto = photo(portrait, "Portrait of Muhammad Rizki Akbar");
export const summitPhoto = photo(rinjani, "Rizki at the shore of Segara Anak, the crater lake of Gunung Rinjani");

export const galleryPhotos: Photo[] = [
  photo(p03, "Rizki on a ridge at sunrise with volcanoes on the horizon"),
  photo(p02, "Rizki sitting at a crater rim holding the Indonesian flag"),
  photo(p04, "Rizki standing in a valley under heavy cloud"),
  photo(p05, "Rizki with a pack at a trailhead"),
  photo(p06, "Rizki beside the summit sign of Gunung Cikuray"),
  photo(p07, "Rizki resting on a fallen tree in mountain forest"),
  photo(p08, "Rizki with a finisher medal at Papandayan Trail Run 2025"),
  photo(p09, "Rizki in a meadow with a mountain peak behind him"),
  photo(p10, "Rizki among tea terraces below a cloud-covered mountain"),
  photo(p11, "Rizki at a viewpoint above a bay"),
  photo(p12, "Rizki on a crater rim facing a forested peak"),
  photo(p13, "Rizki leaning on a lookout rail in thick mist"),
  photo(p14, "Rizki with arms open toward a sea of clouds"),
  photo(p15, "Rizki on a bridge over a river at sunset"),
];
