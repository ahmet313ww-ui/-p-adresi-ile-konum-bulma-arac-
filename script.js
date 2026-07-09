// IP Geolocation Tool - Ana Script

const API_BASE = 'https://ipapi.co';
let map = null;
let marker = null;
let searchHistory = JSON.parse(localStorage.getItem('ipGeoHistory')) || [];

// DOM Elementleri
const ipInput = document.getElementById('ipInput');
const searchBtn = document.getElementById('searchBtn');
const autoDetectBtn = document.getElementById('autoDetectBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const resultContainer = document.getElementById('resultContainer');
const historyList = document.getElementById('historyList');

// Harita Başlatma Fonksiyonu
function initMap() {
    if (!map) {
        map = L.map('map').setView([39.9334, 32.8597], 6);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19,
            minZoom: 2
        }).addTo(map);
    }
}

// IP Bilgilerini Getir
async function getIPInfo(ip = null) {
    try {
        showLoading(true);
        hideError();
        resultContainer.classList.add('hidden');

        let url = `${API_BASE}/json/`;
        if (ip && ip.trim() !== '') {
            if (!isValidIP(ip)) {
                throw new Error('❌ Geçerli bir IP adresi girin!');
            }
            url = `${API_BASE}/${ip}/json/`;
        }

        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('❌ IP adresi bulunamadı veya geçersiz');
        }

        const data = await response.json();
        
        if (data.error) {
            throw new Error(`❌ ${data.error}`);
        }

        displayResults(data);
        addToHistory(data.ip);
        updateMap(data.latitude, data.longitude, data.city || data.region);
        
    } catch (error) {
        showError(error.message);
    } finally {
        showLoading(false);
    }
}

// IP Formatını Doğrula
function isValidIP(ip) {
    const ipv4Regex = /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/;
    const ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4})$/;
    
    return ipv4Regex.test(ip) || ipv6Regex.test(ip);
}

// Sonuçları Göster
function displayResults(data) {
    document.getElementById('ipAddress').textContent = data.ip || '-';
    document.getElementById('country').textContent = data.country_name || '-';
    document.getElementById('city').textContent = data.city || '-';
    document.getElementById('region').textContent = data.region || '-';
    document.getElementById('latitude').textContent = data.latitude ? data.latitude.toFixed(6) : '-';
    document.getElementById('longitude').textContent = data.longitude ? data.longitude.toFixed(6) : '-';
    document.getElementById('timezone').textContent = data.timezone || '-';
    document.getElementById('isp').textContent = data.org || '-';
    document.getElementById('postal').textContent = data.postal || '-';
    document.getElementById('countryCode').textContent = data.country_code || '-';

    resultContainer.classList.remove('hidden');
    
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Haritayı Güncelle
function updateMap(lat, lon, city) {
    if (!map) initMap();
    
    if (typeof lat !== 'number' || typeof lon !== 'number') {
        return;
    }
    
    map.setView([lat, lon], 12);
    
    if (marker) {
        marker.setLatLng([lat, lon]);
    } else {
        marker = L.marker([lat, lon], {
            title: city,
            alt: city,
            icon: L.icon({
                iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzI1NjNlYiIgZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyYzAgNyAxMCAxOCAxMCAxOHMxMC0xMSAxMC0xOGMwLTUuNTItNC40OC0xMC0xMC0xMHptMCA1YzIuNzYgMCA1IDIuMjQgNSA1cy0yLjI0IDUtNSA1LTUtMi4yNC01LTUgMi4yNC01IDUtNXoiLz48L3N2Zz4=',
                iconSize: [32, 42],
                iconAnchor: [16, 42],
                popupAnchor: [0, -42]
            })
        }).addTo(map);
    }
    
    marker.bindPopup(`<div style="text-align: center;">
        <strong>${city || 'Konum'}</strong><br>
        <small>Lat: ${lat.toFixed(4)}<br>Lon: ${lon.toFixed(4)}</small>
    </div>`).openPopup();
}

// Tarihe Ekle
function addToHistory(ip) {
    if (!searchHistory.includes(ip)) {
        searchHistory.unshift(ip);
        if (searchHistory.length > 15) {
            searchHistory.pop();
        }
        localStorage.setItem('ipGeoHistory', JSON.stringify(searchHistory));
        renderHistory();
    }
}

// Tarihi Göster
function renderHistory() {
    historyList.innerHTML = '';
    
    if (searchHistory.length === 0) {
        historyList.innerHTML = '<div class="empty-history">😴 Henüz arama yapılmadı</div>';
        return;
    }

    searchHistory.forEach((ip, index) => {
        const item = document.createElement('div');
        item.className = 'history-item';
        item.textContent = ip;
        item.title = `Tıkla: ${ip}`;
        item.onclick = () => {
            ipInput.value = ip;
            ipInput.focus();
            getIPInfo(ip);
        };
        historyList.appendChild(item);
    });
}

// Hata Göster
function showError(message) {
    errorMessage.innerHTML = message;
    errorMessage.classList.remove('hidden');
}

// Hata Gizle
function hideError() {
    errorMessage.classList.add('hidden');
}

// Loading Göster/Gizle
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.remove('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    const ip = ipInput.value.trim();
    if (ip) {
        getIPInfo(ip);
    } else {
        showError('⚠️ Lütfen bir IP adresi girin veya Benim IP\'im butonunu tıklayın');
    }
});

autoDetectBtn.addEventListener('click', () => {
    ipInput.value = '';
    autoDetectBtn.disabled = true;
    autoDetectBtn.textContent = '⏳ Tespit ediliyor...';
    getIPInfo().finally(() => {
        autoDetectBtn.disabled = false;
        autoDetectBtn.textContent = '📍 Benim IP\'im';
    });
});

ipInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

ipInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9.:a-fA-F]/g, '');
});

// Sayfa Yüklendiğinde
window.addEventListener('load', () => {
    initMap();
    renderHistory();
    
    setTimeout(() => {
        getIPInfo();
    }, 500);
});

// Dinamik başlık güncelleme
window.addEventListener('focus', () => {
    document.title = '🌍 IP Adres ile Konum Bulma Aracı';
});

window.addEventListener('blur', () => {
    document.title = '👋 Geri dön - IP Konum Aracı';
});