const mods = import.meta.glob<{ default: { url: string } }>("../assets/cutouts/*.asset.json", { eager: true });
export type CutName = "ace-cards" | "beetle" | "broken-bottle" | "cap-ny" | "coke-cap" | "converse-patch" | "converse" | "dice" | "diet-coke" | "disco-ball" | "dollar" | "error-windows" | "football" | "guitar" | "lemon" | "lighter" | "lost-patch" | "museum-sticker" | "one-way" | "perfume" | "pull-tab" | "skateboard" | "sneakers" | "socks" | "spray-can" | "sprite" | "stop-sign" | "sushi" | "sweater" | "sweatshirt" | "weird-street" | "wet-floor";
export const cut = {} as Record<CutName, string>;
for (const [k, v] of Object.entries(mods)) cut[k.split("/").pop()!.replace(".png.asset.json", "") as CutName] = v.default.url;
export const cutList: string[] = Object.values(cut);

import rust from "@/assets/beanie-rust-vintage.webp.asset.json";
import blue from "@/assets/beanie-blue-logo.webp.asset.json";
import bird from "@/assets/beanie-burgundy-bird.webp.asset.json";
import green from "@/assets/beanie-green-stripe.webp.asset.json";
import lilac from "@/assets/beanie-lilac-mountain.webp.asset.json";
import coral from "@/assets/beanie-coral-wave.webp.asset.json";
import avatar from "@/assets/alvin-yakatori-avatar.webp.asset.json";

export type Item = { name: string; brand: string; shop: string; img: string };
export type Stack = { slug: string; title: string; owner: string; avatar: string; updated: string; items: Item[] };

const i = (name: string, brand: string, shop: string, img: string): Item => ({ name, brand, shop, img });

export const STACKS: Stack[] = [
  { slug: "beanies", title: "Beanies", owner: "Aliva Yakatori", avatar: avatar.url, updated: "Sunday, September 27", items: [
    i("Burgundy Script Beanie", "Online Ceramics", "AFewVibe", bird.url),
    i("Stripe Skullcap", "Brain Dead", "AFewVibe", green.url),
    i("R.Vintage 1990 Beanie", "R.Vintage", "AFewVibe", rust.url),
    i("Stüssy Skullcap", "Stüssy", "AFewVibe", blue.url),
    i("Mountain Beanie", "Kapital", "AFewVibe", lilac.url),
    i("Wave Beanie", "Online Ceramics", "AFewVibe", coral.url),
  ]},
  { slug: "weird-finds", title: "Weird Finds", owner: "Aliva Yakatori", avatar: avatar.url, updated: "Friday, November 6", items: [
    i("Heart Skateboard", "Custom", "Etsy", cut["skateboard"]), i("Disco Ball", "Vintage", "eBay", cut["disco-ball"]),
    i("Jewel Beetle", "Nature", "Museum Shop", cut["beetle"]), i("Wet Floor Sign", "Rubbermaid", "Amazon", cut["wet-floor"]),
    i("Green Lighter", "Clipper", "Corner Store", cut["lighter"]), i("Stop Sign", "Street Art", "Depop", cut["stop-sign"]),
  ]},
  { slug: "fit-check", title: "Fit Check", owner: "Aliva Yakatori", avatar: avatar.url, updated: "Monday, October 12", items: [
    i("Russell Athletic Crew", "Russell", "Depop", cut["sweatshirt"]), i("Chuck Taylor Low", "Converse", "Converse", cut["converse"]),
    i("Mexico 66", "Onitsuka Tiger", "Onitsuka", cut["sneakers"]), i("Ribbed Socks", "Uniqlo", "Uniqlo", cut["socks"]),
  ]},
  { slug: "navy-basics", title: "Navy Basics", owner: "Aliva Yakatori", avatar: avatar.url, updated: "Tuesday, December 1", items: [
    i("V-Neck Knit", "Junya Watanabe", "Grailed", cut["sweater"]), i("Yankees Cap", "'47", "Lids", cut["cap-ny"]),
    i("Tobacco Oud", "Tom Ford", "Sephora", cut["perfume"]), i("Strike Ball", "Nike", "Nike", cut["football"]),
  ]},
];
