export const wedding = {
  bride: "Aisha",
  groom: "Ahmad",
  arabicNames: "عائشة ❋ أحمد",
  date: new Date("2026-12-12T18:00:00"),
  dateLabel: "12 December 2026",
  venue: {
    name: "Burj Al Arsh Palace",
    address: "Crystal Gardens, Dubai",
    maps: "https://maps.google.com/?q=Burj+Al+Arab",
  },
  whatsapp: "+971500000000", // E.164 without spaces for wa.me
  events: [
    { name: "Nikah", date: "12 Dec 2026 · 6:00 PM", desc: "The sacred vow under a sky of lanterns.", icon: "☾" },
    { name: "Mehendi", date: "10 Dec 2026 · 5:00 PM", desc: "An evening of henna, music & laughter.", icon: "✺" },
    { name: "Walima", date: "14 Dec 2026 · 7:00 PM", desc: "A royal feast to celebrate union.", icon: "❋" },
  ],
  story: [
    { title: "First Meeting", year: "2021", text: "A glance across a marble courtyard in Istanbul — the world paused for a heartbeat." },
    { title: "Friendship", year: "2022", text: "Letters, long calls and shared dreams wove an invisible thread between two souls." },
    { title: "Engagement", year: "2024", text: "Under a canopy of jasmine, promises bloomed beneath a crescent moon." },
    { title: "The Wedding", year: "2026", text: "Two paths converge into one — a journey written in the stars." },
  ],
  family: [
    { side: "Bride's Family", names: ["Mr. & Mrs. Yusuf Khan"], note: "Parents of the Bride" },
    { side: "Groom's Family", names: ["Mr. & Mrs. Ibrahim Malik"], note: "Parents of the Groom" },
  ],
};

export const waLink = (text: string) =>
  `https://wa.me/${wedding.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(text)}`;
