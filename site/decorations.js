export const prices={lamp:25,bird:35,rose:20,stars:30,kite:15,autumn:40}
export const budget=100
export function balance(items){
 if(!Array.isArray(items)||items.length>Object.keys(prices).length||new Set(items).size!==items.length)return -1
 if(items.some(item=>typeof item!=='string'||!Object.hasOwn(prices,item)))return -1
 return items.reduce((left,item)=>left-prices[item],budget)
}
