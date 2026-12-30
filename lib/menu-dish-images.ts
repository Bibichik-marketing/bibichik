import photos from './menu-dish-photos.json';
import data from './restaurant-menu-data.json';
import type {MenuItem,Outlet} from './restaurant-menu';

type DishPhoto={src:string;width:number;height:number;source:string;objectPosition?:string;isPlaceholder?:boolean};
const dishPhotos:Record<string,DishPhoto>=photos;
const normalize=(name:string)=>name.toLowerCase().replace(/\ba5\b/g,'').replace(/[^a-z0-9]/g,'');
const photosByName=new Map(data.sunway.flatMap(item=>dishPhotos[item.id]?[[normalize(item.name),dishPhotos[item.id]] as const]:[]));
const ss2PhotoAliases:Record<string,string>={
 '027':'C03', // Chicken Tim Soup: salted vegetables, chicken and tofu.
 '037':'H06', // Curry Fish Head.
 '050':'A06', // Kerabu Mango.
 '065':'M01', // Cendol.
};
export function dishPhoto(item:MenuItem,outlet:Outlet):DishPhoto|undefined{
 if(normalize(item.name)==='cincalokomelette')return {src:'/assets/menu/dishes/coming.png',width:1080,height:809,source:'coming.png',isPlaceholder:true};
 if(outlet==='ss2'&&item.category==='add-ons'&&(item.id==='009'||item.id==='010'))return {src:'/assets/menu/dishes/coming.png',width:1080,height:809,source:'coming.png',isPlaceholder:true};
 const photo=outlet==='sunway'?dishPhotos[item.id]:dishPhotos[ss2PhotoAliases[item.id]]||photosByName.get(normalize(item.name));
 if(photo||item.category==='drinks')return photo;
 return {src:'/assets/menu/dishes/coming.png',width:1080,height:809,source:'coming.png',isPlaceholder:true};
}
