import {json,body} from "../../_utils.js";
export async function onRequestPatch({request,env,params}){
 const b=await body(request); if(!["confirmed","rejected"].includes(b?.status)) return json({error:"Neveljaven status."},400);
 const r=await env.DB.prepare("UPDATE bookings SET status=? WHERE id=? AND status='pending'").bind(b.status,params.id).run();
 if(!r.meta?.changes) return json({error:"Zahteva ne obstaja ali ni več čakajoča."},404);
 return json({ok:true,status:b.status});
}
