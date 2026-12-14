/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Replace the ids with Nadia's own photos.
 */
const p = (id, alt, by) => ({ id, alt, by });

/** Sized, auto-format (WebP/AVIF) CDN URL. */
export const photoUrl = (img, w, h) =>
  `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

/** Width-based srcset for <img>. */
export const srcset = (img, w, ratio = 0) =>
  [Math.round(w / 2), w, w * 2].map((x) => `${photoUrl(img, x, ratio ? Math.round(x * ratio) : undefined)} ${x}w`).join(", ");

export const portrait = p("1764740128390-4196892b3f61", "Portrait of Nadia Karim outdoors", "rejaul_creativedesign");

/** Home collage, in the same order as the tiles. */
export const collage = [
  p("1715610258704-e8f9f5710fe0", "Speaker addressing a large audience with a microphone", "az_damariss"),
  p("1776039325185-8fd3d46af4e6", "Diverse group attending a workshop presentation", "spliff_dj_joe"),
  p("1776512377708-6b4eb702505e", "Notebook and pens on a table at a programme session", "maks_d"),
  p("1742867114109-c09040395c09", "Open book beside a cup of coffee", "americanaez225"),
  p("1603202662706-62ead3176b8f", "Two women in a one-to-one coaching conversation", "cherrydeck"),
  p("1590602847861-f357a9332bbc", "Podcast microphone on a stand", "jukkaaalho"),
];

/** Work showcase photos, in the same order as `work` in content.js. */
export const workPhotos = [
  p("1764173039056-3cc602fef942", "Coach in conversation with a participant across a table", "ageing_better"),
  p("1647774469542-d8df9c2e23cd", "Book and two cups of coffee on a table", "danielbuhat"),
  p("1679579664878-2c025e3f87b0", "Woman speaking on stage with a microphone", "reskp"),
  p("1573164574511-73c773193279", "Diverse team collaborating in a bright office", "wocintechchat"),
];

/** Keynote photos, in the same order as `talks` in content.js. */
export const talkPhotos = [
  p("1715610237622-748477adf2e4", "Speaker at a podium holding a microphone", "az_damariss"),
  p("1772419216340-fd8abb4f55de", "Woman speaking into a microphone on stage", "amonwatdumkrut"),
  p("1733222814719-9c756a54ad92", "Speaker presenting in front of a projector screen", "plag"),
];
