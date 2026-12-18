import type {
  AppNotification,
  PostComment,
  StoryPost,
} from "@/types/protibad.types";

export const mockPosts: StoryPost[] = [
  {
    id: "1",
    username: "ShahoshiMeye4821",
    avatarInitial: "শ",
    avatarColor: "#D6336C",
    timeAgo: "২ ঘণ্টা আগে",
    location: "মিরপুর, ঢাকা",
    title: "বাসে আজ চুপ থাকি নাই",
    description:
      "প্রতিদিনের মতো আজও বাসে অফিসে যাচ্ছিলাম। একটা লোক বারবার গা ঘেঁষে দাঁড়াচ্ছিল। আগে ভয়ে চুপ করে থাকতাম, আজ জোরে বললাম — ভাই, দূরে দাঁড়ান। পুরা বাসের মানুষ আমার পাশে দাঁড়াইলো, লোকটা লজ্জা পেয়ে নেমে গেল। সেদিন বুঝলাম, আমরা চুপ থাকি বলেই তারা সাহস পায়। একটা কণ্ঠ উঠলেই আরো কণ্ঠ পাশে আসে।",
    supportCount: 128,
    unsupportCount: 2,
    commentCount: 24,
  },
  {
    id: "2",
    username: "NirapodMon77",
    avatarInitial: "ন",
    avatarColor: "#E87AA5",
    timeAgo: "৫ ঘণ্টা আগে",
    location: "উত্তরা, ঢাকা",
    title: "অফিসে প্রতিবাদ করলাম",
    description:
      "সিনিয়র রাতে বারবার message দিতো, কাজের কথা বলে ব্যক্তিগত কথা বলতো। আমি সব screenshot রেখে HR-কে জানাইছি। তদন্তের পর তাকে সতর্ক করা হইছে। এখন মাথা উঁচু করে কাজ করি। প্রমাণ রাখো, ভয় পেয়ো না — দোষ তোমার না।",
    supportCount: 96,
    unsupportCount: 1,
    commentCount: 18,
  },
  {
    id: "3",
    username: "MeghlaAkash042",
    avatarInitial: "ম",
    avatarColor: "#C2255C",
    timeAgo: "গতকাল",
    title: "অনলাইনে ভয় দেখাইছিল, পালাই নাই",
    description:
      "একটা আইডি থেকে খারাপ ছবি পাঠিয়ে টাকা চাইছিল। আমি screenshot রেখে ৯৯৯-এ কল দিলাম, থানায় জিডি করলাম। দুই সপ্তাহ পর পুলিশ তাকে ধরলো। ভয় পেয়ে পালাইলে তারা আরো সাহস পায়। দাঁড়াইলে তারা পালায়।",
    supportCount: 214,
    unsupportCount: 3,
    commentCount: 41,
  },
];

export const mockComments: PostComment[] = [
  {
    id: "c1",
    username: "ShahoshiMeye4821",
    avatarInitial: "শ",
    avatarColor: "#D6336C",
    timeAgo: "১ ঘণ্টা আগে",
    text: "তুমি সাহস করে বলছো বলেই আরেকটা মেয়ে বাঁচলো। আমিও কাল থেকে চুপ থাকবো না।",
    replies: [
      {
        id: "r1",
        username: "NirapodMon77",
        avatarInitial: "ন",
        avatarColor: "#E87AA5",
        timeAgo: "৪০ মিনিট আগে",
        text: "আমরা সবাই পাশে আছি আপু। একা মনে কইরো না।",
      },
      {
        id: "r2",
        username: "PadmaPata519",
        avatarInitial: "প",
        avatarColor: "#F06595",
        timeAgo: "২০ মিনিট আগে",
        text: "ঠিক বলছো। একসাথে বললেই শক্তি বাড়ে।",
      },
    ],
  },
  {
    id: "c2",
    username: "NodirDheu218",
    avatarInitial: "ন",
    avatarColor: "#A61E4D",
    timeAgo: "৩০ মিনিট আগে",
    text: "আমার সাথেও এমন হইছিল। তোমার লেখা পড়ে সাহস পাইলাম, ধন্যবাদ।",
    replies: [
      {
        id: "r3",
        username: "MeghlaAkash042",
        avatarInitial: "ম",
        avatarColor: "#C2255C",
        timeAgo: "১০ মিনিট আগে",
        text: "তুমিও তোমার ঘটনাটা লিখো, অন্যরা সাহস পাবে।",
      },
    ],
  },
];

export const mockNotifications: AppNotification[] = [
  {
    id: "n1",
    username: "শিউলি_রাত_204",
    avatarInitial: "শ",
    avatarColor: "#D6336C",
    text: "তোমার পোস্টে নতুন মন্তব্য এসেছে",
    timeAgo: "১০ মিনিট আগে",
    unread: true,
    group: "today",
  },
  {
    id: "n2",
    username: "মেঘলা_আকাশ_042",
    avatarInitial: "ম",
    avatarColor: "#C2255C",
    text: "কেউ তোমার মন্তব্যের উত্তর দিয়েছে",
    timeAgo: "১ ঘণ্টা আগে",
    unread: true,
    group: "today",
  },
  {
    id: "n3",
    username: "পদ্মপাতা_519",
    avatarInitial: "প",
    avatarColor: "#F06595",
    text: "তোমার পোস্টে সাপোর্ট বেড়েছে — এখন মোট ১২৮টি সাপোর্ট",
    timeAgo: "৩ ঘণ্টা আগে",
    unread: true,
    group: "today",
  },
  {
    id: "n4",
    username: "নদীর_ঢেউ_218",
    avatarInitial: "ন",
    avatarColor: "#A61E4D",
    text: "কেউ তোমার পোস্টে সাপোর্ট দিয়েছে",
    timeAgo: "গতকাল",
    unread: false,
    group: "yesterday",
  },
];

const nameParts = [
  "ShahoshiMeye",
  "NirapodMon",
  "MeghlaAkash",
  "PadmaPata",
  "NodirDheu",
  "ShiuliRaat",
];

export function generateUsername(): string {
  const name = nameParts[Math.floor(Math.random() * nameParts.length)];
  const number = Math.floor(1000 + Math.random() * 9000);
  return `${name}${number}`;
}
