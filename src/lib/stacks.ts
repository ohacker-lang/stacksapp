const mods = import.meta.glob<{ default: { url: string } }>("../assets/cutouts/*.asset.json", { eager: true });
export type CutName = "ace-cards" | "alo-claw-clip" | "beaded-vanity" | "beetle" | "broken-bottle" | "cap-ny" | "ceramic-diffuser" | "coke-cap" | "cold-culture-hoodie" | "confetti-mirror" | "converse-patch" | "converse" | "denim-shorts" | "denim-skirt" | "dice" | "diet-coke" | "diptyque-candle" | "disco-ball" | "dollar" | "error-windows" | "essentials-hoodie" | "eye-patches" | "flare-jeans" | "football" | "gingham-case" | "gingham-outfit" | "grey-sweatpants" | "guitar" | "ipad-keyboard" | "jelly-sandals" | "lemon" | "lighter" | "lost-patch" | "mason-pearson-brush" | "merit-blush" | "mesh-cami" | "miu-miu-wallet" | "museum-sticker" | "offshoulder-knit" | "one-way" | "oval-sunglasses" | "pajama-set" | "perfume" | "pink-cybershot" | "polo-zip-hoodie" | "poppy-cami" | "pull-tab" | "rhode-pouch" | "saie-bottle" | "skateboard" | "sneakers" | "socks" | "spray-can" | "sprite" | "star-keychain" | "stop-sign" | "stripe-boxers" | "stripe-tank" | "surfs-up-tee" | "sushi" | "sweater" | "sweatshirt" | "tortoise-lipstick" | "weird-street" | "wet-floor" | "wide-jeans" | "zebra-clutch";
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
import juneAvatar from "@/assets/avatar-june.webp.asset.json";
import theoAvatar from "@/assets/avatar-theo.webp.asset.json";
import mayaAvatar from "@/assets/avatar-maya.webp.asset.json";
import rioAvatar from "@/assets/avatar-rio.webp.asset.json";
import sanaAvatar from "@/assets/avatar-sana.webp.asset.json";

export type Profile = { name: string; handle: string; color: string; avatar?: string };
export type Item = { name: string; brand: string; shop: string; img: string };
export type Stack = { slug: string; title: string; owner: Profile; updated: string; saves: string; items: Item[] };

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j]!, a[i]!]; }
  return a;
}

const i = (name: string, brand: string, shop: string, img: string): Item => ({ name, brand, shop, img });
export const PROFILES = {
  aliva: { name: "Aliva Yakatori", handle: "aliva", color: "var(--pop-pink)", avatar: avatar.url },
  june: { name: "June Okafor", handle: "junebug", color: "var(--pop-tangerine)", avatar: juneAvatar.url },
  theo: { name: "Theo Marchetti", handle: "theo.m", color: "var(--pop-electric)", avatar: theoAvatar.url },
  maya: { name: "Maya Lindqvist", handle: "mayalind", color: "var(--pop-lime)", avatar: mayaAvatar.url },
  rio: { name: "Rio Castellanos", handle: "riocast", color: "var(--pop-forest)", avatar: rioAvatar.url },
  sana: { name: "Sana Whitfield", handle: "sanaw", color: "var(--pop-yellow)", avatar: sanaAvatar.url },
} satisfies Record<string, Profile>;
const P = PROFILES;

export const STACKS: Stack[] = [
  { slug: "beanies", title: "Beanies", owner: P.aliva, updated: "Sunday, September 27", saves: "2.4k", items: [
    i("Burgundy Script Beanie", "Online Ceramics", "AFewVibe", bird.url), i("Stripe Skullcap", "Brain Dead", "AFewVibe", green.url),
    i("R.Vintage 1990 Beanie", "R.Vintage", "AFewVibe", rust.url), i("Stüssy Skullcap", "Stüssy", "AFewVibe", blue.url),
    i("Mountain Beanie", "Kapital", "AFewVibe", lilac.url), i("Wave Beanie", "Online Ceramics", "AFewVibe", coral.url),
  ]},
  { slug: "in-my-bag", title: "In My Bag", owner: P.june, updated: "Thursday, November 19", saves: "8.1k", items: [
    i("Pink Cyber-shot", "Sony", "eBay", cut["pink-cybershot"]), i("Puffer Pouch", "Rhode", "Rhode", cut["rhode-pouch"]),
    i("Lip Tint", "Guerlain", "Sephora", cut["tortoise-lipstick"]), i("Claw Clip", "Alo", "Alo", cut["alo-claw-clip"]),
    i("Star Keyring", "Etsy", "Etsy", cut["star-keychain"]), i("Croc Wallet", "Miu Miu", "SSENSE", cut["miu-miu-wallet"]),
  ]},
  { slug: "soft-girl-denim", title: "Denim Era", owner: P.maya, updated: "Saturday, October 3", saves: "5.6k", items: [
    i("Low Rise Flares", "Abercrombie", "Depop", cut["flare-jeans"]), i("Wide Leg Jeans", "Agolde", "Revolve", cut["wide-jeans"]),
    i("Jorts", "Diesel", "Diesel", cut["denim-shorts"]), i("Mini Skirt", "Agolde", "Nordstrom", cut["denim-skirt"]),
    i("Stripe Tank", "Reformation", "Reformation", cut["stripe-tank"]), i("Mesh Cami", "Paloma Wool", "SSENSE", cut["mesh-cami"]),
  ]},
  { slug: "vanity", title: "Vanity", owner: P.sana, updated: "Monday, November 30", saves: "3.2k", items: [
    i("Damascena Candle", "Diptyque", "Diptyque", cut["diptyque-candle"]), i("Bristle Brush", "Mason Pearson", "Net-a-Porter", cut["mason-pearson-brush"]),
    i("Flush Balm", "Merit", "Merit", cut["merit-blush"]), i("Ceramic Diffuser", "Vitruvi", "Vitruvi", cut["ceramic-diffuser"]),
    i("Confetti Mirror", "Machete", "Machete", cut["confetti-mirror"]), i("Beaded Vanity Case", "Anya Hindmarch", "Farfetch", cut["beaded-vanity"]),
  ]},
  { slug: "weird-finds", title: "Weird Finds", owner: P.rio, updated: "Friday, November 6", saves: "1.9k", items: [
    i("Heart Skateboard", "Custom", "Etsy", cut["skateboard"]), i("Disco Ball", "Vintage", "eBay", cut["disco-ball"]),
    i("Jewel Beetle", "Nature", "Museum Shop", cut["beetle"]), i("Wet Floor Sign", "Rubbermaid", "Amazon", cut["wet-floor"]),
    i("Green Lighter", "Clipper", "Corner Store", cut["lighter"]), i("Stop Sign", "Street Art", "Depop", cut["stop-sign"]),
  ]},
  { slug: "cozy-season", title: "Cozy Season", owner: P.maya, updated: "Wednesday, December 2", saves: "4.4k", items: [
    i("Essentials Hoodie", "Fear of God", "SSENSE", cut["essentials-hoodie"]), i("Off-Shoulder Knit", "H&M", "H&M", cut["offshoulder-knit"]),
    i("Wide Sweatpants", "Skims", "Skims", cut["grey-sweatpants"]), i("Pajama Set", "Eberjey", "Eberjey", cut["pajama-set"]),
    i("Zip Hoodie", "Polo Ralph Lauren", "Ralph Lauren", cut["polo-zip-hoodie"]), i("Stripe Boxers", "Vintage", "Depop", cut["stripe-boxers"]),
  ]},
  { slug: "fit-check", title: "Fit Check", owner: P.theo, updated: "Monday, October 12", saves: "6.7k", items: [
    i("Russell Athletic Crew", "Russell", "Depop", cut["sweatshirt"]), i("Chuck Taylor Low", "Converse", "Converse", cut["converse"]),
    i("Mexico 66", "Onitsuka Tiger", "Onitsuka", cut["sneakers"]), i("Ribbed Socks", "Uniqlo", "Uniqlo", cut["socks"]),
    i("Surf's Up Tee", "Paul Frank", "eBay", cut["surfs-up-tee"]), i("Cold Culture Hoodie", "Cold Culture", "Cold Culture", cut["cold-culture-hoodie"]),
  ]},
  { slug: "summer-list", title: "Summer List", owner: P.june, updated: "Tuesday, December 1", saves: "3.8k", items: [
    i("Jelly Thongs", "Farm Rio", "Farm Rio", cut["jelly-sandals"]), i("Oval Sunglasses", "Le Specs", "Revolve", cut["oval-sunglasses"]),
    i("Zebra Clutch", "Khaite", "Net-a-Porter", cut["zebra-clutch"]), i("Gingham Case", "Wildflower", "Wildflower", cut["gingham-case"]),
    i("Poppy Cami", "Miaou", "Miaou", cut["poppy-cami"]), i("Water Bottle", "Saie", "Saie", cut["saie-bottle"]),
  ]},
  { slug: "navy-basics", title: "Navy Basics", owner: P.theo, updated: "Tuesday, December 1", saves: "2.1k", items: [
    i("V-Neck Knit", "Junya Watanabe", "Grailed", cut["sweater"]), i("Yankees Cap", "'47", "Lids", cut["cap-ny"]),
    i("Tobacco Oud", "Tom Ford", "Sephora", cut["perfume"]), i("Strike Ball", "Nike", "Nike", cut["football"]),
  ]},
];

export const TRENDING: { item: Item; stack: Stack }[] = [
  [1, 0], [2, 0], [3, 0], [5, 0], [7, 1], [6, 2], [1, 3], [2, 4],
].map(([s, k]) => ({ stack: STACKS[s!]!, item: STACKS[s!]!.items[k!]! }));
