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
        name: '岡崎公園',
        category: 'landmark',
        coordinates: [34.9545, 137.1589],
        description: '岡崎城や龍城堀を中心に散策できる公園です。',
        label: '公園'
    },
    {
        name: '康生通り',
        category: 'landmark',
        coordinates: [34.9561, 137.1702],
        description: '歴史的な町並みが残る岡崎のにぎわいスポット。',
        label: '街'
    },
    {
        name: '岡崎市役所',
        category: 'aed',
        coordinates: [34.9537, 137.1742],
        description: '市役所でAEDを確認できます。緊急時は119番へ。',
        label: 'AED'
    },
    {
        name: '岡崎公園体育館',
        category: 'aed',
        coordinates: [34.9529, 137.1611],
        description: '体育館内にAEDを設置している可能性があります。利用前に館内で確認してください。',
        label: 'AED'
    },
    {
        name: '岡崎市民会館',
        category: 'shelter',
        coordinates: [34.9507, 137.1685],
        description: '一時避難先として指定される場合がある公共施設です。',
        label: '避難'
    },
    {
        name: '竜美丘公園',
        category: 'shelter',
        coordinates: [34.9118, 137.1612],
        description: '広域避難場所として利用できる公園です。',
        label: '避難'
    },
    {
        name: '岡崎中央総合公園',
        category: 'shelter',
        coordinates: [34.9169, 137.1325],
        description: '災害時に避難や情報収集に利用できる広い公園です。',
        label: '避難'
    },
    {
        name: '岡崎市立中央図書館',
        category: 'water',
        coordinates: [34.9447, 137.1518],
        description: '災害時の給水情報は自治体の案内を確認してください。',
        label: '給水'
    },
    {
        name: '岡崎市役所給水情報窓口',
        category: 'water',
        coordinates: [34.9537, 137.1742],
        description: '給水の実施有無や場所は市からの案内を確認してください。',
        label: '給水'
    }
];

const categoryNames = {
    all: 'すべて',
    landmark: '見どころ',
    aed: 'AED',
    shelter: '避難所',
    water: '給水スポット'
};

const categoryColors = {
    landmark: '#355B43',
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