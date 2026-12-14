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
    models: ["Model 3", "Model Y"],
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
    models: ["Model 3", "Model Y"],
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
  },
  {
    id: "charge-door-eu",
    name: "დამტენი პორტის ხუფი, კომპლექტი (EU)",
    oe: "1505514-00-D-X",
    models: ["Model 3"],
    years: "2018–2021",
    category: "electrical",
    quality: "original",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "charge-port-eu",
    name: "დამტენი პორტი (EU)",
    oe: "1490374-30-C-X",
    models: ["Model 3"],
    years: "2018–2021",
    category: "electrical",
    quality: "original",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "door-handle-left",
    name: "კარის სახელური, მარცხენა",
    oe: "1528114-00-D-X",
    models: ["Model 3", "Model Y"],
    years: "2021-დან",
    category: "body",
    quality: "original",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "door-handle-right",
    name: "კარის სახელური, მარჯვენა",
    oe: "1528115-00-D-X",
    models: ["Model 3", "Model Y"],
    years: "2021-დან",
    category: "body",
    quality: "original",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "window-switch",
    name: "შუშის ამწევის ღილაკი",
    oe: "1081037-01-E",
    models: ["Model 3"],
    years: "2021-დან",
    category: "interior",
    quality: "original",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "window-reg-left",
    name: "შუშის ამწევი მექანიზმი, მარცხენა",
    oe: "1096620-98-L",
    models: ["Model 3"],
    years: "2018–2021",
    category: "body",
    quality: "analog",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "window-reg-right",
    name: "შუშის ამწევი მექანიზმი, მარჯვენა",
    oe: "1096621-98-L",
    models: ["Model 3"],
    years: "2018–2021",
    category: "body",
    quality: "analog",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "wipers",
    name: "საწმენდი ჯაგრისები, წყვილი",
    oe: "1490247-00-A / 1490250-00-A",
    models: ["Model Y"],
    years: "2021-დან",
    category: "accessories",
    quality: "original",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "deflectors",
    name: "წვიმის დამცავები შუშებზე (ვეტროვიკები), 4 ც.",
    oe: "",
    models: ["Model 3", "Model Y"],
    years: "ყველა წელი",
    category: "accessories",
    quality: "analog",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "cabin-filter",
    name: "სალონის ფილტრი",
    oe: "1107683-00-A",
    models: ["Model 3", "Model Y"],
    years: "ყველა წელი",
    category: "interior",
    quality: "analog",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "upper-arm-bushing",
    name: "წინა ზედა ბერკეტის მილისა (კაკუნის წინააღმდეგ)",
    oe: "1044324-00-G-X",
    models: ["Model 3"],
    years: "2021–2022",
    category: "chassis",
    quality: "original",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "hub-bearing-awd",
    name: "მორგვის საკისარი, AWD",
    oe: "1044121-00-E",
    models: ["Model 3", "Model Y"],
    years: "2018-დან",
    category: "chassis",
    quality: "analog",
    stock: "order",
    price: null,
    image: ""
  },
  {
    id: "trunk-seal",
    name: "საბარგულის რეზინა (წყლის შესვლის წინააღმდეგ)",
    oe: "1090492-00-B",
    models: ["Model 3"],
    years: "2018–2022",
    category: "body",
    quality: "original",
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
  { id: "electrical", name: "ელექტრონიკა" },
  { id: "accessories", name: "აქსესუარები" }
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
