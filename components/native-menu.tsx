'use client';
import {useEffect,useState,useSyncExternalStore,type MouseEvent} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {Search,ArrowDown,ArrowUpRight,ChevronLeft,ChevronRight} from 'lucide-react';
import {copy,pathFor,type Locale} from '@/lib/i18n';
import {categoryName,menuCategories,restaurantMenu,menuUI,allDayNote,type Outlet} from '@/lib/restaurant-menu';
import {dishPhoto} from '@/lib/menu-dish-images';
import {menuItemName} from '@/lib/menu-item-name';
import {originalMenuNote} from '@/lib/menu-original-notes';
import {drinkCategories,drinkCategory} from '@/lib/menu-drink-categories';

function subscribeToCategory(onChange:()=>void){
 window.addEventListener('hashchange',onChange);
 return ()=>window.removeEventListener('hashchange',onChange);
}
const categorySnapshot=()=>window.location.hash.replace('#menu-','');
const serverCategorySnapshot=()=>'';
const searchLabels={en:'Search the full menu',zh:'搜索整份菜单',ms:'Cari seluruh menu',ko:'전체 메뉴 검색',ja:'全メニューを検索'};
const resultsLabels={en:'Search results',zh:'搜索结果',ms:'Hasil carian',ko:'검색 결과',ja:'検索結果'};
const photoSoonLabels={en:'Photo coming soon',zh:'菜品照片即将上线',ms:'Foto akan datang',ko:'사진 준비 중',ja:'写真準備中'};
const categoryLabels={en:'Menu categories',zh:'菜单分类',ms:'Kategori menu',ko:'메뉴 카테고리',ja:'メニューカテゴリー'};
const launchBanner={
 en:{eyebrow:'NEW LAUNCH',badge:'RECOMMENDED',title:'Nyonya Dry Laksa Ulam',body:'A fresh Nyonya favourite, now on the menu.'},
 zh:{eyebrow:'新品上市',badge:'推荐',title:'娘惹干叻沙乌兰',body:'娘惹风味新登场，邀你来尝鲜。'},
 ms:{eyebrow:'PELANCARAN BAHARU',badge:'DISYORKAN',title:'Laksa Kering Ulam Nyonya',body:'Kegemaran berinspirasi Nyonya kini diperkenalkan.'},
 ko:{eyebrow:'신메뉴 출시',badge:'추천 메뉴',title:'뇨냐 드라이 락사 울람',body:'뇨냐의 익숙한 맛을 새로운 메뉴로 만나보세요.'},
 ja:{eyebrow:'新登場',badge:'おすすめ',title:'ニョニャ・ドライ・ラクサ・ウラム',body:'おなじみのニョニャの味わいを新しい一皿に。'},
} as const;
const launchPhotos=[
 '/assets/menu/featured/nyonya-dry-laksa-ulam-1.png',
 '/assets/menu/featured/nyonya-dry-laksa-ulam-banner.png',
 '/assets/menu/featured/nyonya-dry-laksa-ulam-3.png',
] as const;
const launchCarouselLabels={
 en:{previous:'Previous photo',next:'Next photo',show:'Show photo'},
 zh:{previous:'上一张照片',next:'下一张照片',show:'显示第'},
 ms:{previous:'Foto sebelumnya',next:'Foto seterusnya',show:'Tunjukkan foto'},
 ko:{previous:'이전 사진',next:'다음 사진',show:'사진 보기'},
 ja:{previous:'前の写真',next:'次の写真',show:'写真を表示'},
} as const;
const kidsMenuAlt={
 en:'Kids Meal set menu, RM15.90: choose one main, two sides and one drink.',
 zh:'儿童套餐 RM15.90：任选一款主食、两款配菜和一份饮品。',
 ms:'Menu kanak-kanak RM15.90: pilih satu hidangan utama, dua hidangan sampingan dan satu minuman.',
 ko:'키즈 세트 RM15.90: 메인 1개, 사이드 2개, 음료 1개 선택.',
 ja:'キッズセット RM15.90：メイン1品、サイド2品、ドリンク1品をお選びください。',
} as const;

export default function NativeMenu({locale,initialOutlet='sunway'}:{locale:Locale;initialOutlet?:Outlet}){
 const [query,setQuery]=useState('');
 const [drinkSelection,setDrinkSelection]=useState('tea-coffee');
 const [launchPhotoIndex,setLaunchPhotoIndex]=useState(0);
 useEffect(()=>{
  launchPhotos.forEach(src=>{const image=new window.Image();image.decoding='async';image.src=src});
 },[]);
 const requestedCategory=useSyncExternalStore(subscribeToCategory,categorySnapshot,serverCategorySnapshot);
 const ui=menuUI[locale];
 const items=restaurantMenu(initialOutlet,locale);
 const categories=menuCategories(initialOutlet);
 // Keep links to the previous section names useful after matching the printed categories.
 const aliases:Record<string,string>=initialOutlet==='sunway'?{'nasi-lemak':'local-delights','noodles-rice':'local-delights',extras:'local-delights',breakfast:'local-bites-dessert',desserts:'local-bites-dessert'}:{extras:'add-ons',beef:'specialty'};
 const selected=aliases[requestedCategory]||requestedCategory;
 const category=categories.find(c=>c[0]===selected)||categories[0];
 const availableDrinkCategories=drinkCategories.filter(group=>items.some(item=>item.category==='drinks'&&drinkCategory(item.id,initialOutlet)===group[0]));
 const selectedDrinkCategory=availableDrinkCategories.find(group=>group[0]===drinkSelection)||availableDrinkCategories[0];
 const normalized=query.trim().toLocaleLowerCase();
 const visible=items.filter(item=>{
  if(!normalized)return item.category===category[0]&&(category[0]!=='drinks'||drinkCategory(item.id,initialOutlet)===selectedDrinkCategory[0]);
  const itemCategory=categories.find(c=>c[0]===item.category)!;
  const drinkGroup=item.category==='drinks'?drinkCategories.find(c=>c[0]===drinkCategory(item.id,initialOutlet)):undefined;
  return `${item.name} ${menuItemName(item,locale)} ${item.zh} ${item.id} ${originalMenuNote(item,initialOutlet,locale)||''} ${itemCategory[1]} ${categoryName(itemCategory,locale)} ${drinkGroup?categoryName(drinkGroup,locale):''}`.toLocaleLowerCase().includes(normalized);
 }).sort((a,b)=>!normalized&&category[0]==='vegetarian'?a.id.localeCompare(b.id):0);
 const resultCategories=normalized?categories.filter(c=>visible.some(item=>item.category===c[0])):[category];
 const international=locale==='ja'||locale==='ko';
 const pdf=initialOutlet==='ss2'?'ss2':international?'163-multilingual-covered':'lunch';
 function chooseCategory(event:MouseEvent<HTMLAnchorElement>,id:string){
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  setQuery('');
  window.location.assign(`#menu-${id}`);
  document.getElementById('menu-category-panel')?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 return <section className="web-menu"><div className="container">
  <header className="web-menu-heading">
   <p className="eyebrow">A Taste of Nyonya Heritage</p>
   <h1>{copy[locale].menu.title}</h1><p>{ui.intro}</p>
  </header>
  <nav className="web-menu-outlets" aria-label={ui.outlets}>
   {(['sunway','ss2'] as const).map(outlet=><Link key={outlet} aria-current={outlet===initialOutlet?'page':undefined} href={pathFor(locale,outlet==='ss2'?'/menu/ss2':international?'/menu/163':'/menu/lunch')}>
    <span>{outlet==='sunway'?'Sunway 163 Mall':'SS2, Petaling Jaya'}</span><ArrowUpRight size={18}/>
   </Link>)}
  </nav>
  {initialOutlet==='sunway'&&<p className="web-menu-all-day">{allDayNote[locale]}</p>}
  <div className="web-menu-global-search">
    <label className="web-menu-search"><Search size={18} aria-hidden="true"/><span className="sr-only">{searchLabels[locale]}</span><input type="search" placeholder={searchLabels[locale]} value={query} onChange={e=>setQuery(e.target.value)}/></label>
  </div>
  <nav className="web-menu-categories" aria-label={categoryLabels[locale]}>
   {categories.map(c=><a key={c[0]} href={`#menu-${c[0]}`} aria-current={!normalized&&c[0]===category[0]?'true':undefined} onClick={event=>chooseCategory(event,c[0])}>{categoryName(c,locale)}</a>)}
  </nav>
  <section className={`web-menu-section web-menu-selected-category ${!normalized&&initialOutlet==='sunway'&&category[0]==='kids-meal'?'web-menu-kids-category':''}`} id="menu-category-panel" aria-labelledby="menu-category-heading">
   <div className="web-menu-category-toolbar">
    <div className="web-menu-section-heading"><h2 id="menu-category-heading">{normalized?`${resultsLabels[locale]} (${visible.length})`:categoryName(category,locale)}</h2></div>
   </div>
   {!normalized&&initialOutlet==='sunway'&&category[0]==='local-delights'&&<aside className="web-menu-launch-banner" aria-label={`${launchBanner[locale].eyebrow}: ${launchBanner[locale].title}`}>
    <div className="web-menu-launch-carousel">
     <div className="web-menu-launch-photo"><Image src={launchPhotos[launchPhotoIndex]} alt={launchBanner[locale].title} width={1086} height={1448} sizes="(max-width: 640px) calc(100vw - 48px), 520px" unoptimized loading="eager" decoding="async" draggable={false}/></div>
     <div className="web-menu-carousel-controls">
      <button type="button" aria-label={launchCarouselLabels[locale].previous} onClick={()=>setLaunchPhotoIndex(index=>(index+launchPhotos.length-1)%launchPhotos.length)}><ChevronLeft size={19}/></button>
      <div className="web-menu-carousel-dots" role="group" aria-label={launchBanner[locale].title}>
       {launchPhotos.map((_,index)=><button key={index} type="button" aria-label={`${launchCarouselLabels[locale].show} ${index+1}`} aria-pressed={index===launchPhotoIndex} onClick={()=>setLaunchPhotoIndex(index)}><span className="sr-only">{index+1}</span></button>)}
      </div>
      <button type="button" aria-label={launchCarouselLabels[locale].next} onClick={()=>setLaunchPhotoIndex(index=>(index+1)%launchPhotos.length)}><ChevronRight size={19}/></button>
     </div>
    </div>
    <div className="web-menu-launch-copy"><p className="web-menu-launch-eyebrow">{launchBanner[locale].eyebrow}</p><h3>{launchBanner[locale].title}</h3><p className="web-menu-launch-description">{launchBanner[locale].body}</p><span className="web-menu-launch-badge">{launchBanner[locale].badge}</span></div>
   </aside>}
   {!normalized&&initialOutlet==='sunway'&&category[0]==='kids-meal'&&<figure className="web-menu-kids-menu-poster"><Image src="/assets/menu/featured/kids-meal-menu.png" alt={kidsMenuAlt[locale]} width={4419} height={6250} sizes="(max-width: 640px) calc(100vw - 40px), 900px"/><figcaption className="sr-only">{kidsMenuAlt[locale]}</figcaption></figure>}
   {!normalized&&category[0]==='drinks'&&<div className="web-menu-drink-categories" role="group" aria-label={categoryLabels[locale]}>
    {availableDrinkCategories.map(group=><button key={group[0]} type="button" aria-pressed={group[0]===selectedDrinkCategory[0]} onClick={()=>{setDrinkSelection(group[0]);setQuery('')}}>{categoryName(group,locale)}</button>)}
   </div>}
   {!normalized&&category[0]==='drinks'&&<h3 className="web-menu-drink-heading">{categoryName(selectedDrinkCategory,locale)}</h3>}
   {!normalized&&category[0]==='fish'&&initialOutlet==='sunway'&&!international&&<p className="web-menu-flavours">{ui.flavours}</p>}
   {visible.length===0?<p className="web-menu-empty" role="status">{ui.empty}</p>:resultCategories.map(resultCategory=><section key={resultCategory[0]} className={`web-menu-result-group ${!normalized&&resultCategory[0]==='kids-meal'?'web-menu-kids-items':''}`} aria-label={categoryName(resultCategory,locale)}>
    {normalized&&<h3 className="web-menu-result-category">{categoryName(resultCategory,locale)}</h3>}
    <div className={`web-menu-dish-grid ${resultCategory[0]==='drinks'?'web-menu-drinks-grid':''}`}>{visible.filter(item=>item.category===resultCategory[0]).map(item=>{
    const photo=dishPhoto(item,initialOutlet);
    const originalNote=originalMenuNote(item,initialOutlet,locale);
    return <article className={`web-menu-dish-card ${photo?'with-photo':'text-only'} ${item.category==='drinks'?'web-menu-drink':''}`} key={item.id}>
     {photo&&<img className="web-menu-dish-photo" style={{objectPosition:photo.objectPosition||'center center'}} src={photo.src} alt={photo.isPlaceholder?photoSoonLabels[locale]:menuItemName(item,locale)} width={photo.width} height={photo.height} loading="lazy"/>}
     <div className="web-menu-item">
      <div className="web-menu-item-copy"><span className="web-menu-code">{item.id==='soft-drinks'?'':item.id}</span>
       <h3>{menuItemName(item,locale)}</h3>
       {locale==='zh'&&item.zh&&<p lang="en">{item.name}</p>}
       {originalNote&&<p className="web-menu-original-note" lang={locale}>{originalNote}</p>}
      </div>
      <div className="web-menu-prices">{item.prices.map((price,i)=><p key={i}>
       {price.label&&<span>{price.label==='Hot'?ui.hot:price.label==='Cold'?ui.cold:price.label.replaceAll('-',' ')}</span>}
       <strong><span>RM</span> {price.amount.toFixed(2)}</strong>
      </p>)}</div>
     </div>
    </article>;
   })}</div></section>)}
  </section>
  <footer className="web-menu-footnote"><p>{ui.currency}</p><a href={`/menus/${pdf}.pdf`} download><ArrowDown size={16}/>{ui.pdf}</a></footer>
 </div></section>;
}
