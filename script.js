// 岡崎駅の位置
const okazakiStation = [34.9256, 137.1578];

// 岡崎駅を中心に地図を作成
const map = L.map('map').setView(okazakiStation, 15);

// 地図の画像を読み込む
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
}).addTo(map);

// 岡崎駅にマーカーを設置
const marker = L.marker(okazakiStation).addTo(map);

// マーカーをクリックしたときの説明
marker.bindPopup(`
    <strong>岡崎駅</strong><br>
    愛知県岡崎市
`);