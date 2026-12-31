import {json,body,validDate,clean} from "./_utils.js";
export async function onRequestPost({request,env}) {
  if(!env.DB) return json({error:"Rezervacijski sistem še ni aktiviran."},503);
  const b=await body(request); if(!b) return json({error:"Neveljavni podatki."},400);
  if(clean(b.website,200)) return json({ok:true});
  const date=clean(b.date,10), fullName=clean(b.fullName,100), phone=clean(b.phone,40), email=clean(b.email,150), eventType=clean(b.eventType,80), location=clean(b.location,220), startTime=clean(b.startTime,5), endTime=clean(b.endTime,5), notes=clean(b.notes,1200);
  if(!validDate(date)||!fullName||!phone||!email||!eventType||!location||!/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)) return json({error:"Preveri obvezna polja in izbrani datum."},400);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({error:"Vnesi veljaven e-poštni naslov."},400);
  if(endTime && !/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime)) return json({error:"Neveljavna ura konca."},400);
  const today=new Date().toISOString().slice(0,10); if(date<today) return json({error:"Preteklega datuma ni mogoče rezervirati."},400);
  const blocked=await env.DB.prepare("SELECT event_date FROM blocked_dates WHERE event_date=?").bind(date).first();
  if(blocked) return json({error:"Ta datum ni na voljo. Izberi drug datum."},409);
  try{
    const id=crypto.randomUUID();
    await env.DB.prepare("INSERT INTO bookings (id,event_date,full_name,phone,email,event_type,location,start_time,end_time,notes,status,created_at) VALUES (?,?,?,?,?,?,?,?,?,?, 'pending', datetime('now'))")
      .bind(id,date,fullName,phone,email,eventType,location,startTime,endTime||null,notes).run();
    return json({ok:true,id,status:"pending"},201);
  }catch(e){
    return json({error:"Ta datum je bil pravkar zaseden ali ima že čakajočo zahtevo. Osveži koledar in izberi drug datum."},409);
  }
}
