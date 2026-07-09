# 🌍 IP Adres ile Konum Bulma Aracı

![GitHub License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-Aktif-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)

Bu modern web uygulaması, herhangi bir IP adresinin bulunduğu **coğrafi konumu harita üzerinde gösterir**. Ücretsiz, hızlı ve şık bir arayüzü ile her türden kullanıcı için idealdir.

## ✨ Özellikler

✅ **IP Adresi Sorgulama** - IPv4 ve IPv6 desteği  
✅ **Otomatik Tespit** - Ziyaretçinin kendi IP'sini tespit et  
✅ **İnteraktif Harita** - Leaflet ile OpenStreetMap entegrasyonu  
✅ **Detaylı Bilgiler** - Ülke, şehir, bölge, enlem, boylam, ISP, saat dilimi  
✅ **Arama Geçmişi** - Son 15 aramayı otomatik kaydet  
✅ **Responsive Tasarım** - Mobil, tablet ve desktop uyumlu  
✅ **Modern UI** - Gradient renkler, animasyonlar ve smooth scroll  
✅ **Gerçek Zamanlı Doğrulama** - Geçerli IP formatı kontrolü  
✅ **Ücretsiz & Açık Kaynak** - MIT Lisansı ile kullanılabilir

## 🚀 Hızlı Başlangıç

### Online Kullanım

1. Depo sayfasını ziyaret edin
2. **Settings** → **Pages** → **Deploy from branch** seçin
3. Otomatik olarak GitHub Pages'de yayınlanacaktır

### Lokal Kurulum

#### Yöntem 1: Depoyu Klonla
```bash
git clone https://github.com/ahmet313ww-ui/-p-adresi-ile-konum-bulma-arac-.git
cd -p-adresi-ile-konum-bulma-arac-
```

#### Yöntem 2: Python Web Sunucusu
```bash
python -m http.server 8000
```

#### Yöntem 3: Node.js HTTP Server
```bash
npx http-server
```

#### Yöntem 4: VS Code Live Server
- VS Code'da `index.html` üzerine sağ tıkla
- "Open with Live Server" seçin

## 📖 Kullanım Kılavuzu

### 1. **IP Adresi Sorgulama**
```
1. Arama kutusuna IP adresi yazın (örn: 8.8.8.8)
2. "🔍 Ara" butonuna tıklayın
3. Harita ve bilgiler otomatik güncellenir
```

### 2. **Kendi IP'mi Bulma**
```
"📍 Benim IP'im" butonuna tıklayın
Sistem otomatik olarak konumunuzu tespit eder
```

### 3. **Arama Geçmişinden Tekrar Sorgulama**
```
Alt kısımda "Son Aramalar" bölümünde
İstediğiniz IP'ye tıklayın
Otomatik olarak bilgiler yüklenecektir
```

## 🛠️ Teknik Detaylar

### Teknoloji Stack'i
```
┌─ Frontend ──────────────────────────┐
│ • HTML5 (Semantic markup)          │
│ • CSS3 (Grid, Flexbox, Animation)  │
│ • Vanilla JavaScript (ES6+)        │
└─────────────────────────────────────┘

┌─ Harici Kütüphaneler ──────────────┐
│ • Leaflet.js (Harita)              │
│ • OpenStreetMap (Harita Katmanı)   │
└─────────────────────────────────────┘

┌─ API ──────────────────────────────┐
│ • ipapi.co (IP Geolocation)        │
│ • Ücretsiz, hız sınırı: 30k/ay    │
└─────────────────────────────────────┘
```

### Dosya Yapısı
```
.
├── index.html      # Ana HTML dosyası
├── style.css       # Tüm stiller (Responsive)
├── script.js       # JavaScript işlevleri
└── README.md       # Bu dokümantasyon
```

### Renk Şeması
```css
--primary-color: #2563eb    /* Mavi */
--secondary-color: #1e40af  /* Koyu Mavi */
--error-color: #ef4444      /* Kırmızı */
--success-color: #10b981    /* Yeşil */
--background: #f8fafc       /* Açık Gri */
```

## 📡 API Bilgileri

### ipapi.co Endpoint
```javascript
// Kendi IP'niz için
GET https://ipapi.co/json/

// Belirli bir IP için
GET https://ipapi.co/{ip}/json/

// Cevap Formatı
{
  "ip": "8.8.8.8",
  "country": "US",
  "country_name": "United States",
  "city": "Mountain View",
  "region": "California",
  "postal": "94043",
  "latitude": 37.4192,
  "longitude": -122.0574,
  "timezone": "America/Los_Angeles",
  "org": "Google LLC"
}
```

## 💾 Local Storage

Arama geçmişi `localStorage`'da saklanır:
```javascript
localStorage.getItem('ipGeoHistory')
// Döner: ["8.8.8.8", "1.1.1.1", ...]
```

## 📱 Responsive Kesme Noktaları

| Cihaz | Genişlik | Layout |
|-------|----------|--------|
| **Mobil** | < 480px | Single Column |
| **Tablet** | 480px - 768px | Flexible |
| **Desktop** | > 768px | 2 Column |
| **Large** | > 1024px | Full Width |

## ⚡ Performans Optimizasyonu

✅ Minimal JavaScript (Vanilla, library free)  
✅ CSS Grid & Flexbox (Native browser rendering)  
✅ Lazy loading ve caching  
✅ Smooth animations (60fps)  
✅ Mobile-first tasarım  
✅ Optimize edilmiş SVG ikonları  

## 🔐 Gizlilik & Güvenlik

🔒 **Hiç veri toplamaz** - Tüm işlemler tarayıcıda yapılır  
🔒 **HTTPS ile aman** - API sorguları şifreli  
🔒 **Local storage** - Kişisel veri saklanmaz  
🔒 **Açık kaynak** - Kodlar tamamen görünür  

## 🐛 Bilinen Sorunlar

Hiçbiri! Eğer sorun bulursanız lütfen [Issue](https://github.com/ahmet313ww-ui/-p-adresi-ile-konum-bulma-arac-/issues) açın.

## 📝 Geliştirme Roadmap

- [ ] Dark mode / Light mode seçeneği
- [ ] Harita zoom animasyonu iyileştirmesi
- [ ] QR Code ile IP paylaşma
- [ ] Batch IP sorgulama
- [ ] CSV export
- [ ] İstatistikler sayfası
- [ ] Çok dil desteği

## 🤝 Katkıda Bulun

Bu projeye katkıda bulunmak isterseniz:

1. Depoyu fork edin
2. Bir branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişiklikleri commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'i push edin (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 📄 Lisans

MIT License - Bkz. [LICENSE](LICENSE) dosyası

## 👨‍💻 Geliştirici

**Ahmet Ali Alıç**
- GitHub: [@ahmet313ww-ui](https://github.com/ahmet313ww-ui)

## 🙏 Teşekkürler

- [Leaflet.js](https://leafletjs.com/) - Harita kütüphanesi
- [OpenStreetMap](https://www.openstreetmap.org/) - Harita verileri
- [ipapi.co](https://ipapi.co/) - IP Geolocation API
- Tüm kontributörler ve kullanıcılar

## 📞 İletişim

- **GitHub Issues**: [Sorun Bildir](https://github.com/ahmet313ww-ui/-p-adresi-ile-konum-bulma-arac-/issues)
- **Discussions**: [Tartış](https://github.com/ahmet313ww-ui/-p-adresi-ile-konum-bulma-arac-/discussions)
- **Pull Requests**: [PR Gönder](https://github.com/ahmet313ww-ui/-p-adresi-ile-konum-bulma-arac-/pulls)

---

<div align="center">

**[⬆ Yukarı Dön](#-ip-adres-ile-konum-bulma-aracı)**

© 2026 - Ahmet Ali Alıç | MIT License

</div>