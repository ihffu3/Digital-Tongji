// The path specifies where the walker wants to go. All displacement goes
// through the same contact solver as a user pressing WASD, including stairs.
import {eyeHeight,pace} from './walker_camera.js';
import {shortest} from './route_math.js';

const limit=(x,a,b)=>Math.min(b,Math.max(a,x));
export function heading(course,s){
  // Smooth only the look direction near bends. Cutting a corner with the
  // feet would put the tight turns of the two staircases outside the treads.
  const behind=course.sample(s-.26);
  const ahead=course.sample(s+.83);
  const dx=ahead.x-behind.x,dy=ahead.y-behind.y;
  const az=Math.hypot(dx,dy)<.2?course.sample(s).az:Math.atan2(-dx,dy);
  const tilt=limit(.063-Math.atan2(ahead.z-behind.z,Math.hypot(dx,dy))*.55,-.30,.38);
  return {az,tilt};
}

// A roadside work may lie outside the normal field of view. Look at it
// once the feet have stopped, without turning the path towards the lawn.
export function stopHeading(route,stop){
  if(!stop.lookAt)return heading(route,stop.at);
  const [x,y,z]=route.pts[stop.i],[u,v,w]=stop.lookAt;
  return {az:Math.atan2(x-u,v-y),tilt:Math.atan2(z+eyeHeight-w,Math.hypot(u-x,v-y))};
}

export function projection(route,eye,prev){
  const foot=eye.z-eyeHeight;
  const at=route.nearest(eye.x,eye.y,foot,prev);
  const off=at.away>.56||Math.abs(foot-at.z)>.62;
  let next=route.stops.findIndex(t=>t.at>at.s+.31);
  if(next<0)next=route.stops.length;
  const last=Math.max(0,next-1);
  return {...at,off,next,last};
}

export function along(route,camera,start,end){
  let position=start;
  const finish=Math.min(end,route.length);
  const stop=route.stops.find(p=>p.lookAt&&Math.abs(p.at-finish)<1e-6);
  const view=stop&&stopHeading(route,stop);
  return {get position(){return position},step(dt){
    let left=Math.min(dt,.16)*pace;
    const settled=position>finish-1e-6;
    const headingNow=settled&&view?view:heading(route,position);
    const c=camera.cursor;
    const aim=shortest(headingNow.az-c.az);
    camera.aimAt(c.az+limit(aim*(1-Math.exp(-8*dt)),-dt*2.85,dt*2.85),
                 c.tilt+(headingNow.tilt-c.tilt)*(1-Math.exp(-5*dt)));
    if(view&&settled){
      if(Math.abs(aim)>.002||Math.abs(view.tilt-c.tilt)>.002)return 'moving';
      camera.aimAt(view.az,view.tilt);
      return 'arrived';
    }
    // Face the new flight before starting down the steps.
    if(Math.abs(aim)>1.08)return 'moving';
    while(left>2e-5&&finish-position>1e-7){
      const seg=route.sample(position);
      const goal=Math.min(position+Math.min(left,.058),route.at[seg.i+1],finish);
      const p=route.sample(goal);
      const eye=camera.eyeOf(),dx=p.x-eye.x,dy=p.y-eye.y;
      const distance=Math.hypot(dx,dy);
      // Resume from a slight manual sidestep at walking speed. Finish the
      // correction over the next few frames, without snapping to the path.
      if(distance>1)return 'blocked';
      if(distance>2e-5){
        const stride=Math.min(left,distance,.062);
        const co=Math.cos(c.az),si=Math.sin(c.az);
        camera.move((co*dx+si*dy)/distance,(co*dy-si*dx)/distance,0,stride/pace);
        const after=camera.eyeOf();
        const achieved=Math.hypot(after.x-eye.x,after.y-eye.y);
        if(achieved<stride*.35)return 'blocked';
        left-=stride;
        if(Math.hypot(after.x-p.x,after.y-p.y)<1e-5)position=goal;
        else if(distance>stride+1e-6){
          position+=(goal-position)*stride/distance;
        }else return 'blocked';
      }else position=goal;
    }
    return !view&&position>finish-1e-6?'arrived':'moving';
  }};
}
