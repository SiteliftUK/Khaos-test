/* ONE place to edit content. Nothing here is invented: empty = section shows a sensible fallback. */
window.KHAOS = {
  name: "Khaos Coffee Shop",
  phone: "07847 449367", phoneHref: "tel:+447847449367",
  address: ["94 Pinhoe Road", "Exeter", "EX4 7HJ"],
  directions: "https://www.google.com/maps/search/?api=1&query=Khaos+Coffee+Shop+94+Pinhoe+Road+Exeter+EX4+7HJ",
  mapEmbed: "https://www.google.com/maps?q=Khaos+Coffee+Shop+94+Pinhoe+Road+Exeter+EX4+7HJ&z=15&output=embed",
  social: {
    instagram: "https://www.instagram.com/khaoscoffeeshop/",
    facebook: "https://www.facebook.com/p/Khaos-Coffee-Shop-Exeter-100084600425328/"
  },
  /* Opening hours: leave null until the owner confirms. Format: [["Monday","8:00–14:00"], ...] */
  hours: [["Monday","10am–3pm"],["Tuesday","10am–3pm"],["Wednesday","10am–3pm"],["Thursday","10am–3pm"],["Friday","10am–3pm"],["Saturday","10am–2pm"],["Sunday","Closed"]],
  hoursNote: "Hours as listed online. Please check Instagram or Facebook before you travel.",
  /* Events: [{date:"Sat 14 Mar", title:"...", text:"..."}] — leave empty until real. */
  events: [],
  /* Gallery: only add genuine, authorised photos. [{src:"images/x.jpg", alt:"...", size:"wide|tall|std"}] */
  gallery: [
    {src:"images/interior.jpg",alt:"Inside Khaos: chalkboards of teas and drinks above a peacock-print wall, with mismatched furniture and a chequered floor",size:"wide"},
    {src:"images/pasties.jpg",alt:"Two golden pasties on a baking tray",size:"tall"},
    {src:"images/soup.jpg",alt:"A bowl of tomato soup with a bread roll",size:"tall"},
    {src:"images/exterior-terrace.jpg",alt:"The Khaos frontage on Pinhoe Road with outdoor seating and a sign for homemade cakes",size:"wide"},
    {src:"images/cakes.jpg",alt:"Homemade chocolate cakes and brownies on a wooden board",size:"wide"},
    {src:"images/muffins.jpg",alt:"Muffins, scones and loaf cake on a wooden board"},
    {src:"images/traybakes.jpg",alt:"A tray of brownies, nut bars and cheesecake slices"},
    {src:"images/exterior-winter.jpg",alt:"The Khaos coffee shop sign and red railings on a snowy day",size:"wide"},
    {src:"images/bowl.jpg",alt:"A colourful chickpea and vegetable salad bowl"},
    {src:"images/toastie.jpg",alt:"A savoury dish topped with grated cheese on a white plate"}
  ],
  /* Menu: no prices until the café confirms. online:true = seen only in an online listing, shown with a “to confirm” tag. */
  menu: [
    { id: "coffee", title: "Coffee", intro: "Italian-roasted coffee, ready for your daily coffee stop.", items: [
      { name: "Iced coffee", desc: "On the café chalkboard." } ] },
    { id: "drinks", title: "Tea & other drinks", intro: "Teas and soft drinks, as shown on the café chalkboard.", items: [
      { name: "Builders tea" }, { name: "Selection of organic herbal teas" }, { name: "Appletiser" }, { name: "Purdey’s" },
      { name: "Orangina" }, { name: "Cawston", desc: "Carton or can." }, { name: "Rhubarb squash" } ] },
    { id: "cakes", title: "Cakes & cheesecake", intro: "A selection of homemade cakes, cheesecake and sweet treats.", items: [
      { name: "Homemade cakes" }, { name: "Cheesecake" }, { name: "Carrot cake", online: true }, { name: "Pastries", online: true } ] },
    { id: "toasties", title: "Toasties", intro: "Toasted favourites, freshly prepared.", items: [ { name: "Sandwiches", online: true } ] },
    { id: "pasties", title: "Pasties", intro: "A selection of pasties.", items: [ { name: "Pasties" } ] },
    { id: "soup", title: "Organic soup", intro: "Organic soup, a warming option.", items: [ { name: "Organic soup" } ] },
    { id: "other", title: "Other food", intro: "More to eat besides. Ask in the café for today’s choices.", items: [
      { name: "Bacon rolls", online: true }, { name: "Sausage rolls", online: true } ] }
  ]
};
