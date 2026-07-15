// Reunion & alumni-event highlights for the bento grid on the Alumni page.
// `category` is the batch decade used for filtering.
// type: "image" | "video" — video items show a play badge and open in the
// video modal; `image` on a video item is the poster/thumbnail.

const alumniEvents = [
  {
    id: 1,
    category: "2020s",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1000&h=800&fit=crop",
    alt: "Class of 2023 alumni meetup on campus",
    title: "Class of 2023",
    subtitle: "First-year reunion meetup",
  },
  {
    id: 2,
    category: "2010s",
    type: "video",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1000&h=800&fit=crop",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    alt: "Decade reunion highlights reel for batches 2010-2019",
    title: "Decade Reunion",
    subtitle: "Batches of 2010-2019",
  },
  {
    id: 3,
    category: "2000s",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=1000&fit=crop",
    alt: "Alumni catching up at the homecoming dinner",
    title: "Homecoming Dinner",
    subtitle: "Batches of 2000-2009",
  },
  {
    id: 4,
    category: "Before 2000",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=1000&fit=crop",
    alt: "Founding-era alumni revisiting the old campus block",
    title: "Founders' Circle",
    subtitle: "Batches before 2000",
  },
  {
    id: 5,
    category: "2020s",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=1000&fit=crop",
    alt: "Recent graduates posing at the annual alumni mixer",
    title: "Alumni Mixer 2024",
    subtitle: "Class of 2022 & 2023",
  },
  {
    id: 6,
    category: "2010s",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=1000&fit=crop",
    alt: "Alumni cricket match on the school grounds",
    title: "Alumni Cricket Cup",
    subtitle: "Annual sporting reunion",
  },
  {
    id: 7,
    category: "2000s",
    type: "video",
    image:
      "https://images.unsplash.com/photo-1560523159-4a9692d222f8?w=1000&h=800&fit=crop",
    video:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    alt: "Silver jubilee batch reunion highlights",
    title: "Silver Jubilee Batch",
    subtitle: "20 years since graduation",
  },
  {
    id: 8,
    category: "Before 2000",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?w=1000&h=800&fit=crop",
    alt: "Veteran alumni group photo at the golden jubilee event",
    title: "Golden Jubilee",
    subtitle: "50 years of St. Mary's",
  },
  {
    id: 9,
    category: "2020s",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&h=1000&fit=crop",
    alt: "Recent alumni mentoring current students during career day",
    title: "Alumni Career Day",
    subtitle: "Mentoring the Class of 2026",
  },
  {
    id: 10,
    category: "2010s",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&h=1000&fit=crop",
    alt: "Alumni dinner and cultural evening",
    title: "Cultural Evening",
    subtitle: "Batches of 2010-2019",
  },
  {
    id: 11,
    category: "2000s",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1543269825-b5f9756bcf85?w=1000&h=800&fit=crop",
    alt: "Alumni panel discussion in the school auditorium",
    title: "Alumni Panel Talk",
    subtitle: "Careers & campus life",
  },
  {
    id: 12,
    category: "Before 2000",
    type: "video",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1000&h=800&fit=crop",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    alt: "Founding batch remembering the early years of the school",
    title: "Founding Batch Stories",
    subtitle: "Where it all began",
  },
];

export default alumniEvents;
