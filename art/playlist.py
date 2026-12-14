"""Render four original 16-bar grooves. No sampled instruments or loops."""
import numpy as np, subprocess
from numpy import pi, sin, exp
sr=32000
rng=np.random.default_rng(20261214)
sets=[
 ('soda',112,[0,9,5,7], [0,1.5,2.5,3], [0,.5,1.5,2.25,3.5],0),
 ('porch',98,[5,4,2,7], [0,.75,1.75,2.5,3.5],[.5,1,1.75,2.5,3],2),
 ('metro',124,[9,5,0,7], [.5,1.5,2.5,3.5],[0,.75,1.5,1.75,2.75,3.5],-3),
 ('honey',87,[2,7,0,9], [0,1.66,2.66],[.66,1,1.66,2,3.66],-2)]
for style,(name,bpm,prog,chop,beats,key) in enumerate(sets):
    beat=60/bpm
    n=round(beat*64*sr)
    mix=np.zeros((n,2))
    def add(y,at,pan=0):
        idx=round(at*sr*beat)%n
        k=min(len(y),n-idx)
        buf=y[:,None]*np.array([1-pan,1+pan])**.5
        mix[idx:idx+k]+=buf[:k]
        if k<len(y):mix[:len(y)-k]+=buf[k:]
    def note(m,b,length,vol,pan=0,voice=0):
        t=np.arange(int(sr*length))/sr
        a=2*pi*440*2**((m+key-69)/12)*t
        if voice==1:y=sin(a+.33*sin(a)*exp(-12*t))+.21*sin(a*2)
        elif voice==2:y=sin(a+.51*exp(-5*t)*sin(2.001*a))+.13*sin(a*3.999)
        elif style==0:y=sin(a)+.45*sin(4.01*a)*exp(-20*t)+.07*sin(8.6*a)
        elif style==1:y=sin(a)+.5*sin(a*2)*exp(-8*t)+.26*sin(3*a)*exp(-7*t)
        elif style==2:y=.64*(sin(a)+sin(a*1.004))+.18*sin(3*a)+.09*sin(5*a)
        else:y=sin(a+.89*exp(-7*t)*sin(a*2.001))+.07*sin(4*a)
        env=(1-exp(-t*(280 if style!=3 else 130)))*exp(-t*2.8/length)*np.minimum(1,(length-t)*35)
        add(vol*y*env,b,pan)
    def drum(b,kind):
        t=np.arange(sr//4)/sr
        noise=rng.normal(size=len(t))
        if kind==0:y=.47*sin(2*pi*(51*t+2.48*(1-exp(-34*t))))*exp(-18*t)
        elif kind==1:y=(.14*noise+.14*sin(2*pi*186*t))*exp(-28*t)
        else:y=np.diff(noise,prepend=0)*.048*exp(-47*t)
        add(y,b,rng.uniform(-.4,.4) if kind==2 else 0)
    for bar in range(16):
        root=prog[bar%4];t=bar*4
        tri=[0,3 if root in (2,4,9) else 4,7,11 if root in (0,5) else 10,14]
        bass=36+root
        for j,d in enumerate(chop):
            if bar%8==7 and d>2:continue
            for i,v in enumerate(tri[1:4]):
                q=bass+12+v
                note(q+(12 if q<55 else 0),t+d+i*.014,[.56,.46,.42,1.2][style],.083,(i-1)*.47,2)
        for j,d in enumerate([[0,2.5],[0,1.75,3],[0,.75,2,2.75],[0,2,3.66]][style]):
            note(bass+(7 if j%2 else 0),t+d,.73,.285,-.06,1)
        for j,d in enumerate(beats):
            if bar%4==3 and j>1 or (bar+j)%8==6:continue
            deg=[[2,3,4,2,1],[1,2,0,1,3],[4,3,2,1,2,0],[1,2,4,3,2]][style][j]
            if (bar//4)%2:deg=(deg+1)%5
            note(60+root+tri[deg],t+d,[.38,.53,.33,.92][style],.17,.17*sin(t))
        for b in range(4):
            if b%2==0 or style==2:drum(t+b,0)
            if b%2 and bar!=7:drum(t+b,1)
            if bar%8!=7:drum(t+b+(.66 if style==3 else .5),2)
        if style==1:drum(t+1.75,0)
    mix+=.117*np.roll(mix[:,::-1],round(sr*beat*.75),axis=0)
    mix=np.tanh(mix);mix*=.58/np.max(abs(mix))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-codec:a','libmp3lame','-b:a','80k','dist/'+name+'.mp3'],input=mix.astype('<f4').tobytes(),check=True)
