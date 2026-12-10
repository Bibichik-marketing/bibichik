import malayNames from './menu-malay-names.json';
import type {Locale} from './i18n';
import type {MenuItem} from './restaurant-menu';
const names:Record<string,string>=malayNames;
export function menuItemName(item:MenuItem,locale:Locale):string{
 if(locale==='zh')return item.zh||item.name;
 if(locale==='ms')return names[item.name]||item.name;
 return item.name;
}
