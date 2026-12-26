import subprocess,numpy as np,json,sys
from faster_whisper import WhisperModel
SR=48000
def load(f,sr=SR): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(sr),"-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768
src={k:load(k+".mp3") for k in ["nar1","tags","scr","boss1","man2"]}
# scene, source, start, end, gap after (s, final time), text
E=[(1,"nar1",.04,3.19,.10,"A man soaks a rope in kerosene and lays it along the track."),(1,"nar1",3.43,5.92,.14,"Then he sets the railroad on fire."),
(1,"boss1",.10,1.82,.07,"You're burning my railroad!"),(1,"scr",1.49,2.66,.12,"screams his boss."),(1,"nar1",8.73,10.17,.20,"The man just warms his hands."),
(2,"nar1",11.04,13.87,.10,"Last night, this rail was one long piece."),(2,"nar1",14.29,16.18,.12,"Then the cold came and ripped it apart."),(2,"nar1",16.71,17.41,.07,"Now there's a gap,"),(2,"nar1",17.73,18.98,.16,"and the morning train is coming."),
(3,"boss1",2.82,4.67,.07,"So weld in more steel!"),(3,"tags",7.20,8.15,.14,"yells the boss."),(3,"man2",.10,1.86,.07,"The rail isn't too short,"),(3,"nar1",20.92,21.61,.08,"says the man."),(3,"man2",3.11,4.41,.20,"It's too cold."),
(3,"nar1",22.15,22.52,.06,"You see,"),(3,"nar1",22.74,24.49,.10,"steel shrinks when it freezes."),(3,"nar1",24.87,26.79,.10,"Old tracks left a gap at every joint."),(3,"nar1",27.13,28.25,.09,"Wheels hit every one."),(3,"nar1",28.64,29.16,.18,"Clickety-clack."),
(4,"nar1",29.95,32.72,.12,"New tracks have no gaps, so the steel fights itself."),(4,"nar1",33.23,34.98,.10,"In summer, it can bend like a noodle."),(4,"nar1",35.35,35.86,.08,"In winter,"),(4,"nar1",36.14,36.72,.16,"snap!"),(4,"nar1",37.30,38.92,.10,"But fire makes it grow."),(4,"nar1",39.18,41.97,.10,"The gap shrinks, and shrinks, and shuts."),(4,"nar1",42.34,44.57,.16,"He bolts it tight and stomps out the flames."),
(5,"nar1",45.19,46.99,.16,"The train glides over without a sound."),(5,"nar1",47.95,49.38,.08,"The boss wipes his forehead."),(5,"boss1",6.0,7.07,.16,"What about summer?"),(5,"nar1",50.02,51.41,.22,"The man squints at the sun."),(5,"man2",5.30,6.18,.55,"Bring ice.")]
gaps=sum(e[4] for e in E); sp=sum(e[3]-e[2]+.06 for e in E); T=float(sys.argv[1]); k=sp/(T-gaps); print("speech",round(sp,2),"gaps",round(gaps,2),"tempo",round(k,3))
out=[];t=0;L=[]
for sc,f,a,b,g,txt in E:
    x=src[f][max(0,int((a-.02)*SR)):int((b+.04)*SR)].copy()
    x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af",f"atempo={k}","-f","f32le","-"],input=x.tobytes(),capture_output=True).stdout,np.float32).copy()
    n=len(x)//480; e=np.sqrt((x[:n*480].reshape(n,480)**2).mean(1)); loud=np.sqrt((e[e>e.max()*.1]**2).mean()); x*=(.125 if f!="boss1" else .14)/loud
    r=int(.006*SR); x[:r]*=np.linspace(0,1,r); x[-r*2:]*=np.linspace(1,0,r*2)
    L.append(dict(scene=sc,start=round(t,3),end=round(t+len(x)/SR,3),text=txt)); out+= [x,np.zeros(int(g*SR),np.float32)]; t+=len(x)/SR+g
y=np.concatenate(out); open("full.f32","wb").write(y.tobytes())
subprocess.run("ffmpeg -v error -y -f f32le -ar 48000 -ac 1 -i full.f32 -af loudnorm=I=-16:TP=-2,aresample=48000 full.wav".split(),check=True)
json.dump(L,open("lines.json","w"),indent=1); print("total",round(t,2)); 
for s in range(1,6):
    q=[l for l in L if l["scene"]==s]; print("scene",s,q[0]["start"],q[-1]["end"])
m=WhisperModel("base.en",device="cpu",compute_type="int8"); z=load("full.wav",16000); bad=0
print("FULL:",' '.join(g.text for g in m.transcribe(z,language="en")[0]))
import re; N=lambda s:re.sub(r"[^a-z ]","",s.lower().replace("-"," ")).split()
for l in L:
    c=np.concatenate([np.zeros(4000,np.float32),z[int(l["start"]*16000):int((l["end"]+.05)*16000)],np.zeros(6000,np.float32)]); h=' '.join(g.text for g in m.transcribe(c,language="en")[0])
    if N(h)!=N(l["text"]): print("  DIFF",l["text"],"->",h)
