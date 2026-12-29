# X damgasının sesi: kısa düşüş "vuu"su + tok çarpma. Sentez olduğu için telif sorunu yok.
import math, random, struct, wave, os
R=48000; FALL=0.22; random.seed(7); out=[]; ph=0; lp=0
for i in range(int(R*0.75)):
    t=i/R; s=0.0
    if t<FALL:
        k=t/FALL; lp+=(random.uniform(-1,1)-lp)*(0.03+0.3*k); s=lp*0.5*k*k
    else:
        u=t-FALL
        ph+=2*math.pi*(55+130*math.exp(-u*28))/R
        s=math.sin(ph)*math.exp(-u*9)+random.uniform(-1,1)*0.6*math.exp(-u*70)+0.25*math.sin(2*math.pi*900*u)*math.exp(-u*45)
    out.append(math.tanh(1.6*s)*0.85)
with wave.open(os.path.join(os.path.dirname(__file__),'..','assets','damga.wav'),'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes(b''.join(struct.pack('<h',int(x*32767)) for x in out))
