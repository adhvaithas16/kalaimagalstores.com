/* Kalaimagal Stores — sample catalogue and courier data.
   This stands in for your Firebase "products" collection so the pages
   have something to show. Swap PRODUCTS for a Firestore read later —
   every page just needs window.PRODUCTS to be an array in this shape. */

// slug, title, publisher, category, subcategory, price, color, weight(kg), description
window.PRODUCTS = [
  { slug:"maths-std-10", title:"Mathematics Std 10", publisher:"Samacheer Kalvi", category:"School Books", subcategory:"Samacheer / Guides", price:145, color:"#2c3cf0", weight:.35, desc:"Samacheer Kalvi Mathematics textbook for Class 10." },
  { slug:"science-class-9", title:"Science Class 9", publisher:"NCERT", category:"School Books", subcategory:"NCERT / CBSE / Textbooks", price:110, color:"#17a37a", weight:.3, desc:"NCERT Science textbook for Class 9." },
  { slug:"physics-vol1-std12", title:"Physics Vol. 1 Std 12", publisher:"Samacheer Kalvi", category:"School Books", subcategory:"NCERT / CBSE / Textbooks", price:160, color:"#7a3cf0", weight:.45, desc:"Samacheer Kalvi Physics Volume 1 for Class 12." },
  { slug:"social-science-class-8", title:"Social Science Class 8", publisher:"NCERT", category:"School Books", subcategory:"NCERT / CBSE / Workbooks", price:95, color:"#e8801a", weight:.3, desc:"NCERT Social Science textbook for Class 8." },
  { slug:"icse-sample-papers-10", title:"ICSE Sample Papers Std 10", publisher:"Oswaal", category:"School Books", subcategory:"ICSE / Sample Papers", price:260, color:"#2f8fd1", weight:.5, desc:"ICSE Class 10 sample question papers with solutions." },
  { slug:"ncert-lab-manual-science", title:"NCERT Lab Manual Science", publisher:"NCERT", category:"School Books", subcategory:"NCERT / CBSE / Lab Manuals", price:130, color:"#5a8f2a", weight:.3, desc:"NCERT science laboratory manual with experiment steps." },
  { slug:"maths-class-10-guide", title:"Maths Class 10 Guide", publisher:"Sura", category:"Competitive Exams", subcategory:"NEET", price:320, color:"#ff5d73", weight:.6, desc:"Sura's guide with model questions for Class 10 Maths." },
  { slug:"neet-biology-practice", title:"NEET Biology Practice", publisher:"Arihant", category:"Competitive Exams", subcategory:"NEET", price:540, color:"#12a5c9", weight:.9, desc:"Arihant NEET Biology practice question bank." },
  { slug:"jee-maths-practice", title:"JEE Main Mathematics Practice", publisher:"Arihant", category:"Competitive Exams", subcategory:"JEE", price:560, color:"#8f5ae8", weight:.85, desc:"Arihant JEE Main Mathematics chapter-wise practice." },
  { slug:"tnpsc-group-4-guide", title:"TNPSC Group 4 Guide", publisher:"Vikatan", category:"Competitive Exams", subcategory:"UPSC", price:380, color:"#e84a2c", weight:.7, desc:"Vikatan's TNPSC Group 4 exam guide." },
  { slug:"upsc-prelims-guide", title:"UPSC Prelims General Studies", publisher:"Vision IAS", category:"Competitive Exams", subcategory:"UPSC", price:650, color:"#c23cf0", weight:.95, desc:"General studies guide for UPSC Civil Services Prelims." },
  { slug:"wings-of-fire", title:"Wings of Fire", publisher:"Universities Press", category:"General Books", subcategory:"Novels", price:250, color:"#2c3cf0", weight:.25, desc:"The autobiography of Dr A. P. J. Abdul Kalam." },
  { slug:"ponniyin-selvan-set", title:"Ponniyin Selvan Set", publisher:"Kalki", category:"General Books", subcategory:"Novels", price:1450, color:"#c92a4a", weight:2.4, desc:"The complete Ponniyin Selvan novel set by Kalki." },
  { slug:"atomic-habits", title:"Atomic Habits", publisher:"Penguin", category:"General Books", subcategory:"Novels", price:499, color:"#e8a31a", weight:.4, desc:"James Clear's bestselling guide to building better habits." },
  { slug:"thirukkural-with-meaning", title:"Thirukkural with Meaning", publisher:"Vanathi", category:"General Books", subcategory:"Spiritual", price:180, color:"#17a37a", weight:.2, desc:"Thirukkural with Tamil and English meaning." },
  { slug:"bhagavad-gita-tamil", title:"Bhagavad Gita (Tamil)", publisher:"Ramakrishna Mission", category:"General Books", subcategory:"Spiritual", price:150, color:"#e8a31a", weight:.25, desc:"Bhagavad Gita with Tamil commentary." },
  { slug:"panchatantra-tales", title:"Panchatantra Tales", publisher:"Wonder House", category:"General Books", subcategory:"Children", price:220, color:"#ff8a3c", weight:.3, desc:"Illustrated Panchatantra stories for children." },
  { slug:"classmate-notebook-200pg", title:"Classmate Notebook 200pg", publisher:"Classmate", category:"Notebooks & Stationery", subcategory:"", price:78, color:"#12a5c9", weight:.4, desc:"200-page ruled notebook." },
  { slug:"geometry-box", title:"Geometry Box", publisher:"Camlin", category:"Notebooks & Stationery", subcategory:"", price:120, color:"#ff5d73", weight:.2, desc:"Complete geometry box with compass and scales." },
  { slug:"gel-pens-pack-10", title:"Gel Pens Pack of 10", publisher:"Reynolds", category:"Notebooks & Stationery", subcategory:"", price:99, color:"#7a3cf0", weight:.1, desc:"Pack of 10 smooth-writing gel pens." },
  { slug:"highlighter-set", title:"Highlighter Set", publisher:"Faber-Castell", category:"Notebooks & Stationery", subcategory:"", price:150, color:"#17a37a", weight:.15, desc:"Set of assorted-colour highlighters." }
];

window.CATEGORY_INFO = {
  "School Books": { color:"#2c3cf0", text:"#fff", desc:"Samacheer, NCERT, CBSE and ICSE textbooks for every class." },
  "Competitive Exams": { color:"#ff5d73", text:"#fff", desc:"Guides and practice papers for NEET, JEE and UPSC." },
  "General Books": { color:"#17a37a", text:"#fff", desc:"Novels, spiritual books and children's reading for every reader." },
  "Notebooks & Stationery": { color:"#ffd23f", text:"#12142b", desc:"Notebooks, pens, geometry boxes and everything for your desk." }
};

// The mega-menu structure for the header dropdown. "School Books" is grouped
// by board; "Competitive Exams" and "General Books" are flat lists;
// "Notebooks & Stationery" has no submenu and is a direct link.
window.NAV_MENU = {
  "School Books": {
    type: "grouped",
    groups: [
      { board: "NCERT / CBSE", items: ["Textbooks", "Guides", "Question Banks", "Workbooks", "Sample Papers", "Lab Manuals", "Reference Books"] },
      { board: "ICSE", items: ["Question Banks", "Sample Papers"] },
      { board: "Samacheer", items: ["Guides"] }
    ]
  },
  "Competitive Exams": { type: "list", items: ["NEET", "JEE", "UPSC"] },
  "General Books": { type: "list", items: ["Novels", "Spiritual", "Children"] },
  "Notebooks & Stationery": { type: "link" }
};

// These feed the empty home-page shelves. Leave empty until the admin panel
// can write slugs here (or to the matching Firestore fields) — the sections
// show a "coming soon" placeholder instead of fake picks.
window.BESTSELLER_SLUGS = [];
window.LATEST_RELEASE_SLUGS = [];
window.OFFER_SLUGS = [];

// Rewards: how many points a customer earns per rupee spent.
window.REWARD_POINTS_PER_RUPEE = 10 / 100; // 10 points per ₹100

// State -> city list, for the checkout address form
window.CITY_BY_STATE = {};
("Andaman and Nicobar Islands:Port Blair;Andhra Pradesh:Visakhapatnam,Vijayawada,Tirupati;Arunachal Pradesh:Itanagar,Naharlagun;" +
 "Assam:Guwahati,Dibrugarh,Silchar;Bihar:Patna,Gaya,Muzaffarpur;Chandigarh:Chandigarh;Chhattisgarh:Raipur,Bhilai,Bilaspur;" +
 "Dadra and Nagar Haveli and Daman and Diu:Daman,Silvassa;Delhi:New Delhi;Goa:Panaji,Margao;Gujarat:Ahmedabad,Surat,Vadodara,Rajkot;" +
 "Haryana:Gurugram,Faridabad,Panipat;Himachal Pradesh:Shimla,Dharamshala;Jammu and Kashmir:Srinagar,Jammu;Jharkhand:Ranchi,Jamshedpur,Dhanbad;" +
 "Karnataka:Bengaluru,Mysuru,Mangaluru,Hubballi;Kerala:Thiruvananthapuram,Kochi,Kozhikode,Thrissur;Ladakh:Leh;Lakshadweep:Kavaratti;" +
 "Madhya Pradesh:Bhopal,Indore,Gwalior;Maharashtra:Mumbai,Pune,Nagpur,Nashik;Manipur:Imphal;Meghalaya:Shillong;Mizoram:Aizawl;" +
 "Nagaland:Kohima,Dimapur;Odisha:Bhubaneswar,Cuttack,Rourkela;Puducherry:Puducherry,Karaikal;Punjab:Ludhiana,Amritsar,Jalandhar;" +
 "Rajasthan:Jaipur,Jodhpur,Udaipur;Sikkim:Gangtok;Tamil Nadu:Chennai,Coimbatore,Madurai,Tiruchirappalli,Salem,Tiruppur,Erode,Udumalpet,Tirunelveli,Vellore;" +
 "Telangana:Hyderabad,Warangal;Tripura:Agartala;Uttar Pradesh:Lucknow,Kanpur,Noida,Varanasi;Uttarakhand:Dehradun,Haridwar;" +
 "West Bengal:Kolkata,Howrah,Siliguri").split(";").forEach(s => {
  const [state, cities] = s.split(":");
  window.CITY_BY_STATE[state] = cities.split(",");
});

// Courier: SAMPLE rates for parcels shipped from Chennai, your main hub. Replace with your real rate card.
// Base covers the first 500g, then a rate per extra 500g, plus 10% fuel surcharge.
window.COURIER_RATE = { A:[40,25], B:[55,35], C:[70,45], D:[100,70] };
window.ZONE_NAME = { A:"Within Tamil Nadu", B:"South India", C:"Rest of India", D:"Remote and North-East" };
window.SHIP_FROM = "Chennai, Tamil Nadu";
window.FREE_SHIPPING_ABOVE = 999;
const SOUTH = ["Kerala","Karnataka","Andhra Pradesh","Telangana","Puducherry"];
const REMOTE = ["Assam","Arunachal Pradesh","Manipur","Meghalaya","Mizoram","Nagaland","Tripura","Sikkim","Jammu and Kashmir","Ladakh","Andaman and Nicobar Islands","Lakshadweep"];
window.zoneForState = state => state === "Tamil Nadu" ? "A" : SOUTH.includes(state) ? "B" : REMOTE.includes(state) ? "D" : "C";
