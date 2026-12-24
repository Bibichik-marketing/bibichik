import type {Metadata} from 'next';
import {cateringCopy} from './catering';
import {koCopy,jaCopy} from './translations-ko-ja';
import {msCopy} from './translations-ms';
import {absoluteUrl} from './site-url';

export type Locale = 'en' | 'zh' | 'ko' | 'ja' | 'ms';
export const locales:readonly Locale[] = ['en','zh','ko','ja','ms'];

export const copy = {
  en: {
    nav: {home:'Home',history:'What is Nyonya?',story:'Our story',menu:'Menu',flavours:'Our flavours',visit:'Visit Us',open:'Open navigation',main:'Main navigation',mobile:'Mobile navigation'},
    common: {explore:'Explore our menu',story:'Our story',directions:'Get directions',reserve:'Reserve a table',locations:'Our locations',find:'Find Your Bibichik',welcome:'We can’t wait to welcome you.',hours:'Opening hours',closed:'Closed',connected:'Stay connected',hoursNote:'Check branch listings for current hours',rights:'All rights reserved.',privacy:'Privacy Policy',terms:'Terms & Conditions',skip:'Skip to content',table:'The Bibichik table',footerSs2:'SS2, Petaling Jaya'},
    home: {title:'A Taste of|Nyonya Heritage',subtitle:'Familiar flavours, lovingly made for today.',
description:'Discover Malaysian Nyonya and Peranakan cuisine at BiBiChik, with restaurants in SS2, Petaling Jaya and Sunway 163, Mont Kiara.',tag:'Truly|Malaysian|Flavours',eyebrow:'Truly Malaysian flavours',rootsTitle:'Rooted in Heritage,|Made for Today.',rootsBody:'At Bibichik, we celebrate Nyonya traditions and the flavours we grew up with — bringing familiar Malaysian favourites to the table with warmth, character and a little modern charm.',values:[['Recipes With Roots','Flavours inspired by generations of Nyonya cooking.'],['Made for Sharing','Food that belongs in the middle of the table.'],['A Malaysian Story','A celebration of the cultures, ingredients and flavours that make Malaysia home.']]},
    preview: {eyebrow:'A table full of favourites',title:'Our Menu',view:'View full menu',categories:[['Nyonya Classics','Rich, aromatic and full of character.'],['Rice & Noodles','Comforting Malaysian favourites for any time of day.'],['Small Plates','A little bit of everything, best enjoyed together.'],['Sweet Things','Classic Malaysian treats to finish the meal.'],['Drinks','Refreshing favourites inspired by local flavours.']]},
    story: {title:'Our Story',subtitle:'A celebration of Nyonya heritage, Malaysian flavours and the simple joy of good food.',beginning:'Our beginning',beginningTitle:'Rooted in Tradition,|Made for Today.',beginningBody:['Bibichik was born from a deep appreciation for Nyonya traditions and the vibrant flavours that have shaped Malaysian cuisine.','Inspired by the recipes, stories and home-cooked meals passed down through generations, we set out to bring these familiar tastes to the table in a space that feels warm, welcoming and contemporary.','At Bibichik, heritage is not just something we remember — it’s something we cook, share and keep alive every day.'],heritage:'Our heritage',heritageTitle:'A Unique Blend|of Cultures',heritageBody:['Nyonya cuisine is a beautiful meeting of Chinese and Malay influences, created over centuries in Malaysia.','It brings together aromatic spices, fresh herbs, rich ingredients and bold flavours — resulting in dishes that are colourful, comforting and truly one of a kind.'],cards:[['Rich flavours','Layers of spices and herbs create depth and character.'],['Cultural heritage','A blend of traditions that make Malaysian cuisine unique.'],['Timeless recipes','Classic flavours, prepared with care for today.']],space:'Our space',spaceTitle:'A Place|for Everyone',spaceBody:['More than just a restaurant, Bibichik is a place to gather — for family meals, casual catch-ups and new memories.','We’ve created a space that reflects our heritage while feeling fresh and welcoming.']},
    flavours: {title:'Our Flavours',subtitle:'A harmonious blend of heritage, culture and local ingredients that make Malaysian cuisine so unique.',table:'The Nyonya table',tableTitle:'A Rich|Culinary Heritage',tableBody:['Nyonya cuisine brings together Chinese and Malay influences, creating a distinctive Malaysian flavour profile that is rich, aromatic and full of character.','At Bibichik, we honour this unique heritage by staying true to traditional flavours while bringing them into a contemporary dining experience.'],define:'Flavours that define us',cards:[['Spice','Aromatic spices and herbs create layers of flavour and depth.'],['A Little Tang','Tamarind, lime and pickled flavours bring brightness to our dishes.'],['Something Sweet','Coconut, gula melaka and pandan add sweetness and balance.'],['Fresh Ingredients','Quality ingredients form the foundation of every dish.']],more:'More than just food',moreTitle:'A Malaysian|Experience',moreBody:['Our flavours tell a bigger story — one of diverse cultures, shared traditions and a deep love for good food.','Each dish reflects the vibrant, multicultural identity that makes Malaysia home.']},
    menu: {title:'Our Menu',choose:'Choose a menu to explore.',lunch:'Lunch Menu',dinner:'Dinner Menu',browse:'Browse {menu} menu',back:'Back to menu',original:'Original PDF',next:'Next',previous:'Previous',page:'Page',read:'Read page {page}',view:'View {menu}',swipe:'Swipe to turn the page. Tap “Read page” for a closer look.',click:'Click a page or use the arrow keys to turn.',dialog:'Original menu page. Scroll to read the full page.',endpaper:'A Taste of Nyonya Heritage'},
    visit: {title:'Visit Us',subtitle:'Come and experience the warmth of Nyonya flavours in a space made for everyone.',locationBody:'We can’t wait to welcome you. Dine with us at any of our locations and enjoy your Malaysian favourites in a warm and welcoming space.',touch:'Get in touch',touchTitle:'We’d Love to|Hear From You',touchBody:['Planning a gathering, celebration or simply have a question?','Drop us a message and we’ll get back to you soon.'],name:'Name',phone:'Phone',email:'Email',message:'Message',send:'Send message',unavailable:'Online enquiries are coming soon. A contact address has not yet been confirmed.',notSent:'Online enquiries are not available yet. Your message has not been sent.',emailOpen:'Your email app will open with your enquiry. Please send it there to complete your message.'},
    days:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
    alt:{home:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu',story:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu',flavours:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu',visit:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu',table:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu',interior:'BiBiChik dining interior',contact:'A ceramic flower vase and BiBiChik menu',tiffin:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu',tiles:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu',space:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu',feast:'BiBiChik Nyonya food and drinks, photographed from the restaurant menu'},
    meta:{description:'Discover the warmth, colour and character of Malaysian Nyonya cuisine. Explore our story, flavours and all-day menu.'}
  },
  zh: {
    nav: {home:'首页',history:'娘惹历史',story:'品牌故事',menu:'菜单',flavours:'我们的风味',visit:'到访我们',open:'打开导航菜单',main:'主导航',mobile:'手机导航'},
    common: {explore:'探索菜单',story:'品牌故事',directions:'导航前往',reserve:'预订座位',locations:'我们的分店',find:'寻找 BiBiChik',welcome:'期待与你见面。',hours:'营业时间',closed:'休息',connected:'关注我们',hoursNote:'请查看各分店的最新营业时间',rights:'版权所有。',privacy:'隐私政策',terms:'条款与细则',skip:'跳转至主要内容',table:'BiBiChik 餐桌',footerSs2:'SS2, Petaling Jaya'},
    home: {title:'娘惹传统风味',subtitle:'熟悉的味道，以现代方式用心呈现。',description:'探索马来西亚娘惹料理的温度、色彩与独特风味。',tag:'真正的|马来西亚|风味',eyebrow:'真正的马来西亚风味',rootsTitle:'传承经典，|为今天而呈现。',rootsBody:'在 BiBiChik，我们珍惜娘惹传统与陪伴我们成长的熟悉味道，并以温暖、个性与现代感重新呈现经典马来西亚风味。',values:[['源自传承的食谱','灵感来自世代相传的娘惹料理。'],['为分享而生','适合摆在餐桌中央，与大家一起分享。'],['马来西亚的味道故事','以文化、食材与风味，呈现属于马来西亚的味道。']]},
    preview: {eyebrow:'一桌美味',title:'我们的菜单',view:'查看完整菜单',categories:[['娘惹经典','浓郁芳香，独具特色。'],['饭类与面食','随时都能享用的马来西亚经典美味。'],['小食','各式美味，最适合一起分享。'],['甜点','为一餐画上甜蜜句点的马来西亚经典甜品。'],['饮品','以本地风味为灵感的清爽饮品。']]},
    story: {title:'品牌故事',subtitle:'致敬娘惹文化、马来西亚风味，以及享受美食最简单的快乐。',beginning:'我们的起点',beginningTitle:'根植传统，|为今天而呈现。',beginningBody:['BiBiChik 源于我们对娘惹传统的热爱，以及对塑造马来西亚饮食文化的丰富风味的珍视。','受到世代相传的食谱、故事与家常料理启发，我们希望将这些熟悉的味道带到餐桌上，并以温暖、亲切且现代的方式呈现。','在 BiBiChik，传承不只是记忆，更是我们每天烹煮、分享，并持续延续的味道。'],heritage:'我们的传承',heritageTitle:'多元文化的|独特融合',heritageBody:['娘惹料理融合了华人与马来文化，并在马来西亚经过数百年的发展，形成独特的饮食风貌。','香料、香草、丰富食材与鲜明风味交织在一起，造就色彩丰富、令人熟悉又独具特色的料理。'],cards:[['丰富风味','香料与香草层层交叠，创造丰富而鲜明的味道。'],['文化传承','不同文化传统的融合，造就独特的马来西亚味道。'],['经典食谱','经典风味，用心为今天重新呈现。']],space:'我们的空间',spaceTitle:'属于每个人的|相聚空间',spaceBody:['BiBiChik 不只是一家餐厅，更是家人聚餐、朋友相聚与创造新回忆的地方。','我们打造了一个既保留文化特色，又轻松、现代且亲切的空间。']},
    flavours: {title:'我们的风味',subtitle:'传承、文化与本地食材交织，成就独特的马来西亚风味。',table:'娘惹餐桌',tableTitle:'深厚的|饮食传承',tableBody:['娘惹料理融合华人与马来文化，形成浓郁、芳香且极具个性的马来西亚风味。','在 BiBiChik，我们尊重传统味道，同时以现代餐饮体验重新呈现这份独特传承。'],define:'塑造我们味道的元素',cards:[['香料','芳香的香料与香草，让味道更有层次。'],['一点酸香','罗望子、青柠与腌渍风味，为料理增添清爽酸香。'],['一点甜味','椰香、椰糖与班兰带来自然甜味与平衡。'],['新鲜食材','优质食材，是每一道料理的基础。']],more:'不只是食物',moreTitle:'属于马来西亚的|味觉体验',moreBody:['我们的味道讲述着更大的故事——关于多元文化、共同传承，以及对美食的热爱。','每一道料理，都映照出马来西亚丰富而多元的文化特色。']},
    menu: {title:'我们的菜单',choose:'请选择菜单。',lunch:'午餐菜单',dinner:'晚餐菜单',browse:'浏览{menu}',back:'返回菜单',original:'原版 PDF',next:'下一页',previous:'上一页',page:'页',read:'阅读第 {page} 页',view:'查看{menu}',swipe:'左右滑动翻页。点击“阅读页面”可放大查看。',click:'点击页面或使用方向键翻页。',dialog:'原版菜单页面。请滚动查看完整内容。',endpaper:'娘惹传统风味'},
    visit: {title:'到访我们',subtitle:'来到 BiBiChik，在舒适的空间里感受娘惹料理的温度与风味。',locationBody:'期待你的到来。欢迎前往我们的分店，在温暖舒适的空间里享用熟悉的马来西亚风味。',touch:'联系我们',touchTitle:'欢迎与我们联系',touchBody:['无论是聚餐、庆祝活动，或只是想询问一些问题，都欢迎联系我们。','留下你的信息，我们会尽快回复。'],name:'姓名',phone:'电话',email:'电子邮箱',message:'留言',send:'发送留言',unavailable:'线上咨询即将开放。联系邮箱尚未确认。',notSent:'线上咨询暂未开放。你的留言尚未发送。',emailOpen:'邮件应用将打开并显示你的留言。请在邮件应用中发送，以完成留言。'},
    days:['星期一','星期二','星期三','星期四','星期五','星期六','星期日'],
    alt:{home:'BiBiChik 娘惹餐点与饮品实拍',story:'BiBiChik 娘惹餐点与饮品实拍',flavours:'BiBiChik 娘惹餐点与饮品实拍',visit:'BiBiChik 娘惹餐点与饮品实拍',table:'BiBiChik 娘惹餐点与饮品实拍',interior:'BiBiChik 餐厅室内',contact:'陶瓷花瓶与 BiBiChik 菜单',tiffin:'BiBiChik 娘惹餐点与饮品实拍',tiles:'BiBiChik 娘惹餐点与饮品实拍',space:'BiBiChik 娘惹餐点与饮品实拍',feast:'BiBiChik 娘惹餐点与饮品实拍'},
    meta:{description:'探索马来西亚娘惹料理的温度、色彩与独特风味。了解 BiBiChik 的故事、风味及午餐与晚餐菜单。'}
  },
  ko: koCopy,
  ja: jaCopy,
  ms: msCopy
} as const;

export function pathFor(locale:Locale,path:string){const normalized=path.replace(/\/+$/,'');if(normalized==='/menu/163'&&locale!=='ja'&&locale!=='ko')path='/menu';if((normalized==='/menu/lunch'||normalized==='/menu/dinner')&&(locale==='ja'||locale==='ko'))path='/menu/163';return `/${locale}${path==='/'?'/':`${path.replace(/\/+$/,'')}/`}`}
export function localeFromPath(path:string):Locale {const candidate=path.split('/')[1];return locales.includes(candidate as Locale)?candidate as Locale:'en'}
export function localeFromAcceptLanguage(header:string|null):Locale{
 if(!header)return 'en';
 const candidates=header.split(',').map((entry,index)=>{
  const [tag,...params]=entry.trim().split(';');
  const qParam=params.find(param=>param.trim().startsWith('q='));
  const q=qParam?Number(qParam.trim().slice(2)):1;
  return {tag:tag.toLowerCase(),q:Number.isFinite(q)?q:0,index};
 }).filter(candidate=>candidate.q>0).sort((a,b)=>b.q-a.q||a.index-b.index);
 for(const {tag} of candidates){
  const language=tag.split('-')[0];
  if(locales.includes(language as Locale))return language as Locale;
 }
 return 'en';
}
export function lines(value:string){return value.split('|')}
const descriptions:Record<Locale,Record<string,string>>={
  en:{'/':'Discover Nyonya and Peranakan cuisine at BiBiChik in SS2, Petaling Jaya and Sunway 163, Mont Kiara. Explore our all-day menu.','/what-is-nyonya':'What does Nyonya mean? Explore the history of Nyonya and Baba, Chinese Peranakan culture, and the origins of Nyonya cuisine in Southeast Asia.','/our-story':'Discover the Nyonya traditions, family recipes and Malaysian food culture behind BiBiChik.','/our-flavours':'Explore the spices, herbs and local ingredients that shape BiBiChik’s Malaysian Nyonya flavours.','/menu':'Browse BiBiChik’s menus of Malaysian Nyonya favourites at Sunway 163 Mall and SS2.','/menu/lunch':'Browse BiBiChik’s all-day menu by category, with dish photos and prices. Set meals excluded.','/menu/dinner':'Explore the original BiBiChik dinner menu, page by page.','/visit-us':'Find BiBiChik at Sunway 163 Mall in Mont Kiara or SS2 in Petaling Jaya, with addresses and opening hours.','/privacy':'Read BiBiChik’s current website privacy information.','/terms':'Read the terms and website information for BiBiChik.'},
  zh:{'/':copy.zh.meta.description,'/what-is-nyonya':'了解娘惹与土生华人文化的历史，从海上往来、家庭生活到延续至今的饮食传统。','/our-story':'了解 BiBiChik 的娘惹文化传承、家常食谱与马来西亚美食故事。','/our-flavours':'探索香料、香草与本地食材如何成就 BiBiChik 的娘惹风味。','/menu':'浏览 BiBiChik Sunway 163 Mall 与 SS2 的菜单，发现经典马来西亚娘惹料理。','/menu/lunch':'按分类浏览 BiBiChik 全天菜单、菜品照片与价格，套餐除外。','/menu/dinner':'逐页浏览 BiBiChik 原版晚餐菜单。','/visit-us':'查看 BiBiChik Sunway 163 Mall 与 SS2 分店的地址、电话和营业时间。','/privacy':'阅读 BiBiChik 网站当前的隐私说明。','/terms':'阅读 BiBiChik 的网站条款与相关说明。'},
  ko:{'/':copy.ko.meta.description,'/what-is-nyonya':'뇨냐와 중국계 페라나칸 문화의 역사를 여행과 가정, 공예와 음식의 이야기로 만나보세요.','/our-story':'BiBiChik이 이어 가는 뇨냐 전통과 말레이시아 음식 이야기, 세대를 잇는 레시피를 만나보세요.','/our-flavours':'향신료와 허브, 현지 재료가 만드는 BiBiChik의 말레이시아 뇨냐 음식의 매력을 알아보세요.','/menu':'BiBiChik Sunway 163 Mall과 SS2의 메뉴에서 말레이시아 뇨냐 요리를 살펴보세요.','/menu/lunch':'사진과 가격이 포함된 BiBiChik 올데이 메뉴를 카테고리별로 살펴보세요. 세트 메뉴 제외.','/menu/dinner':'BiBiChik의 원본 저녁 메뉴를 페이지별로 살펴보세요.','/visit-us':'몬트키아라 Sunway 163 Mall과 페탈링자야 SS2의 BiBiChik 매장 위치, 연락처와 영업시간을 확인하세요.','/privacy':'BiBiChik 웹사이트의 현재 개인정보 안내를 확인하세요.','/terms':'BiBiChik 웹사이트 이용약관과 안내를 확인하세요.'},
  ja:{'/':copy.ja.meta.description,'/what-is-nyonya':'旅と暮らし、工芸と食を通して、ニョニャと中国系プラナカン文化の歴史をたどります。','/our-story':'BiBiChikが大切にするニョニャの伝統、受け継がれるレシピ、マレーシア料理の物語をご紹介します。','/our-flavours':'スパイスやハーブ、地元の食材が生み出すBiBiChikのマレーシア・ニョニャ料理の魅力をご覧ください。','/menu':'BiBiChik Sunway 163 Mall店とSS2店のメニューで、マレーシアのニョニャ料理をご覧ください。','/menu/lunch':'写真と価格付きのBiBiChik終日メニューをカテゴリー別にご覧ください。セットメニューを除く。','/menu/dinner':'BiBiChikの元のディナーメニューをページごとにご覧ください。','/visit-us':'モントキアラのSunway 163 Mall店とペタリンジャヤのSS2店の所在地、電話番号、営業時間をご案内します。','/privacy':'BiBiChikウェブサイトの現在のプライバシー情報をご確認ください。','/terms':'BiBiChikウェブサイトの利用規約とご案内をご確認ください。'},
  ms:{'/':copy.ms.meta.description,'/what-is-nyonya':'Kenali sejarah Nyonya dan budaya Peranakan Cina melalui perjalanan, kehidupan keluarga, kraf dan makanan.','/our-story':'Kenali tradisi Nyonya, resipi keluarga dan kisah masakan Malaysia di sebalik BiBiChik.','/our-flavours':'Terokai rempah, herba dan bahan tempatan yang membentuk cita rasa Nyonya BiBiChik.','/menu':'Lihat menu BiBiChik Sunway 163 Mall dan SS2 yang menampilkan hidangan kegemaran Nyonya.','/menu/lunch':'Lihat menu sepanjang hari BiBiChik mengikut kategori, dengan foto dan harga. Tidak termasuk hidangan set.','/menu/dinner':'Lihat halaman demi halaman menu makan malam asal BiBiChik.','/visit-us':'Cari BiBiChik di Sunway 163 Mall, Mont Kiara atau SS2, Petaling Jaya, serta lihat alamat dan waktu operasi.','/privacy':'Baca maklumat privasi semasa laman web BiBiChik.','/terms':'Baca terma dan maklumat laman web BiBiChik.'}
};

export function languageAlternates(path:string){const entries=locales.map(locale=>[locale,absoluteUrl(pathFor(locale,path))] as const);return {...Object.fromEntries(entries),'x-default':absoluteUrl(pathFor('en',path))};}


type SeoOverride = {
  title?: string;
  description?: string;
};

const seoOverrides: Partial<Record<Locale, Record<string, SeoOverride>>> = {
  zh: {
    '/': {
      description: '在 BiBiChik 探索马来西亚娘惹与土生华人料理。欢迎莅临 SS2 八打灵再也及 Mont Kiara Sunway 163，感受传统风味与饮食文化。'
    },
    '/what-is-nyonya': {
      title: '什么是娘惹？土生华人历史与饮食文化',
      description: '了解娘惹与峇峇的含义，探索土生华人的历史、传统及娘惹料理在东南亚的发展。'
    },
    '/our-story': {
      title: '品牌故事 – 娘惹文化与传统',
      description: '认识 BiBiChik 的品牌故事，探索娘惹传统、家庭食谱和马来西亚饮食文化。'
    },
    '/our-flavours': {
      title: '娘惹料理 – 香料、食材与传统风味',
      description: '探索娘惹料理中的香料、香草与本地食材，了解丰富多彩的马来西亚娘惹风味。'
    },
    '/visit-us': {
      title: 'BiBiChik 分店 – SS2 与 Mont Kiara',
      description: '查找 BiBiChik 位于 SS2 八打灵再也及 Mont Kiara Sunway 163 Mall 的餐厅地址、营业时间和联系方式。'
    }
  },
  ms: {
    '/': {
      title: 'Restoran Nyonya di PJ & Mont Kiara',
      description: 'Nikmati masakan Nyonya dan Peranakan Malaysia di BiBiChik, dengan cawangan di SS2, Petaling Jaya dan Sunway 163, Mont Kiara.'
    },
    '/what-is-nyonya': {
      title: 'Apa Itu Nyonya? Sejarah & Masakan Peranakan',
      description: 'Ketahui maksud Nyonya dan Baba serta terokai sejarah, budaya dan warisan masakan Peranakan di Asia Tenggara.'
    },
    '/our-story': {
      title: 'Kisah BiBiChik – Warisan & Tradisi Nyonya',
      description: 'Kenali kisah BiBiChik, tradisi Nyonya, resipi keluarga dan warisan makanan Malaysia.'
    },
    '/our-flavours': {
      title: 'Masakan Nyonya – Rempah & Cita Rasa',
      description: 'Terokai rempah, herba dan bahan tempatan yang membentuk cita rasa unik masakan Nyonya Malaysia.'
    },
    '/visit-us': {
      title: 'Lokasi BiBiChik – SS2 & Mont Kiara',
      description: 'Cari alamat, waktu operasi dan maklumat hubungan BiBiChik di SS2, Petaling Jaya dan Sunway 163 Mall, Mont Kiara.'
    }
  },
  ko: {
    '/': {
      description: 'BiBiChik에서 말레이시아 뇨냐와 페라나칸 요리를 만나보세요. 페탈링자야 SS2와 몬트키아라 Sunway 163 매장을 소개합니다.'
    },
    '/what-is-nyonya': {
      title: '뇨냐란? 페라나칸 역사와 음식 문화',
      description: '뇨냐와 바바의 의미부터 동남아시아 페라나칸 공동체의 역사, 전통과 뇨냐 음식 문화까지 알아보세요.'
    },
    '/our-story': {
      title: 'BiBiChik 이야기 – 뇨냐 전통과 문화',
      description: 'BiBiChik의 이야기와 말레이시아 뇨냐 전통, 가족 레시피 및 음식 문화를 만나보세요.'
    },
    '/our-flavours': {
      title: '뇨냐 요리 – 향신료와 전통의 맛',
      description: '말레이시아 뇨냐 요리의 풍미를 만드는 향신료, 허브와 현지 식재료를 알아보세요.'
    },
    '/visit-us': {
      title: 'BiBiChik 매장 안내 – SS2 & 몬트키아라',
      description: '페탈링자야 SS2와 몬트키아라 Sunway 163 Mall에 위치한 BiBiChik의 주소, 영업시간 및 연락처를 확인하세요.'
    }
  },
  ja: {
    '/': {
      description: 'BiBiChikでマレーシアのニョニャ料理とプラナカン料理を。ペタリンジャヤSS2とモントキアラのSunway 163に店舗があります。'
    },
    '/what-is-nyonya': {
      title: 'ニョニャとは？プラナカンの歴史と食文化',
      description: 'ニョニャとババの意味から、東南アジアのプラナカン文化、歴史、ニョニャ料理の成り立ちまで紹介します。'
    },
    '/our-story': {
      title: 'BiBiChikの物語 – ニョニャの伝統と文化',
      description: 'BiBiChikの物語を通じて、ニョニャの伝統、家庭のレシピ、マレーシアの食文化をご紹介します。'
    },
    '/our-flavours': {
      title: 'ニョニャ料理 – スパイスと伝統の味',
      description: 'マレーシアのニョニャ料理を特徴づけるスパイス、ハーブ、地元の食材と豊かな味わいをご紹介します。'
    },
    '/visit-us': {
      title: 'BiBiChik店舗案内 – SS2・モントキアラ',
      description: 'ペタリンジャヤSS2とモントキアラのSunway 163 MallにあるBiBiChikの住所、営業時間、連絡先をご案内します。'
    }
  }
};

export function pageMetadata(locale:Locale,title:string,path:string):Metadata{
  const override = seoOverrides[locale]?.[path];
  const localizedTitle = override?.title
    ? `${override.title} | BiBiChik`
    : path === '/' && locale === 'ko'
      ? '쿠알라룸푸르 뇨냐 음식 맛집 | BiBiChik 말레이시아 레스토랑'
      : path === '/' && locale === 'ja'
        ? 'クアラルンプールのニョニャ料理レストラン | BiBiChik'
        : `${title.replaceAll('|', ' ')} | BiBiChik`;
  const description =
    (path==='/catering'?cateringCopy[locale].metaDescription:undefined) ??
    override?.description ??
    descriptions[locale][path] ??
    copy[locale].meta.description;
  const url=absoluteUrl(pathFor(locale,path));
  return {title:{absolute:localizedTitle},description,alternates:{canonical:url,languages:languageAlternates(path)},openGraph:{title:localizedTitle,description,url,type:'website',locale},twitter:{card:'summary_large_image',title:localizedTitle,description}};
}
