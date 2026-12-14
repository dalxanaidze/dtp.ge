// პროდუქტების სია. ახალი ნაწილის დასამატებლად დააკოპირე ერთი ბლოკი და შეცვალე.
// price: ფასი ლარში (null = "ფასი მოთხოვნით")
// stock: "in" = მარაგშია, "way" = გზაშია, "order" = შეკვეთით
// quality: "original" ან "analog"
// image: ფოტოს მისამართი, მაგ. "assets/img/headlight-left.jpg" (ცარიელი = ფოტოს ადგილი)
window.PRODUCTS = [
  { id: "hl-matrix-left", name: "წინა ფარი Matrix LED, მარცხენა", oe: "1514952-10-E", models: ["Model 3", "Model Y"], years: "2021-დან",
    category: "lights", quality: "analog", stock: "order", price: 425, image: "assets/img/headlight.jpg" },
  { id: "hl-matrix-right", name: "წინა ფარი Matrix LED, მარჯვენა", oe: "1514953-10-E", models: ["Model 3", "Model Y"], years: "2021-დან",
    category: "lights", quality: "analog", stock: "order", price: 425, image: "assets/img/headlight.jpg" },
  { id: "tail-left", name: "უკანა ფარი (ძარაზე), მარცხენა", oe: "1077397-00-H", models: ["Model 3"], years: "2018, US ვერსია",
    category: "lights", quality: "analog", stock: "order", price: 189, image: "" },
  { id: "tail-right", name: "უკანა ფარი (ძარაზე), მარჯვენა", oe: "1077398-00-C", models: ["Model 3"], years: "2018, US ვერსია",
    category: "lights", quality: "analog", stock: "order", price: 189, image: "" },
  { id: "mirror-glass-left", name: "სარკის მინა გათბობით, მარცხენა", oe: "1130653-00-A-X", models: ["Model 3"], years: "2018–2021",
    category: "mirrors", quality: "original", stock: "order", price: 199, image: "assets/img/mirror-glass.jpg" },
  { id: "mirror-glass-right", name: "სარკის მინა გათბობით, მარჯვენა", oe: "1130654-00-A-X", models: ["Model 3"], years: "2018–2021",
    category: "mirrors", quality: "original", stock: "order", price: 199, image: "assets/img/mirror-glass.jpg" },
  { id: "mirror-cover-left", name: "სარკის ქვედა საფარი, მარცხენა", oe: "1092290-01-D", models: ["Model 3"], years: "2018–2021",
    category: "mirrors", quality: "analog", stock: "order", price: 55, image: "assets/img/mirror-cover.jpg" },
  { id: "mirror-cover-right", name: "სარკის ქვედა საფარი, მარჯვენა", oe: "1092292-01-D", models: ["Model 3"], years: "2018–2021",
    category: "mirrors", quality: "analog", stock: "order", price: 55, image: "assets/img/mirror-cover.jpg" },
  { id: "door-handle-left", name: "კარის სახელური, მარცხენა", oe: "1528114-00-D-X", models: ["Model 3", "Model Y"], years: "2021-დან",
    category: "body", quality: "original", stock: "order", price: 139, image: "assets/img/handle.jpg" },
  { id: "door-handle-right", name: "კარის სახელური, მარჯვენა", oe: "1528115-00-D-X", models: ["Model 3", "Model Y"], years: "2021-დან",
    category: "body", quality: "original", stock: "order", price: 139, image: "assets/img/handle.jpg" },
  { id: "cabin-filter", name: "სალონის ფილტრი", oe: "1107683-00-A", models: ["Model 3", "Model Y"], years: "ყველა წელი",
    category: "interior", quality: "analog", stock: "order", price: 45, image: "assets/img/filter.jpg" },
  { id: "upper-arm-bushing", name: "წინა ზედა ბერკეტის მილისა (კაკუნის წინააღმდეგ)", oe: "1044324-00-G-X", models: ["Model 3"], years: "2021–2022",
    category: "chassis", quality: "original", stock: "order", price: 59, image: "" },
  { id: "door-seal-left", name: "წინა კარის რეზინა, მარცხენა", oe: "1497673-00-B", models: ["Model Y"], years: "2021-დან",
    category: "body", quality: "analog", stock: "order", price: 74, image: "assets/img/seal.jpg" },
  { id: "door-seal-right", name: "წინა კარის რეზინა, მარჯვენა", oe: "1497674-00-B", models: ["Model Y"], years: "2021-დან",
    category: "body", quality: "analog", stock: "order", price: 74, image: "assets/img/seal.jpg" },
  { id: "lower-arm", name: "წინა ქვედა ბერკეტი (სწორი)", oe: "1044341-00-E-X", models: ["Model 3"], years: "2018–2021",
    category: "chassis", quality: "original", stock: "order", price: 359, image: "assets/img/arm.jpg" },
  { id: "lower-arm-banana-left", name: "წინა ქვედა ბერკეტი („ბანანი“), მარცხენა", oe: "1044351-00-C-X", models: ["Model 3"], years: "2018–2021",
    category: "chassis", quality: "original", stock: "order", price: 359, image: "" },
  { id: "lower-arm-banana-right", name: "წინა ქვედა ბერკეტი („ბანანი“), მარჯვენა", oe: "1044356-00-C-X", models: ["Model 3"], years: "2018–2021",
    category: "chassis", quality: "original", stock: "order", price: 359, image: "" },
  { id: "charge-door-eu", name: "დამტენი პორტის ხუფი ძრავით, კომპლექტი (EU)", oe: "1505514-00-D-X", models: ["Model 3"], years: "2018–2021",
    category: "electrical", quality: "original", stock: "order", price: 245, image: "" },
  { id: "side-camera-left", name: "გვერდითა კამერა (ფრთაზე), მარცხენა", oe: "1125106-77-E-X", models: ["Model 3", "Model Y"], years: "2021-დან",
    category: "electrical", quality: "original", stock: "order", price: 345, image: "assets/img/camera.jpg" },
  { id: "side-camera-right", name: "გვერდითა კამერა (ფრთაზე), მარჯვენა", oe: "1125107-77-E-X", models: ["Model 3", "Model Y"], years: "2021-დან",
    category: "electrical", quality: "original", stock: "order", price: 345, image: "assets/img/camera.jpg" },
  { id: "park-sensor-3-center", name: "პარკინგის სენსორი, ცენტრალური", oe: "1127503-12-C-X", models: ["Model 3"], years: "2018–2021",
    category: "electrical", quality: "original", stock: "order", price: 46, image: "assets/img/sensor3.jpg" },
  { id: "park-sensor-3-corner", name: "პარკინგის სენსორი, კუთხის", oe: "1127502-12-C-X", models: ["Model 3"], years: "2018–2021",
    category: "electrical", quality: "original", stock: "order", price: 46, image: "assets/img/sensor3.jpg" },
  { id: "park-sensor-y-center", name: "პარკინგის სენსორი, ცენტრალური", oe: "2525002-01-D-X", models: ["Model Y"], years: "2021-დან",
    category: "electrical", quality: "original", stock: "order", price: 46, image: "" },
  { id: "park-sensor-y-side", name: "პარკინგის სენსორი, გვერდითი", oe: "2525001-01-D-X", models: ["Model Y"], years: "2021-დან",
    category: "electrical", quality: "original", stock: "order", price: 46, image: "" },
  { id: "stab-link-3-left", name: "სტაბილიზატორის სტოიკა, წინა, მარცხენა", oe: "1044391-00-D-X", models: ["Model 3"], years: "2018–2021",
    category: "chassis", quality: "original", stock: "order", price: 79, image: "assets/img/link.jpg" },
  { id: "stab-link-3-right", name: "სტაბილიზატორის სტოიკა, წინა, მარჯვენა", oe: "1044396-00-D-X", models: ["Model 3"], years: "2018–2021",
    category: "chassis", quality: "original", stock: "order", price: 79, image: "assets/img/link.jpg" },
  { id: "stab-link-y-left", name: "სტაბილიზატორის სტოიკა, წინა, მარცხენა", oe: "1188391-00-B-X", models: ["Model Y"], years: "2021-დან",
    category: "chassis", quality: "original", stock: "order", price: 79, image: "assets/img/link.jpg" },
  { id: "stab-link-y-right", name: "სტაბილიზატორის სტოიკა, წინა, მარჯვენა", oe: "1188396-00-B-X", models: ["Model Y"], years: "2021-დან",
    category: "chassis", quality: "original", stock: "order", price: 79, image: "assets/img/link.jpg" },
  { id: "rear-arms-kit", name: "უკანა ბერკეტების კომპლექტი (4 ც., ერთი მხარე)", oe: "1044441 / 1044427 / 1044423 / 1044431", models: ["Model 3", "Model Y"], years: "2018-დან",
    category: "chassis", quality: "original", stock: "order", price: 175, image: "assets/img/reararm.jpg" },
  { id: "rear-camera", name: "უკანა კამერა (საბარგულზე)", oe: "1095949-00-E", models: ["Model 3", "Model Y"], years: "2018-დან",
    category: "electrical", quality: "analog", stock: "order", price: 319, image: "assets/img/rearcam.jpg" }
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
