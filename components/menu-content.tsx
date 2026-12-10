import NativeMenu from '@/components/native-menu';
import type {Locale} from '@/lib/i18n';
export function MenuContent({locale}:{locale:Locale}){return <main id="main"><NativeMenu locale={locale}/></main>}
