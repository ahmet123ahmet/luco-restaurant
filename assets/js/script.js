'use strict';

const preloader = document.querySelector("[data-preaload]");
window.addEventListener("load", function () {
  preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});

/**
 * FIREBASE INTEGRATION
 */
const firebaseConfig = {
  apiKey: "AIzaSyDdqEazqPS_gPFZsljP3WDm98MWHOPg_w8",
  authDomain: "lucorestaurant-386e4.firebaseapp.com",
  databaseURL: "https://lucorestaurant-386e4-default-rtdb.firebaseio.com",
  projectId: "lucorestaurant-386e4",
  storageBucket: "lucorestaurant-386e4.firebasestorage.app",
  messagingSenderId: "758762803028",
  appId: "1:758762803028:web:99c847f069ccbd601542c1",
  measurementId: "G-B8JZ14880T"
};

// Load Firebase Scripts Dynamically
const loadFirebase = () => {
  return new Promise((resolve) => {
    const scriptApp = document.createElement('script');
    scriptApp.src = "https://www.gstatic.com/firebasejs/9.22.1/firebase-app-compat.js";
    scriptApp.onload = () => {
      const scriptDb = document.createElement('script');
      scriptDb.src = "https://www.gstatic.com/firebasejs/9.22.1/firebase-database-compat.js";
      scriptDb.onload = () => {
        firebase.initializeApp(firebaseConfig);
        resolve(firebase.database());
      };
      document.head.appendChild(scriptDb);
    };
    document.head.appendChild(scriptApp);
  });
};

let dbPromise = loadFirebase();

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");
const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}
addEventOnElements(navTogglers, "click", toggleNavbar);

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");
let lastScrollPos = 0;
const hideHeader = function () {
  const isScrollBottom = lastScrollPos < window.scrollY;
  if (isScrollBottom) { header.classList.add("hide"); }
  else { header.classList.remove("hide"); }
  lastScrollPos = window.scrollY;
}
window.addEventListener("scroll", function () {
  if (window.scrollY >= 50) {
    header.classList.add("active");
    if (backTopBtn) backTopBtn.classList.add("active");
    hideHeader();
  } else {
    header.classList.remove("active");
    if (backTopBtn) backTopBtn.classList.remove("active");
  }
});

const heroSlider = document.querySelector("[data-hero-slider]");
const heroSliderItems = document.querySelectorAll("[data-hero-slider-item]");
const heroSliderPrevBtn = document.querySelector("[data-prev-btn]");
const heroSliderNextBtn = document.querySelector("[data-next-btn]");

let currentSlidePos = 0;
let lastActiveSliderItem = heroSliderItems[0];
const updateSliderPos = function () {
  lastActiveSliderItem.classList.remove("active");
  heroSliderItems[currentSlidePos].classList.add("active");
  lastActiveSliderItem = heroSliderItems[currentSlidePos];
}
const slideNext = function () {
  if (currentSlidePos >= heroSliderItems.length - 1) { currentSlidePos = 0; }
  else { currentSlidePos++; }
  updateSliderPos();
}
if (heroSliderNextBtn) heroSliderNextBtn.addEventListener("click", slideNext);
const slidePrev = function () {
  if (currentSlidePos <= 0) { currentSlidePos = heroSliderItems.length - 1; }
  else { currentSlidePos--; }
  updateSliderPos();
}
if (heroSliderPrevBtn) heroSliderPrevBtn.addEventListener("click", slidePrev);

let autoSlideInterval;
const autoSlide = function () {
  autoSlideInterval = setInterval(function () { slideNext(); }, 7000);
}
if (heroSliderNextBtn && heroSliderPrevBtn) {
  addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseover", function () { clearInterval(autoSlideInterval); });
  addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseout", autoSlide);
}
window.addEventListener("load", autoSlide);

const parallaxItems = document.querySelectorAll("[data-parallax-item]");
let x, y;
window.addEventListener("mousemove", function (event) {
  x = (event.clientX / window.innerWidth * 10) - 5;
  y = (event.clientY / window.innerHeight * 10) - 5;
  x = x - (x * 2);
  y = y - (y * 2);
  for (let i = 0, len = parallaxItems.length; i < len; i++) {
    let px = x * Number(parallaxItems[i].dataset.parallaxSpeed);
    let py = y * Number(parallaxItems[i].dataset.parallaxSpeed);
    parallaxItems[i].style.transform = `translate3d(${px}px, ${py}px, 0px)`;
  }
});


/**
 * LANGUAGE SWITCHER
 */

const langBtn = document.querySelector("[data-lang-btn]");
const langList = document.querySelector("[data-lang-list]");
const langCurrent = document.querySelector("[data-lang-current]");
const langLinks = document.querySelectorAll("[data-lang-link]");

/**
 * RESERVATION WHATSAPP INTEGRATION
 */
const resForm = document.getElementById("res-form");
if (resForm) {
  resForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(resForm);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const person = formData.get("person");
    const date = formData.get("reservation-date");
    const time = formData.get("time"); // Note: there were two 'person' names in HTML, fixing that below
    const message = formData.get("message");

    const whatsappMessage = `Merhaba, Yeni bir rezervasyon talebi var:%0A%0A` +
      `👤 İsim: ${name}%0A` +
      `📞 Telefon: ${phone}%0A` +
      `👥 Kişi Sayısı: ${person}%0A` +
      `📅 Tarih: ${date}%0A` +
      `⏰ Saat: ${time}%0A` +
      `✉️ Mesaj: ${message}`;

    const whatsappUrl = `https://wa.me/905551941326?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
  });
}

const translations = {
  tr: {
    topbar_address: "Hoca Paşa, Ebussuud Cd. No:21, 34112 Fatih/İstanbul",
    topbar_hours: "Her Gün : 10:00 - 01:30",
    // Navbar sidebar
    sidebar_visit: "Bizi Ziyaret Edin",
    sidebar_hours: "Açılış: 10:00 - 01:30",
    sidebar_reservation_label: "Rezervasyon Talebi",
    // Navigation
    nav_home: "Ana Sayfa",
    nav_menu: "Menü",
    nav_about: "Hakkımızda",
    nav_chefs: "Galeri",
    nav_contact: "İletişim",
    // Gallery
    gallery_subtitle: "Fotoğraflarımız",
    gallery_title: "Restoranımızdan Kareler",
    // Hero Slider 1
    hero_subtitle: "Geleneksel & Hijyenik",
    hero_title: "Lezzetli yemeklerin <br> aşkı için",
    hero_text: "Ailenizle gelin ve ağız sulandıran yemeklerin keyfini hissedin",
    hero_btn: "Menümüzü Görün",
    // Hero Slider 2
    hero2_subtitle: "harika bir deneyim",
    hero2_title: "Mevsimlerden İlham Alan <br> Lezzetler",
    // Hero Slider 3
    hero3_subtitle: "harika & lezzetli",
    hero3_title: "Her lezzetin <br> bir hikayesi vardır",
    // Hero CTA
    hero_table_btn: "Masa Ayırtın",
    // Service
    service_subtitle: "Asil Lezzetler",
    service_title: "En İyisini Sunuyoruz",
    service_text: "Müşterilerimize her zaman en taze ve en lezzetli ürünleri sunmak için çalışıyoruz. Şeflerimizin özenle hazırladığı menülerimizle tanışın.",
    service_card1: "Kahvaltı",
    service_card2: "Ara Sıcaklar",
    service_card3: "İçecekler",
    service_view: "Menüyü Gör",
    // About
    about_subtitle: "Hikayemiz",
    about_title: "Her Lezzet Bir Hikaye Anlatır",
    about_text: "LUCO olarak, yemeklerimizin her birinin arkasında bir hikaye olduğuna inanıyoruz. Geleneksel tarifleri modern dokunuşlarla birleştirerek sizlere eşsiz bir deneyim sunuyoruz.",
    about_reserve_label: "Arayarak Rezervasyon Yapın",
    about_more: "Daha Fazlası",
    // Special Dish
    dish_subtitle: "Özel Yemek",
    dish_title: "Istakozlu Tortellini",
    dish_text: "Şefimizin özel tarifi ile hazırlanan, taze ıstakoz ve özel soslar eşliğinde sunulan bu lezzeti mutlaka denemelisiniz.",
    dish_view: "Tüm Menüyü Gör",
    // Menu Section (index page)
    menu_section_subtitle: "Özel Seçim",
    menu_section_title: "Lezzetli Menü",
    menu_card1_title: "Yunan Salatası",
    menu_card1_badge: "Mevsimlik",
    menu_card1_text: "Domates, yeşil dolmalık biber, dilimlenmiş salatalık, soğan, zeytin ve beyaz peynir.",
    menu_card2_title: "Lazanya",
    menu_card2_text: "Sebzeler, peynirler, kıyma, domates sosu, çeşniler ve baharatlar.",
    menu_card3_title: "Bal Kabağı Çorbası",
    menu_card3_text: "Özel baharatlarla harmanlanmış taze bal kabağı çorbası.",
    menu_card4_title: "Tokusen Wagyu",
    menu_card4_badge: "Yeni",
    menu_card4_text: "Sebzeler, peynirler, kıyma, domates sosu, çeşniler ve baharatlar.",
    menu_card5_title: "Doldurulmuş Zeytin",
    menu_card5_text: "Yengeç eti, kırmızı soğan ile avokado, yengeç salatası dolgulu kırmızı ve yeşil dolmalık biber.",
    menu_card6_title: "Opu Balığı",
    menu_card6_text: "Sebzeler, peynirler, kıyma, domates sosu, çeşniler ve baharatlar.",
    menu_winter: "Kış aylarında her gün <span class=\"span\">19:00</span> - <span class=\"span\">21:00</span> saatleri arasında",
    menu_view_all: "Tüm Menüyü Gör",
    // Testimonial
    testi_text: "Geçen geceki muhteşem akşam yemeği davetiniz için teşekkür etmek istedim. Yemekler olağanüstüydü.",
    // Reservation
    reservation_title: "Online Rezervasyon",
    reservation_text: "Rezervasyon talebi <a href=\"tel:+905380178474\" class=\"link\">+90 538 017 84 74</a> veya sipariş formunu doldurun",
    reservation_submit: "Masa Ayırtın",
    contact_title: "Bize Ulaşın",
    contact_reservation_label: "Rezervasyon Talebi",
    contact_location_label: "Konum",
    contact_lunch_label: "Öğle Yemeği",
    contact_dinner_label: "Akşam Yemeği",
    contact_hours: "Pazartesi - Pazar <br> 10.00 - 01.30",
    // Features
    features_subtitle: "Neden Bizi Seçmelisiniz",
    features_title: "Güçlü Yanlarımız",
    feature1_title: "Hijyenik Yemek",
    feature1_text: "Tüm yemeklerimiz en yüksek hijyen standartlarında hazırlanır.",
    feature2_title: "Taze Ortam",
    feature2_text: "Ferah ve modern iç mekanımızda keyifli vakit geçirin.",
    feature3_title: "Yetenekli Şefler",
    feature3_text: "Alanında uzman şeflerimizin hazırladığı eşsiz lezzetler.",
    feature4_title: "Etkinlik & Parti",
    feature4_text: "Özel günleriniz ve organizasyonlarınız için yanınızdayız.",
    // Events
    events_subtitle: "Güncel Haberler",
    events_title: "Gelecek Etkinlikler",
    event1_subtitle: "Yemek, Lezzet",
    event_title: "Gözlerinizle yemek isteyeceğiniz kadar iyi lezzetler.",
    event2_subtitle: "Sağlıklı Yemek",
    event3_subtitle: "Tarifler",
    events_blog_btn: "Blogumuzu Görün",
    // Footer
    footer_newsletter_title: "Haberler ve Teklifler Alın",
    footer_newsletter_text: "Bize abone olun ve <span class=\"span\">%25 İndirim kazanın.</span>",
    footer_subscribe: "Abone Ol",
    footer_hours: "Açılış : 10:00 - 01:30",
    footer_copyright: "&copy; 2024 LUCO. Tüm Hakları Saklıdır | <a href=\"https://github.com/codewithsadee\" target=\"_blank\" class=\"link\">codewithsadee</a> tarafından tasarlanmıştır",
    footer_home: "Ana Sayfa",
    footer_menus: "Menüler",
    footer_about: "Hakkımızda",
    footer_chefs: "Galeri",
    footer_contact: "İletişim",
    // Menu page
    menu_subtitle: "Lezzet Yolculuğu",
    menu_title: "Zengin Menümüz",
    cat_soups: "Çorbalar",
    cat_cold_appetizers: "Soğuk Mezeler",
    menu_category_hot_starters: "Ara Sıcaklar",
    menu_category_salads: "Salatalar",
    menu_category_kebaps: "Ana Yemekler / Kebaplar",
    menu_category_desserts: "Tatlılar",
    // Prices (Defaults)
    price_soup_day: "340 TL",
    price_soup_lentil: "340 TL",
    price_soup_fish: "540 TL",
    price_ezme: "340 TL",
    price_humus: "340 TL",
    price_haydari: "340 TL",
    price_patlican_sal: "340 TL",
    price_saksuka: "340 TL",
    price_hamsi: "560 TL",
    price_karisik_meze: "1.600 TL",
    price_sigara: "360 TL",
    price_kalamar: "1.240 TL",
    price_karides_guvec: "1.080 TL",
    price_adana: "780 TL",
    price_urfa: "780 TL",
    price_kuzu_sis: "940 TL",
    price_deniz_sal: "1.600 TL",
    price_kofte: "700 TL",
    price_pirzola: "1.800 TL",
    price_tavuk_sis: "640 TL",
    price_karisik_kebap: "4.500 TL",
    price_hunkar: "1.560 TL",
    price_cokertme: "1.560 TL",
    price_incik: "1.800 TL",
    price_testi: "3.200 TL",
    price_osmanli: "1.480 TL",
    price_veg_guvec: "640 TL",
    price_veg_izgara: "660 TL",
    price_veg_testi: "1.780 TL",
    price_pasta_nap: "540 TL",
    price_pasta_sea: "1.400 TL",
    price_steak_filet: "1.680 TL",
    price_steak_pepper: "1.680 TL",
    price_kid_meat: "540 TL",
    price_kid_chicken: "540 TL",
    price_fish_cupra: "1.200 TL",
    price_fish_levrek: "1.200 TL",
    price_fish_somon: "1.400 TL",
    price_fish_barbun: "ASK",
    price_fish_lufer: "1.800 TL",
    price_fish_ahtapot: "1.640 TL",
    price_fish_kilic: "ASK",
    price_fish_karides: "1.400 TL",
    price_fish_kalamar_dolma: "1.840 TL",
    price_kunefe: "740 TL",
    price_baklava: "740 TL",
    price_katmer: "740 TL",
    price_dondurma: "740 TL",
    price_meyve: "840 TL",
    price_yunan_sal: "650 TL",
    price_coban_sal: "540 TL",
    price_gavurdagi: "650 TL",
    price_ton_sal: "720 TL",
    price_roka_sal: "650 TL",
    price_lucco_sal: "1.600 TL",
    cat_vegetarian: "Vejeteryan Yemekleri",
    cat_pastas: "Makarnalar",
    cat_international: "Uluslararası Mutfak",
    cat_kids: "Çocuk Menüsü",
    cat_fish: "Balıklar",
    cat_desserts: "Tatlılar",
    item_soup_day: "Günün Çorbası",
    item_soup_lentil: "Mercimek Çorbası",
    item_soup_fish: "Balık Çorbası",
    item_ezme: "Acılı Ezme",
    item_humus: "Humus",
    item_haydari: "Haydari",
    item_patlican_sal: "Patlıcan Salatası",
    item_saksuka: "Şakşuka",
    item_hamsi: "Soslu Hamsi",
    item_kopoglu: "Köpoğlu",
    item_atom: "Atom",
    item_girit: "Girit Ezme",
    item_al_biber: "Közlenmiş Al Biber",
    item_semizotu: "Semizotu Salatası",
    item_yengec: "Mavi Yengeç",
    item_istiridye: "İstiridye",
    item_karisik_meze: "Karışık Meze",
    item_sigara: "Sigara Böreği",
    item_yengec_bacagi: "Yengeç Bacağı",
    item_kalamar: "Kalamar Tava",
    item_karides_guvec: "Tereyağında Karides Güveç",
    item_hellim: "Hellim Izgara",
    item_mantar: "Mantar Güveç",
    item_jumbo_karides: "Jumbo Karides",
    item_patates: "Patates Kızartması",
    item_yunan_sal: "Yunan Salatası",
    item_coban_sal: "Çoban Salatası",
    item_gavurdagi: "Gavurdağı Salatası",
    item_ton_sal: "Ton Balıklı Salata",
    item_roka_sal: "Roka Salatası",
    item_lucco_sal: "Lucco Salatası",
    item_deniz_sal: "Deniz Ürünleri Salata",
    item_adana: "Adana Kebap",
    item_kofte: "Izgara Köfte",
    item_pirzola: "Kuzu Pirzola",
    item_tavuk_sis: "Tavuk Şiş",
    item_karisik_kebap: "Karışık Kebap (2 Kişilik)",
    item_hunkar: "Hünkar Beğendi",
    item_cokertme: "Çökertme Kebabı",
    item_incik: "Kuzu İncik",
    item_testi: "Testi Kebabı",
    item_osmanli: "Osmanlı Güveci",
    item_kunefe: "Künefe",
    item_baklava: "Baklava",
    item_katmer: "Katmer",
    item_dondurma: "Dondurma",
    item_meyve: "Meyve Tabağı"
  },
  en: {
    topbar_address: "Hoca Paşa, Ebussuud Cd. No:21, 34112 Fatih/Istanbul",
    topbar_hours: "Daily : 10:00 - 01:30",
    // Navbar sidebar
    sidebar_visit: "Visit Us",
    sidebar_hours: "Open: 10:00 - 01:30",
    sidebar_reservation_label: "Reservation Request",
    // Navigation
    nav_home: "Home",
    nav_menu: "Menu",
    nav_about: "About Us",
    nav_chefs: "Gallery",
    nav_contact: "Contact",
    // Gallery
    gallery_subtitle: "Our Photos",
    gallery_title: "Moments from Our Restaurant",
    // Hero Slider 1
    hero_subtitle: "Traditional & Hygienic",
    hero_title: "For the love of <br> delicious food",
    hero_text: "Come with your family and feel the joy of mouth-watering food",
    hero_btn: "See Our Menu",
    // Hero Slider 2
    hero2_subtitle: "an amazing experience",
    hero2_title: "Flavors Inspired <br> by the Seasons",
    // Hero Slider 3
    hero3_subtitle: "amazing & delicious",
    hero3_title: "Every flavor <br> has a story",
    // Hero CTA
    hero_table_btn: "Reserve a Table",
    // Service
    service_subtitle: "Noble Flavors",
    service_title: "We Offer the Best",
    service_text: "We always strive to offer our customers the freshest and most delicious products. Discover our menus carefully crafted by our chefs.",
    service_card1: "Breakfast",
    service_card2: "Hot Starters",
    service_card3: "Beverages",
    service_view: "View Menu",
    // About
    about_subtitle: "Our Story",
    about_title: "Every Flavor Tells a Story",
    about_text: "At LUCO, we believe every dish has a story. We combine traditional recipes with modern touches to offer you a unique experience.",
    about_reserve_label: "Call to Make a Reservation",
    about_more: "Read More",
    // Special Dish
    dish_subtitle: "Special Dish",
    dish_title: "Lobster Tortellini",
    dish_text: "Prepared with our chef's special recipe, served with fresh lobster and special sauces — a must-try experience.",
    dish_view: "View Full Menu",
    // Menu Section (index page)
    menu_section_subtitle: "Special Selection",
    menu_section_title: "Delicious Menu",
    menu_card1_title: "Greek Salad",
    menu_card1_badge: "Seasonal",
    menu_card1_text: "Tomatoes, green peppers, sliced cucumber, onions, olives, and white cheese.",
    menu_card2_title: "Lasagna",
    menu_card2_text: "Vegetables, cheeses, minced meat, tomato sauce, seasonings and spices.",
    menu_card3_title: "Butternut Squash Soup",
    menu_card3_text: "Fresh butternut squash soup blended with special spices.",
    menu_card4_title: "Tokusen Wagyu",
    menu_card4_badge: "New",
    menu_card4_text: "Vegetables, cheeses, minced meat, tomato sauce, seasonings and spices.",
    menu_card5_title: "Stuffed Olives",
    menu_card5_text: "Crab meat, red onion with avocado, red and green peppers stuffed with crab salad.",
    menu_card6_title: "Opu Fish",
    menu_card6_text: "Vegetables, cheeses, minced meat, tomato sauce, seasonings and spices.",
    menu_winter: "Every day in winter between <span class=\"span\">19:00</span> - <span class=\"span\">21:00</span>",
    menu_view_all: "View Full Menu",
    // Testimonial
    testi_text: "I wanted to thank you for the wonderful dinner invitation last night. The food was extraordinary.",
    // Reservation
    reservation_title: "Online Reservation",
    reservation_text: "Reservation request <a href=\"tel:+905380178474\" class=\"link\">+90 538 017 84 74</a> or fill in the order form",
    reservation_submit: "Reserve a Table",
    contact_title: "Contact Us",
    contact_reservation_label: "Reservation Request",
    contact_location_label: "Location",
    contact_lunch_label: "Lunch",
    contact_dinner_label: "Dinner",
    contact_hours: "Monday - Sunday <br> 10.00 - 01.30",
    // Features
    features_subtitle: "Why Choose Us",
    features_title: "Our Strengths",
    feature1_title: "Hygienic Food",
    feature1_text: "All our meals are prepared to the highest hygiene standards.",
    feature2_title: "Fresh Environment",
    feature2_text: "Enjoy quality time in our airy and modern interior.",
    feature3_title: "Skilled Chefs",
    feature3_text: "Unique flavors prepared by our expert chefs.",
    feature4_title: "Event & Party",
    feature4_text: "We are here for your special days and events.",
    // Events
    events_subtitle: "Latest News",
    events_title: "Upcoming Events",
    event1_subtitle: "Food, Flavor",
    event_title: "Flavors so good you'll want to eat with your eyes.",
    event2_subtitle: "Healthy Food",
    event3_subtitle: "Recipes",
    events_blog_btn: "View Our Blog",
    // Footer
    footer_newsletter_title: "Get News and Offers",
    footer_newsletter_text: "Subscribe to us and <span class=\"span\">win 25% Discount.</span>",
    footer_subscribe: "Subscribe",
    footer_hours: "Open : 10:00 - 01:30",
    footer_copyright: "&copy; 2024 LUCO. All Rights Reserved | Designed by <a href=\"https://github.com/codewithsadee\" target=\"_blank\" class=\"link\">codewithsadee</a>",
    footer_home: "Home",
    footer_menus: "Menus",
    footer_about: "About Us",
    footer_chefs: "Gallery",
    footer_contact: "Contact",
    // Menu page
    menu_subtitle: "Flavor Journey",
    menu_title: "Our Rich Menu",
    cat_soups: "Soups",
    cat_cold_appetizers: "Cold Appetizers",
    menu_category_hot_starters: "Hot Starters",
    menu_category_salads: "Salads",
    menu_category_kebaps: "Main Courses / Kebaps",
    menu_category_desserts: "Desserts",
    // Prices (Defaults - English uses same currency symbols for simplicity or can be USD)
    price_soup_day: "340 TL",
    price_soup_lentil: "340 TL",
    price_soup_fish: "540 TL",
    price_ezme: "340 TL",
    price_humus: "340 TL",
    price_haydari: "340 TL",
    price_patlican_sal: "340 TL",
    price_saksuka: "340 TL",
    price_hamsi: "560 TL",
    price_karisik_meze: "1.600 TL",
    price_sigara: "360 TL",
    price_kalamar: "1.240 TL",
    price_karides_guvec: "1.080 TL",
    price_adana: "780 TL",
    price_urfa: "780 TL",
    price_kuzu_sis: "940 TL",
    price_deniz_sal: "1.600 TL",
    price_kofte: "700 TL",
    price_pirzola: "1.800 TL",
    price_tavuk_sis: "640 TL",
    price_karisik_kebap: "4.500 TL",
    price_hunkar: "1.560 TL",
    price_cokertme: "1.560 TL",
    price_incik: "1.800 TL",
    price_testi: "3.200 TL",
    price_osmanli: "1.480 TL",
    price_veg_guvec: "640 TL",
    price_veg_izgara: "660 TL",
    price_veg_testi: "1.780 TL",
    price_pasta_nap: "540 TL",
    price_pasta_sea: "1.400 TL",
    price_steak_filet: "1.680 TL",
    price_steak_pepper: "1.680 TL",
    price_kid_meat: "540 TL",
    price_kid_chicken: "540 TL",
    price_fish_cupra: "1.200 TL",
    price_fish_levrek: "1.200 TL",
    price_fish_somon: "1.400 TL",
    price_fish_barbun: "ASK",
    price_fish_lufer: "1.800 TL",
    price_fish_ahtapot: "1.640 TL",
    price_fish_kilic: "ASK",
    price_fish_karides: "1.400 TL",
    price_fish_kalamar_dolma: "1.840 TL",
    price_kunefe: "740 TL",
    price_baklava: "740 TL",
    price_katmer: "740 TL",
    price_dondurma: "740 TL",
    price_meyve: "840 TL",
    price_yunan_sal: "650 TL",
    price_coban_sal: "540 TL",
    price_gavurdagi: "650 TL",
    price_ton_sal: "720 TL",
    price_roka_sal: "650 TL",
    price_lucco_sal: "1.600 TL",
    cat_vegetarian: "Vegetarian Dishes",
    cat_pastas: "Pastas",
    cat_international: "International Cuisine",
    cat_kids: "Kids Menu",
    cat_fish: "Fish",
    cat_desserts: "Desserts",
    item_soup_day: "Soup of the Day",
    item_soup_lentil: "Lentil Soup",
    item_soup_fish: "Fish Soup",
    item_ezme: "Spicy Pepper Paste",
    item_humus: "Hummus",
    item_haydari: "Strained Yogurt Dip",
    item_patlican_sal: "Eggplant Salad",
    item_saksuka: "Shakshuka",
    item_hamsi: "Anchovies in Sauce",
    item_kopoglu: "Köpoğlu",
    item_atom: "Atom",
    item_girit: "Cretan Cheese Dip",
    item_al_biber: "Roasted Red Pepper",
    item_semizotu: "Purslane Salad",
    item_yengec: "Blue Crab",
    item_istiridye: "Oyster",
    item_karisik_meze: "Mixed Appetizer",
    item_sigara: "Deep Fried Filo Pastry",
    item_yengec_bacagi: "Crab Leg",
    item_kalamar: "Fried Calamari",
    item_karides_guvec: "Shrimp Casserole in Butter",
    item_hellim: "Grilled Halloumi",
    item_mantar: "Mushroom Casserole",
    item_jumbo_karides: "Jumbo Shrimp",
    item_patates: "French Fries",
    item_yunan_sal: "Greek Salad",
    item_coban_sal: "Shepherd's Salad",
    item_gavurdagi: "Gavurdağı Salad",
    item_ton_sal: "Tuna Salad",
    item_roka_sal: "Rocket Salad",
    item_lucco_sal: "Lucco Special Salad",
    item_deniz_sal: "Seafood Salad",
    item_adana: "Adana Kebab",
    item_kofte: "Grilled Meatballs",
    item_pirzola: "Lamb Chops",
    item_tavuk_sis: "Chicken Shish",
    item_karisik_kebap: "Mixed Kebab (For 2)",
    item_hunkar: "Sultan's Delight",
    item_cokertme: "Çökertme Kebab",
    item_incik: "Lamb Shank",
    item_testi: "Pottery Kebab",
    item_osmanli: "Ottoman Casserole",
    item_kunefe: "Kunefe",
    item_baklava: "Baklava",
    item_katmer: "Katmer",
    item_dondurma: "Ice Cream",
    item_meyve: "Fruit Platter"
  }
};

const placeholderTranslations = {
  tr: {
    placeholder_name: "Adınız",
    placeholder_phone: "Telefon Numaranız",
    placeholder_msg: "Mesajınız",
    placeholder_email: "E-posta adresiniz"
  },
  en: {
    placeholder_name: "Your Name",
    placeholder_phone: "Your Phone Number",
    placeholder_msg: "Your Message",
    placeholder_email: "Your email address"
  }
};

const changeLanguage = async function (lang) {
  // Apply admin overrides if any (from Firebase)
  let overrides = {};
  try {
    const database = await dbPromise;
    const snapshot = await database.ref('menu_overrides').once('value');
    overrides = snapshot.val() || {};
  } catch (e) {
    console.error("Firebase load error, using defaults:", e);
  }

  // Translate innerHTML elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    
    // Check overrides first
    if (overrides[key] !== undefined) {
      el.innerHTML = overrides[key];
    } else if (translations[lang] && translations[lang][key] !== undefined) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Translate placeholder attributes
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (placeholderTranslations[lang] && placeholderTranslations[lang][key]) {
      el.setAttribute("placeholder", placeholderTranslations[lang][key]);
    }
  });

  // Update lang display button
  if (langCurrent) langCurrent.textContent = lang.toUpperCase();

  // Update active link
  langLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("data-lang-link") === lang);
  });

  // Update html lang attribute
  document.documentElement.setAttribute("lang", lang);

  localStorage.setItem("selectedLang", lang);
};

if (langBtn) {
  langBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    langList.classList.toggle("active");
  });

  document.addEventListener("click", function () {
    langList.classList.remove("active");
  });

  langLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      changeLanguage(this.getAttribute("data-lang-link"));
      langList.classList.remove("active");
    });
  });

  window.addEventListener("load", () => {
    const savedLang = localStorage.getItem("selectedLang") || "tr";
    changeLanguage(savedLang);
  });
}