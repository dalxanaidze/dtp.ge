// პროდუქტების სია. ახალი ნაწილის დასამატებლად დააკოპირე ერთი ბლოკი და შეცვალე.
// price: ფასი ლარში (null = "ფასი მოთხოვნით")
// stock: "in" = მარაგშია, "way" = გზაშია, "order" = შეკვეთით
// quality: "original" ან "analog"
// image: ფოტოს მისამართი, მაგ. "assets/img/headlight-left.jpg" (ცარიელი = ფოტოს ადგილი)
window.PRODUCTS = [
  {
    id: "hl-matrix-left",
    name: "წინა ფარი Matrix LED, მარცხენა",
    oe: "1514952-10-E",
    models: ["Model 3"],
    years: "2021-დან",
    category: "lights",
    quality: "analog",
    stock: "order",
    price: null,
    image: "assets/img/headlight.jpg"
  },
  {
    id: "hl-matrix-right",
    name: "წინა ფარი Matrix LED, მარჯვენა",
    oe: "1514953-10-E",
    models: ["Model 3"],
    years: "2021-დან",
    category: "lights",
    quality: "analog",
    stock: "order",
    price: null,
    image: "assets/img/headlight.jpg"
  },
  {
    id: "tail-left",
    name: "უკანა ფარი (ძარაზე), მარცხენა",
    oe: "1077397-00-H",
    models: ["Model 3"],
    years: "2018, US ვერსია",
    category: "lights",
    quality: "analog",
    stock: "order",
    price: null,
    image: "assets/img/tail-left.jpg"
  },
  {
    id: "tail-right",
    name: "უკანა ფარი (ძარაზე), მარჯვენა",
    oe: "1077398-00-C",
    models: ["Model 3"],
    years: "2018, US ვერსია",
    category: "lights",
    quality: "analog",
    stock: "order",
    price: null,
    image: "assets/img/tail-right.jpg"
  },
  {
    id: "mirror-left",
    name: "გვერდითა სარკე სრულად, შავი, მარცხენა",
    oe: "1592031-00-C",
    models: ["Model 3"],
    years: "2021-დან",
    category: "mirrors",
    quality: "analog",
    stock: "order",
    price: null,
    image: "assets/img/mirror.jpg"
  },
  {
    id: "mirror-right",
    name: "გვერდითა სარკე სრულად, შავი, მარჯვენა",
    oe: "1592032-00-C",
    models: ["Model 3"],
    years: "2021-დან",
    category: "mirrors",
    quality: "analog",
    stock: "order",
    price: null,
    image: "assets/img/mirror.jpg"
  },
  {
    id: "mirror-glass-left",
    name: "სარკის მინა (სრული კომპლექტაცია), მარცხენა",
    oe: "1130653-00-A-X",
    models: ["Model 3"],
    years: "2018–2021",
    category: "mirrors",
    quality: "original",
    stock: "order",
    price: null,
    image: "assets/img/mirror-glass.jpg"
  },
  {
    id: "mirror-glass-right",
    name: "სარკის მინა (სრული კომპლექტაცია), მარჯვენა",
    oe: "1130654-00-A-X",
    models: ["Model 3"],
    years: "2018–2021",
    category: "mirrors",
    quality: "original",
    stock: "order",
    price: null,
    image: "assets/img/mirror-glass.jpg"
  },
  {
    id: "mirror-cover-left",
    name: "სარკის ქვედა საფარი, მარცხენა",
    oe: "1092290-01-D",
    models: ["Model 3"],
    years: "2018–2021",
    category: "mirrors",
    quality: "analog",
    stock: "order",
    price: null,
    image: "assets/img/mirror-cover.jpg"
  },
  {
    id: "mirror-cover-right",
    name: "სარკის ქვედა საფარი, მარჯვენა",
    oe: "1092292-01-D",
    models: ["Model 3"],
    years: "2018–2021",
    category: "mirrors",
    quality: "analog",
    stock: "order",
    price: null,
    image: "assets/img/mirror-cover.jpg"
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
  name: "DTP.ge",
  whatsapp: "995511190847", // ნომერი ქვეყნის კოდით, + და სივრცეების გარეშე
  phoneDisplay: "+995 511 19 08 47",
  hours: "ყოველდღე 09:00–18:00",
  address: "თბილისი, ვარკეთილი · მიწოდება კურიერით"
};
