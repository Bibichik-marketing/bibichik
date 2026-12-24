"use client";
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {copy,localeFromPath} from '@/lib/i18n';

export function LanguageChrome(){const locale=localeFromPath(usePathname());useEffect(()=>{document.documentElement.lang=locale;const saved=sessionStorage.getItem('bibichik-language-form-state');if(!saved)return;sessionStorage.removeItem('bibichik-language-form-state');try{const fields=JSON.parse(saved) as {name:string;value:string;checked?:boolean}[];for(const field of fields){const controls=Array.from(document.querySelectorAll<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>('[name]')).filter(control=>control.name===field.name);const control=controls.shift();if(!control)continue;control.value=field.value;if(control instanceof HTMLInputElement&&(control.type==='checkbox'||control.type==='radio')&&field.checked!==undefined)control.checked=field.checked;control.dispatchEvent(new Event('input',{bubbles:true}));control.dispatchEvent(new Event('change',{bubbles:true}))}}catch{sessionStorage.removeItem('bibichik-language-form-state')}},[locale]);return <a className="skip-link" href="#main">{copy[locale].common.skip}</a>}
