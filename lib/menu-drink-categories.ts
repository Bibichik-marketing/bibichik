import type {Outlet} from './restaurant-menu';

export const drinkCategories=[
 ['tea-coffee','Tea & Coffee','咖啡与茶','Teh & Kopi','차 & 커피','紅茶・コーヒー'],
 ['fresh-juice','Fresh Juice','鲜榨果汁','Jus Segar','신선한 주스','フレッシュジュース'],
 ['local-refreshments','Local Refreshments','本地饮品','Minuman Tempatan','현지 음료','ローカルドリンク'],
 ['soft-drinks','Soft Drinks','汽水','Minuman Ringan','탄산음료','ソフトドリンク'],
 ['bb-special','BB Special','BB 特色饮品','Minuman Istimewa BB','BB 스페셜','BB スペシャル'],
] as const;
export function drinkCategory(id:string,outlet:Outlet):string{
 if(id==='soft-drinks')return 'soft-drinks';
 const number=Number(id.slice(1));
 if(number<=11)return 'tea-coffee';
 if(number<=17)return 'fresh-juice';
 if(outlet==='ss2')return number<=24?'local-refreshments':'soft-drinks';
 return number<=24?'local-refreshments':'bb-special';
}
