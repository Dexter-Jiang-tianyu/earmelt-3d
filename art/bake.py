"""Procedurally sculpt the character in orthographic coordinates.
Bake softbox lighting, subsurface tint and ambient occlusion for the game meshes."""
import numpy as np
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as gaussian
from scipy.interpolate import CubicSpline
import os,sys
from PIL import Image, ImageDraw
F=np.float32
pi=np.pi
sin,cos=np.sin,np.cos
exp=np.exp
sq=lambda x: np.sqrt(np.maximum(x,0))
cl=lambda x: np.clip(x,0,1)
sm=lambda x: cl(x)**2*(3-2*cl(x))
def mix(a,b,t):
 if isinstance(t,np.ndarray) and t.ndim==2:t=t[...,None]
 return np.array(a,dtype=F)*(1-t)+np.array(b,dtype=F)*t
def field(name,box,s=1):
 global X,Y,S,shape,file,x0,y0,w,h
 file=name;x0,y0,w,h=box;S=s;shape=(round(h*S),round(w*S))
 X,Y=np.meshgrid(np.arange(shape[1],dtype=F)/S+x0,np.arange(shape[0],dtype=F)/S+y0)
def ga(x,y,rx,ry,angle=0):
 u=(X-x)*cos(angle)+(Y-y)*sin(angle)
 v=(Y-y)*cos(angle)-(X-x)*sin(angle)
 return exp(-((u/rx)**2+(v/ry)**2))
def ellipse(x,y,rx,ry,angle=0):
 u=(X-x)*cos(angle)+(Y-y)*sin(angle)
 v=(Y-y)*cos(angle)-(X-x)*sin(angle)
 return (1-np.hypot(u/rx,v/ry))*min(rx,ry)
def path(pts,closed=True):
 p=np.asarray(pts+[pts[0]] if closed else pts,dtype=F)
 t=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
 cv=CubicSpline(t,p,bc_type='periodic' if closed else 'natural')
 return cv(np.linspace(0,t[-1],int(2*S*t[-1])))
def stroke(pts,width,sharpness=1):
 # tapered 3-D ribbons
 p=path(pts,False);t=np.linspace(0,1,len(p))
 e=np.gradient(p,axis=0);e=e/np.maximum(.0001,np.linalg.norm(e,axis=1,keepdims=True))
 rw=np.interp(t,np.linspace(0,1,len(width)),width) if type(width)==list else width*np.sin(t*pi)**sharpness
 n=np.stack([-e[:,1],e[:,0]],-1)*rw[:,None]
 return sdf(np.vstack([p+n,(p-n)[::-1]]),True)
def sdf(pts,raw=False):
 p=pts if raw else path(pts)
 m=Image.new('L',shape[::-1])
 ImageDraw.Draw(m).polygon([tuple(a) for a in ((p-[x0,y0])*S).round().astype(int)],fill=1)
 a=np.array(m);d=edt(a)-edt(1-a)
 return gaussian(F((d-.5*np.sign(d))/S),.95*S)
def blur(z,r):
 if r*S<=5:return gaussian(z,r*S)
 from scipy.ndimage import zoom
 fac=max(2,round(r*S/4.8))
 a=gaussian(z[::fac,::fac],r*S/fac)
 return zoom(a,(shape[0]/a.shape[0],shape[1]/a.shape[1]),order=1)
def normal(z):
 ny,nx=np.gradient(z)
 nx,ny=-nx*S,-ny*S
 k=1/np.sqrt(1+nx*nx+ny*ny)
 return nx*k,ny*k,k
def light(z,base,rough=1,strength=1,shade=None):
 nx,ny,nz=normal(z)
 # Cream key light, pink bounce and a cool right rim
 nd=cl(.46-.235*nx-.335*ny+.215*nz)
 spec=cl(-.305*nx-.38*ny+.872*nz)
 rim=cl(.81*nx-.22*ny+.543*nz)
 if shade is None:shade=1
 col=mix([147,54,57],base,nd*.78+.42)
 col+=((nd-.65)*18)[...,None]*[1,.85,.9]
 col+=cl(.66*ny+.1*nx+.1*nz)[...,None]**3*[28,14,14]
 col=mix(col,[152,51,65],(1-shade)*.78)
 spec=(spec**(16*rough)*.24+spec**(74*rough)*.25)*strength*shade
 col=mix(col,[255,249,231],spec)
 col=mix(col,[255,220,217],rim**5*.43*shade)
 return col
def save(col,z,alpha,noise=1.0):
 rng=np.random.default_rng(56)
 col=col+rng.normal(0,noise,shape)[...,None]
 out=Image.fromarray(np.clip(np.dstack([col,alpha*255]),0,255).astype('uint8'),'RGBA')
 out.save('dist/'+file+'.webp',quality=95,method=5)
 # small linear displacement texture in model units
 Image.fromarray(np.uint8(np.clip(z,0,255))).resize((int(w/3),int(h/3)),Image.Resampling.BILINEAR).save('dist/'+file+'-z.png')
 if 'proof' in sys.argv:out.thumbnail((w,h));out.save('/tmp/'+file+'.png')
def ear(kind=0):
 field('auricle' if not kind else 'canal'+str(kind),(-270,-370,560,704),2.5)
 outer=sdf([(-164,-193),(-135,-267),(-64,-318),(30,-334),(132,-316),(212,-254),(241,-165),(231,-45),(189,62),(118,152),(66,241),(-4,278),(-89,258),(-134,186),(-156,112),(-200,32),(-193,-33),(-158,-86)])
 inner=sdf([(-109,-180),(-58,-238),(17,-259),(97,-248),(146,-206),(161,-133),(142,-38),(96,56),(32,113),(-45,155),(-114,131),(-112,58),(-149,-7),(-122,-102)])
 bowl=sdf([(-122,-69),(-74,-99),(-5,-120),(58,-111),(97,-75),(94,-8),(60,59),(7,108),(-59,131),(-125,103),(-161,39),(-154,-23)])
 # model a thick helix, cartilage fork, tragus, concha, soft lobe and aperture
 hole=sdf([(-138,-16),(-114,-58),(-51,-88),(12,-89),(57,-61),(68,-10),(36,51),(-12,85),(-78,91),(-125,63)])
 if kind:
  # Differently shaped canal mouths, with an eccentric bend in depth.
  u=X+28
  if kind==1: # broad, rounded
   xx=(u-.13*Y)/113; yy=(Y+4)/99
  elif kind==2: # dry, slanted
   xx=(u+.34*Y-6*sin(Y/23))/88;yy=(Y-3)/112
  elif kind==3: # inflamed, swollen profile
   xx=(u-.18*Y+7*sin(Y/26))/96; yy=(Y+4)/86
  else: # vertical, curved
   xx=(u-21*sin(Y/52))/76; yy=Y/119
  theta=np.arctan2(yy,xx)
  radial=np.hypot(xx,yy)+.042*sin(3*theta+kind)+.021*sin(5*theta-kind)
  hole=(1-radial)*88
 arch=ga(-56,-143,99,36,-.34)
 ridge=sdf([(-132,-120),(-105,-167),(-36,-184),(29,-177),(68,-197),(101,-187),(117,-142),(109,-78),(83,-47),(45,-96),(-8,-123),(-74,-103)])
 fork=ga(-10,-181,65,23,.51)
 under=ga(82,-60,40,116,.30)
 lob=ga(-32,193,87,77,-.3)
 tragus=ga(-155,20,48,69,-.15)
 crook=ga(-141,-80,44,56,.32)
 flank=ga(-102,104,57,62,.68)
 d=blur(outer,5)
 z=16+74*sq(1-(1-cl(d/61))**2)+6*ga(100,-203,140,145)
 z=blur(z,3)
 z+=20*lob-14*ga(101,154,55,62)
 z-=65*sm((blur(inner,4)+25)/46)
 z+=36*sm((blur(ridge,8)+27)/52)+11*arch+42*under+20*fork
 z+=44*ga(-74,-109,85,22,-.05)+27*ga(83,24,32,95,.55)
 z-=23*sm((blur(bowl,9)+19)/46)
 z-=40*sm((blur(hole,11)+31)/78)
 z+=52*tragus+26*crook+22*flank+29*ga(5,134,53,39,-.5)
 z+=58*ga(-146,2,35,41,-.07)
 z+=21*ga(-128,-113,35,77,-.2)
 z+=31*ga(34,-174,46,21,-.86)+17*ga(-16,-203,41,13,.52)
 z+=20*ga(0,137,44,26,-.4)-14*ga(-64,138,30,24)
 if kind:
  z+= (9+14*(kind==3))*exp(-((hole+10)/21)**2)*(1+.2*sin(5*theta))
  z-=14*sm((hole-12)/57)
  z+=9*ga(44,-163,60,21,kind*.37)
 z=blur(z,3)
 ao=cl(.99-np.maximum(0,blur(z,22)-z)*.014-np.maximum(0,blur(z,8)-z)*.017)
 c=mix([244,122,107],[255,186,151],sm((z-19)/85))
 c=mix(c,[255,206,168],.36*ga(-33,180,91,80))
 c=mix(c,[255,139,131],cl(.36*ga(182,-202,163,118)+.33*ga(2,221,96,82)))
 c=light(z,c,rough=1.45,strength=1.04,shade=ao)
 c=mix(c,[142,53,41],.72*sm((59-z)/57))
 depth=sm((blur(hole,7)+30)/69)
 c=mix(c,[120,43,47],sm((blur(bowl,9)+14)/88)*.35)
 c=mix(c,[79,26,42],depth*.94*(1-.95*sm((z-19)/68)))
 c=mix(c,[49,17,31],.67*ga(-59,-24,68,61))
 c=mix(c,[255,221,189],.19*sm(1-outer/16)*sm((Y+116)/170))
 c=mix(c,[255,158,143],.65*sm((-X-120)/68)*sm((Y+165)/80))
 c=mix(c,[255,242,201],.64*ga(-73,-294,39,8,-.4)+.7*ga(-112,-267,7,6,-.34)+.43*ga(-57,225,22,9,.35))
 if kind:
  # Asymmetrical throat with a soft falloff, fine rim texture and follicles.
  rng=np.random.default_rng(702+kind)
  val=ga(-28,0,153,143)
  inner=sm((hole+25)/45)
  recess=np.hypot(xx+.2+.15*sin(3*yy),yy+.22)
  t=cl(.14+recess*.69+.11*yy-.09*xx+.05*sin(theta*4+recess*6))
  wall=mix([38,14,26],([179,77,58] if kind!=3 else [189,58,56]),t**1.32)
  wall=mix(wall,[42,16,22],.39*exp(-((recess-.57-.086*sin(3*theta))/.135)**2))
  contour=recess+.09*sin(3*theta+recess*4)
  wall=mix(wall,[218,109,80],(.19+.12*sin(theta))*exp(-((contour-.78)/.13)**2))
  wall=mix(wall,[36,10,24],.78*sm((.71-contour)/.33))
  c=mix(c,wall,.93*inner)
  rim=exp(-((hole+12)/22)**2)
  if kind==2:
   c=mix(c,[252,208,168],rim*(.24+.10*sin(5*theta)))
  if kind==3:
   c=mix(c,[228,72,83],cl(.78*val-.58*inner+.12*rim))
   c=mix(c,[255,200,163],.44*exp(-((hole+14)/8)**2)*(.63+.37*sin(6*theta)))
   c=mix(c,[255,227,212],.68*ga(49,-64,14,3,.95)+.5*ga(57,-51,4,3)+.52*ga(-84,74,13,3,.4))
  if kind==4:
   c=mix(c,[192,86,53],.27*val)
  c+=((blur(rng.normal(0,1,shape).astype(F),.59)*11+blur(rng.normal(0,1,shape).astype(F),2.6)*34)*val*cl(1.4-inner))[...,None]
  # Fine, tapering, mostly translucent hairs clustered near the entrance.
  marks=Image.new('L',shape[::-1]);pen=ImageDraw.Draw(marks)
  for i in range(22 if kind==4 else 13):
   a=rng.choice([-.98,-1.58,1.74,.61])+rng.normal(0,.24)
   j=rng.uniform(.98,1.18);x=j*cos(a);y=j*sin(a)
   if kind==1:y=y*99-4;x=x*113+.13*y
   elif kind==2:y=y*112+3;x=x*88-.34*y+6*sin(y/23)
   elif kind==3:y=y*86-4;x=x*96+.18*y-7*sin(y/26)
   else:y*=119;x=x*76+21*sin(y/52)
   x-=28
   r=rng.uniform(9,31);k=a+rng.uniform(-.6,.9)
   pts=[((x-x0-r*f*cos(k+.45*f))*S,(y-y0-r*f*sin(k+.45*f))*S) for f in np.linspace(0,1,12)]
   pen.line(pts[:8],102,width=3);pen.line(pts[7:],83,width=2)
  c=mix(c,[71,24,31],blur(np.asarray(marks).astype(F)/255,.32))
 # rim of the tragus sits in front of the canal, catching the light
 flap=sdf([(-176,-49),(-149,-44),(-118,-24),(-113,9),(-129,49),(-164,66),(-198,30),(-197,-17)])
 track=blur(flap,3)
 blend=sm((X+192)/57)*sm((139-Y)/107)*sm((Y+88)/73)
 c=mix(c,[103,35,40],sm((track+26)/40)*.77*blend)
 bumpz=57*sq(1-(1-cl(track/46))**2)+15*ga(-150,-8,35,49)
 bumpc=light(blur(bumpz,4),[255,172,143],rough=1.6,strength=.85)
 c=mix(c,bumpc,sm((track+3)/12)*blend)
 z+=cl(bumpz/86)*blend*22
 # specular luster
 c=mix(c,[255,245,207],.61*ga(178,-224,22,6,.99)+.58*ga(193,-192,5,5)+.53*ga(-47,-119,21,5,-.05))
 save(c,z*.95+51,sm((outer+.65)/1.25),1.25)
if __name__=='__main__':
 if 'ear' in sys.argv:ear()
 if 'canals' in sys.argv:
  for k in range(1,5):ear(k)
def head():
 field('dreamer',(-1120,-795,1420,1445),1.15)
 face=sdf([(-898,-160),(-752,-423),(-456,-535),(-160,-478),(55,-305),(79,22),(-3,236),(-132,389),(-302,451),(-540,456),(-780,387),(-905,250)])
 a=ga(-479,48,424,460)
 cheek=ga(-469,83,179,121,-.09)
 z=63*sq(1-(1-cl(face/144))**2)+62*a+24*cheek
 c=light(z,[255,199,161],rough=1,strength=.5)
 c=mix(c,[255,221,181],.66*ga(-661,-46,243,320))
 c=mix(c,[236,116,96],.56*ga(-340,315,320,135))
 c=mix(c,[255,113,122],.89*ga(-443,105,131,75,-.06))
 c=mix(c,[255,135,135],.35*ellipse(-451,105,96,43,-.06).clip(0,13)/13)
 for i in range(3):
  m=ellipse(-501+47*i,104-4*i,7,23,.38)
  c=mix(c,[251,88,104],sm((m+1)/3)*.60)
  c=mix(c,[255,235,188],sm((ellipse(-520+44*i,71-i*2,5-i,4-i*.5)+2)/3)*.83)
 # relaxed eye, eyelashes & brow
 eye=stroke([(-651,-34),(-594,-4),(-540,2),(-476,-10),(-425,-42)],[0,11,14,10,0])
 eye=blur(eye,3)
 for i in range(2):
  eye=np.maximum(eye,stroke([(-484+30*i,-10-13*i),(-457+25*i,-8-12*i),(-430+27*i,-17-16*i)],[7,5,0]))
 eye=blur(eye,1.35)
 brow=stroke([(-637,-134),(-589,-151),(-532,-148),(-490,-125)],[0,12,12,0])
 smile=stroke([(-861,143),(-812,176),(-759,175),(-722,152)],[1,8,8,1])
 c=mix(c,[189,81,78],.4*ga(-538,-29,117,40))
 for edge in [eye,brow,smile]:
  c=mix(c,[135,64,58],.34*np.roll(blur(cl(edge),5),round(S*6),0))
  c=mix(c,[255,228,184],.34*np.roll(blur(cl(edge),5),round(S*-4),0))
  c=mix(c,mix([67,34,42],[110,55,43],sm(edge/13)*.6),sm((edge+.6)/1.2))
  z+=.66*cl(edge/12)*12
 # Sculpt an overlapping cap of chestnut curls
 hair=sdf([(-1058,-392),(-846,-666),(-450,-717),(-124,-595),(67,-433),(169,-216),(160,55),(52,350),(-22,405),(-85,355),(-85,273),(-43,165),(-86,-69),(-205,-135),(-256,-105),(-275,-25),(-308,-2),(-341,-57),(-321,-171),(-396,-138),(-439,-190),(-410,-282),(-590,-234),(-663,-295),(-800,-222),(-844,-148),(-859,-33),(-922,63),(-1004,5)])
 sh=cl(hair/5)
 c=mix(c,[132,49,44],.54*np.roll(blur(sh,24),round(S*21),0))
 c=mix(c,[133,47,37],.28*np.roll(blur(sh,7),round(S*8),0))
 t=blur(hair,5)
 zh=33*sq(1-(1-cl(t/51))**2)+53*ga(-501,-383,380,318)
 hue=ga(-387,-357,371,162,.22)
 strands=[
 ([(-816,-601),(-825,-423),(-891,-235),(-916,-85)],71),
 ([(-319,-632),(-435,-478),(-555,-371),(-658,-299)],72),
 ([(-236,-590),(-315,-446),(-439,-325),(-566,-255)],84),
 ([(-179,-587),(-226,-431),(-342,-288),(-408,-146)],78),
 ([(-173,-511),(-157,-378),(-247,-260),(-302,-137),(-301,-9)],74),
 ([(-127,-490),(-96,-336),(-160,-132)],81)]
 for pts,width in strands:
  r=stroke(pts,width,.58)
  zh+=27*sm((r+10)/(width*.98))
  hue+=.16*sm((r+12)/(width*.96))
 zh=blur(zh,7)
 nx,ny,nz=normal(zh)
 diff=cl(.5-.32*nx-.51*ny+.05*nz)
 hc=mix([65,34,49],[169,87,57],.25*diff+.57*cl(hue)*diff+.25*diff**2+.12)
 hc=mix(hc,[204,121,78],cl(-.1*nx-.43*ny+.897*nz)**16*.25*cl(hue))
 hc=mix(hc,[248,148,100],cl(.88*nx-.2*ny+.41*nz)**5*.51)
 hc=mix(hc,[45,28,47],(.38*cl(-t/15)+.28*ga(-140,82,250,270)))
 for xx,yy,ww,hh,ang in [(-572,-398,53,16,-.64),(-506,-423,24,12,-.72),(-405,-342,41,13,-.79),(-452,-306,13,8,-.74),(-295,-320,44,11,-.96),(-930,-204,15,43,.27)]:
  hc=mix(hc,[255,166,117],sm((ellipse(xx,yy,ww,hh,ang)+4)/9)*.30)
 c=mix(c,hc,sm((hair+.6)/1.2))
 z=mix(z[:,:,None],(zh+99)[:,:,None],sm(hair/8))[:,:,0]
 # contact shadow under the outer ear
 e=Image.open('dist/auricle.webp').getchannel('A').resize((round(560*S),round(704*S)))
 shadow=np.zeros(shape,dtype=F)
 xx=round((-270-x0)*S);yy=round((-370-y0)*S)
 shadow[yy:yy+e.height,xx:xx+e.width]=np.asarray(e)/255
 for radius,dy,dx,opacity in [(33,37,-2,.45),(10,16,-6,.44),(4,5,-3,.34)]:
  sh=np.roll(blur(shadow,radius),(round(S*dy),round(S*dx)),(0,1))
  c=mix(c,mix([54,24,43],[160,61,45],sm(-hair/12)),sh*opacity)
 save(c,z*.43+4,sm((np.maximum(face,hair)+.68)/1.36),1.04)
if __name__=='__main__' and 'head' in sys.argv:head()
