/* pic.js에 모은 그림 : 화면이 img/… 주소를 쓰면 blob 주소로 바꿔 줌 */
(function(){var U={},RE=/img\/[\w.\/-]+\.(webp|png)/g;
function u(k){if(!PIC[k])return k;if(!U[k]){var b=atob(PIC[k]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);U[k]=URL.createObjectURL(new Blob([a],{type:/png$/.test(k)?'image/png':'image/webp'}))}return U[k]}
function r(s){return typeof s==='string'&&s.indexOf('img/')>=0&&s.length<3e6?s.replace(RE,u):s}
function set(P,n){var d=Object.getOwnPropertyDescriptor(P,n),s=d.set;d.set=function(v){s.call(this,r(v))};Object.defineProperty(P,n,d)}
set(Element.prototype,'innerHTML');set(HTMLImageElement.prototype,'src');
var A=Element.prototype.setAttribute;Element.prototype.setAttribute=function(n,v){return A.call(this,n,r(v))};
var N=Element.prototype.setAttributeNS;Element.prototype.setAttributeNS=function(x,n,v){return N.call(this,x,n,r(v))};
var H=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(p,h){return H.call(this,p,r(h))}})();
