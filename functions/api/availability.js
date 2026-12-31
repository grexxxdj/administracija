import {json, validDate} from "./_utils.js";
export async function onRequestGet({request,env}) {
  if(!env.DB) return json({error:"Koledar še ni povezan z bazo podatkov."},503);
  const month=new URL(request.url).searchParams.get("month");
  if(!/^\d{4}-\d{2}$/.test(month||"")) return json({error:"Neveljaven mesec."},400);
  const start=month+"-01";
  const [y,m]=month.split("-").map(Number);
  const end=new Date(Date.UTC(y,m,1)).toISOString().slice(0,10);
  const [busy,blocks]=await Promise.all([
    env.DB.prepare("SELECT event_date AS date FROM bookings WHERE event_date >= ? AND event_date < ? AND status IN ('pending','confirmed')").bind(start,end).all(),
    env.DB.prepare("SELECT event_date AS date FROM blocked_dates WHERE event_date >= ? AND event_date < ?").bind(start,end).all()
  ]);
  return json({busyDates:(busy.results||[]).map(x=>x.date),blockedDates:(blocks.results||[]).map(x=>x.date)});
}
