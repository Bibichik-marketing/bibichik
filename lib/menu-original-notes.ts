import originalNotes from './menu-original-notes.json';
import data from './restaurant-menu-data.json';
import type {Locale} from './i18n';
import type {MenuItem,Outlet} from './restaurant-menu';

// Transcribed from the current Korean/Japanese menu: 163-multilingual-covered.pdf.
const notes:Record<string,{ko:string;ja:string}>=originalNotes;
const normalize=(name:string)=>name.toLowerCase().replace(/\ba5\b/g,'').replace(/\([^)]*\)/g,'').replace(/[^a-z0-9]/g,'');
const matchingNotes=new Map(data.international.map(item=>[normalize(item.name),notes[item.id]]));
const ss2Aliases:Record<string,string>={
 '024':'B01','025':'B02','026':'B04','027':'C03','037':'H06','050':'A06','065':'M01',W18:'P18',
};
export function originalMenuNote(item:MenuItem,outlet:Outlet,locale:Locale):string|undefined{
 if(locale!=='ko'&&locale!=='ja')return undefined;
 // SS2 uses its own item codes. Reuse a source note only for the same dish.
 const note=outlet==='sunway'?notes[item.id]:notes[item.id]||notes[ss2Aliases[item.id]]||matchingNotes.get(normalize(item.name));
 return note?.[locale];
}
