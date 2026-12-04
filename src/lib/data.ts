export const company = {
  name: "Дөлгөөн Далай Аялал",
  tagline: "Journey Beyond Horizons",
  description: "Гадаад болон дотоод аялал жуулчлал",
  phone: "9912 3351",
  phoneHref: "tel:+97699123351",
  phone2: "7211 4283",
  phone2Href: "tel:+97672114283",
  phone3: "8686 3186",
  phone3Href: "tel:+97686863186",
  email: "dulguundalaitourcompany@gmail.com",
  address: "Баянзүрх дүүрэг, УБ Тауэр Плас, 10 давхар, 1009 тоот",
  facebook: "https://www.facebook.com/dulguundalaiaylal.mn",
  instagram: "https://www.instagram.com/dulguundalaiaylal/",
};

export const destinations = [
  { slug: "gobi", name: "Говь", country: "Монгол", image: "/images/dest-gobi.jpg", tours: 4 },
  { slug: "terelj", name: "Тэрэлж", country: "Монгол", image: "/images/dest-terelj.jpg", tours: 7 },
  { slug: "khuvsgul", name: "Хөвсгөл", country: "Монгол", image: "/images/dest-khuvsgul.jpg", tours: 3 },
  { slug: "orkhon", name: "Орхон", country: "Монгол", image: "/images/dest-orkhon.jpg", tours: 2 },
  { slug: "western", name: "Баруун Монгол", country: "Монгол", image: "/images/dest-western.jpg", tours: 1 },
  { slug: "northern", name: "Хойд Монгол", country: "Монгол", image: "/images/dest-northern.jpg", tours: 2 },
];

export type Tour = {
  slug: string;
  title: string;
  destination: string;
  duration: string;
  price: string;
  image: string;
  badge?: string;
};

export const tours: Tour[] = [
  {
    slug: "terelj-day",
    title: "Тэрэлж аялал",
    destination: "Тэрэлж",
    duration: "1 өдөр",
    price: "Үнэ лавлах",
    image: "/images/tour-terelj.jpg",
  },
  {
    slug: "terelj-hustai",
    title: "Тэрэлж & Хустай",
    destination: "Төв",
    duration: "4 өдөр",
    price: "Үнэ лавлах",
    image: "/images/tour-hustai.jpg",
  },
  {
    slug: "winter-central",
    title: "Өвлийн төв Монгол",
    destination: "Төв",
    duration: "6 өдөр",
    price: "Үнэ лавлах",
    image: "/images/tour-winter.jpg",
  },
  {
    slug: "gobi-terelj",
    title: "Говь & Тэрэлж",
    destination: "Говь & Төв",
    duration: "7 өдөр",
    price: "Үнэ лавлах",
    image: "/images/tour-gobi.jpg",
  },
  {
    slug: "eagle-festival",
    title: "Бүргэдийн баяр",
    destination: "Баруун & Төв",
    duration: "8 өдөр",
    price: "Үнэ лавлах",
    image: "/images/tour-eagle.jpg",
    badge: "Онцлох",
  },
  {
    slug: "full-adventure",
    title: "Бүрэн адал явдал",
    destination: "Говь, Төв, Хойд",
    duration: "13 өдөр",
    price: "Үнэ лавлах",
    image: "/images/tour-adventure.jpg",
  },
  {
    slug: "issykkul-wellness",
    title: "Иссык-Куль сувилал",
    destination: "Дундад Ази",
    duration: "15 өдөр",
    price: "Үнэ лавлах",
    image: "/images/tour-issykkul.jpg",
    badge: "Шинэ",
  },
  {
    slug: "uzbekistan-kazakhstan",
    title: "Узбекистан & Казахстан",
    destination: "Дундад Ази",
    duration: "8 өдөр",
    price: "5,489,000₮",
    image: "/images/story-uzbekistan.jpg",
    badge: "Онцлох",
  },
];

export const faqs = [
  { q: "Аяллаа хэрхэн захиалах вэ?", a: "Холбоо барих хэсгийн захиалгын формоор эсвэл утсаар бидэнтэй холбогдоно уу." },
  { q: "Аяллын үнэд юу багтдаг вэ?", a: "Аяллын төрлөөс хамаарна. Нислэг, буудал, хоол, хөтөч, тээвэр зэргийг багц бүрийн тайлбарт тусгана." },
  { q: "Визний үйлчилгээ үзүүлдэг үү?", a: "Тийм. Гадаад аяллын визний зөвлөгөө, бичиг баримтын бүрдүүлэлтэд дэмжлэг үзүүлнэ." },
  { q: "Аяллын төлбөрийг хэрхэн төлөх вэ?", a: "Банкны шилжүүлэг болон бусад тохирсон сувгаар төлөх боломжтой." },
  { q: "Захиалгаа өөрчлөх боломжтой юу?", a: "Аялал эхлэхээс өмнө бидэнтэй холбогдож, боломжит хувилбарыг хамтдаа сонгоно уу." },
];

export type Story = {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  href: string;
};

export const stories: Story[] = [
  {
    slug: "issykkul",
    tag: "Дундад Ази",
    title: "Иссык-Куль сувилал",
    excerpt:
      "Аялал + сувилал + амралт + шоппинг. Иссык-Күл нуурын эрэгт 14 шөнө 15 өдөр амран, эрүүлжинэ.",
    image: "/images/story-issykkul.jpg",
    href: "https://www.instagram.com/happytripmongolia/",
  },
  {
    slug: "uzbekistan",
    tag: "Дундад Ази",
    title: "Узбекистан & Казахстан",
    excerpt:
      "Самарканд, Бухара, Алматы — Торгоны замын түүх, архитектур, соёлын 8 өдрийн аялал.",
    image: "/images/story-uzbekistan.jpg",
    href: "https://www.instagram.com/happytripmongolia/",
  },
  {
    slug: "travelers",
    tag: "Дөлгөөн Далай",
    title: "Аялагчдын дурсамж",
    excerpt:
      "Манай аялагчид Улаанбаатараас хөөрч, шинэ газар, шинэ найз, мартагдашгүй дурсамж бүтээсэн түүхүүд.",
    image: "/images/story-travelers.jpg",
    href: "https://www.instagram.com/happytripmongolia/",
  },
];
