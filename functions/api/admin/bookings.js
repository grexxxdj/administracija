import {json} from "../_utils.js";
export async function onRequestGet({env}){
 const r=await env.DB.prepare("SELECT id,event_date AS date,full_name,phone,email,event_type,location,start_time,end_time,notes,status,created_at FROM bookings ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'confirmed' THEN 1 ELSE 2 END,event_date ASC,created_at DESC LIMIT 300").all();
 return json({bookings:r.results||[]});
}
