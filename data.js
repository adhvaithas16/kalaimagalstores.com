/* Kalaimagal Stores — sample catalogue and courier data.
   This stands in for your Firebase "products" collection so the pages
   have something to show. Swap PRODUCTS for a Firestore read later —
   every page just needs window.PRODUCTS to be an array in this shape. */

// slug, title, publisher, category, price, color, weight(kg), description
window.PRODUCTS = [
  { slug:"maths-std-10", title:"Mathematics Std 10", publisher:"Samacheer Kalvi", category:"School Books", price:145, color:"#2c3cf0", weight:.35, desc:"Samacheer Kalvi Mathematics textbook for Class 10." },
  { slug:"science-class-9", title:"Science Class 9", publisher:"NCERT", category:"School Books", price:110, color:"#17a37a", weight:.3, desc:"NCERT Science textbook for Class 9." },
  { slug:"physics-vol1-std12", title:"Physics Vol. 1 Std 12", publisher:"Samacheer Kalvi", category:"School Books", price:160, color:"#7a3cf0", weight:.45, desc:"Samacheer Kalvi Physics Volume 1 for Class 12." },
  { slug:"social-science-class-8", title:"Social Science Class 8", publisher:"NCERT", category:"School Books", price:95, color:"#e8801a", weight:.3, desc:"NCERT Social Science textbook for Class 8." },
  { slug:"maths-class-10-guide", title:"Maths Class 10 Guide", publisher:"Sura", category:"Competitive Exams", price:320, color:"#ff5d73", weight:.6, desc:"Sura's guide with model questions for Class 10 Maths." },
  { slug:"neet-biology-practice", title:"NEET Biology Practice", publisher:"Arihant", category:"Competitive Exams", price:540, color:"#12a5c9", weight:.9, desc:"Arihant NEET Biology practice question bank." },
  { slug:"quarterly-papers-std-11", title:"Quarterly Papers Std 11", publisher:"Sura", category:"Competitive Exams", price:210, color:"#c23cf0", weight:.4, desc:"Previous quarterly exam papers for Class 11." },
  { slug:"tnpsc-group-4-guide", title:"TNPSC Group 4 Guide", publisher:"Vikatan", category:"Competitive Exams", price:380, color:"#e84a2c", weight:.7, desc:"Vikatan's TNPSC Group 4 exam guide." },
  { slug:"wings-of-fire", title:"Wings of Fire", publisher:"Universities Press", category:"General Books", price:250, color:"#2c3cf0", weight:.25, desc:"The autobiography of Dr A. P. J. Abdul Kalam." },
  { slug:"ponniyin-selvan-set", title:"Ponniyin Selvan Set", publisher:"Kalki", category:"General Books", price:1450, color:"#c92a4a", weight:2.4, desc:"The complete Ponniyin Selvan novel set by Kalki." },
  { slug:"atomic-habits", title:"Atomic Habits", publisher:"Penguin", category:"General Books", price:499, color:"#e8a31a", weight:.4, desc:"James Clear's bestselling guide to building better habits." },
  { slug:"thirukkural-with-meaning", title:"Thirukkural with Meaning", publisher:"Vanathi", category:"General Books", price:180, color:"#17a37a", weight:.2, desc:"Thirukkural with Tamil and English meaning." },
  { slug:"classmate-notebook-200pg", title:"Classmate Notebook 200pg", publisher:"Classmate", category:"Notebooks & Stationery", price:78, color:"#12a5c9", weight:.4, desc:"200-page ruled notebook." },
  { slug:"geometry-box", title:"Geometry Box", publisher:"Camlin", category:"Notebooks & Stationery", price:120, color:"#ff5d73", weight:.2, desc:"Complete geometry box with compass and scales." },
  { slug:"gel-pens-pack-10", title:"Gel Pens Pack of 10", publisher:"Reynolds", category:"Notebooks & Stationery", price:99, color:"#7a3cf0", weight:.1, desc:"Pack of 10 smooth-writing gel pens." },
  { slug:"highlighter-set", title:"Highlighter Set", publisher:"Faber-Castell", category:"Notebooks & Stationery", price:150, color:"#17a37a", weight:.15, desc:"Set of assorted-colour highlighters." }
];

window.CATEGORY_INFO = {
  "School Books": { color:"#2c3cf0", text:"#fff", desc:"Samacheer, NCERT, CBSE and ICSE textbooks for every class." },
  "Competitive Exams": { color:"#ff5d73", text:"#fff", desc:"Guides and practice papers for NEET, TNPSC and more." },
  "General Books": { color:"#17a37a", text:"#fff", desc:"Novels, biographies and self-help for every reader." },
  "Notebooks & Stationery": { color:"#ffd23f", text:"#12142b", desc:"Notebooks, pens, geometry boxes and everything for your desk." }
};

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

// Courier: SAMPLE rates for parcels shipped from Udumalpet. Replace with your real rate card.
// Base covers the first 500g, then a rate per extra 500g, plus 10% fuel surcharge.
window.COURIER_RATE = { A:[40,25], B:[55,35], C:[70,45], D:[100,70] };
window.ZONE_NAME = { A:"Within Tamil Nadu", B:"South India", C:"Rest of India", D:"Remote and North-East" };
window.FREE_SHIPPING_ABOVE = 999;
const SOUTH = ["Kerala","Karnataka","Andhra Pradesh","Telangana","Puducherry"];
const REMOTE = ["Assam","Arunachal Pradesh","Manipur","Meghalaya","Mizoram","Nagaland","Tripura","Sikkim","Jammu and Kashmir","Ladakh","Andaman and Nicobar Islands","Lakshadweep"];
window.zoneForState = state => state === "Tamil Nadu" ? "A" : SOUTH.includes(state) ? "B" : REMOTE.includes(state) ? "D" : "C";
