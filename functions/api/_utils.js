export const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
export const validDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s+"T00:00:00Z")) && new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s;
export async function body(request){try{return await request.json()}catch{return null}}
export function admin(request, env){const h=request.headers.get("Authorization")||"";return !!env.ADMIN_TOKEN && h===`Bearer ${env.ADMIN_TOKEN}`;}
export const clean = (v,n=500)=>String(v??"").trim().slice(0,n);
