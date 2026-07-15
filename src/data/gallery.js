// Each item is either a photo ("image") or a short clip ("video").
// Video items are always rendered as the big feature tiles in the bento
// grid — swap in your real school photos/videos, the shape stays the same.
// For videos: `image` is the poster/thumbnail shown before play, and
// `video` is the actual clip source.

const gallery = [
  {
    id: 1,
    category: "Campus",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=700&h=700&fit=crop",
    alt: "Front view of the school building",
  },
  {
    id: 2,
    category: "Events",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&h=700&fit=crop",
    alt: "Students performing on stage during annual day",
  },
  {
    id: 3,
    category: "Sports",
    type: "video",
    image:
      "https://images.unsplash.com/photo-1526676537331-7747bf8278fc?w=900&h=900&fit=crop",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    alt: "Sports Day highlights reel",
    title: "Sports Day Highlights",
  },
  {
    id: 4,
    category: "Activities",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1576267423048-15c0040fec78?w=700&h=700&fit=crop",
    alt: "Students working on an art and craft activity",
  },
  {
    id: 5,
    category: "Campus",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&h=700&fit=crop",
    alt: "A smart classroom with an interactive board",
  },
  {
    id: 6,
    category: "Sports",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=700&h=700&fit=crop",
    alt: "Students playing on the school playground",
  },
  {
    id: 7,
    category: "Events",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=700&h=700&fit=crop",
    alt: "Students participating in an elocution competition",
  },
  {
    id: 8,
    category: "Activities",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=700&h=700&fit=crop",
    alt: "Students presenting a science exhibition model",
  },
  {
    id: 9,
    category: "Campus",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=700&h=900&fit=crop",
    alt: "School corridor and campus grounds",
  },
  {
    id: 10,
    category: "Sports",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=900&h=700&fit=crop",
    alt: "Students during a relay race",
  },
  {
    id: 11,
    category: "Events",
    type: "video",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&h=900&fit=crop",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    alt: "Annual Day cultural program reel",
    title: "Annual Day Cultural Program",
  },
  {
    id: 12,
    category: "Activities",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1576267423048-15c0040fec78?w=900&h=700&fit=crop",
    alt: "Students rehearsing a dance performance",
  },
  {
    id: 13,
    category: "Campus",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&h=900&fit=crop",
    alt: "View of the school garden and grounds",
  },
  {
    id: 14,
    category: "Sports",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1526676537331-7747bf8278fc?w=700&h=700&fit=crop",
    alt: "Students at the finish line on sports day",
  },
  {
    id: 15,
    category: "Events",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=700&h=700&fit=crop",
    alt: "Prize distribution ceremony on stage",
  },
  {
    id: 16,
    category: "Activities",
    type: "video",
    image:
      "https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=900&h=900&fit=crop",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    alt: "Co-curricular workshop showcase reel",
    title: "Co-Curricular Workshop Showcase",
  },
  {
    id: 17,
    category: "Campus",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=900&h=700&fit=crop",
    alt: "School assembly hall",
  },
  {
    id: 18,
    category: "Sports",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=700&h=900&fit=crop",
    alt: "Students practicing on the sports field",
  },
  {
    id: 19,
    category: "Events",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&h=900&fit=crop",
    alt: "Audience watching the annual day performance",
  },
  {
    id: 20,
    category: "Activities",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1576267423048-15c0040fec78?w=700&h=900&fit=crop",
    alt: "Students at the craft fair",
  },
];

export default gallery;
