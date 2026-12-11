// 主要公園データ
// 出典: 岡崎市「岡崎市の公園」「岡崎市都市公園一覧」、岡崎市「給水スポット設置事業」
//   https://www.city.okazaki.lg.jp/shisei/machi/1002990/1012419/1002994.html
// 座標: 岡崎市「指定緊急避難場所一覧」の同名施設、OpenStreetMap（© OpenStreetMap contributors）
// 件数: 15件
const parkSpots = [
    {"name": "岡崎城公園", "category": "park", "coordinates": [34.95741, 137.159733], "description": "岡崎市康生町561-1／岡崎城のある歴史と文化の公園／指定緊急避難場所（大規模な火事）", "label": "公園"},
    {"name": "東公園", "category": "park", "coordinates": [34.955453, 137.194196], "description": "岡崎市欠町大山田1／動物園・恐竜・遊具の広い公園／給水機あり（木製遊具広場横）／指定緊急避難場所（大規模な火事）", "label": "公園"},
    {"name": "岡崎中央総合公園", "category": "park", "coordinates": [34.947523, 137.213068], "description": "岡崎市高隆寺町峠1／スポーツ・文化・自然の総合公園／給水機あり（第一錬成道場前）／指定緊急避難場所", "label": "公園"},
    {"name": "南公園", "category": "park", "coordinates": [34.916296, 137.165162], "description": "岡崎市若松町萱林1-1／一時閉園中（2027年リニューアル予定、給水スポット設置計画あり）／指定緊急避難場所（大規模な火事）", "label": "公園"},
    {"name": "籠田公園", "category": "park", "coordinates": [34.959258, 137.167038], "description": "岡崎市籠田町68／水遊びできる公園・噴水あり／トイレあり", "label": "公園"},
    {"name": "奈良井公園", "category": "park", "coordinates": [34.938244, 137.168263], "description": "岡崎市竜美南1丁目／水遊びできる公園／健康遊具・ローラースケート可", "label": "公園"},
    {"name": "駅南中央公園", "category": "park", "coordinates": [34.916055, 137.149402], "description": "岡崎市針崎町／健康と防災がコンセプト／噴水（せせらぎ）・ヘリポート兼用広場あり", "label": "公園"},
    {"name": "大門公園", "category": "park", "coordinates": [34.991155, 137.151562], "description": "岡崎市大門3丁目／水遊びできる公園／キャンプ施設あり", "label": "公園"},
    {"name": "出会いの杜公園", "category": "park", "coordinates": [34.924349, 137.158304], "description": "岡崎市柱町／JR岡崎駅に隣接する都市型公園", "label": "公園"},
    {"name": "大谷公園", "category": "park", "coordinates": [34.912642, 137.173974], "description": "岡崎市上地3丁目／自然を感じられる公園／キャンプ施設あり", "label": "公園"},
    {"name": "竜美ヶ丘公園", "category": "park", "coordinates": [34.940801, 137.174781], "description": "岡崎市竜美東1丁目／自然を感じられる公園", "label": "公園"},
    {"name": "井田公園", "category": "park", "coordinates": [34.977528, 137.163829], "description": "岡崎市井田新町／ローラースケートができる公園／トイレ・駐車場あり", "label": "公園"},
    {"name": "梅園公園", "category": "park", "coordinates": [34.961659, 137.178368], "description": "岡崎市稲熊町／近隣公園／トイレ・駐車場あり", "label": "公園"},
    {"name": "戸崎公園", "category": "park", "coordinates": [34.932135, 137.170228], "description": "岡崎市戸崎町牛転14-110／イオンモール岡崎の近く", "label": "公園"},
    {"name": "春咲の丘公園", "category": "park", "coordinates": [34.919539, 137.163377], "description": "岡崎市針崎町／自然を感じられる公園", "label": "公園"}
];
