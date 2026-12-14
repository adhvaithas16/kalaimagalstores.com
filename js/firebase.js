import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  setDoc,
  updateDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBvao8VyvJebW8a92QKPfOfHvx6DswgL0c",
  authDomain: "kalaimagalstores-website.firebaseapp.com",
  projectId: "kalaimagalstores-website",
  storageBucket: "kalaimagalstores-website.firebasestorage.app",
  messagingSenderId: "65788226420",
  appId: "1:65788226420:web:bf50da7422e07de5d61a21",
  measurementId: "G-7P13MD776P"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

function normalizeCategory(rawCat, rawSub) {
  const c = (rawCat || "").trim();
  if (c === "School Books" || c === "Competitive Exams" || c === "General Books" || c === "Notebooks & Stationery") {
    return { category: c, subcategory: rawSub || "" };
  }
  if (c === "NCERT / CBSE" || c === "ICSE" || c === "Samacheer" || c.toLowerCase().includes("school")) {
    return {
      category: "School Books",
      subcategory: rawSub || (c === "NCERT / CBSE" ? "NCERT / CBSE / Textbooks" : c)
    };
  }
  if (c.toLowerCase().includes("exam") || ["NEET", "JEE", "UPSC"].includes(c)) {
    return { category: "Competitive Exams", subcategory: rawSub || c };
  }
  if (c.toLowerCase().includes("stationery") || c.toLowerCase().includes("notebook")) {
    return { category: "Notebooks & Stationery", subcategory: rawSub || "" };
  }
  return { category: "General Books", subcategory: rawSub || c || "Novels" };
}

function mapFirestoreProduct(docId, data, idx) {
  const palette = ["#2c3cf0", "#17a37a", "#7a3cf0", "#e8801a", "#ff5d73", "#12a5c9"];
  const mappedCat = normalizeCategory(data.category, data.subcategory);
  const slug = String(data.slug || data.id || docId);
  const price = Number(
    data.hasSpecialOffer && data.specialOfferPrice ? data.specialOfferPrice : (data.price ?? 0)
  );
  const mrp = Number(data.mrp ?? data.price ?? price);
  const weight = Number(data.weightKg ?? data.weight ?? 0.3);

  return {
    slug,
    docId,
    title: data.title || "Untitled Product",
    publisher: data.publisher || "Kalaimagal Stores",
    category: mappedCat.category,
    subcategory: mappedCat.subcategory,
    price,
    mrp,
    color: data.color || palette[idx % palette.length],
    weight,
    desc: data.desc || data.description || "",
    img: data.img || "",
    stock: data.stock || (Number(data.qty ?? 1) > 0 ? "In Stock" : "Out of Stock"),
    qty: Number(data.qty ?? 10),
    isBestseller: Boolean(data.isBestseller),
    hasSpecialOffer: Boolean(data.hasSpecialOffer),
    specialOfferLabel: data.specialOfferLabel || "",
    tags: Array.isArray(data.tags) ? data.tags : []
  };
}

export async function loadProductsFromFirestore() {
  const snap = await getDocs(collection(db, "products"));
  if (snap.empty) return null;

  const list = [];
  let idx = 0;
  snap.forEach(d => {
    list.push(mapFirestoreProduct(d.id, d.data(), idx++));
  });
  return list;
}

export async function saveOrderToFirestore(order) {
  const orderRef = doc(db, "orders", order.id);
  await setDoc(orderRef, {
    id: order.id,
    customerName: order.address?.name || "Guest",
    email: order.email || "",
    phone: order.address?.phone || "",
    address: order.address || {},
    items: (order.items || []).map(x => ({
      slug: x.slug,
      title: x.title,
      qty: x.qty,
      price: x.price
    })),
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    payMethod: order.payMethod,
    payRef: order.payRef,
    status: "Order Placed",
    stageIndex: order.stageIndex ?? 0,
    courierUrl: order.courierUrl || "https://www.tpcindia.com/",
    arrivedAlertPending: false,
    createdAt: serverTimestamp()
  });
}

export async function updateOrderStageInFirestore(orderId, stageIndex, statusLabel) {
  const orderRef = doc(db, "orders", orderId);
  await updateDoc(orderRef, {
    stageIndex,
    status: statusLabel,
    arrivedAlertPending: statusLabel === "Arrived"
  });
}

window.KSFirebase = {
  app,
  db,
  auth,
  loadProductsFromFirestore,
  saveOrderToFirestore,
  updateOrderStageInFirestore
};
