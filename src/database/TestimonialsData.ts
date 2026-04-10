export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Nailah Farah Fadhilah",
    role: "Member group of New Orbit",
    avatar: "/images/mascot-icons/Char-1.webp",
    quote: "Aku sangat senang, seru banget bisa kenal sama kakak-kakak di Skyshare Academy dan dapet mentor yang alhamdulillah cocok dan bisa main bareng teman-teman sefrekuensi, nambah ilmu, dan buat aku tetap menjaga apa yang harus jaga.",
    rating: 5,
  },
  {
    id: 2,
    name: "Bunda Annisa Rahmawati",
    role: "Istri Dubes Venezuela · Orang tua Ananda Mecca",
    avatar: "/images/mascot-icons/Char-2.webp",
    quote: "Percaya banget deh pokoknya sama Skyshare Academy. Percaya diri anak kami jadi bertambah didukung dengan lingkungan pertemanannya yang sholih membuat kami tenang. Orang tuanya juga kompak mendukung untuk perkembangan kebaikan anaknya.",
    rating: 5,
  },
  {
    id: 3,
    name: "Muhammad Naufal Laksita",
    role: "Member group of Legacy",
    avatar: "/images/mascot-icons/Char-3.webp",
    quote: "Setelah mengikuti Skyshare Academy yg terutama program Talent Academy saya merasa memiliki teman yang satu frekuensi. Teman-teman di group bukan hanya menjadi partner untuk saling berbagi cerita namun juga sebagai penjaga keimanan serta kesadaran saya sebagai manusia.",
    rating: 5,
  },
  {
    id: 4,
    name: "dr. Faturrachman",
    role: "Fakultas Kedokteran Univ. Airlangga",
    avatar: "/images/mascot-icons/Char-1.webp",
    quote: "Selalu dapat banyak pelajaran dan keseruan selama ikut Skyshare Academy. Gak hanya cuma mengaji aja, tapi juga kita bisa sharing dan saling bertukar pendapat serta refreshing bareng. Pokoknya seru!",
    rating: 5,
  },
  {
    id: 5,
    name: "Umar Langit",
    role: "Fakultas Seni Rupa DKV UPI Bandung",
    avatar: "/images/mascot-icons/Char-1.webp",
    quote: "Sampe akhirnya join Skyshare Academy, mulai sadar tuh ternyata gambarku bisa seluas ini jangkauannya... Kukira skill yang kumiliki ini hanya bisa dinikmati diriku sendiri. Setelah join, aku sadar kalau setiap potensi kita itu layak bersinar terang!",
    rating: 5,
  },
];
