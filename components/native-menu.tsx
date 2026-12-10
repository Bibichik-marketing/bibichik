'use client';
import {useState,useSyncExternalStore,type MouseEvent} from 'react';
import Link from 'next/link';
import {Search,ArrowDown,ArrowUpRight} from 'lucide-react';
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

export default function NativeMenu({locale,initialOutlet='sunway'}:{locale:Locale;initialOutlet?:Outlet}){
 const [query,setQuery]=useState('');
 const [drinkSelection,setDrinkSelection]=useState('tea-coffee');
 const requestedCategory=useSyncExternalStore(subscribeToCategory,categorySnapshot,serverCategorySnapshot);
 const ui=menuUI[locale];
 const items=restaurantMenu(initialOutlet,locale);
 const categories=menuCategories(initialOutlet);
 // Keep links to the previous section names useful after matching the printed categories.
 const aliases:Record<string,string>=initialOutlet==='sunway'?{'nasi-lemak':'local-delights','noodles-rice':'local-delights',extras:'local-delights',breakfast:'local-bites-dessert',desserts:'local-bites-dessert'}:{extras:'nasi-lemak',beef:'specialty'};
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
 });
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
  <p className="web-menu-all-day">{allDayNote[locale]}</p>
  <div className="web-menu-global-search">
    <label className="web-menu-search"><Search size={18} aria-hidden="true"/><span className="sr-only">{searchLabels[locale]}</span><input type="search" placeholder={searchLabels[locale]} value={query} onChange={e=>setQuery(e.target.value)}/></label>
  </div>
  <nav className="web-menu-categories" aria-label={categoryLabels[locale]}>
   {categories.map(c=><a key={c[0]} href={`#menu-${c[0]}`} aria-current={!normalized&&c[0]===category[0]?'true':undefined} onClick={event=>chooseCategory(event,c[0])}>{categoryName(c,locale)}</a>)}
  </nav>
  <section className="web-menu-section web-menu-selected-category" id="menu-category-panel" aria-labelledby="menu-category-heading">
   <div className="web-menu-category-toolbar">
    <div className="web-menu-section-heading"><h2 id="menu-category-heading">{normalized?`${resultsLabels[locale]} (${visible.length})`:categoryName(category,locale)}</h2></div>
   </div>
   {!normalized&&category[0]==='drinks'&&<div className="web-menu-drink-categories" role="group" aria-label={categoryLabels[locale]}>
    {availableDrinkCategories.map(group=><button key={group[0]} type="button" aria-pressed={group[0]===selectedDrinkCategory[0]} onClick={()=>{setDrinkSelection(group[0]);setQuery('')}}>{categoryName(group,locale)}</button>)}
   </div>}
   {!normalized&&category[0]==='drinks'&&<h3 className="web-menu-drink-heading">{categoryName(selectedDrinkCategory,locale)}</h3>}
   {!normalized&&category[0]==='fish'&&initialOutlet==='sunway'&&!international&&<p className="web-menu-flavours">{ui.flavours}</p>}
   {visible.length===0?<p className="web-menu-empty" role="status">{ui.empty}</p>:resultCategories.map(resultCategory=><section key={resultCategory[0]} className="web-menu-result-group" aria-label={categoryName(resultCategory,locale)}>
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
