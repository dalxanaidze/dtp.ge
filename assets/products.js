// პროდუქტების სია. ახალი ნაწილის დასამატებლად დააკოპირე ერთი ბლოკი და შეცვალე.
// price: ფასი ლარში (null = "ფასი მოთხოვნით")
// stock: "in" = მარაგშია, "way" = გზაშია, "order" = შეკვეთით
// quality: "original" ან "analog"
// image: ფოტოს მისამართი, მაგ. "assets/img/headlight-left.jpg" (ცარიელი = ფოტოს ადგილი)
window.PRODUCTS = [
  {
    id: "hl-matrix-left",
    name: "წინა ფარი Matrix LED, მარცხენა",
    oe: "1514952",
    models: ["Model 3", "Model Y"],
    years: "2021–2023",
    category: "lights",
    quality: "original",
    stock: "in",
    price: null,
    image: ""
  },
  {
    id: "hl-matrix-right",
    name: "წინა ფარი Matrix LED, მარჯვენა",
    oe: "1514953",
    models: ["Model 3", "Model Y"],
    years: "2021–2023",
    category: "lights",
    quality: "original",
    stock: "way",
    price: null,
    image: ""
  },
  {
    id: "tail-right-y",
    name: "უკანა ფარი, მარჯვენა",
    oe: "",
    models: ["Model Y"],
    years: "2021–2023",
    category: "lights",
    quality: "analog",
    stock: "in",
    price: null,
    image: ""
  },
  {
    id: "mirror-glass-left",
    name: "სარკის მინა, გათბობით, მარცხენა",
    oe: "",
    models: ["Model 3", "Model Y"],
    years: "2021–2023",
    category: "mirrors",
    quality: "analog",
    stock: "order",
    price: null,
    image: ""
  }
];

window.CATEGORIES = [
  { id: "lights", name: "განათება" },
  { id: "mirrors", name: "სარკეები" },
  { id: "body", name: "ძარა" },
  { id: "chassis", name: "სავალი ნაწილი" },
  { id: "interior", name: "სალონი" },
  { id: "electrical", name: "ელექტრონიკა" }
];

window.MODELS = [
  { id: "Model 3", since: "2017-დან" },
  { id: "Model Y", since: "2020-დან" },
  { id: "Model S", since: "2012-დან" },
  { id: "Model X", since: "2015-დან" }
];

// კონტაქტი — შეცვალე ნამდვილით
window.SHOP = {
  name: "teslaparts.ge",
  whatsapp: "995500000000", // [შესაცვლელი] ნომერი ქვეყნის კოდით, + და სივრცეების გარეშე
  phoneDisplay: "[+995 5XX XX XX XX]",
  hours: "ორშ–შაბ [11:00–19:00]",
  address: "[თბილისი, მისამართი]"
};
