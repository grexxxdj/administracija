import {json,body,validDate,clean} from "../_utils.js";
export async function onRequestGet({env}){
 const r=await env.DB.prepare("SELECT event_date AS date,reason FROM blocked_dates ORDER BY event_date").all();return json({blocks:r.results||[]});
}
export async function onRequestPost({request,env}){
 const b=await body(request),date=clean(b?.date,10),reason=clean(b?.reason,180);
 if(!validDate(date))return json({error:"Izberi veljaven datum."},400);
 const busy=await env.DB.prepare("SELECT id FROM bookings WHERE event_date=? AND status IN ('pending','confirmed')").bind(date).first();
 if(busy)return json({error:"Na ta datum že obstaja čakajoča ali potrjena rezervacija."},409);
 try{await env.DB.prepare("INSERT INTO blocked_dates(event_date,reason,created_at) VALUES(?,?,datetime('now'))").bind(date,reason).run();return json({ok:true})}
 catch{return json({error:"Datum je že blokiran."},409)}
}
export async function onRequestDelete({request,env}){
 const date=new URL(request.url).searchParams.get("date");
 if(!validDate(date||""))return json({error:"Neveljaven datum."},400);
 await env.DB.prepare("DELETE FROM blocked_dates WHERE event_date=?").bind(date).run();return json({ok:true});
}
