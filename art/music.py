"""Render the original 24-bar loop '晚风' at 60 beats per minute, no external samples."""
import numpy as np, scipy.signal as sp, subprocess
from numpy import sin, pi, exp
rng=np.random.default_rng(7133)
sr=32000
n=96*sr
mix=np.zeros((2,n),np.float32)
def add(a,at,pan):
    i=round(at*sr)%n
    k=min(len(a),n-i)
    for line,g in zip(mix,(np.cos((pan+1)*pi/4),np.sin((pan+1)*pi/4))):
        line[i:i+k]+=g*a[:k]
        if k<len(a):line[:len(a)-k]+=g*a[k:]
def freq(m):return 440*2**((m-69)/12)
def note(m,at,amp=.4,pan=0,kind='felt'):
    f=freq(m)
    length={'felt':6.1,'pad':9,'bell':5.3}[kind]
    t=np.arange(round(length*sr),dtype=float)/sr
    ph=2*pi*f*t
    if kind=='felt':
        # Two slightly detuned strings, partials decaying independently.
        y=sum(g*sin(ph*h*np.sqrt(1+.00017*h*h)+.13*h)*exp(-t*(.75+.19*h+.001*f)) for h,g in [(1,.7),(2,.31),(3,.093),(4,.035),(6,.012)])
        y+=.34*sin(ph*1.0017)*exp(-t*(.72+.0005*f))
        y*=1-exp(-t*62)
        y+=sp.sosfilt(sp.butter(1,1200,fs=sr,output='sos'),rng.normal(size=len(t)))*.028*exp(-t*36)*(1-exp(-t*300))
    elif kind=='pad':
        y=(sin(.998*ph)+sin(ph)+.48*sin(ph*2.002))*.41
        y*=np.minimum(1,t/1.7)**1.5*exp(-.75*np.maximum(0,t-3.45))*(.78+.22*sin(t*2.04+f))
    else:
        y=(sin(ph+.72*exp(-t*2)*sin(ph*2.01))+.066*sin(3.99*ph)*exp(-t*3))*exp(-1.28*t)*(1-exp(-t*31))
    y*=np.minimum(1,(length-t)/.6)
    add(y*amp,at+rng.uniform(-.014,.014),pan)
# D major / B minor. Each bar pairs open left-hand voicings with a sparse motif.
chords=[
 (38,50,57,64,66),(37,52,57,61,64),(35,50,54,61,66),(33,50,57,61,66),
 (31,50,54,59,62),(38,50,54,57,64),(40,50,55,59,66),(33,52,55,59,62),
 (35,50,54,61,66),(33,52,57,61,64),(31,50,54,57,62),(38,50,57,62,66),
 (40,52,55,59,62),(42,52,57,61,64),(31,50,54,59,62),(33,52,57,59,62),
 (38,50,57,64,66),(42,52,57,61,64),(35,50,54,61,66),(33,52,57,61,64),
 (31,50,54,59,62),(40,50,55,59,66),(33,52,57,59,62),(33,49,52,57,64)]
melody=[
 [(0,69),(1.48,73),(2,74)],[(.52,76),(2.5,73)],[(0,71),(1.5,69),(2,66)],[(2,64)],
 [(.53,62),(1.5,66),(2.5,69)],[(0,66),(2,64)],[(.5,59),(1,62),(2.5,66)],[(0,64)],
 [(.5,66),(1,69),(2.5,73)],[(0,76),(1.5,73),(2,69)],[(0,71),(2,69),(3,66)],[(.5,64),(1.5,62)],
 [(.5,67),(1.5,71),(2,74)],[(0,73),(2.5,69)],[(.5,66),(1,69),(2.5,71)],[(0,69),(2,64)],
 [(0,69),(1.48,73),(2,74)],[(.5,76),(1.5,78),(2,76)],[(0,73),(1.5,71),(2.5,69)],[(1,64)],
 [(0,62),(1.5,66),(2,69)],[(0,67),(1.5,66),(2,62)],[(.5,59),(1.5,62),(2.5,64)],[(0,61)]]
for i,(bass,*c) in enumerate(chords):
    t=i*4
    note(bass,t,.26,-.19)
    for j,m in enumerate(c):
        note(m,t-.7,.066,-.45+.29*j,'pad')
    for offset,j in [(0,0),(.57,1),(1.15,2),(2.06,1),(3.08,3)]:
        if (i+j)%5!=3:note(c[j],t+offset,rng.uniform(.078,.133),-.34+.16*j)
    for j,(offset,m) in enumerate(melody[i]):
        note(m,t+offset+.04,.32*(1-.09*j),.12+.1*sin(i))
        if (i*3+j)%7==0:note(m+12,t+offset+.1,.043,.36,'bell')
# Diffuse, dark stereo reverb with a circular tail, including over the loop seam.
def wrap(y):return y[:n]+np.pad(y[n:],(0,2*n-len(y)))
mono=mix.mean(axis=0)
for i,line in enumerate(mix):
    t=np.arange(sr*4)/sr
    ir=rng.normal(size=len(t))*exp(-1.62*t)*np.minimum(1,t/.14)
    ir=sp.sosfilt(sp.butter(2,3100,fs=sr,output='sos'),ir)
    ir/=np.linalg.norm(ir)
    line+=.215*wrap(sp.fftconvolve(mono,ir.astype('f')))
    line+=.09*np.roll(mono,int(sr*(.498+i*.24)))
    line[:]=sp.sosfiltfilt(sp.butter(2,[69,5800],btype='band',fs=sr,output='sos'),line)
mix=np.tanh(.78*mix)
mix*=.58/np.max(np.abs(mix))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-metadata','title=晚风','-codec:a','libmp3lame','-b:a','112k','dist/evening.mp3'],input=mix.T.astype('<f4').tobytes(),check=True)
