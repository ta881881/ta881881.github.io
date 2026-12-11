const okazakiCenter = [34.9256, 137.1578];

const spots = [
    {
        name: '岡崎駅',
        category: 'landmark',
        coordinates: [34.9256, 137.1578],
        description: '岡崎市の主要駅。バスや鉄道を利用できます。',
        label: '駅'
    },
    {
        name: '康生通り',
        category: 'landmark',
        coordinates: [34.9561, 137.1702],
        description: '歴史的な町並みが残る岡崎のにぎわいスポット。',
        label: '街'
    }
];

// shelter-data.js に入っている岡崎市の指定緊急避難場所110件を追加する
spots.push(...shelterSpots);

// aed-data.js に入っている愛知県「あいちAEDマップ」の岡崎市分67件を追加する
spots.push(...aedSpots);

// water-data.js に入っている給水スポット8件（日常の無料給水機3件＋災害時の応急給水先5件）を追加する
spots.push(...waterSpots);

// park-data.js に入っている主要公園15件を追加する
spots.push(...parkSpots);

const categoryNames = {
    all: 'すべて',
    landmark: '見どころ',
    park: '公園',
    aed: 'AED',
    shelter: '避難場所',
    water: '給水スポット'
};

const categoryColors = {
    landmark: '#355B43',
    park: '#7A9B3F',
    aed: '#C44B50',
    shelter: '#C27B35',
    water: '#3978A8'
};

const map = L.map('map').setView(okazakiCenter, 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
}).addTo(map);

const markerLayer = L.layerGroup().addTo(map);
const mapStatus = document.getElementById('map-status');

function createMarkerIcon(spot) {
    return L.divIcon({
        className: 'custom-map-marker',
        html: `<span style="background:${categoryColors[spot.category]}"><b>${spot.label}</b></span>`,
        iconSize: [42, 42],
        iconAnchor: [21, 42],
        popupAnchor: [0, -38]
    });
}

function showCategory(category) {
    markerLayer.clearLayers();
    const visibleSpots = category === 'all'
        ? spots
        : spots.filter((spot) => spot.category === category);

    visibleSpots.forEach((spot) => {
        L.marker(spot.coordinates, { icon: createMarkerIcon(spot) })
            .bindPopup(`
                <div class="spot-popup">
                    <strong>${spot.name}</strong>
                    <p>${spot.description}</p>
                </div>
            `)
            .addTo(markerLayer);
    });

    mapStatus.textContent = `${categoryNames[category]}：${visibleSpots.length}件を表示中`;

    document.querySelectorAll('.map-controls button').forEach((button) => {
        const isActive = button.dataset.category === category;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
}

document.querySelectorAll('.map-controls button').forEach((button) => {
    button.addEventListener('click', () => showCategory(button.dataset.category));
});

showCategory('all');