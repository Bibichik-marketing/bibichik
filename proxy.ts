import {NextResponse,type NextRequest} from 'next/server';
import {localeFromAcceptLanguage,localeFromPath,locales,pathFor} from './lib/i18n';

export function proxy(request:NextRequest){
  const path=request.nextUrl.pathname;
  const preferredLocale=localeFromAcceptLanguage(request.headers.get('accept-language'));
  if(/^\/(?:$|what-is-nyonya\/?$|our-story\/?$|our-flavours\/?$|menu(?:\/(?:lunch|dinner))?\/?$|catering\/?$|visit-us\/?$|privacy\/?$|terms\/?$)/.test(path)){
    const destination=request.nextUrl.clone();
    destination.pathname=pathFor(preferredLocale,path);
    return NextResponse.redirect(destination,307);
  }
  const routeLocale=path.match(/^\/(en|zh|ms|ja|ko)(?=\/|$)/)?.[1];
  const referrer=request.headers.get('referer');
  let sameOriginNavigation=false;
  if(referrer){try{sameOriginNavigation=new URL(referrer).origin===request.nextUrl.origin}catch{sameOriginNavigation=false}}
  if(routeLocale&&!sameOriginNavigation&&routeLocale!==preferredLocale){
    const destination=request.nextUrl.clone();
    destination.pathname=pathFor(preferredLocale,path.slice(routeLocale.length+1)||'/');
    return NextResponse.redirect(destination,307);
  }
  const headers=new Headers(request.headers);
  headers.set('x-bibichik-locale',routeLocale||localeFromPath(path));
  return NextResponse.next({request:{headers}});
}

export const config={matcher:['/((?!_next|favicon.ico|assets|menus).*)']};
