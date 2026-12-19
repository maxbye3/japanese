(() => {
  'use strict';

  // Every id is unique. A word is added to usedWords as soon as it is shown,
  // which means a refresh or an incorrect answer can never serve it again.
  const WORDS = [
    ['アイス', 'ice cream', ['ice cream', 'ice-cream']],
    ['アニメ', 'anime', ['anime']],
    ['アパート', 'apartment', ['apartment', 'flat']],
    ['アメリカ', 'America', ['america', 'the united states', 'united states', 'usa']],
    ['アルバム', 'album', ['album']],
    ['エアコン', 'air conditioner', ['air conditioner', 'air conditioning']],
    ['エレベーター', 'elevator', ['elevator', 'lift']],
    ['オレンジ', 'orange', ['orange']],
    ['カメラ', 'camera', ['camera']],
    ['カレンダー', 'calendar', ['calendar']],
    ['ギター', 'guitar', ['guitar']],
    ['ケーキ', 'cake', ['cake']],
    ['コーヒー', 'coffee', ['coffee']],
    ['コンピューター', 'computer', ['computer']],
    ['サラダ', 'salad', ['salad']],
    ['サンドイッチ', 'sandwich', ['sandwich']],
    ['シャツ', 'shirt', ['shirt']],
    ['ジュース', 'juice', ['juice']],
    ['スーパー', 'supermarket', ['supermarket', 'grocery store', 'supermarket']],
    ['スプーン', 'spoon', ['spoon']],
    ['スポーツ', 'sport', ['sport', 'sports']],
    ['セーター', 'sweater', ['sweater', 'jumper']],
    ['タクシー', 'taxi', ['taxi', 'cab']],
    ['チーズ', 'cheese', ['cheese']],
    ['テーブル', 'table', ['table']],
    ['テレビ', 'television', ['television', 'tv', 'telly']],
    ['トイレ', 'toilet', ['toilet', 'bathroom', 'restroom']],
    ['トマト', 'tomato', ['tomato']],
    ['ドア', 'door', ['door']],
    ['ナイフ', 'knife', ['knife']],
    ['ニュース', 'news', ['news']],
    ['ネクタイ', 'tie', ['tie', 'necktie']],
    ['パーティー', 'party', ['party']],
    ['パン', 'bread', ['bread']],
    ['ピアノ', 'piano', ['piano']],
    ['ビール', 'beer', ['beer']],
    ['ビデオ', 'video', ['video']],
    ['ファイル', 'file', ['file']],
    ['フォーク', 'fork', ['fork']],
    ['フルーツ', 'fruit', ['fruit']],
    ['ベッド', 'bed', ['bed']],
    ['ペン', 'pen', ['pen']],
    ['ホテル', 'hotel', ['hotel']],
    ['ボール', 'ball', ['ball']],
    ['ポケット', 'pocket', ['pocket']],
    ['マイク', 'microphone', ['microphone', 'mic']],
    ['ミルク', 'milk', ['milk']],
    ['メニュー', 'menu', ['menu']],
    ['モーター', 'motor', ['motor']],
    ['ヨーグルト', 'yogurt', ['yogurt', 'yoghurt']],
    ['ラジオ', 'radio', ['radio']],
    ['ラーメン', 'ramen', ['ramen']],
    ['リモコン', 'remote control', ['remote control', 'remote']],
    ['リンゴ', 'apple', ['apple']],
    ['ルール', 'rule', ['rule', 'rules']],
    ['レストラン', 'restaurant', ['restaurant']],
    ['レモン', 'lemon', ['lemon']],
    ['ロボット', 'robot', ['robot']],
    ['ワイン', 'wine', ['wine']],
    ['ワンピース', 'dress', ['dress']],
    ['アイデア', 'idea', ['idea']],
    ['イベント', 'event', ['event']],
    ['ガソリン', 'gasoline', ['gasoline', 'petrol', 'gas']],
    ['キッチン', 'kitchen', ['kitchen']],
    ['クラス', 'class', ['class']],
    ['ゲーム', 'game', ['game']],
    ['コピー', 'copy', ['copy']],
    ['サイン', 'sign', ['sign']],
    ['システム', 'system', ['system']],
    ['スキー', 'skiing', ['skiing', 'ski']],
    ['ソファ', 'sofa', ['sofa', 'couch']],
    ['チョコレート', 'chocolate', ['chocolate']],
    ['デート', 'date', ['date']],
    ['デザイン', 'design', ['design']],
    ['ドライバー', 'driver', ['driver', 'screwdriver']],
    ['バナナ', 'banana', ['banana']],
    ['パスポート', 'passport', ['passport']],
    ['ビル', 'building', ['building']],
    ['ブランド', 'brand', ['brand']],
    ['プリン', 'pudding', ['pudding', 'custard']],
    ['ベルト', 'belt', ['belt']],
    ['ペット', 'pet', ['pet']],
    ['ポスト', 'postbox', ['postbox', 'mailbox', 'post']],

    // Append new entries here: their positions determine the saved word IDs.
    // Travel and transport.
    ['バス', 'bus', ['bus']],
    ['バイク', 'motorcycle', ['motorcycle', 'motorbike', 'bike']],
    ['オートバイ', 'motorcycle', ['motorcycle', 'motorbike']],
    ['トラック', 'truck', ['truck', 'lorry']],
    ['エスカレーター', 'escalator', ['escalator']],
    ['エンジン', 'engine', ['engine']],
    ['タイヤ', 'tyre', ['tyre', 'tire']],
    ['ハンドル', 'steering wheel', ['steering wheel', 'handle']],
    ['ブレーキ', 'brake', ['brake', 'brakes']],
    ['ヘルメット', 'helmet', ['helmet']],
    ['シートベルト', 'seat belt', ['seat belt', 'seatbelt', 'safety belt']],
    ['ガソリンスタンド', 'petrol station', ['petrol station', 'gas station', 'filling station']],
    ['ホーム', 'platform', ['platform', 'train platform', 'home']],
    ['チケット', 'ticket', ['ticket', 'tickets']],
    ['スーツケース', 'suitcase', ['suitcase']],
    ['バッグ', 'bag', ['bag']],
    ['リュック', 'backpack', ['backpack', 'rucksack']],
    ['コイン', 'coin', ['coin', 'coins']],
    ['カード', 'card', ['card']],
    ['クレジットカード', 'credit card', ['credit card']],

    // Clothing and accessories.
    ['コート', 'coat', ['coat']],
    ['ジャケット', 'jacket', ['jacket']],
    ['ズボン', 'trousers', ['trousers', 'pants']],
    ['スカート', 'skirt', ['skirt']],
    ['スーツ', 'suit', ['suit']],
    ['ジーンズ', 'jeans', ['jeans']],
    ['パンツ', 'underpants', ['underpants', 'underwear', 'pants', 'trousers']],
    ['スニーカー', 'sneakers', ['sneakers', 'trainers', 'sneaker', 'trainer']],
    ['サンダル', 'sandals', ['sandals', 'sandal']],
    ['ブーツ', 'boots', ['boots', 'boot']],
    ['スリッパ', 'slippers', ['slippers', 'slipper']],
    ['マフラー', 'scarf', ['scarf', 'muffler']],
    ['ハンカチ', 'handkerchief', ['handkerchief', 'hanky']],
    ['タオル', 'towel', ['towel']],
    ['パジャマ', 'pyjamas', ['pyjamas', 'pajamas']],
    ['アクセサリー', 'accessories', ['accessories', 'accessory']],
    ['ネックレス', 'necklace', ['necklace']],
    ['イヤリング', 'earrings', ['earrings', 'earring', 'clip-on earrings']],
    ['ピアス', 'pierced earrings', ['pierced earrings', 'earrings', 'earring', 'piercing', 'body piercing']],
    ['マスク', 'mask', ['mask', 'face mask']],

    // Around the home.
    ['カーテン', 'curtains', ['curtains', 'curtain']],
    ['カーペット', 'carpet', ['carpet']],
    ['クッション', 'cushion', ['cushion']],
    ['デスク', 'desk', ['desk']],
    ['チェア', 'chair', ['chair']],
    ['ランプ', 'lamp', ['lamp']],
    ['ライト', 'light', ['light']],
    ['シャワー', 'shower', ['shower']],
    ['バスタブ', 'bathtub', ['bathtub', 'bath tub', 'bath']],
    ['シャンプー', 'shampoo', ['shampoo']],
    ['リンス', 'hair conditioner', ['hair conditioner', 'conditioner', 'hair rinse']],
    ['ドライヤー', 'hair dryer', ['hair dryer', 'hairdryer', 'blow dryer']],
    ['ブラシ', 'brush', ['brush']],
    ['トイレットペーパー', 'toilet paper', ['toilet paper', 'toilet roll']],
    ['ティッシュ', 'tissue', ['tissue', 'tissues', 'facial tissue']],
    ['スポンジ', 'sponge', ['sponge']],
    ['バケツ', 'bucket', ['bucket', 'pail']],
    ['フライパン', 'frying pan', ['frying pan', 'skillet', 'frypan']],
    ['ボウル', 'bowl', ['bowl', 'mixing bowl']],
    ['コップ', 'cup', ['cup', 'glass', 'drinking glass', 'tumbler']],

    // Meals, snacks and cooking.
    ['ハンバーガー', 'hamburger', ['hamburger', 'burger']],
    ['ハンバーグ', 'hamburger steak', ['hamburger steak', 'hamburg steak', 'hamburg']],
    ['ピザ', 'pizza', ['pizza']],
    ['パスタ', 'pasta', ['pasta']],
    ['スパゲッティ', 'spaghetti', ['spaghetti']],
    ['カレー', 'curry', ['curry']],
    ['オムレツ', 'omelette', ['omelette', 'omelet']],
    ['オムライス', 'omelette rice', ['omelette rice', 'omelet rice', 'omurice', 'rice omelette', 'rice omelet']],
    ['スープ', 'soup', ['soup']],
    ['ステーキ', 'steak', ['steak']],
    ['ソーセージ', 'sausage', ['sausage', 'sausages']],
    ['ベーコン', 'bacon', ['bacon']],
    ['ハム', 'ham', ['ham']],
    ['チキン', 'chicken', ['chicken']],
    ['ツナ', 'tuna', ['tuna', 'canned tuna', 'tinned tuna']],
    ['エビ', 'shrimp', ['shrimp', 'prawn', 'prawns', 'shrimps']],
    ['サーモン', 'salmon', ['salmon']],
    ['マグロ', 'tuna', ['tuna']],
    ['ポテト', 'potato', ['potato', 'potatoes', 'fries', 'french fries']],
    ['フライドポテト', 'French fries', ['french fries', 'fries', 'chips']],
    ['コロッケ', 'croquette', ['croquette', 'croquettes']],
    ['グラタン', 'gratin', ['gratin']],
    ['ドリア', 'rice gratin', ['rice gratin', 'doria', 'baked rice casserole']],
    ['ドーナツ', 'doughnut', ['doughnut', 'donut', 'doughnuts', 'donuts']],
    ['クッキー', 'cookie', ['cookie', 'cookies', 'biscuit', 'biscuits']],
    ['ビスケット', 'biscuit', ['biscuit', 'biscuits', 'cookie', 'cookies']],
    ['パンケーキ', 'pancake', ['pancake', 'pancakes']],
    ['ワッフル', 'waffle', ['waffle', 'waffles']],
    ['パフェ', 'parfait', ['parfait']],
    ['ゼリー', 'jelly', ['jelly', 'jello', 'gelatin dessert']],
    ['キャラメル', 'caramel', ['caramel']],
    ['キャンディー', 'candy', ['candy', 'sweets', 'sweet']],
    ['ガム', 'chewing gum', ['chewing gum', 'gum']],
    ['バター', 'butter', ['butter']],
    ['ジャム', 'jam', ['jam']],
    ['マヨネーズ', 'mayonnaise', ['mayonnaise', 'mayo']],
    ['ケチャップ', 'ketchup', ['ketchup', 'tomato ketchup']],
    ['ソース', 'sauce', ['sauce']],
    ['ドレッシング', 'salad dressing', ['salad dressing', 'dressing']],
    ['オリーブオイル', 'olive oil', ['olive oil']],

    // Fruit, vegetables and drinks.
    ['ブロッコリー', 'broccoli', ['broccoli']],
    ['キャベツ', 'cabbage', ['cabbage']],
    ['レタス', 'lettuce', ['lettuce']],
    ['セロリ', 'celery', ['celery']],
    ['ピーマン', 'green pepper', ['green pepper', 'bell pepper', 'green bell pepper']],
    ['パプリカ', 'bell pepper', ['bell pepper', 'sweet pepper', 'paprika']],
    ['ニンジン', 'carrot', ['carrot', 'carrots']],
    ['ジャガイモ', 'potato', ['potato', 'potatoes']],
    ['タマネギ', 'onion', ['onion', 'onions']],
    ['キュウリ', 'cucumber', ['cucumber']],
    ['カボチャ', 'pumpkin', ['pumpkin', 'squash']],
    ['ナス', 'aubergine', ['aubergine', 'eggplant']],
    ['イチゴ', 'strawberry', ['strawberry', 'strawberries']],
    ['メロン', 'melon', ['melon']],
    ['スイカ', 'watermelon', ['watermelon']],
    ['ブドウ', 'grapes', ['grapes', 'grape']],
    ['モモ', 'peach', ['peach', 'peaches']],
    ['パイナップル', 'pineapple', ['pineapple']],
    ['マンゴー', 'mango', ['mango', 'mangoes', 'mangos']],
    ['キウイ', 'kiwi fruit', ['kiwi fruit', 'kiwifruit', 'kiwi']],
    ['グレープフルーツ', 'grapefruit', ['grapefruit']],
    ['ブルーベリー', 'blueberry', ['blueberry', 'blueberries']],
    ['チェリー', 'cherry', ['cherry', 'cherries']],
    ['ココア', 'cocoa', ['cocoa', 'hot chocolate']],
    ['コーラ', 'cola', ['cola', 'coke']],
    ['ソーダ', 'soda', ['soda', 'soda water']],
    ['サイダー', 'lemon-lime soda', ['lemon-lime soda', 'soda', 'lemonade', 'soft drink']],
    ['カフェ', 'cafe', ['cafe', 'café', 'coffee shop']],
    ['ミネラルウォーター', 'mineral water', ['mineral water', 'bottled water']],
    ['エスプレッソ', 'espresso', ['espresso']],

    // Technology and study.
    ['スマートフォン', 'smartphone', ['smartphone', 'smart phone', 'mobile phone', 'cell phone']],
    ['スマホ', 'smartphone', ['smartphone', 'smart phone', 'mobile phone', 'cell phone']],
    ['パソコン', 'personal computer', ['personal computer', 'computer', 'pc']],
    ['ノート', 'notebook', ['notebook', 'exercise book']],
    ['ノートパソコン', 'laptop', ['laptop', 'laptop computer', 'notebook computer']],
    ['タブレット', 'tablet', ['tablet', 'tablet computer']],
    ['キーボード', 'keyboard', ['keyboard']],
    ['マウス', 'mouse', ['mouse', 'computer mouse']],
    ['モニター', 'monitor', ['monitor', 'screen']],
    ['スクリーン', 'screen', ['screen']],
    ['プリンター', 'printer', ['printer']],
    ['スキャナー', 'scanner', ['scanner']],
    ['インターネット', 'internet', ['internet', 'the internet']],
    ['メール', 'email', ['email', 'e-mail', 'mail']],
    ['アプリ', 'app', ['app', 'application']],
    ['パスワード', 'password', ['password']],
    ['アカウント', 'account', ['account']],
    ['サイト', 'website', ['website', 'web site', 'site']],
    ['ページ', 'page', ['page']],
    ['リンク', 'link', ['link', 'hyperlink']],
    ['データ', 'data', ['data']],
    ['フォルダー', 'folder', ['folder']],
    ['ダウンロード', 'download', ['download']],
    ['アップロード', 'upload', ['upload']],
    ['ログイン', 'log in', ['log in', 'login', 'sign in']],
    ['ログアウト', 'log out', ['log out', 'logout', 'sign out']],
    ['クリック', 'click', ['click']],
    ['ボタン', 'button', ['button']],
    ['バッテリー', 'battery', ['battery']],
    ['ケーブル', 'cable', ['cable']],

    // Sport, music and leisure.
    ['サッカー', 'football', ['football', 'soccer']],
    ['テニス', 'tennis', ['tennis']],
    ['バスケットボール', 'basketball', ['basketball']],
    ['バレーボール', 'volleyball', ['volleyball']],
    ['ゴルフ', 'golf', ['golf']],
    ['ラグビー', 'rugby', ['rugby']],
    ['バドミントン', 'badminton', ['badminton']],
    ['マラソン', 'marathon', ['marathon']],
    ['ジョギング', 'jogging', ['jogging', 'jog']],
    ['トレーニング', 'training', ['training', 'workout', 'exercise']],
    ['ジム', 'gym', ['gym', 'gymnasium']],
    ['プール', 'swimming pool', ['swimming pool', 'pool']],
    ['キャンプ', 'camping', ['camping', 'camp']],
    ['ハイキング', 'hiking', ['hiking', 'hike']],
    ['ピクニック', 'picnic', ['picnic']],
    ['コンサート', 'concert', ['concert']],
    ['ライブ', 'live performance', ['live performance', 'live concert', 'live show', 'gig', 'concert']],
    ['カラオケ', 'karaoke', ['karaoke']],
    ['ダンス', 'dance', ['dance', 'dancing']],
    ['ドラム', 'drums', ['drums', 'drum']],

    // Shops, work and everyday life.
    ['コンビニ', 'convenience store', ['convenience store', 'corner shop']],
    ['デパート', 'department store', ['department store']],
    ['ショッピング', 'shopping', ['shopping']],
    ['ショッピングモール', 'shopping mall', ['shopping mall', 'mall', 'shopping centre', 'shopping center']],
    ['レジ', 'cash register', ['cash register', 'checkout', 'till']],
    ['レシート', 'receipt', ['receipt']],
    ['サービス', 'service', ['service']],
    ['スタッフ', 'staff', ['staff', 'staff member']],
    ['アルバイト', 'part-time job', ['part-time job', 'part time job', 'part-time work', 'part time work']],
    ['オフィス', 'office', ['office']],
    ['ミーティング', 'meeting', ['meeting']],
    ['スケジュール', 'schedule', ['schedule', 'timetable']],
    ['プレゼント', 'gift', ['gift', 'present']],
    ['メッセージ', 'message', ['message']],
    ['ポスター', 'poster', ['poster']],
    ['パンフレット', 'pamphlet', ['pamphlet', 'brochure', 'leaflet']],
    ['ペットボトル', 'plastic bottle', ['plastic bottle', 'pet bottle']],
    ['リサイクル', 'recycling', ['recycling', 'recycle']],
    ['クリーニング', 'dry cleaning', ['dry cleaning', 'dry-cleaning', 'cleaning']],
    ['アイロン', 'iron', ['iron', 'clothes iron']],

    // More food, cooking and drinks.
    ["クロワッサン", "croissant", ["croissant"]],
    ["ベーグル", "bagel", ["bagel"]],
    ["トースト", "toast", ["toast"]],
    ["サンド", "sandwich", ["sandwich", "filled sandwich"]],
    ["ホットドッグ", "hot dog", ["hot dog", "hotdog"]],
    ["フレンチトースト", "French toast", ["french toast"]],
    ["バゲット", "baguette", ["baguette", "french stick"]],
    ["マフィン", "muffin", ["muffin"]],
    ["スコーン", "scone", ["scone"]],
    ["タルト", "tart", ["tart"]],
    ["パイ", "pie", ["pie"]],
    ["チーズケーキ", "cheesecake", ["cheesecake", "cheese cake"]],
    ["ショートケーキ", "shortcake", ["shortcake", "strawberry sponge cake", "sponge cake"]],
    ["シュークリーム", "cream puff", ["cream puff", "profiterole"]],
    ["エクレア", "eclair", ["eclair", "éclair"]],
    ["マカロン", "macaron", ["macaron"]],
    ["ブラウニー", "brownie", ["brownie"]],
    ["カステラ", "castella cake", ["castella cake", "castella", "sponge cake"]],
    ["ポップコーン", "popcorn", ["popcorn"]],
    ["ナッツ", "nuts", ["nuts", "nut"]],
    ["アーモンド", "almond", ["almond", "almonds"]],
    ["ピーナッツ", "peanuts", ["peanuts", "peanut"]],
    ["カシューナッツ", "cashew nuts", ["cashew nuts", "cashews", "cashew"]],
    ["ピスタチオ", "pistachio", ["pistachio", "pistachios"]],
    ["レーズン", "raisin", ["raisin", "raisins"]],
    ["シナモン", "cinnamon", ["cinnamon"]],
    ["バニラ", "vanilla", ["vanilla"]],
    ["ミント", "mint", ["mint"]],
    ["ハーブ", "herbs", ["herbs", "herb"]],
    ["バジル", "basil", ["basil"]],
    ["パセリ", "parsley", ["parsley"]],
    ["ペッパー", "pepper", ["pepper", "black pepper"]],
    ["チリソース", "chilli sauce", ["chilli sauce", "chili sauce", "hot sauce"]],
    ["タバスコ", "Tabasco sauce", ["tabasco sauce", "tabasco"]],
    ["マスタード", "mustard", ["mustard"]],
    ["ピクルス", "pickles", ["pickles", "pickle"]],
    ["オリーブ", "olive", ["olive", "olives"]],
    ["アボカド", "avocado", ["avocado"]],
    ["アスパラガス", "asparagus", ["asparagus"]],
    ["カリフラワー", "cauliflower", ["cauliflower"]],

    // More home and everyday objects.
    ["オーブン", "oven", ["oven"]],
    ["トースター", "toaster", ["toaster"]],
    ["ミキサー", "blender", ["blender", "mixer", "food mixer"]],
    ["ジューサー", "juicer", ["juicer"]],
    ["ケトル", "kettle", ["kettle"]],
    ["ポット", "pot", ["pot", "hot water pot", "thermos pot"]],
    ["グラス", "drinking glass", ["drinking glass", "glass", "tumbler"]],
    ["マグカップ", "mug", ["mug", "coffee mug"]],
    ["トレー", "tray", ["tray"]],
    ["ストロー", "straw", ["straw", "drinking straw"]],
    ["ラップ", "cling film", ["cling film", "plastic wrap", "food wrap"]],
    ["アルミホイル", "aluminium foil", ["aluminium foil", "aluminum foil", "tin foil", "foil"]],
    ["キッチンペーパー", "kitchen roll", ["kitchen roll", "paper towel", "paper towels"]],
    ["エプロン", "apron", ["apron"]],
    ["キッチンタイマー", "kitchen timer", ["kitchen timer", "timer"]],
    ["スケール", "scale", ["scale", "scales", "weighing scale", "weighing scales"]],
    ["ピーラー", "peeler", ["peeler", "vegetable peeler"]],
    ["ラグ", "rug", ["rug"]],
    ["ブランケット", "blanket", ["blanket"]],
    ["シーツ", "bed sheet", ["bed sheet", "sheet", "bedsheet", "sheets"]],
    ["マットレス", "mattress", ["mattress"]],
    ["ピローケース", "pillowcase", ["pillowcase", "pillow case"]],
    ["ベッドカバー", "bedspread", ["bedspread", "bed cover"]],
    ["ハンガー", "clothes hanger", ["clothes hanger", "hanger", "coat hanger"]],
    ["クローゼット", "wardrobe", ["wardrobe", "closet"]],
    ["ソファベッド", "sofa bed", ["sofa bed", "sleeper sofa"]],
    ["ミラー", "mirror", ["mirror"]],
    ["ゴミペール", "rubbish bin", ["rubbish bin", "trash can", "garbage bin", "bin"]],
    ["モップ", "mop", ["mop"]],
    ["ブラシクリーナー", "brush cleaner", ["brush cleaner"]],
    ["スプレー", "spray", ["spray"]],
    ["ハンドソープ", "hand soap", ["hand soap"]],
    ["ボディーソープ", "body wash", ["body wash", "shower gel", "body soap"]],
    ["コンディショナー", "conditioner", ["conditioner", "hair conditioner"]],
    ["ヘアブラシ", "hairbrush", ["hairbrush", "hair brush"]],
    ["コットン", "cotton", ["cotton", "cotton wool"]],
    ["ハンドクリーム", "hand cream", ["hand cream"]],
    ["リップクリーム", "lip balm", ["lip balm", "chapstick"]],
    ["リップスティック", "lipstick", ["lipstick"]],
    ["シェーバー", "electric shaver", ["electric shaver", "shaver", "electric razor"]],

    // More travel and places.
    ["ロビー", "lobby", ["lobby", "foyer"]],
    ["フロント", "front desk", ["front desk", "reception", "reception desk"]],
    ["チェックイン", "check-in", ["check-in", "check in", "checking in"]],
    ["チェックアウト", "check-out", ["check-out", "check out", "checking out"]],
    ["ルームキー", "room key", ["room key"]],
    ["シングルルーム", "single room", ["single room"]],
    ["ダブルルーム", "double room", ["double room"]],
    ["ツインルーム", "twin room", ["twin room"]],
    ["ゲストハウス", "guesthouse", ["guesthouse", "guest house"]],
    ["ホステル", "hostel", ["hostel"]],
    ["フライト", "flight", ["flight"]],
    ["エアポート", "airport", ["airport"]],
    ["パイロット", "pilot", ["pilot"]],
    ["ゲート", "gate", ["gate", "boarding gate"]],
    ["ターミナル", "terminal", ["terminal"]],
    ["リムジン", "limousine", ["limousine", "limo"]],
    ["レンタカー", "rental car", ["rental car", "hire car", "car rental"]],
    ["パーキング", "parking", ["parking", "car park", "parking lot"]],
    ["ドライブ", "drive", ["drive", "driving"]],
    ["トンネル", "tunnel", ["tunnel"]],
    ["ツアー", "tour", ["tour"]],
    ["ガイド", "guide", ["guide", "tour guide"]],
    ["マップ", "map", ["map"]],
    ["インフォメーション", "information", ["information", "information desk"]],
    ["コインロッカー", "coin locker", ["coin locker", "coin-operated locker", "luggage locker"]],
    ["リゾート", "resort", ["resort"]],
    ["ビーチ", "beach", ["beach"]],
    ["フェリー", "ferry", ["ferry"]],
    ["クルーズ", "cruise", ["cruise"]],
    ["ボート", "boat", ["boat"]],
    ["ヨット", "yacht", ["yacht", "sailboat"]],
    ["アナウンス", "announcement", ["announcement", "announcements"]],
    ["プラットホーム", "platform", ["platform", "train platform", "railway platform"]],
    ["トランク", "car boot", ["car boot", "boot", "trunk", "car trunk"]],
    ["ミュージアム", "museum", ["museum"]],
    ["ギャラリー", "gallery", ["gallery", "art gallery"]],
    ["スタジアム", "stadium", ["stadium"]],
    ["シアター", "theatre", ["theatre", "theater"]],
    ["アミューズメントパーク", "amusement park", ["amusement park", "theme park"]],

    // More technology and work.
    ["イヤホン", "earphones", ["earphones", "earbuds", "headphones"]],
    ["ヘッドホン", "headphones", ["headphones"]],
    ["スピーカー", "speaker", ["speaker", "speakers"]],
    ["ウェブカメラ", "webcam", ["webcam", "web camera"]],
    ["デジカメ", "digital camera", ["digital camera", "digicam"]],
    ["ビデオカメラ", "video camera", ["video camera", "camcorder"]],
    ["レンズ", "lens", ["lens", "camera lens"]],
    ["メモリー", "memory", ["memory"]],
    ["ハードディスク", "hard disk", ["hard disk", "hard drive", "hard disk drive"]],
    ["ルーター", "router", ["router"]],
    ["ネットワーク", "network", ["network"]],
    ["サーバー", "server", ["server"]],
    ["クラウド", "cloud", ["cloud", "cloud storage", "cloud computing"]],
    ["ブラウザー", "browser", ["browser", "web browser"]],
    ["タブ", "tab", ["tab", "browser tab"]],
    ["アイコン", "icon", ["icon"]],
    ["カーソル", "cursor", ["cursor"]],
    ["スクロール", "scroll", ["scroll", "scrolling"]],
    ["タップ", "tap", ["tap", "tapping"]],
    ["スワイプ", "swipe", ["swipe", "swiping"]],
    ["スクリーンショット", "screenshot", ["screenshot", "screen shot"]],
    ["バックアップ", "backup", ["backup", "back up"]],
    ["アップデート", "update", ["update", "updating"]],
    ["インストール", "installation", ["installation", "install", "installing"]],
    ["アンインストール", "uninstallation", ["uninstallation", "uninstall", "uninstalling"]],
    ["セキュリティー", "security", ["security"]],
    ["ウイルス", "virus", ["virus"]],
    ["チャット", "chat", ["chat", "chatting"]],
    ["ビデオチャット", "video chat", ["video chat", "video call"]],
    ["オンライン", "online", ["online"]],
    ["オフライン", "offline", ["offline"]],
    ["リモート", "remote", ["remote"]],
    ["リモートワーク", "remote work", ["remote work", "working remotely", "working from home"]],
    ["プリントアウト", "printout", ["printout", "print out", "printing out"]],
    ["プレゼンテーション", "presentation", ["presentation"]],
    ["プロジェクト", "project", ["project"]],
    ["チーム", "team", ["team"]],
    ["リーダー", "leader", ["leader", "team leader"]],
    ["マネージャー", "manager", ["manager"]],
    ["クライアント", "client", ["client", "customer"]],

    // More clothes, hobbies and music.
    ["パーカー", "hoodie", ["hoodie", "hooded sweatshirt"]],
    ["カーディガン", "cardigan", ["cardigan"]],
    ["ブラウス", "blouse", ["blouse"]],
    ["ベスト", "waistcoat", ["waistcoat", "vest"]],
    ["トレーナー", "sweatshirt", ["sweatshirt"]],
    ["レギンス", "leggings", ["leggings"]],
    ["タイツ", "tights", ["tights", "pantyhose"]],
    ["ソックス", "socks", ["socks", "sock"]],
    ["ストッキング", "stockings", ["stockings", "stocking"]],
    ["レインコート", "raincoat", ["raincoat", "rain coat"]],
    ["ポンチョ", "poncho", ["poncho"]],
    ["キャップ", "cap", ["cap", "baseball cap"]],
    ["ハット", "hat", ["hat"]],
    ["サングラス", "sunglasses", ["sunglasses"]],
    ["ブレスレット", "bracelet", ["bracelet"]],
    ["リング", "ring", ["ring"]],
    ["リボン", "ribbon", ["ribbon", "bow"]],
    ["ファスナー", "zip", ["zip", "zipper"]],
    ["ボタンホール", "buttonhole", ["buttonhole", "button hole"]],
    ["ポーチ", "pouch", ["pouch", "small bag"]],
    ["ウォーキング", "walking", ["walking", "walk"]],
    ["ストレッチ", "stretching", ["stretching", "stretch"]],
    ["ヨガ", "yoga", ["yoga"]],
    ["ピラティス", "Pilates", ["pilates"]],
    ["ダンベル", "dumbbell", ["dumbbell", "dumbbells"]],
    ["バーベル", "barbell", ["barbell"]],
    ["スケート", "skating", ["skating", "skate"]],
    ["スノーボード", "snowboarding", ["snowboarding", "snowboard"]],
    ["サーフィン", "surfing", ["surfing"]],
    ["ボウリング", "bowling", ["bowling"]],
    ["ビリヤード", "billiards", ["billiards", "pool"]],
    ["ダーツ", "darts", ["darts"]],
    ["パズル", "puzzle", ["puzzle"]],
    ["チェス", "chess", ["chess"]],
    ["トランプ", "playing cards", ["playing cards", "cards", "a deck of cards"]],
    ["オーケストラ", "orchestra", ["orchestra"]],
    ["バイオリン", "violin", ["violin"]],
    ["フルート", "flute", ["flute"]],
    ["トランペット", "trumpet", ["trumpet"]],
    ["サックス", "saxophone", ["saxophone", "sax"]],

    // More food, cooking and drinks.
    ["マッシュルーム", "mushroom", ["mushroom", "mushrooms"]],
  ].map(([kana, english, answers], index) => ({ id: `word-${index + 1}`, kana, english, answers }));

  // Original N5-style listening practice: longer sentences and contrasting details.
  // These are practice materials, not official JLPT exam questions.
  const PHRASES = [
    { id: 'n5-hard-01', japanese: '明日は八時に家を出ます。学校には八時半に着きます。', meaning: "Tomorrow I will leave home at eight. I will arrive at school at half past eight." },
    { id: 'n5-hard-02', japanese: '授業は九時から十二時までです。昼ご飯は十二時半に食べます。', meaning: "Class is from nine until twelve. I will eat lunch at half past twelve." },
    { id: 'n5-hard-03', japanese: '毎朝六時に起きます。でも、日曜日は八時に起きます。', meaning: "I get up at six every morning. But on Sundays I get up at eight." },
    { id: 'n5-hard-04', japanese: '昨日は十一時に寝ました。今日は十時に寝ます。', meaning: "Yesterday I went to bed at eleven. Today I will go to bed at ten." },
    { id: 'n5-hard-05', japanese: '電車は七時二十分に来ます。今は七時十分です。', meaning: "The train comes at seven twenty. It is seven ten now." },
    { id: 'n5-hard-06', japanese: '図書館は午後五時に閉まります。今から一時間、本を読みます。', meaning: "The library closes at five in the afternoon. I will read for an hour from now." },
    { id: 'n5-hard-07', japanese: '土曜日の午前中は働きます。午後は友達と遊びます。', meaning: "I work on Saturday morning. In the afternoon I spend time with a friend." },
    { id: 'n5-hard-08', japanese: '映画は六時に始まります。五時四十分に駅で会いましょう。', meaning: "The film starts at six. Let's meet at the station at five forty." },
    { id: 'n5-hard-09', japanese: '毎日三十分、日本語を勉強します。昨日は一時間勉強しました。', meaning: "I study Japanese for thirty minutes every day. Yesterday I studied for an hour." },
    { id: 'n5-hard-10', japanese: '月曜日と木曜日に学校へ行きます。火曜日は家で勉強します。', meaning: "I go to school on Mondays and Thursdays. On Tuesdays I study at home." },
    { id: 'n5-hard-11', japanese: 'りんごを三つと、バナナを二本ください。みかんはいりません。', meaning: "Please give me three apples and two bananas. I do not need any mandarins." },
    { id: 'n5-hard-12', japanese: 'このパンは一つ百円です。二つ買います。', meaning: "This bread costs one hundred yen each. I will buy two." },
    { id: 'n5-hard-13', japanese: '牛乳を一本買いました。でも、卵は買いませんでした。', meaning: "I bought one bottle of milk. But I did not buy any eggs." },
    { id: 'n5-hard-14', japanese: '青いシャツは二千円です。白いシャツは千五百円です。', meaning: "The blue shirt costs two thousand yen. The white shirt costs one thousand five hundred yen." },
    { id: 'n5-hard-15', japanese: 'コーヒーを二杯と、お茶を一杯お願いします。砂糖はいりません。', meaning: "Two cups of coffee and one cup of tea, please. I do not need sugar." },
    { id: 'n5-hard-16', japanese: '切手を五枚ください。それから、はがきを二枚ください。', meaning: "Please give me five stamps. Then please give me two postcards." },
    { id: 'n5-hard-17', japanese: 'このかばんは高いです。あの小さいかばんを買います。', meaning: "This bag is expensive. I will buy that small bag over there." },
    { id: 'n5-hard-18', japanese: '冷蔵庫に卵が四つあります。牛乳はありません。', meaning: "There are four eggs in the fridge. There is no milk." },
    { id: 'n5-hard-19', japanese: '今日は千円あります。六百円の本を買います。', meaning: "I have one thousand yen today. I will buy a book that costs six hundred yen." },
    { id: 'n5-hard-20', japanese: 'ケーキを四つ買いました。一つは母にあげました。', meaning: "I bought four cakes. I gave one to my mother." },
    { id: 'n5-hard-21', japanese: '駅の前に銀行があります。郵便局は駅の後ろです。', meaning: "There is a bank in front of the station. The post office is behind the station." },
    { id: 'n5-hard-22', japanese: '本は机の上にあります。かばんは机の下です。', meaning: "The book is on the desk. The bag is under the desk." },
    { id: 'n5-hard-23', japanese: '猫は椅子の下にいます。犬はドアの近くにいます。', meaning: "The cat is under the chair. The dog is near the door." },
    { id: 'n5-hard-24', japanese: 'スーパーは銀行の隣です。学校の隣ではありません。', meaning: "The supermarket is next to the bank. It is not next to the school." },
    { id: 'n5-hard-25', japanese: '二階に教室が三つあります。先生の部屋は一階です。', meaning: "There are three classrooms on the second floor. The teachers' room is on the first floor." },
    { id: 'n5-hard-26', japanese: '台所に母がいます。父は庭にいます。', meaning: "My mother is in the kitchen. My father is in the garden." },
    { id: 'n5-hard-27', japanese: '駅までバスで十分です。歩いて二十分です。', meaning: "It takes ten minutes to the station by bus. It takes twenty minutes on foot." },
    { id: 'n5-hard-28', japanese: '学校へは自転車で行きます。でも、雨の日はバスで行きます。', meaning: "I go to school by bicycle. But on rainy days I go by bus." },
    { id: 'n5-hard-29', japanese: 'この道をまっすぐ行ってください。右に小さい公園があります。', meaning: "Please go straight along this road. There is a small park on the right." },
    { id: 'n5-hard-30', japanese: '入口は左です。右のドアから入らないでください。', meaning: "The entrance is on the left. Please do not enter through the door on the right." },
    { id: 'n5-hard-31', japanese: '昨日は魚を食べました。今日は肉を食べたいです。', meaning: "Yesterday I ate fish. Today I want to eat meat." },
    { id: 'n5-hard-32', japanese: '朝ご飯は食べませんでした。でも、お茶を飲みました。', meaning: "I did not eat breakfast. But I drank tea." },
    { id: 'n5-hard-33', japanese: '先週は忙しかったです。今週はあまり忙しくないです。', meaning: "Last week was busy. This week is not very busy." },
    { id: 'n5-hard-34', japanese: '昨日の天気はよくなかったです。今日はいい天気です。', meaning: "The weather was not good yesterday. The weather is nice today." },
    { id: 'n5-hard-35', japanese: '去年は京都に住んでいました。今は東京に住んでいます。', meaning: "Last year I lived in Kyoto. Now I live in Tokyo." },
    { id: 'n5-hard-36', japanese: '昨日、映画を見ました。とてもおもしろかったです。', meaning: "I watched a film yesterday. It was very interesting." },
    { id: 'n5-hard-37', japanese: '日曜日はどこにも行きませんでした。家で本を読みました。', meaning: "I did not go anywhere on Sunday. I read a book at home." },
    { id: 'n5-hard-38', japanese: '今朝は寒くなかったです。でも、今は寒いです。', meaning: "It was not cold this morning. But it is cold now." },
    { id: 'n5-hard-39', japanese: '昨日は宿題がありませんでした。今日はたくさんあります。', meaning: "I did not have any homework yesterday. Today I have a lot." },
    { id: 'n5-hard-40', japanese: '先月、新しい靴を買いました。今日はその靴を履いています。', meaning: "I bought new shoes last month. Today I am wearing those shoes." },
    { id: 'n5-hard-41', japanese: '私は魚が好きです。でも、弟は魚が好きではありません。', meaning: "I like fish. But my younger brother does not like fish." },
    { id: 'n5-hard-42', japanese: '姉は英語が上手です。私はまだあまり上手ではありません。', meaning: "My older sister is good at English. I am not very good at it yet." },
    { id: 'n5-hard-43', japanese: 'この部屋は広いです。でも、少し暗いです。', meaning: "This room is spacious. But it is a little dark." },
    { id: 'n5-hard-44', japanese: '今日は暑いですから、冷たい水を飲みたいです。', meaning: "It is hot today, so I want to drink cold water." },
    { id: 'n5-hard-45', japanese: '明日は休みですから、早く起きません。', meaning: "Tomorrow is a day off, so I will not get up early." },
    { id: 'n5-hard-46', japanese: '母はコーヒーをよく飲みます。父はお茶をよく飲みます。', meaning: "My mother often drinks coffee. My father often drinks tea." },
    { id: 'n5-hard-47', japanese: 'この町は静かです。そして、公園がたくさんあります。', meaning: "This town is quiet. And there are many parks." },
    { id: 'n5-hard-48', japanese: '朝はいつもパンを食べます。でも、今日はご飯を食べました。', meaning: "I always eat bread in the morning. But today I ate rice." },
    { id: 'n5-hard-49', japanese: '私は毎日テレビを見ます。兄はあまり見ません。', meaning: "I watch television every day. My older brother does not watch it very much." },
    { id: 'n5-hard-50', japanese: '赤い花が好きです。でも、今日は白い花を買いました。', meaning: "I like red flowers. But today I bought white flowers." },
    { id: 'n5-hard-51', japanese: '窓を開けてください。ドアは閉めてください。', meaning: "Please open the window. Please close the door." },
    { id: 'n5-hard-52', japanese: 'ここで写真を撮ってもいいです。でも、食べ物を食べてはいけません。', meaning: "You may take photographs here. But you must not eat food." },
    { id: 'n5-hard-53', japanese: '名前を書いてください。それから、この紙を先生に渡してください。', meaning: "Please write your name. Then please give this paper to the teacher." },
    { id: 'n5-hard-54', japanese: '明日、友達と昼ご飯を食べます。その後で、買い物をします。', meaning: "Tomorrow I will eat lunch with a friend. After that I will go shopping." },
    { id: 'n5-hard-55', japanese: 'シャワーを浴びてから、寝ます。まだ宿題があります。', meaning: "I will go to bed after taking a shower. I still have homework." },
    { id: 'n5-hard-56', japanese: '一緒に公園へ行きませんか。三時に家を出ましょう。', meaning: "Would you like to go to the park together? Let's leave home at three." },
    { id: 'n5-hard-57', japanese: '今日は病院へ行きますから、学校を休みます。', meaning: "I am going to the hospital today, so I will be absent from school." },
    { id: 'n5-hard-58', japanese: '明日は母の誕生日です。花を買って、母にあげます。', meaning: "Tomorrow is my mother's birthday. I will buy flowers and give them to her." },
    { id: 'n5-hard-59', japanese: '今、妹は本を読んでいます。私は手紙を書いています。', meaning: "My younger sister is reading a book now. I am writing a letter." },
    { id: 'n5-hard-60', japanese: 'この本を借りてもいいですか。金曜日に返します。', meaning: "May I borrow this book? I will return it on Friday." },

    // More original N5-style situations; existing exercise IDs and recordings stay unchanged.
    { id: 'n5-hard-61', japanese: '傘を電車に忘れました。黒くて長い傘です。', meaning: "I left my umbrella on the train. It is a long black umbrella." },
    { id: 'n5-hard-62', japanese: 'この財布は私のではありません。山田さんのです。', meaning: "This wallet is not mine. It belongs to Yamada." },
    { id: 'n5-hard-63', japanese: '鍵が見つかりません。かばんの中にはありませんでした。', meaning: "I cannot find my key. It was not inside my bag." },
    { id: 'n5-hard-64', japanese: '電話番号をもう一度お願いします。最後の数字が聞こえませんでした。', meaning: "Please tell me the telephone number again. I could not hear the last number." },
    { id: 'n5-hard-65', japanese: '新しい住所を教えてください。手紙を送りたいです。', meaning: "Please tell me your new address. I want to send you a letter." },
    { id: 'n5-hard-66', japanese: 'この荷物は重いです。一緒に持ってください。', meaning: "This luggage is heavy. Please help me carry it." },
    { id: 'n5-hard-67', japanese: '靴を脱いでから、部屋に入ってください。スリッパはここにあります。', meaning: "Please take off your shoes before entering the room. The slippers are here." },
    { id: 'n5-hard-68', japanese: 'お風呂のお湯が熱いです。少し水を入れてください。', meaning: "The bath water is hot. Please add a little cold water." },
    { id: 'n5-hard-69', japanese: '洗濯は終わりました。でも、掃除はまだです。', meaning: "I have finished the laundry. But I have not done the cleaning yet." },
    { id: 'n5-hard-70', japanese: '電気を消してください。もう誰も部屋にいません。', meaning: "Please turn off the light. There is nobody in the room anymore." },
    { id: 'n5-hard-71', japanese: '頭が痛いです。今日は早く寝たいです。', meaning: "I have a headache. I want to go to bed early today." },
    { id: 'n5-hard-72', japanese: '歯が痛いですから、歯医者に行きます。午後の仕事は休みます。', meaning: "I am going to the dentist because my tooth hurts. I will take the afternoon off work." },
    { id: 'n5-hard-73', japanese: 'この薬は食事の後で飲んでください。一日に三回です。', meaning: "Please take this medicine after meals. Take it three times a day." },
    { id: 'n5-hard-74', japanese: '風邪をひきました。熱はありませんが、喉が痛いです。', meaning: "I have caught a cold. I do not have a fever, but my throat hurts." },
    { id: 'n5-hard-75', japanese: '目が悪いですから、眼鏡をかけています。この字は小さくて読めません。', meaning: "I wear glasses because my eyesight is poor. These letters are too small for me to read." },
    { id: 'n5-hard-76', japanese: '少し疲れました。あの椅子に座って休みましょう。', meaning: "I am a little tired. Let's sit on that chair and rest." },
    { id: 'n5-hard-77', japanese: '毎晩、寝る前に歯を磨きます。朝も磨きます。', meaning: "I brush my teeth every night before bed. I brush them in the morning too." },
    { id: 'n5-hard-78', japanese: '足が痛いですから、今日は走りません。ゆっくり歩きます。', meaning: "My foot hurts, so I will not run today. I will walk slowly." },
    { id: 'n5-hard-79', japanese: 'おなかがすきました。でも、晩ご飯まで何も食べません。', meaning: "I am hungry. But I will not eat anything until dinner." },
    { id: 'n5-hard-80', japanese: 'よく手を洗ってください。それから、お菓子を食べてください。', meaning: "Please wash your hands well. Then you can eat the sweets." },
    { id: 'n5-hard-81', japanese: 'このズボンは長いです。もう少し短いのはありますか。', meaning: "These trousers are long. Do you have a slightly shorter pair?" },
    { id: 'n5-hard-82', japanese: 'この服はきれいですが、私には少し小さいです。もっと大きいのを見せてください。', meaning: "These clothes are nice, but they are a little small for me. Please show me a bigger size." },
    { id: 'n5-hard-83', japanese: '赤いのと青いのと、どちらがいいですか。私は青いのがいいです。', meaning: "Which would you prefer, the red one or the blue one? I would prefer the blue one." },
    { id: 'n5-hard-84', japanese: 'お金はここで払ってください。袋はあちらでもらってください。', meaning: "Please pay here. Please collect a bag over there." },
    { id: 'n5-hard-85', japanese: 'この店は現金だけです。カードは使えません。', meaning: "This shop only accepts cash. You cannot use a card." },
    { id: 'n5-hard-86', japanese: 'すみません、これを二つに分けてください。友達と半分ずつ食べます。', meaning: "Excuse me, please divide this into two. My friend and I will each eat half." },
    { id: 'n5-hard-87', japanese: 'この牛乳はもう古いです。飲まないでください。', meaning: "This milk is already old. Please do not drink it." },
    { id: 'n5-hard-88', japanese: '持って帰りますから、箱に入れてください。スプーンもお願いします。', meaning: "I will take it home, so please put it in a box. A spoon too, please." },
    { id: 'n5-hard-89', japanese: 'これを友達にあげたいです。きれいな紙で包んでください。', meaning: "I want to give this to a friend. Please wrap it in nice paper." },
    { id: 'n5-hard-90', japanese: '小さいお金がありません。一万円でもいいですか。', meaning: "I do not have any small change. Is a ten-thousand-yen note all right?" },
    { id: 'n5-hard-91', japanese: 'ここに車を止めないでください。向こうに駐車場があります。', meaning: "Please do not park your car here. There is a car park over there." },
    { id: 'n5-hard-92', japanese: '次の角を左に曲がってください。橋を渡ってはいけません。', meaning: "Please turn left at the next corner. Do not cross the bridge." },
    { id: 'n5-hard-93', japanese: 'このバスは駅に行きません。駅へはあのバスに乗ってください。', meaning: "This bus does not go to the station. Please take that bus to the station." },
    { id: 'n5-hard-94', japanese: '電車を降りてから、バスに乗ります。駅から家まで少し遠いです。', meaning: "After getting off the train, I take a bus. My home is a little far from the station." },
    { id: 'n5-hard-95', japanese: '切符をなくしました。どこで新しい切符を買えますか。', meaning: "I have lost my ticket. Where can I buy a new one?" },
    { id: 'n5-hard-96', japanese: '出口は二つあります。東の出口で待っています。', meaning: "There are two exits. I will be waiting at the east exit." },
    { id: 'n5-hard-97', japanese: '歩いて行くと遠いです。タクシーで行きませんか。', meaning: "It is far to go on foot. Shall we take a taxi?" },
    { id: 'n5-hard-98', japanese: 'この席は空いていますか。隣に座ってもいいですか。', meaning: "Is this seat free? May I sit next to you?" },
    { id: 'n5-hard-99', japanese: 'バスに乗る前に、お金を用意してください。降りる時は払いません。', meaning: "Please have your money ready before getting on the bus. You do not pay when you get off." },
    { id: 'n5-hard-100', japanese: '急いでください。電車がもう来ています。', meaning: "Please hurry. The train is already arriving." },
    { id: 'n5-hard-101', japanese: '田中さんはまだ来ていません。もう少し待ちましょう。', meaning: "Tanaka has not arrived yet. Let's wait a little longer." },
    { id: 'n5-hard-102', japanese: '今、電話をしてもいいですか。忙しい時は、後でかけます。', meaning: "May I call you now? If you are busy, I will call later." },
    { id: 'n5-hard-103', japanese: 'すみません、今日は行けません。また今度、一緒に行きたいです。', meaning: "Sorry, I cannot go today. I would like to go with you another time." },
    { id: 'n5-hard-104', japanese: '兄から手紙が来ました。来週、こちらに遊びに来ます。', meaning: "I received a letter from my older brother. He is coming here for a visit next week." },
    { id: 'n5-hard-105', japanese: '祖母は一人で住んでいます。私は毎週、電話をかけます。', meaning: "My grandmother lives alone. I call her every week." },
    { id: 'n5-hard-106', japanese: '弟はまだ小さいです。一人で外に出ないでくださいと、母が言いました。', meaning: "My younger brother is still little. Our mother told him not to go outside alone." },
    { id: 'n5-hard-107', japanese: '日曜日に友達を家に呼びます。一緒に料理を作ります。', meaning: "I will invite a friend to my home on Sunday. We will cook together." },
    { id: 'n5-hard-108', japanese: 'この写真の人は誰ですか。父ではなくて、父の兄です。', meaning: "Who is the person in this photograph? It is not my father; it is my father's older brother." },
    { id: 'n5-hard-109', japanese: '妹は私より背が高いです。でも、兄より低いです。', meaning: "My younger sister is taller than me. But she is shorter than my older brother." },
    { id: 'n5-hard-110', japanese: '昨日、友達に本を貸しました。友達はまだ読んでいます。', meaning: "I lent a book to a friend yesterday. My friend is still reading it." },
    { id: 'n5-hard-111', japanese: '漢字は分かりますが、読み方が分かりません。平仮名で書いてください。', meaning: "I understand the kanji, but I do not know how to read it. Please write it in hiragana." },
    { id: 'n5-hard-112', japanese: 'この言葉はどういう意味ですか。辞書で調べましたが、よく分かりません。', meaning: "What does this word mean? I looked it up in a dictionary, but I do not really understand." },
    { id: 'n5-hard-113', japanese: '先生は黒板に何か書いています。ノートに写してください。', meaning: "The teacher is writing something on the blackboard. Please copy it into your notebook." },
    { id: 'n5-hard-114', japanese: 'この問題は難しいです。簡単な問題から始めましょう。', meaning: "This question is difficult. Let's start with an easy question." },
    { id: 'n5-hard-115', japanese: '鉛筆を忘れました。すみません、一本貸してください。', meaning: "I forgot my pencil. Excuse me, please lend me one." },
    { id: 'n5-hard-116', japanese: '本を閉じて、話を聞いてください。今は何も書かないでください。', meaning: "Please close your book and listen. Do not write anything now." },
    { id: 'n5-hard-117', japanese: '来週、試験があります。今週は毎晩、図書館で勉強します。', meaning: "There is an exam next week. This week I will study at the library every evening." },
    { id: 'n5-hard-118', japanese: '今、絵を描いています。音楽は聞いていません。', meaning: "I am drawing a picture now. I am not listening to music." },
    { id: 'n5-hard-119', japanese: '泳ぐのが好きです。いつもプールで泳ぎます。海には行きません。', meaning: "I like swimming. I always swim in a pool. I do not go to the sea." },
    { id: 'n5-hard-120', japanese: '休みの日は山に登りたいです。でも、明日は雨ですから、家で映画を見ます。', meaning: "I want to climb a mountain on my day off. But it will rain tomorrow, so I will watch a film at home." },
  ];

  const STORAGE_KEY = 'katakana-quest-progress-v1';
  const QUEST_SIZE = 10;
  const LISTENING_SIZE = 10;
  let today = dateKey(new Date());
  let state = loadState();
  let listeningAttempt = null;

  const elements = {
    questView: document.querySelector('#quest-view'),
    listeningView: document.querySelector('#listening-view'),
    kanjiView: document.querySelector('#kanji-view'),
    tabs: [...document.querySelectorAll('[data-view]')],
    todayLabel: document.querySelector('#today-label'),
    correctCount: document.querySelector('#correct-count'),
    wordsUsed: document.querySelector('#words-used'),
    cardPrompt: document.querySelector('#card-prompt'),
    reviewCount: document.querySelector('#review-count'),
    reviewEmpty: document.querySelector('#review-empty'),
    reviewList: document.querySelector('#review-list'),
    progressFill: document.querySelector('#progress-fill'),
    practiceCard: document.querySelector('#practice-card'),
    kanaWord: document.querySelector('#kana-word'),
    answerForm: document.querySelector('#answer-form'),
    answerInput: document.querySelector('#answer-input'),
    submitAnswer: document.querySelector('#submit-answer'),
    feedback: document.querySelector('#feedback'),
    gradeOverride: document.querySelector('#katakana-grade-override'),
    listeningCount: document.querySelector('#listening-count'),
    listeningProgress: document.querySelector('#listening-progress'),
    listeningStep: document.querySelector('#listening-step'),
    listeningPrompt: document.querySelector('#listening-prompt'),
    listeningInstruction: document.querySelector('#listening-instruction'),
    listeningPlay: document.querySelector('#listening-play'),
    audioStatus: document.querySelector('#audio-status'),
    listeningForm: document.querySelector('#listening-form'),
    listeningInput: document.querySelector('#listening-input'),
    listeningNotSure: document.querySelector('#listening-not-sure'),
    listeningAssistActions: document.querySelector('#listening-assist-actions'),
    listeningFeedback: document.querySelector('#listening-feedback'),
    listeningTranscript: document.querySelector('#listening-transcript'),
    listeningMeaning: document.querySelector('#listening-meaning'),
    listeningAttempt: document.querySelector('#listening-attempt'),
    listeningMarks: [...document.querySelectorAll('[data-listening-mark]')],
    listeningGradeOverride: document.querySelector('#listening-grade-override'),
    listeningNext: document.querySelector('#listening-next'),
    listeningMarkActions: document.querySelector('#listening-mark-actions'),
    listeningGradePrompt: document.querySelector('#listening-grade-prompt'),
    listeningGradeStatus: document.querySelector('#listening-grade-status'),
    listeningJapanese: document.querySelector('#listening-japanese'),
    listeningDone: document.querySelector('#listening-done'),
    listeningSummary: document.querySelector('#listening-summary'),
    listeningRestart: document.querySelector('#listening-restart'),
    listeningDate: document.querySelector('#listening-date'),
    listeningReviewCount: document.querySelector('#listening-review-count'),
    listeningReviewEmpty: document.querySelector('#listening-review-empty'),
    listeningReviewList: document.querySelector('#listening-review-list'),
    resetProgress: document.querySelector('#reset-progress'),
  };

  function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function loadState() {
    try {
      const saved = JSON.parse((window.PracticeStorage || localStorage).getItem(STORAGE_KEY) || '{}');
      return {
        usedWords: Array.isArray(saved.usedWords) ? saved.usedWords : [],
        wrongAnswers: Array.isArray(saved.wrongAnswers) ? saved.wrongAnswers : [],
        katakanaReviewQueue: Array.isArray(saved.katakanaReviewQueue) ? saved.katakanaReviewQueue : [],
        lastKatakanaGrade: saved.lastKatakanaGrade && typeof saved.lastKatakanaGrade === 'object' ? saved.lastKatakanaGrade : null,
        listeningSession: saved.listeningSession && typeof saved.listeningSession === 'object' ? saved.listeningSession : null,
        listeningDailyStats: saved.listeningDailyStats && typeof saved.listeningDailyStats === 'object' ? saved.listeningDailyStats : {},
        usedListeningPhrases: Array.isArray(saved.usedListeningPhrases)
          ? saved.usedListeningPhrases
          : (Array.isArray(saved.listeningAnswers) ? saved.listeningAnswers.filter(Boolean).map((answer) => answer.id) : []),
        completedListeningPhrases: Array.isArray(saved.completedListeningPhrases) ? saved.completedListeningPhrases : [],
        listeningNoRepeatVersion: saved.listeningNoRepeatVersion || 0,
        listeningReview: Array.isArray(saved.listeningReview) ? saved.listeningReview : [],
        listeningCompletedDays: [...new Set([
          ...(Array.isArray(saved.listeningCompletedDays) ? saved.listeningCompletedDays : []),
          ...(saved.listeningSession && Array.isArray(saved.listeningSession.answers)
            && saved.listeningSession.answers.length >= LISTENING_SIZE ? [saved.listeningSession.date] : []),
        ])].filter((date) => typeof date === 'string'),
        days: saved.days && typeof saved.days === 'object' ? saved.days : {},
        currentQuestion: saved.currentQuestion && typeof saved.currentQuestion === 'object' ? saved.currentQuestion : null,
      };
    } catch {
      return { usedWords: [], wrongAnswers: [], lastKatakanaGrade: null, listeningSession: null, usedListeningPhrases: [], completedListeningPhrases: [], listeningReview: [], listeningCompletedDays: [], days: {}, currentQuestion: null };
    }
  }

  function saveState() {
    state.listeningDailyStats ||= {};
    const session = state.listeningSession;
    if (session?.date && Array.isArray(session.answers)) {
      const previous = state.listeningDailyStats[session.date]?.previous || 0;
      state.listeningDailyStats[session.date] = { previous, correct: previous + session.answers.filter(answer => answer.gotIt).length };
    }
    (window.PracticeStorage || localStorage).setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getToday() {
    if (!state.days[today]) state.days[today] = { correct: 0, completed: false, accuracy: { correct: 0, attempted: 0, partial: false } };
    state.days[today].accuracy ||= { correct: 0, attempted: 0, partial: true };
    return state.days[today];
  }

  function chooseQuestion() {
    const available = WORDS.filter((word) => !state.usedWords.includes(word.id));
    if (!available.length) {
      const missed = new Set(state.wrongAnswers.filter(Boolean).map((entry) => entry.wordId));
      state.katakanaReviewQueue = (state.katakanaReviewQueue || []).filter((id) => missed.has(id) && WORDS.some((word) => word.id === id));
      if (!state.katakanaReviewQueue.length) state.katakanaReviewQueue = [...missed].filter((id) => WORDS.some((word) => word.id === id));
      const nextId = state.katakanaReviewQueue.shift();
      const word = WORDS.find((entry) => entry.id === nextId);
      if (!word) return null;
      state.currentQuestion = { date: today, wordId: word.id, review: true };
      saveState();
      return word;
    }
    const word = available[Math.floor(Math.random() * available.length)];
    state.usedWords.push(word.id);
    state.currentQuestion = { date: today, wordId: word.id };
    saveState();
    return word;
  }

  function currentWord() {
    const question = state.currentQuestion;
    if (!question || question.date !== today) return null;
    return WORDS.find((word) => word.id === question.wordId) || null;
  }

  function normalize(value) {
    return value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, 'and').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  function formatToday() {
    return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  }

  function setView(view) {
    elements.questView.hidden = view !== 'quest';
    elements.listeningView.hidden = view !== 'listening';
    elements.kanjiView.hidden = view !== 'kanji';
    elements.tabs.forEach((tab) => {
      const active = tab.dataset.view === view;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    stopListeningAudio();
    if (view === 'quest') refreshKatakanaDay();
    if (view === 'listening') refreshListeningDay();
    if (view === 'kanji') window.dispatchEvent(new Event('kanji:open'));
  }

  function renderStats() {
    const day = getToday();
    elements.todayLabel.textContent = formatToday();
    elements.correctCount.textContent = String(day.correct);
    elements.progressFill.style.width = `${Math.min(day.correct / QUEST_SIZE, 1) * 100}%`;
    elements.wordsUsed.textContent = `${state.usedWords.length} word${state.usedWords.length === 1 ? '' : 's'} used`;
    renderKatakanaCorrection();
  }

  function correctableKatakanaWord() {
    const grade = state.lastKatakanaGrade;
    if (!grade || grade.date !== today || typeof grade.correct !== 'boolean') return null;
    return WORDS.find((word) => word.id === grade.wordId) || null;
  }

  function renderKatakanaCorrection() {
    const word = correctableKatakanaWord();
    elements.gradeOverride.hidden = !word;
    if (word) {
      elements.gradeOverride.textContent = state.lastKatakanaGrade.correct ? 'I got the last one wrong' : 'I got the last one right';
      elements.gradeOverride.setAttribute('aria-label', `${elements.gradeOverride.textContent}: ${word.kana}`);
    }
  }

  function renderReview() {
    const entries = state.wrongAnswers
      .filter((entry) => entry && typeof entry.wordId === 'string')
      .map((entry) => ({ entry, word: WORDS.find((word) => word.id === entry.wordId) }))
      .filter(({ word }) => word)
      .reverse();
    elements.reviewCount.textContent = `${entries.length} word${entries.length === 1 ? '' : 's'}`;
    elements.reviewEmpty.hidden = entries.length > 0;
    elements.reviewList.replaceChildren();
    entries.forEach(({ entry, word }) => {
      const item = document.createElement('li');
      item.className = 'review-item';
      const kana = document.createElement('span');
      kana.className = 'review-kana';
      kana.lang = 'ja';
      kana.textContent = word.kana;
      const details = document.createElement('div');
      details.className = 'review-details';
      const answer = document.createElement('strong');
      answer.textContent = word.english;
      const attempt = document.createElement('span');
      attempt.textContent = `You wrote: ${entry.givenAnswer || '—'}`;
      details.append(answer, attempt);
      item.append(kana, details);
      elements.reviewList.appendChild(item);
    });
  }

  function setFeedback(kind, title, message) {
    elements.practiceCard.classList.remove('is-correct', 'is-wrong');
    if (kind !== 'is-neutral') elements.practiceCard.classList.add(kind);
    elements.feedback.hidden = false;
    elements.feedback.className = `feedback ${kind}`;
    const symbol = document.createElement('span');
    symbol.className = 'feedback-symbol';
    symbol.setAttribute('aria-hidden', 'true');
    symbol.textContent = kind === 'is-correct' ? '✦' : kind === 'is-wrong' ? '✕' : '•';
    const copy = document.createElement('div');
    copy.className = 'feedback-copy';
    const heading = document.createElement('strong');
    heading.textContent = title;
    const detail = document.createElement('span');
    detail.textContent = message;
    copy.append(heading, detail);
    const flourish = document.createElement('span');
    flourish.className = 'feedback-flourish';
    flourish.setAttribute('aria-hidden', 'true');
    flourish.textContent = kind === 'is-correct' ? '✦  ✧  ✦' : kind === 'is-wrong' ? '↺' : '';
    elements.feedback.replaceChildren(symbol, copy, flourish);
  }

  function setAudioStatus(message) {
    elements.audioStatus.textContent = message;
    elements.audioStatus.hidden = false;
  }

  function stopListeningAudio() {
    window.JapaneseAudio.stop();
  }

  function getListeningSession() {
    const date = dateKey(new Date());
    const session = state.listeningSession;
    const phraseIds = new Set(PHRASES.map((phrase) => phrase.id));
    state.completedListeningPhrases ||= [];
    for (const answer of session?.answers || []) {
      state.completedListeningPhrases = state.completedListeningPhrases.filter(id => id !== answer.id);
      if (answer.gotIt) state.completedListeningPhrases.push(answer.id);
    }
    const completed = new Set(state.completedListeningPhrases);
    state.listeningReview = state.listeningReview.filter(answer => answer && !completed.has(answer.id));
    state.usedListeningPhrases = [...new Set([...state.usedListeningPhrases, ...completed])];
    // Remove already understood prompts from the unanswered portion of a saved set.
    if (session && Array.isArray(session.answers) && Array.isArray(session.phraseIds)) {
      const count = session.answers.length;
      const pending = session.phraseIds.slice(count).filter(id => !completed.has(id));
      if (pending.length !== session.phraseIds.length - count) {
        session.phraseIds = [...session.phraseIds.slice(0, count), ...pending];
        saveState();
      }
    }
    // Retired exercises must disappear from saved review and selection history too.
    state.listeningReview = state.listeningReview.filter((answer) => answer && phraseIds.has(answer.id));
    state.usedListeningPhrases = state.usedListeningPhrases.filter((id) => phraseIds.has(id));
    if (session && session.date === date
      && Array.isArray(session.phraseIds) && session.phraseIds.length <= LISTENING_SIZE
      && new Set(session.phraseIds).size === session.phraseIds.length
      && session.phraseIds.every((id) => phraseIds.has(id))
      && Array.isArray(session.answers) && session.answers.length <= session.phraseIds.length) return session;

    stopListeningAudio();
    listeningAttempt = null;
    const used = new Set(state.usedListeningPhrases.filter((id) => phraseIds.has(id)));
    // Most recently missed phrases lead the daily ten, even if used in this cycle.
    const selected = [...new Set(state.listeningReview.filter(Boolean).map((answer) => answer.id).reverse())]
      .filter((id) => phraseIds.has(id)).slice(0, LISTENING_SIZE);
    selected.forEach((id) => used.add(id));
    while (selected.length < LISTENING_SIZE) {
      let available = PHRASES.filter((phrase) => !used.has(phrase.id));
      // Unanswered reservations may be retried, but understood phrases are retired permanently.
      if (!available.length) available = PHRASES.filter(phrase => !completed.has(phrase.id) && !selected.includes(phrase.id));
      if (!available.length) break;
      const phrase = available[Math.floor(Math.random() * available.length)];
      selected.push(phrase.id);
      used.add(phrase.id);
    }
    state.usedListeningPhrases = [...used];
    saveState(); // Keep the departing day’s listening count before replacing its session.
    state.listeningSession = { date, phraseIds: selected, answers: [] };
    saveState();
    return state.listeningSession;
  }

  function currentListeningPhrase() {
    const session = getListeningSession();
    const index = session.showGradedAnswer ? session.answers.length - 1 : session.answers.length;
    return PHRASES.find((phrase) => phrase.id === session.phraseIds[index]);
  }

  function refreshListeningDay() {
    if (state.listeningSession && state.listeningSession.date === dateKey(new Date())) return false;
    renderListening();
    return true;
  }

  function refreshKatakanaDay() {
    const date = dateKey(new Date());
    if (today === date) return false;
    today = date;
    renderQuestion();
    return true;
  }

  function refreshDailyPractice() {
    const katakanaChanged = refreshKatakanaDay();
    const listeningChanged = refreshListeningDay();
  }

  function playListening(phrase) {
    window.JapaneseAudio.playListening(phrase, setAudioStatus);
  }

  const listeningMiss = document.querySelector('#listening-miss');
  const listeningMissStatus = document.querySelector('#listening-miss-audio-status');
  let missedPhrase = null;

  function showListeningMiss(phrase) {
    missedPhrase = phrase;
    document.querySelector('#listening-miss-japanese').textContent = phrase.japanese;
    document.querySelector('#listening-miss-meaning').textContent = phrase.meaning;
    listeningMissStatus.textContent = '';
    listeningMiss.showModal();
  }

  document.querySelector('#listening-miss-replay').addEventListener('click', () => {
    if (!listeningMiss.open || !missedPhrase) return;
    window.JapaneseAudio.playListening(missedPhrase, (message) => {
      listeningMissStatus.textContent = message;
    });
  });
  listeningMiss.addEventListener('close', () => {
    missedPhrase = null;
    stopListeningAudio();
  });

  function renderListeningReview() {
    const saved = state.listeningReview
      .filter((answer) => answer && typeof answer.id === 'string')
      .map((answer) => ({ answer, phrase: PHRASES.find((phrase) => phrase.id === answer.id) }))
      .filter(({ phrase }) => phrase);
    elements.listeningReviewCount.textContent = `${saved.length} phrase${saved.length === 1 ? '' : 's'}`;
    elements.listeningReviewEmpty.hidden = saved.length > 0;
    elements.listeningReviewList.replaceChildren();
    saved.forEach(({ answer, phrase }) => {
      const item = document.createElement('li');
      item.className = 'review-item listening-review-item';
      const replay = document.createElement('button');
      replay.type = 'button';
      replay.className = 'review-play';
      replay.textContent = '▶ Replay';
      replay.setAttribute('aria-label', `Replay Japanese phrase ${PHRASES.indexOf(phrase) + 1}`);
      replay.addEventListener('click', () => playListening(phrase));
      const details = document.createElement('div');
      details.className = 'review-details';
      const meaning = document.createElement('strong');
      meaning.textContent = phrase.meaning;
      const attempt = document.createElement('span');
      attempt.textContent = answer.translation ? `You wrote: ${answer.translation}` : 'Not sure';
      details.append(meaning, attempt);
      item.append(replay, details);
      elements.listeningReviewList.appendChild(item);
    });
  }

  function renderListeningCorrection() {
    const session = getListeningSession();
    const answer = session.answers.at(-1);
    elements.listeningGradeOverride.hidden = !answer;
    // Keep 'I don’t know' full width before a grade exists; split the row for a correction.
    elements.listeningAssistActions.classList.toggle('has-correction', Boolean(answer) && !elements.listeningNotSure.hidden);
    if (answer) {
      elements.listeningGradeOverride.textContent = answer.gotIt ? 'I got the last one wrong' : 'I got the last one right';
      const phrase = PHRASES.find((entry) => entry.id === answer.id);
      elements.listeningGradeOverride.setAttribute('aria-label', elements.listeningGradeOverride.textContent + ': ' + phrase.meaning);
    }
  }

  elements.listeningGradeOverride.addEventListener('click', () => {
    if (refreshListeningDay()) return;
    const session = getListeningSession();
    const answer = session.answers.at(-1);
    if (!answer) return;
    const phrase = PHRASES.find((entry) => entry.id === answer.id);
    answer.gotIt = !answer.gotIt;
    window.JapaneseCloud?.record('listening', phrase, answer, answer.gotIt);
    state.completedListeningPhrases = state.completedListeningPhrases.filter(id => id !== answer.id);
    if (answer.gotIt) state.completedListeningPhrases.push(answer.id);
    answer.manuallyGraded = true;
    state.listeningReview = state.listeningReview.filter((entry) => entry && entry.id !== answer.id);
    if (!answer.gotIt) state.listeningReview.push({ id: answer.id, translation: answer.translation });
    saveState();
    renderListeningCorrection();
    renderListeningReview();
    if (session.answers.length >= session.phraseIds.length) {
      elements.listeningRestart.hidden = !PHRASES.some(phrase => !state.completedListeningPhrases.includes(phrase.id));
      const understood = session.answers.filter((entry) => entry.gotIt).length;
      elements.listeningSummary.textContent = `You marked ${understood} of ${session.phraseIds.length} as understood. Correct phrases will not be asked again. Continue with saved misses and unseen phrases, if any remain.`;
    }
    if (!answer.gotIt) {
      stopListeningAudio();
      showListeningMiss(phrase);
    }
  });

  function renderListening() {
    const session = getListeningSession();
    const count = session.answers.length;
    const graded = Boolean(session.showGradedAnswer && count);
    const done = count >= session.phraseIds.length && !graded;
    elements.listeningDate.textContent = formatToday();
    elements.listeningCount.textContent = String(count);
    elements.listeningProgress.style.width = `${session.phraseIds.length ? count / session.phraseIds.length * 100 : 0}%`;
    elements.listeningStep.textContent = done ? 'Complete' : `Phrase ${graded ? count : count + 1} of ${session.phraseIds.length}`;
    elements.listeningPrompt.hidden = done;
    elements.listeningInstruction.textContent = 'Listen again if you need to. Catch the times, quantities, negatives and changes of plan.';
    elements.listeningForm.hidden = done || graded;
    elements.listeningNotSure.hidden = done || graded;
    elements.listeningFeedback.hidden = true;
    elements.listeningNext.hidden = !graded;
    elements.listeningMarkActions.hidden = done || graded || listeningAttempt === null;
    elements.listeningGradePrompt.hidden = graded;
    elements.listeningGradeStatus.hidden = !graded;
    elements.listeningTranscript.hidden = true;
    window.KanjiTooltips.render(elements.listeningJapanese, '');
    elements.listeningDone.hidden = !done;
    const remaining = PHRASES.some(phrase => !state.completedListeningPhrases.includes(phrase.id));
    elements.listeningRestart.hidden = !done || !remaining;
    if (done && !session.phraseIds.length) elements.listeningSummary.textContent = 'No new listening exercises remain. Correct phrases stay completed; any saved misses can still be reviewed.';
    elements.audioStatus.hidden = true;
    elements.listeningInput.value = '';
    if (done && session.phraseIds.length) {
      const understood = session.answers.filter((answer) => answer && answer.gotIt).length;
      elements.listeningSummary.textContent = `You marked ${understood} of ${session.phraseIds.length} as understood. Correct phrases will not be asked again. Continue with saved misses and unseen phrases, if any remain.`;
    }
    if (graded) {
      const answer = session.answers.at(-1);
      const phrase = currentListeningPhrase();
      elements.listeningMeaning.textContent = phrase.meaning;
      elements.listeningAttempt.textContent = answer.translation || 'Not sure';
      window.KanjiTooltips.render(elements.listeningJapanese, phrase.japanese);
      elements.listeningTranscript.hidden = false;
      elements.listeningFeedback.hidden = false;
      elements.listeningInstruction.textContent = 'Answer checked. Correct the grade if needed, then continue.';
      elements.listeningGradeStatus.textContent = answer.gotIt ? 'Marked as correct.' : 'Marked as wrong. Saved for review.';
      elements.listeningNext.textContent = count === LISTENING_SIZE ? 'See today’s result →' : 'Next phrase →';
    }
    renderListeningCorrection();
    renderListeningReview();
  }

  function submitListening(event, allowBlank = false) {
    event.preventDefault();
    if (refreshListeningDay() || getListeningSession().showGradedAnswer) return;
    const phrase = currentListeningPhrase();
    if (!phrase) return;
    const translation = elements.listeningInput.value.trim();
    if (!translation && !allowBlank) {
      elements.listeningInput.focus();
      return;
    }
    listeningAttempt = translation;
    elements.listeningForm.hidden = true;
    elements.listeningNotSure.hidden = true;
    elements.listeningMarkActions.hidden = false;
    renderListeningCorrection();
    elements.listeningMeaning.textContent = phrase.meaning;
    elements.listeningAttempt.textContent = listeningAttempt || 'Not sure';
    window.KanjiTooltips.render(elements.listeningJapanese, phrase.japanese);
    elements.listeningTranscript.hidden = false;
    elements.listeningInstruction.textContent = 'Read the Japanese and replay the audio before marking your answer.';
    elements.listeningFeedback.hidden = false;
  }

  function markListening(gotIt) {
    if (refreshListeningDay()) return;
    if (getListeningSession().showGradedAnswer) return;
    if (listeningAttempt === null) return; // Grade only after the translation has been compared.
    const phrase = currentListeningPhrase();
    if (!phrase) return;
    const session = getListeningSession();
    const answer = { id: phrase.id, translation: listeningAttempt, gotIt };
    window.JapaneseCloud?.record('listening', phrase, answer, gotIt);
    session.answers.push(answer);
    state.completedListeningPhrases = state.completedListeningPhrases.filter(id => id !== phrase.id);
    if (gotIt) state.completedListeningPhrases.push(phrase.id);
    if (session.answers.length === LISTENING_SIZE && !state.listeningCompletedDays.includes(session.date)) {
      state.listeningCompletedDays.push(session.date);
    }
    state.listeningReview = state.listeningReview.filter((answer) => answer && answer.id !== phrase.id);
    if (!gotIt) state.listeningReview.push({ id: phrase.id, translation: listeningAttempt });
    listeningAttempt = null;
    session.showGradedAnswer = false;
    saveState();
    stopListeningAudio();
    renderListening();
    if (elements.listeningDone.hidden) elements.listeningPlay.focus();
    else elements.listeningRestart.focus();
    if (gotIt) window.PracticeUI.win();
    else showListeningMiss(phrase);
  }

  function renderQuestion() {
    const day = getToday();
    renderStats();
    elements.cardPrompt.textContent = 'Translate this word';
    elements.answerForm.hidden = false;
    elements.practiceCard.classList.remove('is-correct', 'is-wrong');
    const gradedWord = state.lastKatakanaGrade?.showResult ? correctableKatakanaWord() : null;
    if (gradedWord) {
      elements.kanaWord.textContent = gradedWord.kana;
      elements.answerInput.value = state.lastKatakanaGrade.givenAnswer || '';
      elements.cardPrompt.textContent = state.lastKatakanaGrade.reviewing ? 'Review a missed word' : 'Translate this word';
      showFeedback(state.lastKatakanaGrade.correct, gradedWord);
      if (day.completed) elements.submitAnswer.textContent = 'Finish today’s quest →';
      return;
    }
    if (day.completed) {
      elements.cardPrompt.textContent = 'All done for today';
      elements.kanaWord.textContent = '✦';
      elements.answerForm.hidden = true;
      setFeedback('is-correct', 'Quest complete! 🎉', '10 right answers today. Your calendar is stamped.');
      return;
    }
    let word = currentWord();
    if (!word) word = chooseQuestion();
    if (!word) {
      elements.cardPrompt.textContent = 'Practice complete';
      elements.kanaWord.textContent = '—';
      elements.answerForm.hidden = true;
      setFeedback('is-neutral', 'Word bank complete', 'Every available word has been used and no missed words are waiting for review.');
      return;
    }
    elements.cardPrompt.textContent = state.currentQuestion?.review ? 'Review a missed word' : 'Translate this word';
    elements.kanaWord.textContent = word.kana;
    elements.answerInput.value = '';
    elements.answerInput.disabled = false;
    elements.submitAnswer.disabled = false;
    elements.submitAnswer.innerHTML = 'Check answer <span aria-hidden="true">↗</span>';
    elements.feedback.hidden = true;
    elements.feedback.className = 'feedback';
    requestAnimationFrame(() => {
      if (!elements.questView.hidden) elements.answerInput.focus();
    });
  }

  function showFeedback(correct, word) {
    setFeedback(
      correct ? 'is-correct' : 'is-wrong',
      correct ? 'Yes! You got it! 🎉' : 'Not this time',
      correct ? `${word.kana} = ${word.english}. Great reading!` : `The answer is ${word.english}. Saved for review below.`,
    );
    elements.answerInput.disabled = true;
    elements.submitAnswer.disabled = false;
    elements.submitAnswer.textContent = 'Next word  →';
  }

  function submitAnswer(event, dontKnow = false) {
    event.preventDefault();
    if (refreshKatakanaDay()) return;
    if (elements.answerInput.disabled) {
      if (state.lastKatakanaGrade) state.lastKatakanaGrade.showResult = false;
      state.currentQuestion = null;
      saveState();
      renderQuestion();
      return;
    }
    const word = currentWord();
    if (!word) return;
    if (!elements.answerInput.value.trim() && !dontKnow) {
      elements.answerInput.focus();
      return;
    }
    const correct = word.answers.some((answer) => normalize(answer) === normalize(elements.answerInput.value));
    const reviewing = Boolean(state.currentQuestion?.review);
    state.lastKatakanaGrade = { date: today, wordId: word.id, givenAnswer: elements.answerInput.value.trim(), correct, reviewing, showResult: false, accuracyTracked: true };
    const accuracy = getToday().accuracy;
    accuracy.attempted += 1;
    if (correct) accuracy.correct += 1;
    window.JapaneseCloud?.record('katakana', word, state.lastKatakanaGrade, state.lastKatakanaGrade.correct);
    state.wrongAnswers = state.wrongAnswers.filter((answer) => answer && answer.wordId !== word.id);
    if (correct) {
      getToday().correct += 1;
      renderReview();
    }
    else {
      state.wrongAnswers.push({ wordId: word.id, givenAnswer: elements.answerInput.value.trim() });
      renderReview();
    }
    state.currentQuestion = null;
    getToday().completed = getToday().correct >= QUEST_SIZE;
    saveState();
    renderQuestion();
    window.JapaneseAudio.speak(word.kana);
    if (correct) window.PracticeUI.win();
    else window.PracticeUI.notice(`${word.kana} = ${word.english}`);
  }

  elements.gradeOverride.addEventListener('click', () => {
    if (refreshKatakanaDay()) return;
    const word = correctableKatakanaWord();
    if (!word) return;
    const grade = state.lastKatakanaGrade;
    grade.correct = !grade.correct;
    grade.manuallyGraded = true;
    const day = getToday();
    day.correct = Math.max(0, day.correct + (grade.correct ? 1 : -1));
    if (grade.accuracyTracked) day.accuracy.correct = Math.max(0, day.accuracy.correct + (grade.correct ? 1 : -1));
    day.completed = day.correct >= QUEST_SIZE;
    window.JapaneseCloud?.record('katakana', word, state.lastKatakanaGrade, state.lastKatakanaGrade.correct);
    state.wrongAnswers = state.wrongAnswers.filter((answer) => answer && answer.wordId !== word.id);
    if (!grade.correct) state.wrongAnswers.push({ wordId: word.id, givenAnswer: grade.givenAnswer });
    saveState();
    const typed = elements.answerInput.value;
    renderReview();
    renderQuestion();
    if (!elements.answerInput.disabled) elements.answerInput.value = typed;
  });

  document.querySelector('#katakana-dont-know').addEventListener('click', (event) => { elements.answerInput.value = ''; submitAnswer(event, true); });
  elements.answerForm.addEventListener('submit', submitAnswer);
  elements.tabs.forEach((tab) => tab.addEventListener('click', () => setView(tab.dataset.view)));
  elements.listeningPlay.addEventListener('click', () => {
    refreshListeningDay();
    const phrase = currentListeningPhrase();
    if (phrase) playListening(phrase);
  });
  elements.listeningForm.addEventListener('submit', submitListening);
  elements.listeningNotSure.addEventListener('click', (event) => { submitListening(event, true); markListening(false); });
  elements.listeningMarks.forEach((button) => button.addEventListener('click', () => markListening(button.dataset.listeningMark === 'got')));
  elements.listeningNext.addEventListener('click', () => {
    if (refreshListeningDay()) return;
    const session = getListeningSession();
    if (!session.showGradedAnswer) return;
    session.showGradedAnswer = false;
    saveState();
    stopListeningAudio();
    renderListening();
    if (session.answers.length === LISTENING_SIZE) elements.listeningRestart.focus();
    else elements.listeningPlay.focus();
  });
  elements.listeningRestart.addEventListener('click', () => {
    stopListeningAudio();
    const session = getListeningSession();
    if (session.answers.length < session.phraseIds.length) return;
    saveState();
    state.listeningDailyStats[session.date].previous = state.listeningDailyStats[session.date].correct;
    state.listeningSession = null;
    listeningAttempt = null;
    saveState();
    renderListening();
  });
  elements.resetProgress.addEventListener('click', () => {
    if (!window.confirm('Reset katakana, listening practice, and their stamps? Your kanji history, review, and stamps will be kept.')) return;
    (window.PracticeStorage || localStorage).removeItem(STORAGE_KEY);
    stopListeningAudio();
    listeningAttempt = null;
    state = { usedWords: [], wrongAnswers: [], lastKatakanaGrade: null, listeningSession: null, usedListeningPhrases: [], completedListeningPhrases: [], listeningReview: [], listeningCompletedDays: [], days: {}, currentQuestion: null };
    setView('quest');
    renderReview();
    renderQuestion();
    renderListening();
  });

  if (state.lastKatakanaGrade?.showResult) { state.lastKatakanaGrade.showResult = false; state.currentQuestion = null; saveState(); }
  if (state.listeningSession?.showGradedAnswer) { state.listeningSession.showGradedAnswer = false; saveState(); }
  if (window.location?.hash === '#calendar') window.location.replace('/cal/');
  renderReview();
  renderQuestion();
  renderListening();
  window.addEventListener('focus', refreshDailyPractice);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshDailyPractice();
  });
  window.setInterval(refreshDailyPractice, 60 * 1000);
})();
