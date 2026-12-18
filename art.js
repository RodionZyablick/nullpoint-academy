export function visual(canvas,n,color){
const c=canvas.getContext('2d'),P=Math.PI,T=P*2,cos=Math.cos,sin=Math.sin
let seed=8,rand=()=>((seed=seed*16807%2147483647)/2147483647)
const stars=Array.from({length:165},()=>[rand()*680-340,rand()*320-160,rand()])
const poly=(points,close=true)=>{let p=new Path2D();points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));if(close)p.closePath();return p}
const shape=new Path2D([
'M0 -113 Q44 -85 95 -79 Q99 58 0 112 Q-99 58 -95 -79 Q-44 -85 0 -113 Z',
'M0 -98 A98 98 0 1 1 -.1 -98 Z',
'M-50 -67 L-119 -2 -50 63 -32 44 -78 -2 -32 -48Z M50 -67 L119 -2 50 63 32 44 78 -2 32 -48Z M11 -86 L37 -86 -11 86 -37 86Z',
'M-106 -75 H106 V75 H-106 Z',
'M-84 -70 C-84 -110 84 -110 84 -70 L84 70 C84 110 -84 110 -84 70 Z',
'M0 -108 L94 -54 94 54 0 108 -94 54 -94 -54Z'
][n])
const inside=new Path2D(['M-9 -4 A22 22 0 1 1 9 -4 L16 35 H-16Z','','','M-106 -45 H106 M-62 -15 L-36 10 -62 35 M-14 35 H46','M-84 -70 C-84 -31 84 -31 84 -70 M-84 -22 C-84 17 84 17 84 -22 M-84 25 C-84 64 84 64 84 25','M-94 -54 L0 0 94 -54 M0 0 V108 M-47 -81 L47 -27 47 80 M-47 81 L-47 -27 47 -81'][n])
function stroke(p,a=.5,w=1){c.strokeStyle=color;c.globalAlpha=a;c.lineWidth=w;c.stroke(p)}
function dot(x,y,r,a){c.globalAlpha=a;c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,T);c.fill()}
let last=0,frame,visible=true,reduce=matchMedia('(prefers-reduced-motion: reduce)')
function draw(ms){
if(!canvas.isConnected||!visible)return
if(!reduce.matches)frame=requestAnimationFrame(draw)
if(ms-last<40&&last)return
last=ms
let w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio),s=Math.min(w/389,h/322)
if(!w||!h)return
if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
c.setTransform(d*s,0,0,d*s,w*d*.5,h*d*.5)
let t=ms/1000
for(let [x,y,k] of stars)dot(x,y,k*1.4,.4+k*.36*sin(2*k*t+x))
for(let i=0;i<4;i++){
c.save();c.rotate(-.24+i*.13);let r=150+i*29
let p=new Path2D();p.ellipse(0,0,r,r*.54,0,0,T)
if(i%2)c.setLineDash([2,7])
stroke(p,.21);c.setLineDash([])
let a=t*(.22+i*.05)+i*4
c.shadowColor=color;c.shadowBlur=11;dot(r*cos(a),r*.54*sin(a),3,1);c.restore()
}
for(let i=0;i<3;i++){let p=new Path2D();p.ellipse(0,125,85-i*23+5*sin(t),13-i*4,0,0,T);stroke(p,.18+.13*i)}
c.save();c.translate(1,5*sin(t*1.35)-5);c.transform(.95+.04*cos(t*.7),.045*sin(t),0,1,0,0)
for(let i=14;i>0;i--){c.save();c.translate(-i,i*.45);stroke(shape,i===14?.7:.22,1);c.restore()}
let f=c.createLinearGradient(-85,-110,85,110);f.addColorStop(0,color+'aa');f.addColorStop(.46,'#11232ef0');f.addColorStop(.97,color+'58')
c.globalAlpha=1;c.fillStyle=f;c.fill(shape)
c.save();c.clip(shape)
for(let i=-29;i<=29;i++){
let x=i*5, y=(t*18+150)%300-150
let p=new Path2D();p.moveTo(x,-145);p.lineTo(x,145);p.moveTo(-145,x);p.lineTo(145,x)
stroke(p,.12,.7)
for(let j=-20;j<=20;j++){let v=j*5;dot(x,v,.7+.37*sin(i+j),.24+.58*Math.exp(-Math.abs(v-y)/16))}
}
if(n===1){for(let i=-3;i<=3;i++){let p=new Path2D();p.ellipse(0,0,Math.max(.1,98*Math.abs(sin(i*.44+t*.21))),98,0,0,T);p.moveTo(98*cos(i*.4),98*sin(i*.4));p.ellipse(0,98*sin(i*.4),98*cos(i*.4),6,0,0,T);stroke(p,.69)}
let p=poly([[-81,-15],[-35,-58],[53,-22],[20,61],[-81,-15],[53,-22]],false);stroke(p,.88,1.6);for(let [x,y] of [[-81,-15],[-35,-58],[53,-22],[20,61]])dot(x,y,5,1)}
c.restore()
c.shadowColor=color;c.shadowBlur=15;stroke(shape,1,2.5)
if(n===0){c.save();c.scale(.88,.88);stroke(shape,.9,1.5);c.restore();c.fillStyle='#08151e';c.globalAlpha=1;c.fill(inside)}
stroke(inside,.98,n===3?5:2.4)
c.restore()
}
let ob=new IntersectionObserver(e=>{visible=e[0].isIntersecting;cancelAnimationFrame(frame);if(visible){last=0;draw(performance.now())}});ob.observe(canvas)
let ro=new ResizeObserver(()=>{cancelAnimationFrame(frame);last=0;draw(performance.now())});ro.observe(canvas)
return ()=>{ob.disconnect();ro.disconnect();cancelAnimationFrame(frame)}
}
