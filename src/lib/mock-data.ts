export interface Component {
  id: string;
  name: string;
  creator: string;
  avatar: string;
  previewUrl: string;
  likes: number;
  remixes: number;
  tags: string[];
  dataAiHint: string;
}

export const communityComponents: Component[] = [
  {
    id: "comp_1",
    name: "Glassmorphism Login Card",
    creator: "Elena",
    avatar: "https://i.pravatar.cc/150?u=elena",
    previewUrl: "https://picsum.photos/600/400",
    dataAiHint: "login form",
    likes: 1204,
    remixes: 45,
    tags: ["Form", "Card", "Auth"],
  },
  {
    id: "comp_2",
    name: "Synthwave Music Player",
    creator: "Jaxon",
    avatar: "https://i.pravatar.cc/150?u=jaxon",
    previewUrl: "https://picsum.photos/600/400",
    dataAiHint: "music player",
    likes: 876,
    remixes: 22,
    tags: ["Card", "Media", "Player"],
  },
  {
    id: "comp_3",
    name: "Neobrutalist Profile Card",
    creator: "Aya",
    avatar: "https://i.pravatar.cc/150?u=aya",
    previewUrl: "https://picsum.photos/600/400",
    dataAiHint: "profile card",
    likes: 2310,
    remixes: 102,
    tags: ["Card", "Profile"],
  },
  {
    id: "comp_4",
    name: "Minimalist Pricing Table",
    creator: "Liam",
    avatar: "https://i.pravatar.cc/150?u=liam",
    previewUrl: "https://picsum.photos/600/400",
    dataAiHint: "pricing table",
    likes: 950,
    remixes: 30,
    tags: ["Table", "Pricing", "Card"],
  },
  {
    id: "comp_5",
    name: "Interactive Product Carousel",
    creator: "Chloe",
    avatar: "https://i.pravatar.cc/150?u=chloe",
    previewUrl: "https://picsum.photos/600/400",
    dataAiHint: "product carousel",
    likes: 1500,
    remixes: 68,
    tags: ["Carousel", "Gallery", "E-commerce"],
  },
  {
    id: "comp_6",
    name: "Simple Dark Navbar",
    creator: "Marcus",
    avatar: "https://i.pravatar.cc/150?u=marcus",
    previewUrl: "https://picsum.photos/600/400",
    dataAiHint: "dark navbar",
    likes: 720,
    remixes: 15,
    tags: ["Navbar", "Navigation"],
  },
];
