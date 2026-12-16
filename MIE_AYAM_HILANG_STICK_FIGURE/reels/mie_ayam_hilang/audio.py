import json, os
import numpy as np
import soundfile as sf
from scipy import signal
SR=44100
vo,vsr=sf.read('audio/vo.wav',dtype='float32')
if vo.ndim>1: vo=vo.mean(axis=1)
if vsr!=SR: vo=signal.resample_poly(vo,SR,vsr).astype(np.float32)
DUR=len(vo)/SR+0.65
N=int(DUR*SR)
rng=np.random.default_rng(21)

def place(buf,x,at,g=1.0):
    i=int(at*SR); j=min(len(buf),i+len(x))
    if 0<=i<len(buf): buf[i:j]+=x[:j-i]*g

def tone(freq,dur,amp=.1,decay=4):
    n=max(1,int(dur*SR)); t=np.arange(n)/SR
    return (np.sin(2*np.pi*freq*t)+.22*np.sin(2*np.pi*freq*2.01*t))*np.exp(-t*decay)*amp

def whoosh(dur=.42):
    n=int(dur*SR); t=np.arange(n)/SR
    x=rng.normal(0,1,n).astype(np.float32)
    # warm, filtered sweep with a soft attack and release
    x=signal.sosfilt(signal.butter(3,[250,3600],btype='bandpass',fs=SR,output='sos'),x)
    e=np.sin(np.pi*np.clip(t/dur,0,1))**1.5
    return x*e*.11

def pop(dur=.16):
    n=int(dur*SR); t=np.arange(n)/SR; f=420+1500*t/dur
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*28)*.24

# Optional old->new timing map produced by align.py.
WARP=json.load(open('audio/warp.json')) if os.path.exists('audio/warp.json') else None
def toNew(x):
    if not WARP:return x
    A=WARP['anchors']
    if x<=A[0][0]:return x-A[0][0]+A[0][1]
    for i in range(len(A)-1):
        if x<=A[i+1][0]:
            k=(x-A[i][0])/(A[i+1][0]-A[i][0]);return A[i][1]+k*(A[i+1][1]-A[i][1])
    return x-A[-1][0]+A[-1][1]

music=np.zeros(N,dtype=np.float32); sfx=np.zeros(N,dtype=np.float32)
# Light plucked underscore, alternating curious and suspenseful harmony.
notes=[(261.63,329.63,392.00),(220.00,261.63,329.63),(246.94,311.13,369.99),(196.00,246.94,293.66)]
step=.62; k=0; at=.15
while at<DUR:
    chord=notes[(k//4)%len(notes)]
    for j,f in enumerate(chord):
        place(music,tone(f*(1 if j==0 else 2),.48,.035 if j==0 else .018,5.5),toNew(at+j*.035))
    # a soft pulse on alternating beats
    if k%2==0: place(music,tone(110,.25,.018,9),toNew(at))
    at+=step;k+=1
# Slightly rising tension under the supermarket / emergency / final reveal.
for i in range(18):
    f=440*(2**(i/18*1.25))
    place(music,tone(f,.24,.012,7),toNew(28.5+i*.23))

# Transitions and story punctuation: quiet, cartoon-like, always under narration.
for t in [4.98,11.98,18.98,27.98,32.93,37.93,42.93,44.48,49.48]:
    place(sfx,whoosh(.38),toNew(t-.22),.55)
for t in [3.45,10.2,16.8,20.1,31.3,38.5,43.1,48.8,50.2]:
    place(sfx,pop(),toNew(t),.55)
# Small celebratory sparkle burst.
for i,f in enumerate([880,1174,1397,1760]): place(sfx,tone(f,.42,.06,5),toNew(43.0+i*.07),.55)
# Final low impact, not an aggressive sound.
place(sfx,tone(82,.75,.09,4),toNew(52.9),.6)

# Voice cleanup and gentle compression.
vo=signal.sosfilt(signal.butter(2,85,btype='highpass',fs=SR,output='sos'),vo)
peak=np.max(np.abs(vo))+1e-8
vo=vo/peak*.88
VO=np.zeros(N,dtype=np.float32);VO[:min(N,len(vo))]=vo[:N]
env=signal.sosfilt(signal.butter(2,5,btype='lowpass',fs=SR,output='sos'),np.abs(VO))
duck=1-.66*np.clip(env/.06,0,1)
mix=VO+music*.32*duck+sfx*.45
# Soft limiter and fade.
mix=np.tanh(mix*1.08)*.88
fade=np.ones(N); fl=int(.45*SR); fade[-fl:]=np.linspace(1,0,fl)
mix*=fade
sf.write('audio/mix.wav',np.column_stack([mix,mix]),SR)
print('mix ready:',round(DUR,2),'seconds')
