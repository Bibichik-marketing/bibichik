import type {Locale} from './i18n';

type JourneyCopy={title:string;intro:string;milestones:readonly {year:string;title:string;body:string}[];archive:string;photos:readonly string[]};
export const storyJourney:Record<Locale,JourneyCopy>={
 en:{title:'Our Journey',intro:'From our beginnings in SS2 to a new chapter at Sunway 163, the BiBiChik story continues.',milestones:[
  {year:'1996',title:'Our beginnings in SS2',body:'BiBiChik opened in SS2, Petaling Jaya, beginning our story of Nyonya food and shared meals.'},
  {year:'2024',title:'A fresh chapter',body:'We began rebranding and renovating BiBiChik, refreshing our identity and restaurant space while staying connected to our roots.'},
  {year:'2026',title:'A new home at Sunway 163',body:'We opened a new branch at Sunway 163 Mall, bringing BiBiChik to Mont Kiara alongside our SS2 restaurant.'}
 ],archive:'Memories of our SS2 restaurant before the refresh.',photos:['The former BiBiChik SS2 storefront','The original BiBiChik SS2 sign','The SS2 dining room before renovation']},
 zh:{title:'我们的历程',intro:'从 SS2 的起点，到 Sunway 163 的新篇章，BiBiChik 的故事持续展开。',milestones:[
  {year:'1996',title:'在 SS2 开始的故事',body:'BiBiChik 在八打灵再也 SS2 开业，以娘惹料理开启与大家相聚的故事。'},
  {year:'2024',title:'品牌焕新，延续初心',body:'我们开始为 BiBiChik 进行品牌重塑与店面翻新，以新的品牌面貌和用餐空间，延续熟悉的传统。'},
  {year:'2026',title:'走进 Sunway 163',body:'BiBiChik 在 Sunway 163 Mall 开设新分店，与 SS2 店一同迎接大家，让熟悉的滋味来到 Mont Kiara。'}
 ],archive:'SS2 店翻新前的旧时光。',photos:['BiBiChik SS2 店以前的店面','BiBiChik SS2 店的旧招牌','翻新前的 SS2 店用餐空间']},
 ms:{title:'Perjalanan Kami',intro:'Dari permulaan di SS2 hingga lembaran baharu di Sunway 163, kisah BiBiChik terus berkembang.',milestones:[
  {year:'1996',title:'Bermula di SS2',body:'BiBiChik membuka restoran di SS2, Petaling Jaya, memulakan kisah kami melalui masakan Nyonya dan hidangan yang dinikmati bersama.'},
  {year:'2024',title:'Lembaran baharu',body:'Kami memulakan penjenamaan semula dan pengubahsuaian BiBiChik, memperbaharui identiti serta ruang restoran sambil mengekalkan warisan kami.'},
  {year:'2026',title:'Cawangan baharu di Sunway 163',body:'Kami membuka cawangan baharu di Sunway 163 Mall, membawa BiBiChik ke Mont Kiara di samping restoran kami di SS2.'}
 ],archive:'Kenangan restoran SS2 kami sebelum pengubahsuaian.',photos:['Bahagian hadapan restoran BiBiChik SS2 dahulu','Papan tanda asal BiBiChik SS2','Ruang makan SS2 sebelum pengubahsuaian']},
 ko:{title:'우리가 걸어온 길',intro:'SS2에서 시작해 Sunway 163의 새로운 장으로, BiBiChik의 이야기는 이어집니다.',milestones:[
  {year:'1996',title:'SS2에서의 시작',body:'BiBiChik은 페탈링자야 SS2에 문을 열고, 뇨냐 요리와 함께하는 식사를 통해 이야기를 시작했습니다.'},
  {year:'2024',title:'새로운 모습으로',body:'우리의 뿌리를 이어 가며 BiBiChik의 리브랜딩과 매장 리노베이션을 시작해 브랜드와 식사 공간을 새롭게 가꾸었습니다.'},
  {year:'2026',title:'Sunway 163의 새 매장',body:'Sunway 163 Mall에 새로운 지점을 열었습니다. SS2 매장과 함께 몬트키아라에서도 BiBiChik을 만나실 수 있습니다.'}
 ],archive:'리노베이션 전 SS2 매장의 추억입니다.',photos:['예전 BiBiChik SS2 매장 외관','BiBiChik SS2의 옛 간판','리노베이션 전 SS2 매장 내부']},
 ja:{title:'私たちの歩み',intro:'SS2での始まりからSunway 163での新たな一歩へ。BiBiChikの物語は続いていきます。',milestones:[
  {year:'1996',title:'SS2での始まり',body:'ペタリンジャヤのSS2にBiBiChikを開店。ニョニャ料理を囲む食卓から、私たちの物語が始まりました。'},
  {year:'2024',title:'新しい章へ',body:'大切なルーツを受け継ぎながら、BiBiChikのリブランディングと店舗改装を開始。ブランドと食事の空間を新たな姿へと整えました。'},
  {year:'2026',title:'Sunway 163に新店舗',body:'Sunway 163 Mallに新たな支店を開店。SS2店に加え、モントキアラでもBiBiChikをお楽しみいただけるようになりました。'}
 ],archive:'改装前のSS2店の思い出。',photos:['以前のBiBiChik SS2店の外観','BiBiChik SS2店の旧看板','改装前のSS2店の店内']}
};

export const storyRefreshPhotos:Record<Locale,readonly [string,string]>={
 en:['BiBiChik SS2 storefront after the 2024 refresh','The refreshed dining space at BiBiChik SS2'],
 zh:['2024 年焕新后的 BiBiChik SS2 店面','焕新后的 BiBiChik SS2 用餐空间'],
 ms:['Bahagian hadapan BiBiChik SS2 selepas pembaharuan 2024','Ruang makan BiBiChik SS2 yang diperbaharui'],
 ko:['2024년 새롭게 단장한 BiBiChik SS2 외관','새롭게 단장한 BiBiChik SS2 식사 공간'],
 ja:['2024年にリニューアルしたBiBiChik SS2店の外観','新しくなったBiBiChik SS2店の店内']
};

export const storySunwayPhotos:Record<Locale,readonly [string,string,string]>={
 en:['The counter at BiBiChik Sunway 163 Mall','The dining space at BiBiChik Sunway 163 Mall','Nyonya-inspired artwork at BiBiChik Sunway 163 Mall'],
 zh:['BiBiChik Sunway 163 Mall 分店的柜台','BiBiChik Sunway 163 Mall 分店的用餐空间','BiBiChik Sunway 163 Mall 分店的娘惹主题画作'],
 ms:['Kaunter BiBiChik Sunway 163 Mall','Ruang makan BiBiChik Sunway 163 Mall','Karya seni berinspirasikan Nyonya di BiBiChik Sunway 163 Mall'],
 ko:['BiBiChik Sunway 163 Mall 매장의 카운터','BiBiChik Sunway 163 Mall 매장의 식사 공간','BiBiChik Sunway 163 Mall 매장의 뇨냐 테마 그림'],
 ja:['BiBiChik Sunway 163 Mall店のカウンター','BiBiChik Sunway 163 Mall店のダイニングスペース','BiBiChik Sunway 163 Mall店のニョニャ文化を描いたアート']
};
