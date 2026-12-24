import * as T from './three.js'
export function make(stage,list,D,refresh){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:false,powerPreference:'low-power'})
 stage.append(renderer.domElement)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(45,1,.005,4)
 const texture=new T.TextureLoader().load('arbol/rama.webp',refresh);texture.colorSpace=T.SRGBColorSpace
 const plane=new T.PlaneGeometry(),sphere=new T.SphereGeometry(1,24,16)
 const branches=new T.InstancedMesh(plane,new T.MeshBasicMaterial({map:texture,alphaTest:.47,color:0xbbab84}),list.length*2)
 const ornaments=new T.InstancedMesh(sphere,new T.MeshPhongMaterial({shininess:64,specular:0xffe6bb}),list.length)
 const tmp=new T.Object3D()
 let seed=93
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const particles=[],sizes=[],shifts=[],kinds=[]
 function point(x,y,z,size,type=0){particles.push(x,y,z);sizes.push(size);shifts.push(6.28*rnd());kinds.push(type)}
 for(let i=0;i<160;i++)point(.4+rnd()*.32,.49-rnd()*.59,-.13,.002+rnd()*.005,1)
 for(let i=0;i<18;i++)point(-.71+rnd()*.15,-.28+rnd()*.09,-.13,.06+rnd()*.1,2)
 point(0,.45,-.04,.156,3)
 for(let i=0;i<list.length*4;i++)point(0,0,0,.026+rnd()*.047)
 const geo=new T.BufferGeometry(),pos=new T.Float32BufferAttribute(particles,3)
 geo.setAttribute('position',pos)
 for(const [key,arr] of Object.entries({sz:sizes,phase:shifts,kind:kinds}))geo.setAttribute(key,new T.Float32BufferAttribute(arr,1))
 const uniforms={time:{value:0},focus:{value:0},focal:{value:1},light:{value:1}}
 const lights=new T.Points(geo,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`attribute float sz,phase,kind;uniform float time,focus,focal;varying float strength,type;
 void main(){vec3 p=position;type=kind;float t=time*1.7+phase;
 if(kind==1.){p.y=.49-mod(.49-p.y+time*.04,.59);p.x+=.006*sin(t);}
 strength=.68+.28*sin(t);if(kind==2.)strength=.09+.07*sin(t*4.);
 vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;
 gl_PointSize=clamp(focal*sz/(-q.z)*(1.-.48*focus),1.,200.);}`,
 fragmentShader:`uniform float focus,light;varying float strength,type;
 void main(){float r=distance(gl_PointCoord,vec2(.5))*2.;if(r>1.)discard;
 float halo=pow(1.-r,3.)+1.-smoothstep(.02,.14,r);
 float blur=(1.-smoothstep(.72,.93,r))*.38;
 vec3 tint=type==1.?vec3(.76,.88,1.):vec3(1.,.55,.14);
 gl_FragColor=vec4(tint,strength*light*mix(halo,blur,focus));}`}))
 const key=new T.DirectionalLight(0xffdfb8,2.4);key.position.set(-2,4,3)
 const fill=new T.DirectionalLight(0xffe7b6,1.4);fill.position.set(3,1,1)
 const ambient=new T.AmbientLight(0xffdbad,1.1)
 for(const o of [branches,ornaments,lights])o.frustumCulled=false
 scene.add(branches,ornaments,lights,key,fill,ambient)
 function place(obj,x,y,z,w,h,d,angle,tilt){
  tmp.position.set(x,y,z);tmp.rotation.set(0,angle,tilt);tmp.scale.set(w,h,d);tmp.updateMatrix()
  obj.setMatrixAt(obj.count++,tmp.matrix)
 }
 function arrange(angle){
  branches.count=ornaments.count=0
  let j=particles.length/3-list.length*4
  for(const p of list){
   const a=p.a+angle,c=Math.cos(a),r=p.r,x=Math.sin(a)*r,z=r*(c-1)*.52
   if(c>.12){
    place(branches,x,p.y+.006,z-.045,.158,.118,1,.54*Math.sin(a),p.tilt)
    place(branches,x,p.y+.047,z-.023,.115,.071,1,.45*Math.sin(a),-p.tilt)
    const b=a+.046/r,rad=.009+.005*(1+Math.sin(p.i*4))*.5
    ornaments.setColorAt(ornaments.count,new T.Color(p.i%2?0xa51215:0xe49928))
    place(ornaments,r*Math.sin(b),p.y+.031*Math.cos(p.i*7),r*(Math.cos(b)-1)*.52-.004,rad,rad,rad,0,0)
   }
   for(let h=0;h<4;h++){
    let b=a+(.046+.007*Math.sin(p.i*2+h))*(h%2?1:-1)/r
    pos.setXYZ(j++,r*Math.sin(b),p.y+.052*Math.sin(p.i*5+h*1.6),c>.24?r*(Math.cos(b)-1)*.52+.009:3)
   }
  }
  pos.needsUpdate=branches.instanceMatrix.needsUpdate=ornaments.instanceMatrix.needsUpdate=ornaments.instanceColor.needsUpdate=true
 }
 let previous
 return {
  resize(w,h,l){
   renderer.setPixelRatio(Math.min(1.7,devicePixelRatio,Math.sqrt(2350000/(w*h))))
   renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=360/Math.PI*Math.atan(h/(2*l*D));camera.updateProjectionMatrix();uniforms.focal.value=l*D*renderer.getPixelRatio()
  },
  render(v,t,dim){
   if(previous!==v.angle){arrange(v.angle);previous=v.angle}
   camera.position.set(v.x,v.y,D/v.k);uniforms.time.value=t;uniforms.focus.value=v.b;uniforms.light.value=dim?.12:1
   branches.material.color.setScalar(dim?.13:.49)
   stage.style.filter=v.b>.1?'blur('+(v.b*2.7)+'px)':'none'
   renderer.render(scene,camera)
  },
  dispose(){for(const o of [branches,ornaments,lights]){o.geometry.dispose();o.material.dispose();o.dispose?.()}texture.dispose();renderer.dispose();renderer.domElement.remove()}
 }
}
