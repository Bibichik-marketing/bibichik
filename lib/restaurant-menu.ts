import data from './restaurant-menu-data.json';
import type {Locale} from './i18n';
export type Outlet='sunway'|'ss2';
export type MenuItem={id:string;category:string;name:string;zh:string;prices:{label?:string;amount:number}[]};
export const categories=[
 ['appetizers','Appetizer','开胃菜','Pembuka Selera','애피타이저','前菜'],
 ['soups','Soup','汤品','Sup','수프','スープ'],
 ['local-delights','Local Delights','本地美食','Hidangan Tempatan','현지 요리','ローカル料理'],
 ['sets','BiBiChik Set Meal','BiBiChik 套餐','Set Hidangan BiBiChik','BiBiChik 세트 메뉴','BiBiChik セットメニュー'],
 ['chicken','Chicken','鸡肉','Ayam','닭고기','鶏肉'],
 ['beef','Beef','牛肉','Daging Lembu','소고기','牛肉'],
 ['fish','Fish','鱼类','Ikan','생선','魚料理'],
 ['prawns','Prawn','虾类','Udang','새우','海老'],
 ['squid','Sotong','鱿鱼','Sotong','오징어','イカ'],
 ['vegetables','Vegetables','蔬菜','Sayur-sayuran','채소','野菜'],
 ['tofu-eggs','Tofu & Egg','豆腐与蛋','Tauhu & Telur','두부 & 달걀','豆腐・卵'],
 ['local-bites-dessert','Local Bites & Dessert','本地小吃与甜品','Snek Tempatan & Pencuci Mulut','현지 간식 & 디저트','ローカル軽食・デザート'],
 ['drinks','Drinks','饮品','Minuman','음료','ドリンク'],
 ['vegetarian','Vegetarian','素食','Vegetarian','채식 메뉴','ベジタリアン'],
 ['kids-meal','Kids Meal','儿童餐','Menu Kanak-kanak','키즈 메뉴','お子様メニュー'],
 ['rice','Rice','饭类','Nasi','밥','ご飯'],
 ['add-ons','Add On','加点','Tambahan','추가 메뉴','追加メニュー'],
 ['nasi-lemak','Nasi Lemak','椰浆饭','Nasi Lemak','나시 르막','ナシレマ'],
 ['noodles-rice','Noodles','面食','Mi','면','麺料理'],
 ['breakfast','Malaysian Classic Breakfast','马来西亚经典早餐','Sarapan Klasik Malaysia','말레이시아 클래식 아침 메뉴','マレーシアの定番朝食'],
 ['specialty','Specialty','招牌菜','Hidangan Istimewa','특선 요리','特選料理'],
 ['desserts','Dessert','甜品','Pencuci Mulut','디저트','デザート'],
] as const;
const outletCategoryOrder={
 sunway:['appetizers','soups','local-delights','sets','chicken','beef','fish','prawns','squid','vegetables','tofu-eggs','local-bites-dessert','vegetarian','kids-meal','drinks'],
 ss2:['nasi-lemak','add-ons','rice','noodles-rice','breakfast','appetizers','soups','chicken','fish','prawns','squid','vegetables','tofu-eggs','specialty','desserts','drinks'],
};
export function menuCategories(outlet:Outlet){return outletCategoryOrder[outlet].map(id=>categories.find(c=>c[0]===id)!)}
export const allDayNote={en:'All-day menu · Set meals excluded.',zh:'全天供应 · 套餐除外。',ms:'Menu sepanjang hari · Tidak termasuk hidangan set.',ko:'올데이 메뉴 · 세트 메뉴 제외.',ja:'終日メニュー · セットメニューを除く。'};
export function categoryName(category:readonly string[],locale:Locale){return category[{en:1,zh:2,ms:3,ko:4,ja:5}[locale]]}
export function restaurantMenu(outlet:Outlet,locale:Locale):MenuItem[]{return outlet==='ss2'?data.ss2:locale==='ja'||locale==='ko'?data.international:data.sunway}
export const menuUI={
 en:{intro:'Nyonya favourites, made for sharing.',outlets:'Choose your outlet',search:'Find a dish',all:'Full menu',empty:'No dishes found. Try another name.',pdf:'Download menu PDF',currency:'All prices in Malaysian Ringgit (RM).',lunch:'Lunch · 11am–3pm',dinner:'Dinner · 5:30pm–10:30pm',both:'Lunch & dinner',flavours:'Choose your flavour: Nyonya Assam, Chili Garam, Mango or Soy Steam. Ma Yao is deep-fried only.',hot:'Hot',cold:'Cold'},
 zh:{intro:'熟悉的娘惹风味，一起分享。',outlets:'选择分店',search:'搜索菜品',all:'完整菜单',empty:'没有找到菜品，请尝试其他名称。',pdf:'下载菜单 PDF',currency:'所有价格以马来西亚令吉（RM）计算。',lunch:'午餐 · 11am–3pm',dinner:'晚餐 · 5:30pm–10:30pm',both:'午餐及晚餐',flavours:'可选口味：娘惹亚叁、辣椒盐香、芒果或酱油清蒸。马友鱼仅限煎炸。',hot:'热',cold:'冷'},
 ms:{intro:'Kegemaran Nyonya, enak dinikmati bersama.',outlets:'Pilih cawangan',search:'Cari hidangan',all:'Menu penuh',empty:'Tiada hidangan dijumpai. Cuba nama lain.',pdf:'Muat turun menu PDF',currency:'Semua harga dalam Ringgit Malaysia (RM).',lunch:'Makan tengah hari · 11am–3pm',dinner:'Makan malam · 5:30pm–10:30pm',both:'Tengah hari & malam',flavours:'Pilihan rasa: Asam Nyonya, Cili Garam, Mangga atau Kukus Kicap. Ikan Ma Yao hanya digoreng.',hot:'Panas',cold:'Sejuk'},
 ko:{intro:'함께 나누는 정통 뇨냐의 맛.',outlets:'지점 선택',search:'메뉴 검색',all:'전체 메뉴',empty:'검색 결과가 없습니다. 다른 이름을 입력해 주세요.',pdf:'메뉴 PDF 다운로드',currency:'모든 가격은 말레이시아 링깃(RM)입니다.',lunch:'점심 · 11am–3pm',dinner:'저녁 · 5:30pm–10:30pm',both:'점심 & 저녁',flavours:'',hot:'따뜻한',cold:'차가운'},
 ja:{intro:'みんなで分かち合う、ニョニャの味。',outlets:'店舗を選択',search:'料理を検索',all:'全メニュー',empty:'料理が見つかりません。別の名前で検索してください。',pdf:'メニューPDFをダウンロード',currency:'価格はすべてマレーシアリンギット（RM）です。',lunch:'ランチ · 11am–3pm',dinner:'ディナー · 5:30pm–10:30pm',both:'ランチ・ディナー',flavours:'',hot:'ホット',cold:'アイス'},
};
