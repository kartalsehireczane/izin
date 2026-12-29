// Firebase bağlantı bilgileri (eczane-izin projesi)
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC_Esd6y1_KMsoH3cnnEKmEzekEGk-_49Q",
  authDomain: "eczane-izin.firebaseapp.com",
  projectId: "eczane-izin",
  storageBucket: "eczane-izin.firebasestorage.app",
  messagingSenderId: "17495825756",
  appId: "1:17495825756:web:46532cc601c9658ed47599"
};

// Admin girişi yapabilecek Google hesapları (küçük harfle).
// AYNI liste Firebase > Firestore > Kurallar içinde de olmalı; asıl koruma oradadır.
window.ADMIN_EMAILS = [
  "ataboraakcil@gmail.com",
  "akcilatabora@gmail.com",
  "docemmettbrown99@gmail.com",
  "mustafaokumus333@gmail.com"
];

// Başeczacı girişine (Çalışma yerleri, Nöbet, Kurallar, Kayıt geçmişi) girebilecek Google hesapları.
// Liste BOŞ bırakılırsa şifre (44) sorulur. Hesap yazılırsa şifre sorulmaz; sadece bu hesaplar girebilir,
// diğer admin hesaplarında "Başeczacı girişi" sekmesi hiç görünmez.
// Örnek: window.BAS_EMAILS = ["ataboraakcil@gmail.com"];
window.BAS_EMAILS = [ "ataboraakcil@gmail.com",
  "akcilatabora@gmail.com",
];
