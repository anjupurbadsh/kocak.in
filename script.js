function orderNow() {
    const phone = "6281377411226"; // nomor Putra (format internasional)
    const message = "Halo Kocak.in, saya mau pesan makanan 😊";
    
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    
    window.open(url, "_blank");
}