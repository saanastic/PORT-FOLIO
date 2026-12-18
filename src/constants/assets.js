// src/constants/assets.js

import photo1 from "../assets/photos/photo1.jpg";
import photo2 from "../assets/photos/photo2.jpg";
import photo3 from "../assets/photos/photo3.jpg";
import photo4 from "../assets/photos/photo4.jpg";
import photo5 from "../assets/photos/photo5.jpg";
import photo6 from "../assets/photos/photo6.jpg";
import photo7 from "../assets/photos/photo7.jpg";
import photo8 from "../assets/photos/photo8.jpg";
import photo9 from "../assets/photos/photo9.jpg";
import photo10 from "../assets/photos/photo10.jpg";
import photo11 from "../assets/photos/photo11.jpg";
import photo12 from "../assets/photos/photo12.jpg";
import photo13 from "../assets/photos/photo13.jpg";
import photo14 from "../assets/photos/photo14.jpg";
import photo15 from "../assets/photos/photo15.jpg";
import photo16 from "../assets/photos/photo16.jpg";
import photo17 from "../assets/photos/photo17.jpg";
import photo18 from "../assets/photos/photo18.jpg";
import photo19 from "../assets/photos/photo19.jpg";
import photo20 from "../assets/photos/photo20.jpg";

import aboutImg from "../assets/image.png";

// These are the images needed before the first screen is revealed.
export const INITIAL_IMAGES = [
  "/img1.jpeg",
  aboutImg,
];

// Desktop5 — project screenshots
const projectImages = [
  "/projects/bagsphere1.png",
  "/projects/bagsphere2.png",
  "/projects/bagsphere3.png",
  "/projects/bagsphere4.png",
  "/projects/bagsphere5.png",
  "/projects/bagsphere6.png",
  "/projects/bagsphere7.png",

  "/projects/dinemate1.png",
  "/projects/dinemate2.png",
  "/projects/dinemate3.png",
  "/projects/dinemate4.png",

  "/projects/currency1.png",
  "/projects/currency2.png",

  "/projects/tic1.png",
  "/projects/tic2.png",
  "/projects/tic3.png",

  "/projects/r1.png",
  "/projects/r2.png",
];

// Desktop6 — gallery photos
const galleryImages = [
  photo1, photo2, photo3, photo4, photo5,
  photo6, photo7, photo8, photo9, photo10,
  photo11, photo12, photo13, photo14, photo15,
  photo16, photo17, photo18, photo19, photo20,
];

// Desktop8 — certificates
const certificateImages = [
  "/certificates/merge-conflicts.png",
  "/certificates/dsa-sprint.png",
  "/certificates/llm.png",
  "/certificates/mic-drop.png",
  "/certificates/screwderia.png",
];

// Background loading happens in this order.
// Empty sections are included to keep the sequence clear.
export const ASSET_BATCHES = [
  { section: "Desktop3", images: [] },
  { section: "Desktop4", images: [] },
  { section: "Desktop5", images: projectImages },
  { section: "Desktop6", images: galleryImages },
  { section: "Desktop7", images: [] },
  { section: "Desktop8", images: certificateImages },
  { section: "Desktop9", images: [] },
];