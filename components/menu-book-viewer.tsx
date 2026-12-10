import NativeMenu from '@/components/native-menu';
import type {Locale} from '@/lib/i18n';
// Keep existing menu URLs working while rendering the native web menu.
export default function MenuBookViewer({menu,locale='en'}:{menu:'lunch'|'dinner'|'ss2'|'163-multilingual-covered';total:number;locale?:Locale}){return <NativeMenu locale={locale} initialOutlet={menu==='ss2'?'ss2':'sunway'}/>}
