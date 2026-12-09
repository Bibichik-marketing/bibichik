import Link from 'next/link';
import {CateringMenuCarousel} from '@/components/catering-menu-carousel';
import {Button} from '@/components/site';
import {pathFor,type Locale} from '@/lib/i18n';
import {cateringCopy,cateringMenu,cateringWhatsApp,chooseLabel} from '@/lib/catering';

export function CateringPromo({locale}:{locale:Locale}){
  const c=cateringCopy[locale];
  return <section className="mint section" aria-labelledby="catering-promo-title"><div className="container catering-promo">
    <div><p className="eyebrow">{c.promoEyebrow}</p><h2 id="catering-promo-title">{c.promoHeading}</h2><p>{c.promoDescription}</p><Button href={pathFor(locale,'/catering')}>{c.promoCta}</Button></div>
    <div className="catering-promo-details"><p className="eyebrow">BiBiChik Party Box</p><p className="catering-price">{c.price}</p><p>{c.minimum}<br/>{c.advance}</p></div>
  </div></section>;
}

export function CateringContent({locale}:{locale:Locale}){
  const c=cateringCopy[locale];
  return <main id="main" className="catering-page">
    <section className="container section catering-hero" aria-labelledby="catering-title">
      <p className="eyebrow">{c.eyebrow}</p><h1 id="catering-title">{c.heading}</h1><p className="catering-deck">{c.description}</p><p className="catering-service-note">{c.serviceNote}</p><Button href="#party-box">{c.heroCta}</Button>
    </section>
    <section className="mint section" id="party-box" aria-labelledby="party-box-title"><div className="container">
      <div className="catering-package"><div><h2 id="party-box-title">BiBiChik Party Box</h2><p className="eyebrow">{c.subtitle}</p><p className="catering-price">{c.price}</p><p>{c.minimum}<br/>{c.advance}</p></div>
      <ul className="catering-inclusions">{c.inclusions.map(item=><li key={item}>{item}</li>)}</ul></div>
    </div></section>
    <section className="container section" aria-labelledby="catering-menu-title"><h2 id="catering-menu-title">{c.menuHeading}</h2><p>{c.menuNote}</p><CateringMenuCarousel locale={locale}/></section>
    <section className="blue section" aria-labelledby="catering-addons-title"><div className="container"><p className="eyebrow">{c.optional}</p><h2 id="catering-addons-title">{c.addonsHeading}</h2><div className="catering-addons">
      {cateringMenu.filter(category=>category.addon).map(category=><article className="catering-category catering-addon-card" key={category.id}><h3>{category.label[locale]}</h3><p className="catering-addon-price">{category.addon==='seafood'?c.seafoodPrice:c.drinksPrice}</p>{category.choose&&<p className="eyebrow">{chooseLabel[locale](category.choose)}</p>}<ul>{category.items[locale].map(item=><li key={item}>{item}</li>)}</ul></article>)}
    </div></div></section>
    <section className="container section catering-enquiry" aria-labelledby="catering-enquiry-title"><p className="eyebrow">{c.eyebrow}</p><h2 id="catering-enquiry-title">{c.enquiryHeading}</h2><p>{c.enquiryDescription}</p><p>{c.minimum}<br/>{c.advance}</p><p>016-440 3139</p><div className="catering-enquiry-actions"><Link className="button" href={cateringWhatsApp(locale)} target="_blank" rel="noopener noreferrer">{c.whatsapp} <span aria-hidden="true">↗</span></Link><Link className="button catering-google-form" href="https://forms.gle/ViaMuF2L4krCR8Ck6" target="_blank" rel="noopener noreferrer">{c.googleForm} <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
