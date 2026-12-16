var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
;

(function(){
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const THEME = 'matcha', MAROON = THEME!=='emerald', PINK = (THEME==='pink'||THEME==='matcha'||THEME==='brown'||THEME==='blue'), BROWN = (THEME==='brown'||THEME==='blue'), BLUE = THEME==='blue';
  const C = JSON.parse($('#cfg').textContent || '{}');
  const SHOW = Object.assign({akad:true,resepsi:true,countdown:true,bismillah:true,photos:true,dress:true,story:true,gift:true,gallery:true,closingNames:true,guest:true,ig:true,guestCount:true,qr:false}, C.show||{});
  {const Z=C.sizes||{},rs=document.documentElement.style;if(Z.cover)rs.setProperty('--k-cov',Z.cover);if(Z.profile)rs.setProperty('--k-prof',Z.profile);if(Z.closing)rs.setProperty('--k-clo',Z.closing);if(Z.parents)rs.setProperty('--k-par',Z.parents);if(C.storyColor)rs.setProperty('--story-gs','0')}
  const EN = C.en || {};
  const P = C.photos || {};

  /* ---------- MODE PRIVATE: layar kode akses (opsional) ---------- */
  function piSha(s){var K=[],H=[],i,j,p=2,n=0;function f(x){return(x-Math.floor(x))*4294967296|0}for(;n<64;p++){for(j=2;j*j<=p&&p%j;j++);if(j*j>p){if(n<8)H[n]=f(Math.pow(p,.5));K[n++]=f(Math.pow(p,1/3))}}
  var b=unescape(encodeURIComponent(s)),l=b.length,w=[];for(i=0;i<l;i++)w[i>>2]|=b.charCodeAt(i)<<(24-(i%4)*8);w[l>>2]|=128<<(24-(l%4)*8);w[(((l+8)>>6)+1)*16-1]=l*8;
  for(i=0;i<w.length;i+=16){var a=H.slice(0),W=[];for(j=0;j<64;j++){if(j<16)W[j]=w[i+j]|0;else{var x=W[j-15],y=W[j-2];W[j]=(W[j-16]+((x>>>7|x<<25)^(x>>>18|x<<14)^(x>>>3))+W[j-7]+((y>>>17|y<<15)^(y>>>19|y<<13)^(y>>>10)))|0}
  var e=a[4],t1=(a[7]+((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))+((e&a[5])^(~e&a[6]))+K[j]+W[j])|0,q=a[0],t2=(((q>>>2|q<<30)^(q>>>13|q<<19)^(q>>>22|q<<10))+((q&a[1])^(q&a[2])^(a[1]&a[2])))|0;
  a=[(t1+t2)|0,a[0],a[1],a[2],(a[3]+t1)|0,a[4],a[5],a[6]]}for(j=0;j<8;j++)H[j]=(H[j]+a[j])|0}
  return H.map(function(v){return('00000000'+(v>>>0).toString(16)).slice(-8)}).join('')}
  if(C.lock && C.lock.h){
    const LH=C.lock.h, SK='pi_unlock_'+LH.slice(0,12), EN_=(C.language||C.defaultLang||'id')==='en';
    let ok=false; try{ ok = sessionStorage.getItem(SK)==='1'; }catch(_){}
    if(!ok){
      const st=document.createElement('style');
      st.textContent='.lockscr{position:fixed;inset:0;z-index:400;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(8,10,16,.55) var(--img-drapery-emerald) center/cover no-repeat;background-blend-mode:multiply;transition:opacity .6s}'
       +'.lockscr.out{opacity:0;pointer-events:none}'
       +'.lockbox{width:min(100%,340px);text-align:center;color:#fff;padding:28px 22px;border:1px solid rgba(255,255,255,.35);border-radius:18px;background:rgba(0,0,0,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}'
       +'.lockbox .lk-ic{font-size:30px;line-height:1;margin-bottom:10px}'
       +'.lockbox h2{margin:0 0 6px;font-size:1.5em;letter-spacing:.04em;font-weight:600}'
       +'.lockbox p{margin:0 0 16px;font-size:.92em;line-height:1.5;opacity:.9}'
       +'.lockbox input{width:100%;padding:12px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.95);color:#222;font:inherit;font-size:16px;text-align:center;letter-spacing:.12em;outline:none}'
       +'.lockbox button{margin-top:12px;width:100%;padding:12px;border-radius:999px;background:#fff;color:#222;font:inherit;font-weight:700;letter-spacing:.1em;font-size:.9em;cursor:pointer}'
       +'.lockbox .lk-err{min-height:1.3em;margin-top:10px;font-size:.85em;color:#ffd0d0}'
       +'@keyframes lkshake{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}.lockbox.shake{animation:lkshake .4s}';
      document.head.appendChild(st);
      const ov=document.createElement('div'); ov.className='lockscr'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
      ov.innerHTML='<form class="lockbox" autocomplete="off"><div class="lk-ic">🔒</div><h2>'+(EN_?'Private Invitation':'Undangan Private')+'</h2>'
        +'<p>'+(EN_?'Please enter the access code you received to open this invitation.':'Masukkan kode akses yang Anda terima untuk membuka undangan ini.')+'</p>'
        +'<input type="text" inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="'+(EN_?'Access code':'Kode akses')+'" aria-label="'+(EN_?'Access code':'Kode akses')+'">'
        +'<div class="lk-err" aria-live="polite"></div><button type="submit">'+(EN_?'OPEN':'BUKA')+'</button></form>';
      document.body.appendChild(ov);
      document.documentElement.style.overflow='hidden';
      const form=ov.querySelector('form'), inp=ov.querySelector('input'), err=ov.querySelector('.lk-err');
      form.addEventListener('submit',e=>{
        e.preventDefault();
        if(piSha('pleasure:'+inp.value.trim().toLowerCase())===LH){
          try{ sessionStorage.setItem(SK,'1'); }catch(_){}
          ov.classList.add('out'); document.documentElement.style.overflow='';
          setTimeout(()=>ov.remove(),700);
        } else {
          err.textContent=EN_?'Incorrect code. Please try again.':'Kode salah. Silakan coba lagi.';
          form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); inp.select();
        }
      });
      setTimeout(()=>{ try{ inp.focus(); }catch(_){} },300);
    }
  }

  /* ---------- util ---------- */
  const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const nl  = s => esc(s).replace(/\r?\n/g,'<br>');
  const T   = (idH,enH) => (enH && enH!==idH) ? ` data-en="${esc(enH)}"` : '';
  const DAYS_ID=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'], DAYS_EN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const MON_ID=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const MON_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const p2 = n => String(n).padStart(2,'0');
  const hm = t => String(t||'').replace(':','.');
  const WA_FMT = n => { n=String(n||'').replace(/\D/g,''); if(n.startsWith('62')) n='0'+n.slice(2); return n.replace(/^(\d{4})(\d{4})(\d+)$/,'$1 $2 $3'); };
  const WA_LINK = n => { n=String(n||'').replace(/\D/g,''); if(n.startsWith('0')) n='62'+n.slice(1); return n; };

  /* terjemahan otomatis baris "Putri dari / Bapak / Ibu" */
  function parentsEn(s){
    return String(s||'').split(/\r?\n/).map(l=>{
      let t=l.trim();
      if(/^putri\s+dari$/i.test(t)) return 'Daughter of';
      if(/^putra\s+dari$/i.test(t)) return 'Son of';
      if(/^putra\/putri\s+dari$/i.test(t)) return 'Child of';
      t=t.replace(/^dan\s+/i,'& ').replace(/^(&\s*)?Bapak\b/i,(m,a)=>(a||'')+'Mr.').replace(/^(&\s*)?Ibu\b/i,(m,a)=>(a||'')+'Mrs.').replace(/\bAlm\.?(arhum)?\b/i,'(Late)');
      return t;
    }).join('\n');
  }

  /* ---------- tanggal ---------- */
  const dateISO = (C.ui&&C.ui.dateISO) || String(C.countdown||'').slice(0,10) || '2026-08-08';
  const D = new Date(dateISO+'T12:00:00');
  const dayI=DAYS_ID[D.getDay()], dayE=DAYS_EN[D.getDay()], monI=MON_ID[D.getMonth()], monE=MON_EN[D.getMonth()], dd=D.getDate(), yy=D.getFullYear();
  const longI=`${dayI}, ${dd} ${monI} ${yy}`, longE=`${dayE}, ${dd} ${monE} ${yy}`;
  const tz = C.tz || 'WIB';
  const aT = hm(C.akadTime||'09:00'), rT = hm(C.resepsiTime||'11:00');
  function endText(v){
    const e=String((v===undefined?C.resepsiEnd:v)||'').trim(); if(!e) return ['',''];
    if(/^\d{1,2}[:.]\d{2}$/.test(e)){ const x=hm(e)+' '+tz; return [x,x]; }
    return /^selesai$/i.test(e)?['Selesai','Finish']:[e,e];
  }
  const [endI,endE]=endText();

  /* ---------- builder section ---------- */
  const quoteI=C.quote||'', quoteE=EN.quote||quoteI;
  const srcI=C.quoteSrc||'', srcE=EN.quoteSrc||srcI;
  const akadTitleI=C.akadTitle||'Akad', akadTitleE=EN.akadTitle||(C.akadTitle?C.akadTitle:'Ceremony');
  const resTitleI=C.resepsiTitle||'Resepsi', resTitleE=EN.resepsiTitle||(C.resepsiTitle?C.resepsiTitle:'Reception');

  /* ---------- daftar acara: Akad / Resepsi (bisa dimatikan) + acara tambahan ---------- */
  function fmtISO(iso){ const d=new Date(iso+'T12:00:00'); return [`${DAYS_ID[d.getDay()]}, ${d.getDate()} ${MON_ID[d.getMonth()]} ${d.getFullYear()}`,`${DAYS_EN[d.getDay()]}, ${d.getDate()} ${MON_EN[d.getMonth()]} ${d.getFullYear()}`]; }
  function getEvents(){
    const S=C.show||{}, L=[];
    const tm=(t,e)=>{ const x=t?`${t} ${tz}`:''; if(e&&t&&e.endsWith(' '+tz)&&/^\d/.test(e)) return t+' - '+e; return e?(x?x+' - '+e:e):x; };
    if(S.akad!==false) L.push({iso:dateISO,tI:akadTitleI,tE:akadTitleE,dI:longI,dE:longE,time:aT,end:endText(C.akadEnd||''),venue:C.akadVenue,addr:C.akadAddress,maps:C.akadMapsUrl});
    if(S.resepsi!==false) L.push({iso:dateISO,tI:resTitleI,tE:resTitleE,dI:longI,dE:longE,time:rT,end:[endI,endE],venue:C.venueName,addr:C.venueAddress,maps:C.mapsUrl});
    (C.extraEvents||[]).forEach(x=>{
      if(!x) return; const iso=x.date||dateISO; const [dI,dE]=fmtISO(iso);
      const t=x.time?hm(x.time):''; const e=String(x.end||'').trim(); let eI='',eE='';
      if(/^\d{1,2}[:.]\d{2}$/.test(e)){ eI=eE=hm(e)+' '+tz; } else if(e){ eI=e; eE=/^selesai$/i.test(e)?'finish':e; }
      L.push({iso,tI:x.title||'Acara',tE:x.titleEn||x.title||'Event',dI,dE,time:t,end:[eI,eE],venue:x.venue||'',addr:x.address||'',maps:x.mapsUrl||''});
    });
    if(!L.length) L.push({iso:dateISO,tI:resTitleI,tE:resTitleE,dI:longI,dE:longE,time:rT,end:[endI,endE],venue:C.venueName,addr:C.venueAddress,maps:C.mapsUrl});
    L.forEach(e=>{ e.timeI=tm(e.time,e.end[0]); e.timeE=tm(e.time,e.end[1]); });
    return L;
  }


  function ovalHTML(src, name){
    const inner = src ? `<img src="${esc(src)}" alt="${esc(name)}">` : `<div class="ini">${esc((name||'?').trim().charAt(0).toUpperCase())}</div>`;
    return `<div class="oval"><div class="ph-in">${inner}</div><img class="gframe" data-a="frame.png" alt="">${PINK?`${BROWN?'<img class="ofl" data-a="emerald1.png" alt="">':''}<img class="ofb" data-a="butterfly.gif" alt="">`:MAROON?`<img class="ofl" data-a="emerald1.png" alt="">`:''}</div>`;
  }
  const hasPhotos = SHOW.photos!==false && !!(P.bride||P.groom);

  const igUser=u=>String(u||'').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/^@/,'').replace(/[\/?#].*$/,'').replace(/[^\w.]/g,'');
  const IGSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>';
  function personHTML(side, name, parents, parentsEnOv, photo, ig){
    const pe = parentsEnOv || parentsEn(parents);
    return `<div class="person ${side} rise">
      ${hasPhotos?ovalHTML(photo,name):''}
      <div class="pinfo">
        <h3 class="script">${esc(name)}</h3>
        ${parents?`<p${T(nl(parents),nl(pe))}>${nl(parents)}</p>`:''}
        ${(SHOW.ig!==false&&igUser(ig))?`<div class="igw"><a class="ig" href="https://instagram.com/${igUser(ig)}" target="_blank" rel="noopener">${IGSVG}<span>@${igUser(ig)}</span></a></div>`:''}
      </div></div>`;
  }

  function venueHTML(name,addr){
    if(!name && !addr) return '';
    return `<p class="venue">${name?`<b>${esc(String(name))}</b>`:''}${name&&addr?'<br>':''}${addr?nl(addr):''}</p>`;
  }
  function mapsHTML(url){ return url?`<a class="btn-maps spk" target="_blank" rel="noopener" href="${esc(url)}">Google Maps</a>`:''; }

  function heroHTML(){
    return `<section class="hero"><div class="hero-in">
      <img class="h-envelope rise" data-a="envelope-open.png" alt=""><img class="env-fl rise" data-a="floorcol.png" alt="">
      <div class="h-doily rise" data-d="1">
        <img data-a="emerald3.png" alt="">
        ${quoteI?`<p class="quote"${T(nl(quoteI),nl(quoteE))}>${nl(quoteI)}</p>`:''}
        ${srcI?`<p class="quote-src"${T(nl(srcI),nl(srcE))}>${nl(srcI)}</p>`:''}
      </div>
      ${MAROON?`<img class="h-sf rise" data-d="2" data-a="bq.png" alt="">`:`<img class="h-flower a2 rise" data-d="2" data-a="emerald1.png" alt="">
      <img class="h-flower a rise" data-d="2" data-a="emerald1.png" alt="">`}
      <img class="h-bfly" data-a="butterfly.gif" alt="">
      <img class="h-flower b rise" data-d="2" data-a="emerald2.png" alt="">
      ${SHOW.qr!==false?`<button type="button" class="qr-btn rise" data-d="3" id="qrBtn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm8-2h3v3h-3v-3zm5 0h3v3h-3v-3zm-5 5h3v3h-3v-3zm5 0h3v3h-3v-3z"/></svg><span data-en="Your Invitation QR">QR Undangan Anda</span></button>`:''}
    </div></section>`;
  }

  function coupleHTML(){
    const introI=C.intro||'', introE=EN.intro||introI;
    return `<section class="maroon couple${hasPhotos?'':' nophoto'}${C.profLayout==='center'?' pcenter':''}" data-grp="1">
      ${SHOW.bismillah!==false?'<img class="bismillah rise" data-a="bismillah.png" alt="Bismillahirrahmanirrahim">':''}
      ${introI?`<p class="intro rise" data-d="1"${T(nl(introI),nl(introE))}${SHOW.bismillah===false?' style="margin-top:0"':''}>${nl(introI)}</p>`:''}
      ${(()=>{const A=[C.bride||'',C.brideParents||'',EN.brideParents,P.bride,C.brideIg],B=[C.groom||'',C.groomParents||'',EN.groomParents,P.groom,C.groomIg],[p1,p2]=C.nameOrder==='groom'?[B,A]:[A,B];return personHTML('left',...p1)+'<div class="amp rise">&amp;</div>'+personHTML('right',...p2)})()}
      <img class="deco l" data-a="emerald2.png" alt="">
      <img class="deco r" data-a="floorR.png" alt="">${BROWN?'<img class="c-fl" data-a="emerald1.png" alt="">':''}
    </section>`;
  }

  function eventHTML(){
    const dots=(C.dressColors||[]).map(c=>`<i style="background:${esc(c)}"></i>`).join('');
    const dressI=C.dress||'', dressE=EN.dress||dressI;
    const showDress = SHOW.dress!==false && (dressI||dots||P.dress);
    const EV=getEvents();
    const side=(e,cls)=>`<div class="side ${cls}"><span class="script"${T(esc(e.tI),esc(e.tE))}>${esc(e.tI)}</span>${e.time?`<small${T('Pukul '+e.time+' '+tz,'At '+e.time+' '+tz)}>Pukul ${e.time} ${tz}</small>`:''}</div>`;
    const grp=[]; EV.forEach(e=>{ let g=grp.find(x=>x.iso===e.iso); if(!g){ g={iso:e.iso,ev:[]}; grp.push(g); } g.ev.push(e); });
    grp.sort((a,b)=>a.iso<b.iso?-1:a.iso>b.iso?1:0);
    const stack=(list)=>list.map(e=>`<span class="script"${T(esc(e.tI),esc(e.tE))}>${esc(e.tI)}</span>${e.time?`<small${T('Pukul '+e.time+' '+tz,'At '+e.time+' '+tz)}>Pukul ${e.time} ${tz}</small>`:''}`).join('');
    const DUAL = grp.length>=2;
    let dateRow, evl='', monthRow=`<div class="month"${T(esc(monI.toUpperCase()),esc(monE.toUpperCase()))}>${esc(monI.toUpperCase())}</div>`, yearRow=`<div class="year">${yy}</div>`;
    if(DUAL){
      const two=grp.slice(0,4).map(g=>{ const d=new Date(g.iso+'T12:00:00'); return {d,ev:g.ev}; });
      const sameY = two.every(x=>x.d.getFullYear()===two[0].d.getFullYear());
      const col=x=>{ const mI=MON_ID[x.d.getMonth()].toUpperCase(), mE=MON_EN[x.d.getMonth()].toUpperCase(), y=sameY?'':' '+x.d.getFullYear();
        return `<div class="dcol"><div class="month"${T(esc(mI+y),esc(mE+y))}>${esc(mI+y)}</div><div class="side dside"><div class="day">${p2(x.d.getDate())}</div><div class="dev">${stack(x.ev)}</div></div></div>`; };
      dateRow=`<div class="row dual n${two.length}">${two.map(col).join('')}</div>`;
      monthRow=''; yearRow=sameY?`<div class="year">${two[0].d.getFullYear()}</div>`:'';
    } else if(EV.length===2){
      dateRow=`<div class="row">${side(EV[0],'l')}<div class="day">${p2(dd)}</div>${side(EV[1],'r')}</div>`;
    } else if(EV.length===1){
      dateRow=`<div class="row onebox"><div class="side dside one"><div class="day">${p2(dd)}</div><div class="dev">${stack(EV)}</div></div></div>`;
    } else if(EV.length===3){
      dateRow=`<div class="row">${side(EV[0],'l')}<div class="day">${p2(dd)}</div>${side(EV[1],'r')}</div><div class="row r3">${side(EV[2],'c')}</div>`;
    } else {
      const h=Math.ceil(EV.length/2);
      dateRow=`<div class="row"><div class="side l stk">${stack(EV.slice(0,h))}</div><div class="day">${p2(dd)}</div><div class="side r stk">${stack(EV.slice(h))}</div></div>`;
    }
    const cards = EV.map((e,i)=>`${i?`<div class="divider rise"><img data-a="${(BROWN&&!BLUE)?'emerald1.png':'emerald5.png'}" alt=""></div>`:''}
      <div class="ev rise"${i?' style="margin-top:1.6em"':''}>
        <h3 class="script big spk"${T(esc(e.tI),esc(e.tE))}>${esc(e.tI)}</h3>
        <p class="when"${T(`${e.dI}<br>${esc(e.timeI)}`,`${e.dE}<br>${esc(e.timeE)}`)}>${e.dI}${e.timeI?'<br>'+esc(e.timeI):''}</p>
        ${venueHTML(e.venue,e.addr)}
        ${mapsHTML(e.maps)}
      </div>`).join('');
    return `<section class="green event" data-grp="2">${PINK?`<img class="ev-fl l" data-a="emerald1.png" alt=""><img class="ev-fl r" data-a="emerald1.png" alt="">`:''}
      ${PINK?`<div class="std-w"><img class="std-gif rise" data-a="std.gif" alt="Save the Date"><img class="std-bf" data-a="butterfly.gif" alt=""></div>`:`<img class="std-gif rise" data-a="std.gif" alt="Save the Date">`}
      ${SHOW.countdown!==false?`<div class="cd rise" data-d="1" id="cd"><div><b id="cdD">00</b><small data-en="Days">Hari</small></div><div><b id="cdH">00</b><small data-en="Hours">Jam</small></div><div><b id="cdM">00</b><small data-en="Minutes">Menit</small></div><div><b id="cdS">00</b><small data-en="Seconds">Detik</small></div></div>`:''}
      <div class="datebox rise" data-d="1">
        ${monthRow}
        ${dateRow}
        ${yearRow}
        ${evl}
      </div>
      <img class="house rise" data-a="house.png" alt="">

      ${cards}
      ${showDress&&PINK?`<div class="tr-fl">${BROWN?'<img class="trf l" data-a="emerald1.png" alt="">':'<img class="trf r" data-a="emerald1.png" alt="">'}</div>`:''}${showDress?`<div class="dress rise">
        <h3 class="script big spk">Dress Code</h3>
        ${P.dress?`<img class="dress-img" src="${esc(P.dress)}" alt="Dress code">`:''}${dressI?`<p${T(nl(dressI),nl(dressE))}>${nl(dressI)}</p>`:''}
        ${dots?`<div class="dots">${dots}</div>`:''}
      </div>`:''}
    </section>`;
  }

  function giftHTML(){
    if(SHOW.gift===false) return '';
    const g1=C.gift1||'', g2=C.gift2||'', g3=C.gift3||'';
    const e1=EN.gift1||g1, e2=EN.gift2||g2, e3=EN.gift3||g3;
    const idTxt=[g1,g2].filter(Boolean).map(nl).join('<br><br>');
    const enTxt=[e1||g1,e2||g2].filter((x,i)=>[g1,g2][i]).map(nl).join('<br><br>');
    const banks=(C.banks||[]).map((b,bi)=>`<div class="acc rise">${PINK?`<img class="acc-fl ${bi%2?'r':'l'}" data-a="emerald1.png" alt="">`:''}
        <div class="no">${esc(b.no)}</div>
        <div class="bank">${esc(b.bank)}</div>
        ${b.name?`<div class="an"${T('a/n '+esc(b.name),'Account name: '+esc(b.name))}>a/n ${esc(b.name)}</div>`:''}
        <button class="copy" data-copy="${esc(String(b.no).replace(/\s+/g,''))}" data-en="Copy">Salin</button>
      </div>`).join('');
    const cts=(C.contacts||[]).filter(c=>c.wa);
    const wa=cts.length?`${g3?`<p class="gtxt rise"${T(nl(g3),nl(e3))}>${nl(g3)}</p>`:''}
      <div class="wa rise">${cts.map(c=>`<a target="_blank" rel="noopener" href="https://wa.me/${esc(WA_LINK(c.wa))}"><span>${esc(WA_FMT(c.wa))}</span><b>${esc(c.name||'')}</b></a>`).join('')}</div>`:'';
    return `<section class="maroon gift" data-grp="3">${PINK?`<img class="ev-fl l m" data-a="emerald1.png" alt="">`:''}
      <img class="gdeco l" data-a="${MAROON?'emerald2.png':'emerald1.png'}" alt="">
      <img class="gdeco r" data-a="${MAROON?'emerald2.png':'emerald1.png'}" alt="">
      <h2 class="script sub spk rise">Wedding Gift</h2>
      <img class="giftico rise" data-d="1" data-a="gift.png" alt="">
      ${idTxt?`<p class="gtxt rise" data-d="1"${T(idTxt,enTxt)}>${idTxt}</p>`:''}
      ${banks}
      ${wa}
    </section>`;
  }

  function rsvpHTML(grp){
    return `<section class="maroon rsvp" data-grp="${grp}">${PINK?`<img class="ev-fl r" data-a="emerald1.png" alt="">`:''}<div class="rsvp-card">
      <h2 class="rsvp-t rise">RSVP</h2>
      <p class="rp rise" data-d="1" data-en="It would be our joy to have you attend and share your blessings with us.">Merupakan kebahagiaan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.</p>
      <form id="rsvpForm" class="form rise" data-d="1" autocomplete="off">
        <label for="fName" data-en="Name">Nama</label>
        <input id="fName" name="nama" type="text" placeholder="Nama lengkap" data-en-ph="Full name" required maxlength="60">
        ${SHOW.guestCount===false?'':`<label for="fCount" data-en="Number of Guests">Jumlah Tamu</label>
        <select id="fCount" name="jumlah">
          <option value="1" data-en="1 guest">1 orang</option><option value="2" data-en="2 guests">2 orang</option><option value="3" data-en="3 guests">3 orang</option><option value="4" data-en="4 guests">4 orang</option><option value="5" data-en="5 guests">5 orang</option>
        </select>`}
        <label for="fStatus" data-en="Attendance">Kehadiran</label>
        <select id="fStatus" name="status">
          <option value="Hadir" data-en="Attending">Hadir</option><option value="Tidak Hadir" data-en="Not attending">Tidak hadir</option><option value="Masih ragu" data-en="Not sure">Masih ragu</option>
        </select>
        <label for="fMsg" data-en="Message">Ucapan</label>
        <textarea id="fMsg" name="ucapan" rows="4" placeholder="Tulis ucapan & doa untuk kedua mempelai" data-en-ph="Write your wishes &amp; prayers for the couple" required maxlength="400"></textarea>
        <button type="submit" class="send" data-en="Send">Kirim</button>
      </form>
      <h3 class="script sub2 rise" data-en="Wishes &amp; Prayers">Ucapan &amp; Doa</h3>
      <ul id="wall" class="wall"></ul>
    </div></section>`;
  }

  function storyHTML(){
    const st=(C.story||[]).filter(s=>s.t||s.p);
    if(SHOW.story===false || !st.length) return '';
    const ph=(P.story||[]).filter(Boolean);
    const pol = ph.length ? `<div class="pol-wrap rise">
        ${ph[0]?`<div class="pol p1"><img src="${esc(ph[0])}" alt=""></div>`:''}
        ${ph[1]?`<div class="pol p2"><img src="${esc(ph[1])}" alt=""></div>`:''}
        <img class="pol-flower" data-a="emerald1.png" alt="">
        <img class="pol-seal" data-a="seal.png" alt="">
      </div>` : '';
    const items=st.map((s,i)=>{
      const e=(EN.story&&EN.story[i])||{};
      return `<div class="it rise"><h3 class="script"${T(esc(s.t),esc(e.t||s.t))}>${esc(s.t)}</h3><p${T(nl(s.p),nl(e.p||s.p))}>${nl(s.p)}</p></div>`;
    }).join('');
    return `<section class="green story" data-grp="4"${ph.length?'':' style="padding-top:4.4em"'}>
      ${pol}
      <h2 class="script sub spk rise"${ph.length?'':' style="margin-top:-.34em"'}>Love Story</h2>
      <div class="tl">${items}</div>
    </section>`;
  }

  function videoHTML(){
    const u=String(C.videoUrl||'').trim(); if(!u) return '';
    let src='',mp4=false,m;
    if((m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/))) src='https://www.youtube.com/embed/'+m[1]+'?rel=0&playsinline=1';
    else if((m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) src='https://player.vimeo.com/video/'+m[1];
    else if((m=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))||(m=u.match(/drive\.google\.com\/open\?id=([\w-]+)/))) src='https://drive.google.com/file/d/'+m[1]+'/preview';
    else if(/^(https?:\/\/|blob:)/i.test(u)||/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u)) mp4=true; else return '';
    const rt=String(C.videoRatio||'auto'),RM={'16/9':'16/9','9/16':'9/16','1/1':'1/1','4/3':'4/3'};
    const asp=RM[rt]||(mp4?'':'16/9');
    const wd='';
    const cap=C.videoTitle?`<p class="vid-cap">${esc(C.videoTitle)}</p>`:'';
    return `<div class="vid rise">${cap}<div class="vid-box${asp?'':' auto'}" style="${wd}${asp?'aspect-ratio:'+asp:''}">${mp4?`<video controls playsinline preload="metadata" src="${esc(u)}"></video>`:`<iframe src="${esc(src)}" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`}</div></div>`;
  }

  function galleryHTML(){
    const gal=SHOW.gallery===false?[]:(P.gallery||[]).filter(Boolean).slice(0,12);
    if((SHOW.gallery===false || !gal.length) && !String(C.videoUrl||'').trim()) return '';
    const btn=(i,cls)=>`<button class="g ${cls}" data-i="${i}"><img src="${esc(gal[i])}" alt="Galeri ${i+1}"></button>`;
    let i=0,blk=0,out='';
    while(i<gal.length){
      const r=gal.length-i;
      if(r>=3){ const gt=blk%2===0; out+=`<div class="${gt?'gt':'gb'}">${btn(i,gt?'g1':'g4')}${btn(i+1,gt?'g2':'g5')}${btn(i+2,gt?'g3':'g6')}</div>`; i+=3; }
      else if(r===2){ out+=`<div class="g2c">${btn(i,'g7')}${btn(i+1,'g8')}</div>`; i+=2; }
      else { out+=`<div class="g1c">${btn(i,'g9')}</div>`; i+=1; }
      blk++;
    }
    return `<section class="maroon gallery" data-grp="5">
      ${PINK?'<img class="g-fl" data-a="emerald1.png" alt="">':''}
      <h2 class="script sub spk rise">${gal.length?'Gallery':'Video'}</h2>
      <div class="grid rise" id="grid">${out}</div>
      ${videoHTML()}
    </section>`;
  }

  function closingHTML(){
    const cI=C.closing||'', cE=EN.closing||cI;
    const sI=C.closingSign||'', sE=EN.closingSign||(sI===''?'':'With love,');
    const n1=(C.nameOrder==='groom'?C.groomNick:C.brideNick)||'', n2=(C.nameOrder==='groom'?C.brideNick:C.groomNick)||'';
    return `<section class="closing">
      <img class="cl-flower l" data-a="bq.png" alt="">
      <img class="cl-flower r" data-a="emerald1.png" alt="">
      ${PINK?'<img class="bfly3" data-a="butterfly.gif" alt="">':''}
      <div class="cl-in">
        <img class="cl-envelope rise" data-a="envelope-open.png" alt=""><img class="env-fl rise" data-a="floorcol.png" alt="">
        <div class="cl-card rise" data-d="1">
          <img data-a="${(PINK&&!BLUE)?'emerald3.png':'emerald4.png'}" alt="">
          <img class="bfly2" data-a="butterfly.gif" alt="">
          <div class="cl-txt">
            ${cI?`<p${T(nl(cI),nl(cE))}>${nl(cI)}</p>`:''}
            ${sI?`<p class="sm"${T(nl(sI),nl(sE))}>${nl(sI)}</p>`:''}
            ${SHOW.closingNames!==false?`<div class="cl-names script">${esc(n1)}<br><span>&amp;</span><br>${esc(n2)}</div>`:''}
          </div>
        </div>
        <img class="cl-flower2 rise" data-d="2" data-a="emerald2.png" alt="">
      </div>
    </section>`;
  }

  /* favicon: logo klien (opsional) atau logo Pleasure.in */
  (function(){ const u=C.favicon||(window.__M&&window.__M['favicon.png']); if(!u) return;
    document.querySelectorAll('link[rel~="icon"]').forEach(l=>l.remove());
    ['icon','apple-touch-icon'].forEach(rel=>{ const l=document.createElement('link'); l.rel=rel; l.href=u; document.head.appendChild(l); }); })();

  /* ---------- render ---------- */
  const creditHTML=()=>`<footer class="pi-foot"><a class="pi-credit" href="https://pleasurein.my.id/" target="_blank" rel="noopener" aria-label="Pleasure.in"><span>created by:</span><img data-a="pleasurein.png" alt="Pleasure.in"></a></footer>`;
  const secs=[heroHTML(), coupleHTML(), eventHTML(), giftHTML(), null, storyHTML(), galleryHTML(), closingHTML(), creditHTML()];
  secs[4]=rsvpHTML(3);
  const SK={couple:secs[1],event:secs[2],gift:secs[3],rsvp:secs[4],story:secs[5],gallery:secs[6]};
  const DEF_ORD=['couple','event','gift','rsvp','story','gallery'];
  const ORD=[]; (Array.isArray(C.order)?C.order:[]).forEach(k=>{ if(SK[k]!==undefined && !ORD.includes(k)) ORD.push(k); }); DEF_ORD.forEach(k=>{ if(!ORD.includes(k)) ORD.push(k); });
  $('#app').innerHTML=[secs[0],...ORD.map(k=>SK[k]),secs[7],secs[8]].join('\n');

  /* selang-seling hijau / marun antar grup (gift + rsvp satu grup) */
  (function(){
    const order=[]; let last=null;
    $$('#app > section[data-grp]').forEach(s=>{ const g=s.dataset.grp; const gg=PINK?({'3':'2','5':'4'}[g]||g):((g==='3')?'3':g); if(gg!==last){order.push([s]); last=gg;} else order[order.length-1].push(s); });
    order.forEach((grp,i)=>grp.forEach(s=>{ s.classList.remove('green','maroon'); s.classList.add(i%2===0?'maroon':'green'); }));
  })();
  /* matcha-strawberry: blok hijau bergantian strawberry-milk & matcha */
  (function(){let run=-1,prev=false;$$('#app > section[data-grp]').forEach(s=>{const g=s.classList.contains('green');if(g&&!prev)run++;prev=g;s.classList.toggle('berry',g&&run%2===0)})})();

  /* aset gambar (data-a) */
  const M=window.__M||{};
  $$('img[data-a]').forEach(i=>{ const u=M[i.getAttribute('data-a')]; if(u) i.src=u; });

  /* ---------- sampul ---------- */
  (function(){
    const l1=C.coverLine1||"We're", l2=(C.coverLine2||'Getting Married').toUpperCase();
    $('#cvL1').innerHTML=`<span class="fitme">${esc(l1)}</span>`;
    $('#cvL2').innerHTML=`<span class="fitme">${esc(l2)}</span>`;
    const couple=C.coverCouple||(C.nameOrder==='groom'?`${C.groomNick||''} & ${C.brideNick||''}`:`${C.brideNick||''} & ${C.groomNick||''}`);
    $('#cvNames').innerHTML=`<span class="fitme">${esc(couple)}</span>`;
  })();

  /* ---------- Bahasa (ID / EN) ---------- */
  let lang = C.defaultLang==='en'?'en':'id';
  try{ const q=new URLSearchParams(location.search).get('lang'); if(q==='en'||q==='id') lang=q; else { const s=localStorage.getItem('inv-lang'); if(s==='en'||s==='id') lang=s; } }catch(_){}
  if(C.bilingual===false) lang='id';
  const tt = (id,en)=> lang==='en' ? en : id;
  const STATUS_EN = {'hadir':'Attending','tidak hadir':'Not attending','masih ragu':'Not sure'};
  function trEl(el){
    if(el.dataset.id===undefined) el.dataset.id = el.innerHTML;
    el.innerHTML = lang==='en' ? el.dataset.en : el.dataset.id;
  }
  function applyLang(){
    document.documentElement.lang = lang;
    $$('[data-en]').forEach(trEl);
    $$('[data-en-ph]').forEach(el=>{ if(el.dataset.idPh===undefined) el.dataset.idPh = el.placeholder; el.placeholder = lang==='en' ? el.dataset.enPh : el.dataset.idPh; });
    $$('#lang button').forEach(b=>b.classList.toggle('on', b.dataset.l===lang));
    renderWall(); fitAll(); if(window.__qrPaint) window.__qrPaint();
  }
  $$('#lang button').forEach(b=>b.addEventListener('click',()=>{ lang=b.dataset.l; try{localStorage.setItem('inv-lang',lang);}catch(_){} applyLang(); }));

  /* ---------- Nama tamu dari URL ---------- */
  const qp = new URLSearchParams(location.search);
  let guest = (qp.get('to') || qp.get('nama') || qp.get('name') || qp.get('guest') || '').trim();
  if(!guest && location.hash.length>1){ try{ guest = decodeURIComponent(location.hash.slice(1)).replace(/^(to=|nama=)/,'').replace(/[-_+]+/g,' ').trim(); }catch(_){} }
  if(SHOW.guest===false) guest='';
  { const gfb=(C.guestFallback===undefined?'Bapak/Ibu/Saudara/i':String(C.guestFallback||'').trim());
    if(guest) $('#guestName').textContent = guest;
    else if(gfb) $('#guestName').textContent = gfb;
    else { const cg=document.querySelector('.c-guest'); if(cg) cg.style.display='none'; } }

  /* ---------- Audio ---------- */
  const audio = $('#audio'), fab = $('#musicFab');
  audio.volume = 0.9;
  document.addEventListener('play',e=>{if(e.target&&e.target.tagName==='VIDEO'&&!audio.paused)audio.pause()},true);
  audio.addEventListener('play', ()=>fab.classList.add('on'));
  audio.addEventListener('pause', ()=>fab.classList.remove('on'));
  fab.addEventListener('click', ()=>{ audio.paused ? audio.play().catch(()=>{}) : audio.pause(); });

  /* ---------- Buka amplop ---------- */
  let opened = false;
  function openInvitation(){
    if(opened) return; opened = true;
    const go = ()=>audio.play().catch(()=>{ const retry=()=>{ if(audio.paused) audio.play().catch(()=>{}); ['pointerdown','touchstart','scroll','keydown'].forEach(ev=>document.removeEventListener(ev,retry)); }; ['pointerdown','touchstart','scroll','keydown'].forEach(ev=>document.addEventListener(ev,retry,{passive:true})); });
    go();
    $('#cover').classList.add('gone');
    document.body.classList.remove('locked');
    window.scrollTo(0,0);
    fab.hidden = false; $('#auto').hidden = false;
    $('#lang').hidden = (C.bilingual===false);
    setTimeout(()=>{ $('#cover').style.display = 'none'; }, 1500);
    reveal(); setTimeout(fitAll,50); setTimeout(()=>{ if(!AS.touched&&!AS.on) asStart(); },1300);
  }
  $('#openBtn').addEventListener('click', openInvitation);
  $('.c-click').addEventListener('click', openInvitation);

  /* ---------- Animasi rise ---------- */
  let io;
  function reveal(){
    if(io) return;
    io = new IntersectionObserver(es=>{
      es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12, rootMargin:'0px 0px -6% 0px'});
    $$('.rise').forEach(el=>io.observe(el));
  }

  /* ---------- Salin rekening ---------- */
  $$('.copy').forEach(b=>b.addEventListener('click', async ()=>{
    const t = b.dataset.copy;
    try{ await navigator.clipboard.writeText(t); }
    catch(_){ const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    b.textContent = tt('Tersalin ✓','Copied ✓'); b.classList.add('ok');
    setTimeout(()=>{ trEl(b); b.classList.remove('ok'); }, 1800);
  }));

  /* ---------- RSVP (Google Apps Script + cadangan lokal) ---------- */
  const RSVP_DEFAULT='https://script.google.com/macros/s/AKfycbymKc2RHCY8GOKKgWerfblTmE9Ulid_Mh3vi1ndtRIe2xL88zs-JU-43l5Bt1nbjODr2Q/exec';
  const RSVP_ENDPOINT=(typeof C.rsvpUrl==='string' && /^https:\/\/script\.google\.com\/macros\/s\/[^\s"'<>]+\/exec$/.test(C.rsvpUrl.trim())) ? C.rsvpUrl.trim() : RSVP_DEFAULT;
  const ORDER_ID=new URLSearchParams(location.search).get('order')||(window.__ORDER_ID||'__ORDER_ID__');
  const REMOTE = ORDER_ID && ORDER_ID!=='__ORDER_ID__';
  const wall = $('#wall'), KEY = 'rsvp-'+(ORDER_ID||'local');
  let rows = [];
  try{ rows = JSON.parse(localStorage.getItem(KEY)||'[]'); }catch(_){}
  function renderWall(){
    wall.innerHTML = rows.length ? rows.map(r=>{
      const st=String(r.s||''); const stL=lang==='en'?(STATUS_EN[st.toLowerCase()]||st):st;
      const att=/^hadir$/i.test(st) || r.c>0;
      const cnt = (att && r.c) ? ` · ${esc(r.c)} ${lang==='en'?(r.c==1?'guest':'guests'):'orang'}` : '';
      return `<li><b>${esc(r.n)}</b><small>${esc(stL)}${cnt}</small>${esc(r.m)}</li>`;
    }).join('') : '<li class="empty">'+tt('Belum ada ucapan. Jadilah yang pertama.','No messages yet. Be the first.')+'</li>';
  }
  async function loadWishes(){
    if(!REMOTE) return;
    try{
      const r = await fetch(RSVP_ENDPOINT+'?orderId='+encodeURIComponent(ORDER_ID));
      if(!r.ok) throw 0;
      const j = await r.json();
      if(Array.isArray(j)){ rows = j.map(w=>({n:w.n,s:w.a,c:w.g,m:w.m})); renderWall(); }
    }catch(_){}
  }
  if(guest) $('#fName').value = guest;
  $('#rsvpForm').addEventListener('submit', async e=>{
    e.preventDefault();
    const f = e.target, b = f.querySelector('.send');
    const item = {n:f.nama.value.trim(), c:f.jumlah?f.jumlah.value:'', s:f.status.value, m:f.ucapan.value.trim()};
    b.disabled = true; b.textContent = tt('Mengirim…','Sending…');
    if(REMOTE){
      try{
        await fetch(RSVP_ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},
          body:JSON.stringify({orderId:ORDER_ID,name:item.n,attendance:item.s,guests:item.s==='Hadir'?(item.c||1):0,message:item.m})});
        await new Promise(r=>setTimeout(r,1000));
        await loadWishes();
      }catch(_){ alert(tt('Gagal mengirim. Coba lagi.','Failed to send. Please try again.')); b.disabled=false; trEl(b); return; }
    }
    if(!REMOTE || !rows.some(r=>r.n===item.n && r.m===item.m)){ rows.unshift(item); }
    try{ localStorage.setItem(KEY, JSON.stringify(rows)); }catch(_){}
    renderWall(); f.ucapan.value = '';
    b.disabled=false; b.textContent = tt('Terkirim ✓','Sent ✓'); setTimeout(()=>trEl(b),2000);
  });

  /* ---------- QR Undangan ---------- */
  (function(){
    const btn=$('#qrBtn'); if(!btn || typeof qrcode==='undefined') return;
    const m=document.createElement('div'); m.className='qrm'; m.hidden=true; m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true');
    m.innerHTML=`<div class="qrc"><button type="button" class="qx" aria-label="Close">×</button>
      <h3 class="script qt" data-en="Your Invitation QR">QR Undangan Anda</h3>
      <p class="qn"></p><div class="qq"></div>
      <p class="qf" data-en="Please show this QR Code to our reception team upon arrival.">Tunjukkan QR Code ini kepada tim penerima tamu saat Anda tiba.</p></div>`;
    document.body.appendChild(m);
    const name = guest || '';
    const nEl=m.querySelector('.qn');
    function paint(){ nEl.textContent = name || tt('Tamu Undangan','Dear Guest'); }
    function build(){
      try{ qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8']; }catch(_){}
      const q=qrcode(0,'M'); q.addData((ORDER_ID && ORDER_ID!=='__ORDER_ID__' ? ORDER_ID+'|' : '') + (name || 'Tamu Undangan')); q.make();
      const n=q.getModuleCount(), z=2; let d='';
      for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) d+=`M${c+z} ${r+z}h1v1h-1z`;
      m.querySelector('.qq').innerHTML=`<svg viewBox="0 0 ${n+z*2} ${n+z*2}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${d}" fill="#111"/></svg>`;
    }
    build(); paint();
    const open=()=>{ paint(); m.hidden=false; };
    const close=()=>{ m.hidden=true; };
    btn.addEventListener('click',open);
    m.querySelector('.qx').addEventListener('click',close);
    m.addEventListener('click',e=>{ if(e.target===m) close(); });
    document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
    window.__qrPaint=paint;
  })();

  /* ---------- Lightbox ---------- */
  const imgs = $$('#grid .g img').map(i=>i.src);
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCnt = $('#lbCnt');
  let cur = 0;
  function show(i){ cur = (i + imgs.length) % imgs.length; lbImg.src = imgs[cur]; lbCnt.textContent = (cur+1) + ' / ' + imgs.length; }
  function openLb(i){ show(i); lb.hidden = false; document.body.classList.add('locked'); }
  function closeLb(){ lb.hidden = true; if(opened) document.body.classList.remove('locked'); }
  $$('#grid .g').forEach(b=>b.addEventListener('click', ()=>openLb(+b.dataset.i)));
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', e=>{ e.stopPropagation(); show(cur-1); });
  $('#lbNext').addEventListener('click', e=>{ e.stopPropagation(); show(cur+1); });
  lb.addEventListener('click', e=>{ if(e.target === lb) closeLb(); });
  document.addEventListener('keydown', e=>{
    if(lb.hidden) return;
    if(e.key==='Escape') closeLb(); if(e.key==='ArrowLeft') show(cur-1); if(e.key==='ArrowRight') show(cur+1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', e=>{ sx = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener('touchend', e=>{ const dx = e.changedTouches[0].clientX - sx; if(Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });


  /* ---------- Auto scroll ---------- */
  const AS={on:false,touched:false,pos:0,last:0,speed:70,raf:0}, autoBtn=$('#auto');
  function updAuto(){ autoBtn.classList.toggle('on',AS.on); }
  function asFrame(ts){ if(!AS.on) return; const dt=Math.min(.1,(ts-AS.last)/1000); AS.last=ts;
    if(lb.hidden){ if(Math.abs(scrollY-AS.pos)>3) AS.pos=scrollY;
      const max=document.documentElement.scrollHeight-innerHeight; AS.pos=Math.min(max,AS.pos+AS.speed*dt);
      scrollTo({top:AS.pos,behavior:'instant'}); if(AS.pos>=max-1){ asStop(); return; } }
    AS.raf=requestAnimationFrame(asFrame); }
  function asStart(){ if(AS.on) return; const max=document.documentElement.scrollHeight-innerHeight;
    if(scrollY>=max-2) scrollTo({top:0,behavior:'instant'});
    AS.pos=scrollY; AS.on=true; AS.last=performance.now(); AS.raf=requestAnimationFrame(asFrame); updAuto(); }
  function asStop(){ AS.on=false; cancelAnimationFrame(AS.raf); updAuto(); }
  autoBtn.addEventListener('click',()=>{ AS.touched=true; AS.on?asStop():asStart(); });
  ['wheel','touchstart','keydown','mousedown'].forEach(ev=>addEventListener(ev,e=>{ if(e.target.closest&&e.target.closest('#auto')) return; AS.touched=true; if(AS.on) asStop(); },{passive:true}));

  /* ---------- Auto-fit: teks panjang dikecilkan, bukan dipotong ---------- */
  function fitWidth(box){            // box = elemen dengan <span.fitme> di dalamnya
    const sp = box.querySelector('.fitme'); if(!sp) return;
    box.style.fontSize='';
    const cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const need = sp.getBoundingClientRect().width;
    if(avail>0 && need>avail*0.96){
      const base = parseFloat(cs.fontSize);
      box.style.fontSize = (base*avail*0.96/need)+'px';
    }
  }
  function fitHeight(el, maxH){      // kecilkan font sampai tinggi teks <= maxH
    if(!el || maxH<=0) return;
    el.style.fontSize='';
    let fs = parseFloat(getComputedStyle(el).fontSize), n=0;
    while(el.scrollHeight > maxH && fs > 7 && n<40){ fs*=0.95; el.style.fontSize=fs+'px'; n++; }
  }
  function fitClick(){
    const c=$('.c-click'), e=$('.c-envelope .env'); if(!c||!e) return;
    const W=e.getBoundingClientRect().width; if(!W) return;
    c.style.whiteSpace='nowrap'; c.style.fontSize='';
    const fs=parseFloat(getComputedStyle(c).fontSize);
    const rg=document.createRange(); rg.selectNodeContents(c);
    const w=rg.getBoundingClientRect().width;
    if(w>W*0.96) c.style.fontSize=(fs*W/w*0.96).toFixed(2)+"px";
  }
  function fitAll(){
    fitClick();
    $$('.c-title > *').forEach(fitWidth);
    const doily=$('.h-doily'), q=$('.quote');
    if(doily && q){ const H=doily.getBoundingClientRect().height; const qs=$('.quote-src');
      q.style.top=''; if(qs) qs.style.top='';
      const top = q.offsetTop; const bottom = qs ? qs.offsetTop - H*0.015 : H*0.7; fitHeight(q, Math.max(0,bottom-top));
      /* kutipan pendek → blok teks (kutipan + sumber) diposisikan di tengah frame */
      const qh=q.offsetHeight, sh=qs?qs.offsetHeight:0, gap=qs?H*0.03:0, bh=qh+gap+sh, area=(qs?qs.offsetTop+sh:H*0.7)-top;
      if(bh < area-2){ const t=H*0.455-bh/2; q.style.top=t+'px'; if(qs) qs.style.top=(t+qh+gap)+'px'; } }
    if(MAROON) $$('.couple:not(.nophoto) .pinfo h3').forEach(h=>{   /* nama tetap 1 baris & sebesar mungkin */
      h.style.removeProperty('font-size'); h.style.whiteSpace='nowrap';
      const cs=getComputedStyle(h), pad=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);
      const rg=document.createRange(); rg.selectNodeContents(h);
      const avail=h.clientWidth-pad, need=rg.getBoundingClientRect().width;
      if(avail>0 && need>avail){ h.style.setProperty('font-size',(parseFloat(cs.fontSize)*Math.max(.72,avail/need))+'px','important'); }
      h.style.whiteSpace='';
    });
    const card=$('.cl-card'), tx=$('.cl-txt');
    if(card && tx){ const H=card.getBoundingClientRect().height; fitHeight(tx, H*0.78); }
  }
  window.addEventListener('resize', fitAll);
  window.addEventListener('load', fitAll);
  $$('.h-doily img, .cl-card img').forEach(i=>i.addEventListener('load', fitAll));
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);

  /* ---------- Countdown ---------- */
  (function(){
    if(!$('#cd')) return;
    const target = new Date(C.countdown || (dateISO+'T'+(C.akadTime||'09:00')+':00+07:00')).getTime();
    const set=(id,v)=>{ const e=$(id); if(e) e.textContent=v; };
    function tick(){
      let d=Math.max(0,target-Date.now());
      set('#cdD',p2(Math.floor(d/864e5))); set('#cdH',p2(Math.floor(d%864e5/36e5)));
      set('#cdM',p2(Math.floor(d%36e5/6e4))); set('#cdS',p2(Math.floor(d%6e4/1e3)));
    }
    tick(); setInterval(tick,1000);
  })();

  applyLang();
  loadWishes();
  fitAll();
})();
