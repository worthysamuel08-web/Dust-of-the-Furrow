# split_music.py <in> <out.wav>: take the music out from under a voice (needs kim.onnx, Kim_Vocal_2, in the current folder)
import sys, numpy as np, torch, onnxruntime as ort, soundfile as sf, subprocess
src, out = sys.argv[1:3]; subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','2','-ar','44100','mix.wav'],check=True); x,_=sf.read('mix.wav',dtype='float32'); x=torch.tensor(x.T)
N,H,F,T=7680,1024,3072,256; w=torch.hann_window(N); s=ort.InferenceSession('kim.onnx'); print([(i.name,i.shape) for i in s.get_inputs()]); L=H*(T-1); tr=N//2; g=L-2*tr
p=torch.nn.functional.pad(x,(tr,tr+g)); O=torch.zeros_like(p); i=0
while i+L<=p.shape[1]:
    c=p[:,i:i+L]; Z=torch.stft(c,N,H,window=w,center=True,return_complex=True); Z4=torch.stack([Z[0].real,Z[0].imag,Z[1].real,Z[1].imag])[None,:,:F]
    y=torch.tensor(s.run(None,{s.get_inputs()[0].name:Z4.numpy()})[0])[0]; Y=torch.zeros(2,N//2+1,T,dtype=torch.complex64); Y[0,:F]=torch.complex(y[0],y[1]); Y[1,:F]=torch.complex(y[2],y[3])
    v=torch.istft(Y,N,H,window=w,center=True,length=L); O[:,i+tr:i+tr+g]=v[:,tr:tr+g]; i+=g
v=O[:,tr:tr+x.shape[1]].numpy().T; sf.write(out,v,44100); r=(x.numpy().T-v); print('rest vs voice dB',20*np.log10(np.sqrt((r**2).mean())/np.sqrt((v**2).mean())))
