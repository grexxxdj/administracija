import {json,admin} from "../_utils.js";
export async function onRequest({request,env},next){
  if(!admin(request,env)) return json({error:"Dostop zavrnjen. Preveri administratorski ključ."},401);
  return next();
}
