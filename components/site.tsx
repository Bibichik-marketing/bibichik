"use client";
import Link from 'next/link';
import {cateringCopy} from '@/lib/catering';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {useEffect,useState,type MouseEvent,type ReactNode} from 'react';
import {useRouter} from 'next/navigation';
import {Menu} from 'lucide-react';
import {Sheet,SheetTrigger,SheetContent,SheetTitle,SheetDescription,SheetClose} from '@/components/ui/sheet';
import {copy,localeFromPath,pathFor,type Locale} from '@/lib/i18n';

const navPaths=['/','/what-is-nyonya','/our-story','/menu','/catering','/visit-us'] as const;
export function Header(){const path=usePathname(),router=useRouter(),locale=localeFromPath(path),c=copy[locale];const[scrolled,setScrolled]=useState(false);useEffect(()=>{const f=()=>setScrolled(window.scrollY>20);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);const base=path.replace(/^\/(en|zh|ko|ja|ms)(?=\/|$)/,'')||'/';const languages=[['en','EN'],['zh','中文'],['ms','BM'],['ko','한국어'],['ja','日本語']] as const;function chooseLanguage(event:MouseEvent<HTMLAnchorElement>,code:Locale){if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();const fields=Array.from(document.querySelectorAll<HTMLFormElement>('form')).flatMap(form=>Array.from(form.elements).flatMap(element=>{if(!(element instanceof HTMLInputElement||element instanceof HTMLTextAreaElement||element instanceof HTMLSelectElement)||!element.name||element instanceof HTMLInputElement&&['password','file','submit','button','reset'].includes(element.type))return[];return[{name:element.name,value:element.value,checked:element instanceof HTMLInputElement?element.checked:undefined}]}));if(fields.length)sessionStorage.setItem('bibichik-language-form-state',JSON.stringify(fields));const queryAndHash=window.location.search+window.location.hash;router.push(`${pathFor(code,base)}${queryAndHash}`,{scroll:false})}const languageLinks=<span className="language-switch">{languages.map(([code,label])=><Link key={code} href={pathFor(code,base)} prefetch={false} onClick={event=>chooseLanguage(event,code)} lang={code} aria-label={code==='ms'?'Bahasa Melayu':label} aria-current={locale===code?'page':undefined}>{label}</Link>)}</span>;return <header className={`site-header ${scrolled?'scrolled':''}`}><div className="header-inner"><Link className="brand" href={pathFor(locale,'/')} aria-label={`BiBiChik ${c.nav.home}`}><img src="/assets/bibichik-logo.png" alt={`BiBiChik — ${c.home.title.replaceAll("|"," ")}`}/></Link><nav className="desktop-nav" aria-label={c.nav.main}>{navPaths.map((h,i)=><Link href={pathFor(locale,h)} key={h} aria-current={(h==='/'?base===h:base.startsWith(h))?'page':undefined}>{[c.nav.home,c.nav.history,c.nav.story,c.nav.menu,cateringCopy[locale].nav,c.nav.visit][i]}</Link>)}</nav><div className="desktop-language">{languageLinks}</div><a href={reservationUrl(locale)} className="button visit-cta" target="_blank" rel="noopener noreferrer">{locale==='en'?'Reservation':c.common.reserve}</a><Sheet><SheetTrigger className="mobile-toggle" aria-label={c.nav.open}><Menu/></SheetTrigger><SheetContent className="mobile-sheet"><SheetTitle><img className="mobile-sheet-logo" src="/assets/bibichik-logo.png" alt="BiBiChik"/></SheetTitle><SheetDescription>{c.home.title.replaceAll("|"," ")}</SheetDescription><nav aria-label={c.nav.mobile}><div className="mobile-language"><span className="language-switch">{languages.map(([code,label])=><SheetClose asChild key={code}><Link href={pathFor(code,base)} prefetch={false} onClick={event=>chooseLanguage(event,code)} lang={code} aria-label={code==='ms'?'Bahasa Melayu':label} aria-current={locale===code?'page':undefined}>{label}</Link></SheetClose>)}</span></div>{navPaths.map((h,i)=><SheetClose asChild key={h}><Link href={pathFor(locale,h)}>{[c.nav.home,c.nav.history,c.nav.story,c.nav.menu,cateringCopy[locale].nav,c.nav.visit][i]}</Link></SheetClose>)}<SheetClose asChild><a href={reservationUrl(locale)} target="_blank" rel="noopener noreferrer">{locale==='en'?'Reservation':c.common.reserve}</a></SheetClose></nav></SheetContent></Sheet></div></header>}
export function Button({href,children,secondary=false,className=''}:{href:string,children:ReactNode,secondary?:boolean,className?:string}){return <Link className={`button ${secondary?'secondary':''} ${className}`} href={href}>{children}</Link>}
export function Motif({className=''}:{className?:string}){return <img className={`motif ${className}`} src="/assets/emblem.png" alt="" aria-hidden="true"/>}
export function Hero({title,subtitle,description,image,alt,children}:{title:ReactNode,subtitle:string,description?:string,image:string,alt:string,children?:ReactNode}){const source=image==='home-hero'?'/assets/home-hero-group.jpg':image==='visit-hero'?'/assets/visit-hero.webp':`/assets/real-${image}.webp`;const dimensions=image==='home-hero'?{width:2400,height:1598}:{width:1600,height:1100};return <section className={`hero hero-${image}`}><div className="hero-copy"><h1>{title}</h1><p className="hero-subtitle">{subtitle}</p>{description&&<p className="hero-description">{description}</p>}{children}</div><div className="hero-photo"><Image src={source} alt={alt} width={dimensions.width} height={dimensions.height} sizes="100vw" unoptimized priority style={{fontSize:0}}/></div></section>}
const categoryImages=['classics','noodles','small-plates','dessert','drinks'];
export function MenuPreview({locale='en'}:{locale?:Locale}){const c=copy[locale];return <section className="mint section"><div className="container"><div className="section-heading"><div><p className="eyebrow">{c.preview.eyebrow}</p><h2>{c.preview.title}</h2></div><Link className="text-link" href={pathFor(locale,'/menu')}>{c.preview.view} <span>→</span></Link></div><div className="category-grid">{c.preview.categories.map(([name,body],i)=><Link href={pathFor(locale,'/menu')} key={name} className="category"><Image src={`/assets/real-${categoryImages[i]}.webp`} alt={name} width={1254} height={1254} sizes="(max-width: 800px) 50vw, 25vw"/><h3>{name}</h3><p>{body}</p></Link>)}</div></div></section>}
export type Location={name:string,address:string,phone:string,mapUrl:string,image:string,openingHours?:{day:string,sessions:string[]}[]};
export const locations:Location[]=[
  {name:'BiBiChik Sunway 163 Mall',address:'LG1-11 & 12, Sunway 163 Mall, 8, Jalan Kiara, Mont Kiara, 50480 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur',phone:'011-6214 7497',mapUrl:'https://www.google.com/maps/search/?api=1&query=BiBiChik%20Sunway%20163%20Mall',image:'/assets/location-one.webp',openingHours:[
    {day:'Monday',sessions:['10 am–10 pm']},{day:'Tuesday',sessions:['10 am–10 pm']},{day:'Wednesday',sessions:['10 am–10 pm']},{day:'Thursday',sessions:['10 am–10 pm']},{day:'Friday',sessions:['10 am–10 pm']},{day:'Saturday',sessions:['10 am–10 pm']},{day:'Sunday',sessions:['10 am–10 pm']}
  ]},
  {name:'BiBiChik SS2',address:'No. 17, Jalan SS 2/30, SS 2, 47300 Petaling Jaya, Selangor',phone:'011-7023 3354',mapUrl:'https://www.google.com/maps/search/?api=1&query=BiBiChik%20SS2%20Petaling%20Jaya',image:'/assets/location-two.webp',openingHours:[
    {day:'Monday',sessions:['11 am–3 pm','5:30–10:30 pm']},{day:'Tuesday',sessions:[]},{day:'Wednesday',sessions:['11 am–3 pm','5:30–10:30 pm']},{day:'Thursday',sessions:['11 am–3 pm','5:30–10:30 pm']},{day:'Friday',sessions:['11 am–3 pm','5:30–10:30 pm']},{day:'Saturday',sessions:['11 am–3 pm','5:30–10:30 pm']},{day:'Sunday',sessions:['11 am–3 pm','5:30–10:30 pm']}
  ]}
];
const reservationUrl=(locale:Locale)=>`https://sc5jbn7m61.c39.airoapp.ai/${locale}/reserve`;
const translatedHours:Record<Locale,Record<string,string>>={en:{},zh:{'10 am–10 pm':'上午10点–晚上10点','11 am–3 pm':'上午11点–下午3点','5:30–10:30 pm':'下午5:30–晚上10:30'},ko:{'10 am–10 pm':'오전 10:00–오후 10:00','11 am–3 pm':'오전 11:00–오후 3:00','5:30–10:30 pm':'오후 5:30–10:30'},ja:{'10 am–10 pm':'10:00–22:00','11 am–3 pm':'11:00–15:00','5:30–10:30 pm':'17:30–22:30'},ms:{'10 am–10 pm':'10 pagi–10 malam','11 am–3 pm':'11 pagi–3 petang','5:30–10:30 pm':'5:30 petang–10:30 malam'}};
const locationSeo: Record<Locale, { ss2: string; sunway: string }> = {
  en: {
    ss2: 'Discover Malaysian Nyonya and Peranakan cuisine at BiBiChik SS2, a Nyonya restaurant in SS2, Petaling Jaya. Find our address, opening hours and directions below.',
    sunway: 'Discover Malaysian Nyonya and Peranakan cuisine at BiBiChik Sunway 163 Mall, located in Mont Kiara, Kuala Lumpur. Find our address, opening hours and directions below.'
  },
  zh: {
    ss2: 'BiBiChik SS2 位于八打灵再也 Petaling Jaya，是一家提供马来西亚娘惹与土生华人传统料理的餐厅。欢迎查看分店地址、营业时间及导航路线。',
    sunway: 'BiBiChik Sunway 163 Mall 位于吉隆坡 Mont Kiara，提供马来西亚娘惹与土生华人传统料理。欢迎查看分店地址、营业时间及导航路线。'
  },
  ms: {
    ss2: 'Nikmati masakan Nyonya dan Peranakan Malaysia di BiBiChik SS2, sebuah restoran Nyonya di SS2, Petaling Jaya. Semak alamat, waktu operasi dan arah ke restoran kami.',
    sunway: 'Nikmati masakan Nyonya dan Peranakan Malaysia di BiBiChik Sunway 163 Mall, Mont Kiara, Kuala Lumpur. Semak alamat, waktu operasi dan arah ke restoran kami.'
  },
  ko: {
    ss2: '페탈링자야 SS2에 위치한 BiBiChik SS2에서 말레이시아 뇨냐 및 페라나칸 요리를 즐겨보세요. 매장 주소, 영업시간과 오시는 길을 확인하세요.',
    sunway: '쿠알라룸푸르 몬트키아라 Sunway 163 Mall에 위치한 BiBiChik에서 말레이시아 뇨냐 및 페라나칸 요리를 만나보세요. 매장 주소, 영업시간과 오시는 길을 확인하세요.'
  },
  ja: {
    ss2: 'ペタリンジャヤのSS2にあるBiBiChik SS2で、マレーシアのニョニャ料理とプラナカン料理をお楽しみください。住所、営業時間、アクセスをご案内します。',
    sunway: 'クアラルンプールのモントキアラ、Sunway 163 MallにあるBiBiChikで、マレーシアのニョニャ料理とプラナカン料理をお楽しみください。住所、営業時間、アクセスをご案内します。'
  }
};
export function Locations({compact=false,locale='en'}:{compact?:boolean,locale?:Locale}){const c=copy[locale];return <section className="blue section" id="locations"><div className="container"><div className="section-heading"><div><p className="eyebrow">{c.common.locations}</p><h2>{c.common.find}</h2></div><p>{compact||locale==='en'?c.common.welcome:c.visit.locationBody}</p></div><div className="location-grid">{locations.map(l=><article className="location-card" key={l.name}><Image src={l.image} alt={c.alt.interior} width={1570} height={710} sizes="(max-width: 800px) 100vw, 50vw"/><div>
<h3>{l.name}</h3>
{!compact && (
  <p className="location-context">
    {locationSeo[locale][
      l.name === 'BiBiChik SS2' ? 'ss2' : 'sunway'
    ]}
  </p>
)}
<p>{l.address}</p>
<p><a href={`tel:+60${l.phone.replace(/\D/g,'').slice(1)}`}>{l.phone}</a></p>{l.openingHours&&<div className="location-hours"><h4>{c.common.hours}</h4><dl>{l.openingHours.map(({day,sessions})=><div key={day}><dt>{c.days[['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].indexOf(day)]}</dt><dd>{sessions.length?sessions.map(time=><span key={time}>{translatedHours[locale][time]||time}</span>):c.common.closed}</dd></div>)}</dl></div>}<a className="button secondary" href={l.mapUrl} target="_blank" rel="noopener noreferrer">{c.common.directions}</a>{!compact&&<a className="button reservation-button" href={reservationUrl(locale)} target="_blank" rel="noopener noreferrer">{c.common.reserve}</a>}</div></article>)}</div></div></section>}
export function Footer(){const path=usePathname(),locale=localeFromPath(path),c=copy[locale];return <footer><div className="container footer-grid"><Link href={pathFor(locale,'/')} className="brand"><img src="/assets/bibichik-logo.png" alt={`BiBiChik — ${c.home.title.replaceAll("|"," ")}`}/></Link><div><h4>{c.common.locations}</h4><Link href={pathFor(locale,'/visit-us')+'#locations'}>Sunway 163 Mall</Link><br/><Link href={pathFor(locale,'/visit-us')+'#locations'}>{c.common.footerSs2}</Link></div><div><h4>{c.common.hours}</h4><p>{c.common.hoursNote}</p><a href={reservationUrl(locale)} target="_blank" rel="noopener noreferrer">{c.common.reserve}</a></div><div><h4>{c.common.connected}</h4><a href="https://www.instagram.com/bibichikmy/" target="_blank" rel="noopener noreferrer">Instagram</a><br/><a href="https://www.facebook.com/BibiChikSdnBhd/" target="_blank" rel="noopener noreferrer">Facebook</a></div></div><div className="container footer-bottom"><p>© {new Date().getFullYear()} BiBiChik. {c.common.rights}</p><div><Link href={pathFor(locale,'/catering')}>{cateringCopy[locale].nav}</Link><Link href={pathFor(locale,'/privacy')}>{c.common.privacy}</Link><Link href={pathFor(locale,'/terms')}>{c.common.terms}</Link></div></div><Motif className="footer-motif"/></footer>}
