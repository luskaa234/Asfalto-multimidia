/* Pinta a lataria. A foto original fica por baixo; a máscara (carros/p/*.webp) diz onde tem tinta e o cinza dela é a luz.
   COR.pinta(foto, mascara, '#rrggbb', largura, volta) chama volta(url) com a imagem pronta, ou volta('') se não der. */
window.COR=(function(){
var imgs={},ordem=[];
function url(s){try{var d=window.N&&N.asset?N.asset(s):'';return d||s}catch(e){return s}}
function img(s,f){var c=imgs[s];if(c){if(c.ok)f(c);else c.fila.push(f);return}
 c=imgs[s]=new Image();c.fila=[f];ordem.push(s);if(ordem.length>4)delete imgs[ordem.shift()];
 c.onload=function(){c.ok=true;c.fila.forEach(function(g){g(c)})};c.onerror=function(){delete imgs[s];c.fila.forEach(function(g){g(null)})};c.src=url(s)}
function rgb(h){var n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]}
function hex(r,g,b){return '#'+((1<<24)+(Math.round(r)<<16)+(Math.round(g)<<8)+Math.round(b)).toString(16).slice(1)}
/* h 0-360, s e l 0-100 */
function hsl(h,s,l){s/=100;l/=100;var a=s*Math.min(l,1-l),f=function(n){var k=(n+h/30)%12;return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))};return hex(f(0),f(8),f(4))}
function dehsl(x){var c=rgb(x),r=c[0]/255,g=c[1]/255,b=c[2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2,h=d?M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4:0;return[Math.round(h*60),Math.round(100*(d?d/(1-Math.abs(2*l-1)):0)),Math.round(l*100)]}
function pinta(foto,masc,cor,larg,volta){img(foto,function(a){img(masc,function(b){if(!a||!b){volta('');return}
 try{var w=Math.min(larg,a.naturalWidth),h=Math.round(a.naturalHeight*w/a.naturalWidth),k=document.createElement('canvas'),x,A,B,i,n,g,t,c=rgb(cor),lz=(1-(.299*c[0]+.587*c[1]+.114*c[2])/255)*20,T=[[],[],[]],q,v;k.width=w;k.height=h;x=k.getContext('2d');
  x.drawImage(b,0,0,w,h);B=x.getImageData(0,0,w,h).data;x.clearRect(0,0,w,h);x.drawImage(a,0,0,w,h);A=x.getImageData(0,0,w,h);
  for(q=0;q<3;q++)for(g=0;g<256;g++){v=g/128;T[q][g]=v<=1?c[q]*v+lz*v*v*v:c[q]+lz+(255-c[q]-lz)*(v-1)*.9}
  var R=T[0],G=T[1],Z=T[2],p=A.data;
  for(i=0,n=p.length;i<n;i+=4){t=B[i+3];if(!t)continue;t/=255;g=B[i];p[i]+=(R[g]-p[i])*t;p[i+1]+=(G[g]-p[i+1])*t;p[i+2]+=(Z[g]-p[i+2])*t}
  x.putImageData(A,0,0);var u=k.toDataURL('image/webp',.92);volta(u.indexOf('data:image/webp')===0?u:k.toDataURL('image/png'))}catch(e){volta('')}})})}
return{pinta:pinta,hsl:hsl,dehsl:dehsl}})();
