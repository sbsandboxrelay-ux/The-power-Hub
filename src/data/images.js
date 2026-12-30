// ============================================================================
// CENTRALIZED IMAGES CONFIG
// Currently using local images stored in `public/images/` so the site works
// immediately on Cloudflare Pages with zero external setup.
//
// Want to switch to Cloudinary later?
// Just replace any "/images/..." path below with your Cloudinary URL, e.g.:
//   heroMain: "https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v123/gym-hero.jpg"
// ============================================================================

export const IMAGES = {
  // Hero & Main Gym Interior (Portrait 3:4)
  heroMain: "/images/gym-hero.jpg",

  // Zones & Sessions
  cardioZone: "/images/cardio-zone.jpg", // Portrait 3:4
  guidanceSession: "/images/guidance-session.jpg", // Portrait 3:4
  membersMirror: "/images/members-mirror.jpg", // Portrait 3:4
  groupCoreOne: "/images/group-core-1.jpg", // Landscape 4:3
  groupCoreTwo: "/images/group-core-2.jpg", // Landscape 4:3
  groupStudio: "/images/group-studio.jpg", // Landscape ~4:3

  // Real Member Transformation (Both Portrait 3:4)
  transformationBefore: "/images/transformation-before.jpg",
  transformationAfter: "/images/transformation-after.jpg",
};

// Gallery items used on the Home page (grouped by aspect ratio for clean framing)
export const GALLERY_PORTRAIT = [
  {
    src: IMAGES.heroMain,
    alt: "Main workout floor at The Power Hub Gym with orange pillars and warm LED lighting",
    title: "Main Strength Floor",
    caption: "Modern benches, warm LED lighting, and energizing workout space.",
  },
  {
    src: IMAGES.cardioZone,
    alt: "Cardio zone with treadmills and spin bike at The Power Hub Gym",
    title: "Cardio & Treadmill Zone",
    caption: "Dedicated treadmills and cycling station for stamina and fat loss.",
  },
  {
    src: IMAGES.guidanceSession,
    alt: "Trainer conducting a personal guidance and workout briefing session",
    title: "Personal Guidance",
    caption: "Clear onboarding, routine planning, and hands-on coach support.",
  },
];

export const GALLERY_LANDSCAPE = [
  {
    src: IMAGES.groupCoreOne,
    alt: "Group core and abdominal training session on mats at The Power Hub Gym",
    title: "Group Core & Conditioning",
    caption: "High-energy guided sessions that build strength and discipline.",
  },
  {
    src: IMAGES.groupCoreTwo,
    alt: "Members performing synchronized ab workout together on the strength floor",
    title: "Supportive Community",
    caption: "Train alongside friendly regulars and beginners in every batch.",
  },
  {
    src: IMAGES.groupStudio,
    alt: "Group functional workout class in the studio room",
    title: "Functional Workout Studio",
    caption: "Warm-ups, mobility drills, and full-body group classes.",
  },
];
