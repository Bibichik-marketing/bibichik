'use client';

import {useCallback,useEffect,useRef,useState,type KeyboardEvent} from 'react';
import {CookingPot,Drumstick,Leaf,Utensils,Wheat} from 'lucide-react';
import {Carousel,CarouselContent,CarouselItem,CarouselNext,CarouselPrevious,type CarouselApi} from '@/components/ui/carousel';
import {cateringBrowse,cateringMenu,chooseLabel} from '@/lib/catering';
import type {Locale} from '@/lib/i18n';

const categories=cateringMenu.filter(category=>!category.addon);
const icons=[Wheat,Drumstick,Leaf,CookingPot,Utensils];

export function CateringMenuCarousel({locale}:{locale:Locale}){
  const c=cateringBrowse[locale];
  const[api,setApi]=useState<CarouselApi>();
  const[active,setActive]=useState(0);
  const[reducedMotion,setReducedMotion]=useState(false);
  const navigation=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>setReducedMotion(media.matches);sync();media.addEventListener('change',sync);
    return()=>media.removeEventListener('change',sync);
  },[]);
  useEffect(()=>{
    if(!api)return;
    const sync=()=>setActive(api.selectedScrollSnap());
    sync();api.on('select',sync);api.on('reInit',sync);
    return()=>{api.off('select',sync);api.off('reInit',sync);};
  },[api]);
  useEffect(()=>{
    // Reveal the active label within its own scroller without moving the page.
    const container=navigation.current,button=container?.querySelectorAll('button')[active];
    if(!container||!button)return;
    const left=button.offsetLeft,right=left+button.offsetWidth;
    if(left<container.scrollLeft)container.scrollTo({left,behavior:reducedMotion?'instant':'smooth'});
    else if(right>container.scrollLeft+container.clientWidth)container.scrollTo({left:right-container.clientWidth,behavior:reducedMotion?'instant':'smooth'});
  },[active,reducedMotion]);
  const go=useCallback((index:number)=>{api?.scrollTo(index,reducedMotion);},[api,reducedMotion]);
  function keyboard(event:KeyboardEvent<HTMLDivElement>){
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    const focused=Array.from(navigation.current?.querySelectorAll('button')??[]).indexOf(event.target as HTMLButtonElement);
    const from=focused>=0?focused:active;
    const target=event.key==='Home'?0:event.key==='End'?categories.length-1:Math.max(0,Math.min(categories.length-1,from+(event.key==='ArrowRight'?1:-1)));
    go(target);
    if(focused>=0)navigation.current?.querySelectorAll('button')[target]?.focus({preventScroll:true});
  }
  return <Carousel opts={{align:'start',containScroll:'keepSnaps',slidesToScroll:1,loop:false,duration:reducedMotion?0:25}} setApi={setApi} className="catering-carousel" aria-label={c.region} aria-roledescription={c.carousel} onKeyDownCapture={keyboard}>
    <div className="catering-carousel-toolbar"><nav aria-label={c.browse}><div ref={navigation} className="catering-category-nav">
      {categories.map((category,index)=><button type="button" key={category.id} aria-current={active===index?'true':undefined} aria-controls={`catering-card-${category.id}`} onClick={()=>go(index)}>{category.label[locale]}</button>)}
    </div></nav></div>
    <CarouselContent className="catering-carousel-track">
      {categories.map((category,index)=>{const Icon=icons[index];return <CarouselItem className="catering-carousel-slide" key={category.id} aria-roledescription={c.card} aria-label={`${category.label[locale]}, ${index+1} / ${categories.length}`}>
        <article className="catering-category catering-menu-card" id={`catering-card-${category.id}`} aria-labelledby={`category-${category.id}`}>
          <div className="catering-card-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true"/></div><h3 id={`category-${category.id}`}>{category.label[locale]}</h3><p className="eyebrow">{chooseLabel[locale](category.choose!)}</p>
          <ul>{category.items[locale].map(item=><li key={item}>{item}</li>)}</ul>
        </article>
      </CarouselItem>})}
    </CarouselContent>
    <div className="catering-carousel-arrows"><CarouselPrevious className="button secondary catering-arrow" aria-label={c.previous}/><CarouselNext className="button secondary catering-arrow" aria-label={c.next}/></div>
    <p className="catering-carousel-status" aria-live="polite" aria-atomic="true">{categories[active].label[locale]} <span aria-hidden="true">·</span> {active+1} / {categories.length}</p>
  </Carousel>;
}
