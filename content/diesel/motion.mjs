// Ideal four-stroke teaching engine. Distances are drawing units, not millimetres.
export const radius=39, rodLength=100, centerY=224, crownOffset=13
export const top=centerY-radius-rodLength-crownOffset
export const deck=top-2*radius/15 // 16:1 swept + clearance / clearance
export function state(degrees){
 const angle=(degrees%360)*Math.PI/180
 const phase=Math.floor(degrees/180)%4
 const dx=radius*Math.sin(angle),pinY=centerY-radius*Math.cos(angle)
 const wrist=pinY-Math.sqrt(rodLength**2-dx**2)
 const crown=wrist-crownOffset
 const lift=8*Math.sin((degrees%180)*Math.PI/180)**2
 return {degrees,angle,phase,dx,pinY,wrist,crown,travel:(crown-top)/(2*radius),
  intake:phase===0?lift:0,exhaust:phase===3?lift:0,
  spray:degrees>=348&&degrees<370,fire:degrees>=356&&degrees<406}
}
export const compressedK=(ratio,start=293)=>start*ratio**.4
