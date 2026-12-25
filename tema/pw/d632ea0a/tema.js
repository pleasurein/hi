var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
;

(function(){
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const THEME = 'pw', MAROON = THEME!=='emerald', PINK = (THEME==='pink'||THEME==='matcha'||THEME==='brown'||THEME==='blue'), BROWN = (THEME==='brown'||THEME==='blue'), BLUE = THEME==='blue';
  const C = JSON.parse($('#cfg').textContent || '{}');
  const SHOW = Object.assign({akad:true,resepsi:true,countdown:true,bismillah:true,photos:true,dress:true,story:true,gift:true,gallery:true,closingNames:true,guest:true,ig:true,guestCount:true,qr:false}, C.show||{});
  {const Z=C.sizes||{},rs=document.documentElement.style;if(Z.cover)rs.setProperty('--k-cov',Z.cover);if(Z.profile)rs.setProperty('--k-prof',Z.profile);if(Z.closing)rs.setProperty('--k-clo',Z.closing);if(C.storyColor)rs.setProperty('--story-gs','0')}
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


  const igUser=u=>String(u||'').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/^@/,'').replace(/[\/?#].*$/,'').replace(/[^\w.]/g,'');
  const IGSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>';
  if(C.scriptFont){try{const st=document.createElement('style');st.textContent='@font-face{font-family:"NIS";src:url('+C.scriptFont+');font-display:block}';document.head.appendChild(st)}catch(e){}}
  const nm1=(C.nameOrder==='groom'?C.groom:C.bride)||'', nm2=(C.nameOrder==='groom'?C.bride:C.groom)||'';
  const nk1=(C.nameOrder==='groom'?C.groomNick:C.brideNick)||nm1.split(' ')[0], nk2=(C.nameOrder==='groom'?C.brideNick:C.groomNick)||nm2.split(' ')[0];
  const hasPhotos = SHOW.photos!==false;
  const cvPhoto=P.cover||'';
  const pA=P.p1||P.couple||cvPhoto, pB=P.p2||P.p1||P.couple||cvPhoto, pC=P.p3||P.p2||P.p1||P.couple||cvPhoto;
  const ordn=n=>{const t=n%100; if(t>=11&&t<=13) return 'th'; return ({1:'st',2:'nd',3:'rd'})[n%10]||'th';};
  const MON_S_ID=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'], MON_S_EN=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const phImg=src=>src?`<img src="${esc(src)}" alt="">`:'';
  const pol=(cls,src,wide)=>`<div class="pol ${cls}"><div class="pp">${phImg(src)}</div><img class="fr" data-a="polC" alt=""></div>`;
  const monoHTML=()=>`<span class="mono"><i>${esc(nk1.charAt(0).toUpperCase())}</i><i>${esc(nk2.charAt(0).toUpperCase())}</i></span>`;
  const sealHTML=cls=>`<div class="sealw${cls?' '+cls:''}"><img data-a="seal" alt="">${monoHTML()}</div>`;
  const opw=(src,cls)=>`<div class="opw${cls?' '+cls:''}"><div class="op-ph">${phImg(src)}</div><img class="envo" data-a="envO" alt=""></div>`;
  const ttl=(s,cls)=>{s=String(s||'');return `<h2 class="ttl${cls?' '+cls:''}"><span class="sw">${esc(s.charAt(0))}</span>${esc(s.slice(1))}</h2>`};
  const sw=s=>`<span class="sw">${esc(String(s).charAt(0))}</span>${esc(String(s).slice(1))}`;
  const DOVES='<img class="dv" data-a="doves" alt="">';
  const SYM={
    ring:'<circle cx="24" cy="38" r="12"/><circle cx="40" cy="38" r="12"/><path d="M30 14l4-5h6l4 5-7 9z"/><path d="M30 14h14"/>',
    camera:'<rect x="6" y="20" width="52" height="32" rx="4"/><circle cx="32" cy="36" r="10"/><circle cx="32" cy="36" r="5"/><path d="M22 20l3-6h14l3 6M48 26h5"/>',
    toast:'<path d="M14 8h14l-2 16a5 5 0 0 1-10 0z"/><path d="M21 30v18M14 52h14"/><path d="M36 14h14l-2 16a5 5 0 0 1-10 0z" transform="rotate(10 43 24)"/><path d="M44 34l3 16M40 54h14" transform="rotate(10 43 40)"/>',
    dinner:'<circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="8"/><path d="M8 12v14a4 4 0 0 0 4 4v22M8 12v10M12 12v10M16 12v14a4 4 0 0 1-4 4"/><path d="M54 12c-5 2-6 10-6 18h6v22"/>',
    disco:'<circle cx="32" cy="36" r="17"/><path d="M32 4v15M15 36h34M32 19v34M19 25c8 4 18 4 26 0M19 47c8-4 18-4 26 0M24 21c-4 10-4 20 0 30M40 21c4 10 4 20 0 30"/>',
    music:'<path d="M24 46V14l26-6v32"/><circle cx="18" cy="48" r="7"/><circle cx="44" cy="42" r="7"/><path d="M24 24l26-6"/>',
    cake:'<path d="M10 30h44v22H10zM10 40c6 4 10 4 14 0s10-4 14 0 10 4 16 0"/><path d="M16 30v-8h32v8M32 22v-8M32 14c-2-2-2-5 0-7 2 2 2 5 0 7z"/>',
    heart:'<path d="M32 54C14 40 8 30 8 21a11 11 0 0 1 24-5 11 11 0 0 1 24 5c0 9-6 19-24 33z"/>'
  };
  const symSvg=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${SYM[k]||SYM.heart}</svg>`;
  const PIN='';
  function mapsHTML(url){ return url?`<a class="btn-maps" target="_blank" rel="noopener" href="${esc(url)}" data-en="View Location">Lihat Lokasi</a>`:''; }
  const dateShort=iso=>{const d=new Date(iso+'T12:00:00'); return [d.getDate()+' '+MON_S_ID[d.getMonth()], d.getDate()+' '+MON_S_EN[d.getMonth()]];};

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

  /* ===================== PHOTOBOX WOODEN ===================== */
  const STK=!!C.nameStack, NS=Math.max(.5,Math.min(1.6,(+C.nameScale||100)/100));
  const nameHTML=()=>STK?`<span class="nm">${esc(nk1)}</span><span class="nm">&amp;</span><span class="nm">${esc(nk2)}</span>`:`<span class="nm">${esc(nk1)} &amp; ${esc(nk2)}</span>`;
  const nmGroom=C.groom||'', nmBride=C.bride||'';
  const hashtag=(C.hashtag&&String(C.hashtag).trim())||('#to'+String(nk1||'').toUpperCase()+'nityand'+String(nk2||'').toUpperCase());
  const IMG=(s,alt)=>s?`<img src="${esc(s)}" alt="${alt||''}">`:'';
  const ttI=(k,cls)=>`<img class="ttlimg ${cls||'tt'}" data-a="${k}" alt="">`;
  const MONU=[...MON_ID].map(x=>x.toUpperCase()), MONUE=[...MON_EN].map(x=>x.toUpperCase());
  const HEART='<svg class="heart" viewBox="0 0 46 44" aria-hidden="true"><path d="M23 38C12 30 4 23 5 14.5 6 6.5 16 4.5 23 12.5 29 3.5 40 6 41 15c1 8-8 16-18 23.5"/><path d="M21 36C12 29 7 23 8 16.5"/></svg>';
  const strip4=()=>[P.c1,P.c2,P.c3,P.c4].map((s,i)=>s||'');

  function heroHTML(){
    const hl1=`${nk1} & ${nk2}`;
    return `<section class="wood hero" id="hero">
      <img class="ab env" data-a="env" alt="">
      <div class="lt"><div class="l1 tw" id="ltA" data-en="You&#39;re invited">You&#39;re invited</div><div class="l2 script" id="ltB">${nameHTML()}</div><div class="l3 tw" id="ltC" data-en="Wedding Day<br>${esc(hashtag)}">Wedding Day<br>${esc(hashtag)}</div></div>
      <div class="ab vin" id="vin" role="button" aria-label="Putar musik"><img class="disc" data-a="vinyl" alt=""><img class="arc" data-a="arc" alt=""></div>
      <div class="vs">
        ${quoteI?`<p class="rise tw"${T(nl(quoteI),nl(quoteE))}>${nl(quoteI)}</p>`:''}
        ${srcI?`<p class="rise"${T(nl(srcI),nl(srcE))}>${nl(srcI)}</p>`:''}
        ${SHOW.qr?`<button type="button" class="qr-btn rise" id="qrBtn"><span data-en="Your Invitation QR">Your Invitation QR</span></button>`:''}
      </div></section>`;
  }
  function welcomeHTML(){ return ''; }

  function storyHTML(){
    if(SHOW.story===false) return '';
    const st=(C.story||[]).filter(s=>s.p||s.t);
    const txt=st.map((s,i)=>{const e=(EN.story&&EN.story[i])||{};const ttl=s.t?`<b>${esc(s.t)}</b><br>`:'', ttE=(e.t||s.t)?`<b>${esc(e.t||s.t)}</b><br>`:'';return `<p${T(ttl+nl(s.p||''),ttE+nl(e.p||s.p||''))}>${ttl}${nl(s.p||'')}</p>`}).join('');
    const ph=[pA,pB,pC];
    const pols=ph.map((src,i)=>`<div class="sp sp${i+1} rise2"><div class="sf"><div class="ph">${IMG(src,'')}</div></div><img class="tp" data-a="tape" alt=""></div>`).join('');
    return `<section class="pap story" id="secStory"><div class="pols">${pols}</div>${ttI('tStory')}<div class="tx tw">${txt}</div></section>`;
  }

  function card(side){
    const g=side==='g';
    const name=g?nmGroom:nmBride, nick=g?(C.groomNick||nmGroom.split(' ')[0]):(C.brideNick||nmBride.split(' ')[0]);
    const about=g?C.gAbout:C.bAbout, dad=g?C.gDad:C.bDad, mom=g?C.gMom:C.bMom, bio=g?C.gBio:C.bBio, ph=g?P.groom:P.bride;
    const row=(l,le,v)=>v?`<span data-en="${le}">${l}</span><div>${esc(v)}</div>`:'';
    const hd=g?`Here comes the <b>Groom!</b>`:`Here comes the <b>Bride!</b>`;
    return `<div class="card ${g?'gm':'b'} rise3"><div class="hd">${hd}</div>
      <div class="fl">${row('NAME:','NAME:',name)}${row('ABOUT:','ABOUT:',about)}${row('DAD:','DAD:',dad)}${row('MOM:','MOM:',mom)}</div>
      ${bio?`<p class="bio"${T(nl(bio),nl((EN&&EN[side+'Bio'])||bio))}>${nl(bio)}</p>`:''}
      ${hasPhotos?`<div class="pf"><div class="ph">${IMG(ph,'')}</div><img class="tp" data-a="tapeG" alt=""></div>`:''}
      <div class="vt" style="font-size:calc(var(--q)*${Math.max(26,Math.min(50,Math.floor(190/Math.max(1,String(nick).length))))})">${esc(nick)}</div></div>`;
  }
  function coupleHTML(){ return `<section class="wood cpl" id="secCouple">${ttI('tMain','mc')}<div style="height:calc(var(--q)*36)"></div>${card('g')}${card('b')}</section>`; }

  function calHTML(){
    const EV=getEvents(); const first=new Date(EV[0].iso+'T12:00:00'); const y=first.getFullYear(), mo=first.getMonth();
    const days=new Set(EV.filter(e=>{const d=new Date(e.iso+'T12:00:00');return d.getFullYear()===y&&d.getMonth()===mo}).map(e=>new Date(e.iso+'T12:00:00').getDate()));
    const start=(new Date(y,mo,1).getDay()+6)%7, n=new Date(y,mo+1,0).getDate();
    const WI=['SEN','SEL','RAB','KAM','JUM','SAB','MIN'], WE=['MON','TUE','WED','THU','FRI','SAT','SUN'];
    let rows='',c=0,cell='';
    for(let i=0;i<start;i++){cell+='<td></td>';c++}
    for(let d=1;d<=n;d++){cell+=`<td${days.has(d)?' class="ev"':''}>${days.has(d)?`<b>${d}</b>${HEART}`:d}</td>`;c++; if(c%7===0){rows+=`<tr>${cell}</tr>`;cell=''}}
    if(cell){while(c%7!==0){cell+='<td></td>';c++} rows+=`<tr>${cell}</tr>`}
    const tk=EV.map((e,i)=>{
      const dd2=new Date(e.iso+'T12:00:00'); const dI=`${DAYS_ID[dd2.getDay()].toUpperCase()},<br>${MONU[dd2.getMonth()]},${dd2.getDate()}`, dE=`${DAYS_EN[dd2.getDay()].toUpperCase()},<br>${MONUE[dd2.getMonth()]},${dd2.getDate()}`;
      const ph=P['ev'+i]||'';
      return `<div class="tk"><div>${dE}</div><div>${esc(e.timeI||'')}</div></div>
        <div class="vn"${T(esc(e.venue||e.tI),esc(e.venue||e.tE))}>${esc(e.venue||e.tI)}</div>
        ${e.addr?`<div class="ad">${nl(e.addr)}</div>`:''}
        ${ph?`<div class="pv"><img src="${esc(ph)}" alt=""></div>`:''}
        ${e.maps?`<a class="mp" target="_blank" rel="noopener" href="${esc(e.maps)}" data-en="See Location">See Location</a>`:''}`;
    }).join('<div style="height:calc(var(--q)*18)"></div>');
    return `<div class="top"></div>${ttI('tSave')}<img class="tp0" data-a="tape" alt="">
      <div class="sheet rise3" id="sheet"><div class="mo">${MONUE[mo]}</div>
      <table><thead><tr>${WI.map((w,i)=>`<th>${WE[i]}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
      ${tk}</div><div class="gap"></div>`;
  }
  function eventHTML(){
    const showDress=SHOW.dress!==false&&(C.dress||(C.dressColors||[])[0]||P.dress);
    const cols=((C.dressColors||[]).filter(Boolean)); if(!cols.length) cols.push('#f6f4f0');
    const dI=C.dress||'', dE=EN.dress||dI;
    const brushes=cols.map(c=>`<div class="brush rise" data-bm style="--dc:${esc(c)}"></div>`).join('');
    return `<section class="wood sd" id="secEvent">${calHTML()}</section>
    ${showDress?`<section class="wood dress" id="secDress">${ttI('tDress')}${P.dress?`<img class="dress-img" src="${esc(P.dress)}" alt="Dress code">`:''}${dI?`<p class="rise"${T(nl(dI),nl(dE))}>${nl(dI)}</p>`:''}<div class="bws">${brushes}</div></section>`:''}`;
  }
  function timelineHTML(){return ''} function faqHTML(){return ''}

  function rsvpHTML(){
    return `<section class="pap rsvp" id="secRsvp"><h2 class="rt rise" data-en="Reservation">Reservation</h2><div class="rp rise" data-en="Please leave your message below">Please leave your message below</div>
      <div class="rsvp-card rise"><form id="rsvpForm" class="form" autocomplete="off">
        <label for="fName" data-en="Name">Name</label><input id="fName" name="nama" type="text" placeholder="Full name" data-en-ph="Enter your name" required maxlength="60">
        ${SHOW.guestCount===false?'':`<label for="fCount" data-en="Number of Guests">Number of Guests</label><select id="fCount" name="jumlah">${[1,2,3,4,5].filter(n=>n<=(+C.rsvpMax||5)).map(n=>`<option value="${n}" data-en="${n} ${n==1?'guest':'guests'}">${n} ${n==1?'guest':'guests'}</option>`).join('')}</select>`}
        <label for="fStatus" data-en="Attendance">Attendance</label>
        <select id="fStatus" name="status"><option value="Hadir" data-en="✓ Attending">✓ Attending</option><option value="Tidak Hadir" data-en="✗ Not attending">✗ Not attending</option>${C.rsvpMaybe===false?'':`<option value="Masih ragu" data-en="Not sure">Not sure</option>`}</select>
        <label for="fMsg" data-en="Message">Message</label><textarea id="fMsg" name="ucapan" rows="4" placeholder="Write your wishes &amp; prayers for the couple" data-en-ph="Write your wishes &amp; prayers for the couple" required maxlength="400"></textarea>
        <button type="submit" class="send" data-en="Submit Message">Submit Message</button></form>
      <h3 class="sub2" data-en="Guest Wall">Guest Wall</h3><ul id="wall" class="wall"></ul></div></section>`;
  }

  function giftHTML(){
    if(SHOW.gift===false) return '';
    const g1=C.gift1||'', g2=C.gift2||'', g3=C.gift3||'';
    const e1=EN.gift1||g1, e2=EN.gift2||g2, e3=EN.gift3||g3;
    const ps=[[g1,e1],[g2,e2]].filter(x=>x[0]).map(x=>`<p class="gt rise"${T(nl(x[0]),nl(x[1]))}>${nl(x[0])}</p>`).join('');
    const banks=(C.banks||[]).map(b=>`<div class="acc rise3"><div class="bk">${esc(b.bank)}</div>
      <button class="copy" data-copy="${esc(String(b.no).replace(/\s+/g,''))}" data-en="Copy">Copy</button>
      <div class="no">${esc(b.no)}</div>${b.name?`<div class="an"${T('Account name:<br>'+esc(b.name),'Account name:<br>'+esc(b.name))}>Account name:<br>${esc(b.name)}</div>`:''}</div>`).join('');
    const cts=(C.contacts||[]).filter(c=>c.wa);
    const wa=cts.length?`${g3?`<p class="gt n rise"${T(nl(g3),nl(e3))}>${nl(g3)}</p>`:''}<div class="wa rise">${cts.map(c=>`<a target="_blank" rel="noopener" href="https://wa.me/${esc(WA_LINK(c.wa))}"><span>${esc(WA_FMT(c.wa))}</span><b>${esc(c.name||'WhatsApp')}</b></a>`).join('')}</div>`:'';
    return `<section class="pap gift" id="secGift">${ttI('tGift')}<img class="ttlimg ul" data-a="tGalL" alt="">${ps}${banks}${wa}</section>`;
  }

  function finHTML(){
    const cI=C.closing||'', cE=EN.closing||cI;
    const gal=(P.gallery||[]).filter(Boolean).slice(0,12);
    const showGal=SHOW.gallery!==false && gal.length, showVid=!!String(C.videoUrl||'').trim();
    const rot=[-4,3,-2,4,-3,2,-4,3,-2,3,-3,2];
    const gcol=gal.map((g,i)=>`<button class="g rise2" data-i="${i}" style="--r:${rot[i%12]}deg"><div class="ph"><img src="${esc(g)}" alt="Galeri ${i+1}"></div>${i%3===0?'<img class="tp" data-a="tape2" alt="">':''}${i%4===0?'<img class="cl" data-a="clip" alt="">':''}${i===0?`<span class="cap">${esc(hashtag)}</span>`:''}</button>`).join('');
    const sI=`${MON_EN[D.getMonth()].toUpperCase()} ${dd}, ${yy}`, sE=`${MON_EN[D.getMonth()].toUpperCase()} ${dd}, ${yy}`;
    const ph=[P.c1,P.c2,P.c3,P.c4];
    const tops=[14.6,38.9,63.1,87.1].map(v=>v-14.6+3.3);
    return `${(showGal||showVid)?`<section class="pap gal" id="secGal">${showGal?ttI('tGal')+'<img class="ttlimg ul" data-a="tGalL" alt="">':''}<div class="gcol" id="grid">${gcol}</div>${videoHTML()}</section>`:''}
    <section class="wood fin" id="secFin">${ttI('tSee')}
      <div class="bx rise"><img class="box" data-a="box" alt=""><div class="stp2"><img data-a="strip" alt="">${[3.3,26.5,49.8,73.1].map((t,i)=>`<div class="ph" style="top:${t}%">${IMG(ph[i],'')}</div>`).join('')}</div></div>
      ${SHOW.closingNames!==false?`<div class="nn rise">${nameHTML()}</div>`:''}
      <div class="sy rise"${T(sI,sE)}>${sI}</div>
      ${cI?`<p class="ct rise"${T(nl(cI),nl(cE))}>${nl(cI)}</p>`:''}
      ${SHOW.countdown!==false?`<div class="bd rise" data-en="Our Big Day Awaits">Our Big Day Awaits</div><div class="cd rise" id="cd"><div><b id="cdD">00</b><small data-en="Days">Days</small></div><i>:</i><div><b id="cdH">00</b><small data-en="Hours">Hours</small></div><i>:</i><div><b id="cdM">00</b><small data-en="Minutes">Minutes</small></div><i>:</i><div><b id="cdS">00</b><small data-en="Seconds">Seconds</small></div></div>`:''}
    </section>`;
  }
  /* favicon: logo klien (opsional) atau logo Pleasure.in */
  (function(){ const u=C.favicon||(window.__M&&window.__M['favicon.png']); if(!u) return;
    document.querySelectorAll('link[rel~="icon"]').forEach(l=>l.remove());
    ['icon','apple-touch-icon'].forEach(rel=>{ const l=document.createElement('link'); l.rel=rel; l.href=u; document.head.appendChild(l); }); })();

  /* ---------- render ---------- */
  const creditHTML=()=>`<footer class="pi-foot wood"><div class="mb" data-en="MADE BY">MADE BY</div><a class="pi-credit" href="https://pleasurein.my.id/" target="_blank" rel="noopener" aria-label="Pleasure.in"><span>created by:</span><img data-a="pleasurein.png" alt="Pleasure.in"></a></footer>`;
  const SKm={story:storyHTML(),couple:coupleHTML(),event:eventHTML(),timeline:'',faq:'',rsvp:rsvpHTML(),gift:giftHTML()};
  const DEF_ORD=['story','couple','event','gift','rsvp'];
  const ORD=[]; (Array.isArray(C.order)?C.order:[]).forEach(k=>{ if(SKm[k]!==undefined && !ORD.includes(k)) ORD.push(k); }); DEF_ORD.forEach(k=>{ if(!ORD.includes(k)) ORD.push(k); });
  $('#app').innerHTML=[heroHTML(),...ORD.map(k=>SKm[k]),finHTML(),creditHTML()].join('\n');

  /* aset gambar (data-a) */
  const M=window.__M||{};
  $$('img[data-a]').forEach(i=>{ const u=M[i.getAttribute('data-a')]; if(u) i.src=u; });

  /* sampul: lihat blok tema di bawah */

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
    $('#cover').classList.add('opening');
    document.body.classList.remove('locked');
    window.scrollTo(0,0);
    if(window.__pwLetter) window.__pwLetter();
    fab.hidden = false; $('#auto').hidden = false;
    $('#lang').hidden = (C.bilingual===false);
    setTimeout(()=>{ $('#cover').style.display = 'none'; }, 2200);
    reveal(); setTimeout(fitAll,50); setTimeout(()=>{ if(!AS.touched&&!AS.on) asStart(); },14000);
  }
  $('#openBtn').addEventListener('click', openInvitation);
  { const cc=$('.c-click'); if(cc) cc.addEventListener('click', openInvitation); }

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
      const q=qrcode(0,'M'); const px=Math.max(1,Math.min(50,parseInt(qp.get('pax')||qp.get('jumlah')||qp.get('n'))||1));q.addData('PLN1|'+(ORDER_ID && ORDER_ID!=='__ORDER_ID__' ? ORDER_ID : '')+'|'+(name || 'Tamu Undangan').replace(/\|/g,' ')+'|'+px); q.make();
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
  const imgs = $$('#grid .g .ph img').map(i=>i.src);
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
  function fitLines(){
    $$('.lt .l2, .cv-nm, .fin .nn').forEach(el=>{ if(el.querySelector('.nm')) return; el.style.fontSize='';
      const bw=el.getBoundingClientRect().width, ow=el.offsetWidth; if(!ow) return; const sc=bw/ow;
      const rg=document.createRange(); rg.selectNodeContents(el); const need=rg.getBoundingClientRect().width/sc;
      const avail=ow*(el.matches('.lt .l2')?0.8:0.94);
      if(need>avail) el.style.fontSize=(parseFloat(getComputedStyle(el).fontSize)*avail/need)+'px'; });
    $$('.nm').forEach(el=>{ el.style.fontSize=''; const p=el.parentElement, cs=getComputedStyle(p); const avail=(p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-4)*(p.matches('.lt .l2')?0.86:1);
      const rg=document.createRange(); rg.selectNodeContents(el); const need=rg.getBoundingClientRect().width/(el.closest('.cv-st')?(parseFloat(getComputedStyle(document.getElementById('cvSt')).getPropertyValue('--k'))||1):1);
      if(avail>0&&need>avail) el.style.fontSize=(parseFloat(getComputedStyle(el).fontSize)*avail/need)+'px'; });
  }
  function fitAll(){
    fitLines();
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

  /* ---- tema Photobox Wooden: var CSS, topeng kuas, sampul, animasi ---- */
  (function(){
    const rs=document.documentElement.style;
    ['wood','paper','card','cal','stamp'].forEach(k=>{ const src=(k==='card')?M.card:(k==='cal')?M.cal:(k==='stamp')?M.stamp:M[k]; if(src) rs.setProperty('--'+k,'url('+src+')'); });
    $$('[data-bm]').forEach(e=>e.style.setProperty('--bm','url('+M.brush+')'));
    const cv=$('#cover'), st=$('#cvSt');
    const k=()=>st.style.setProperty('--k',Math.min(innerWidth/1080,innerHeight/1920));
    k(); addEventListener('resize',k);
    document.documentElement.style.setProperty('--ns',NS); if(STK){ st.classList.add('stack'); document.body.classList.add('nstack'); }
    $('#cvNames').innerHTML=nameHTML();
    const dm=String(D.getDate()).padStart(2,'0')+' '+String(D.getMonth()+1).padStart(2,'0')+' '+D.getFullYear();
    $('#cvDate').textContent=dm;
    [P.c1,P.c2,P.c3,P.c4].forEach((s,i)=>{ const im=$('#cvP'+i); if(im&&s){ im.src=s; im.hidden=false; } });
    setTimeout(()=>cv.classList.add('ready'),250);
    /* typewriter */
    const typeify=el=>{ if(el._sp) return; const sp=[]; const walk=n=>{ [...n.childNodes].forEach(c=>{ if(c.nodeType===3){ const f=document.createDocumentFragment(); [...c.nodeValue].forEach(ch=>{ if(/\s/.test(ch)){ f.appendChild(document.createTextNode(ch)); return; } const s=document.createElement('span'); s.className='c'; s.textContent=ch; f.appendChild(s); sp.push(s); }); c.replaceWith(f); } else if(c.nodeType===1) walk(c); }); }; walk(el); el._sp=sp; };
    const play=(el,done)=>{ typeify(el); el.classList.add('tdone'); const sp=el._sp; if(!sp.length||el._pl){ done&&done(); return; } el._pl=1; const total=Math.min(sp.length*34,4200), step=30, per=Math.max(1,Math.ceil(sp.length/(total/step))); let i=0; const iv=setInterval(()=>{ for(let j=0;j<per&&i<sp.length;j++) sp[i++].classList.add('v'); if(i>=sp.length){ clearInterval(iv); done&&done(); } },step); };
        const pend=[]; const io2=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; const el=e.target; io2.unobserve(el); if(document.body.classList.contains('locked')){ pend.push(el); return; } if(el.classList.contains('tw')) play(el); },{threshold:.25}));
    $$('.tw').forEach(el=>{ if(!el.closest('.lt')) io2.observe(el); });
    const io3=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io3.unobserve(e.target); } }),{threshold:.12});
    $$('.rise2,.rise3').forEach(el=>io3.observe(el));
    window.__pwLetter=()=>{ const h=$('#hero'); if(h) h.classList.add('go'); setTimeout(()=>{ pend.splice(0).forEach(el=>io2.observe(el)); },2600); const a=$('#ltA'), b=$('#ltB'), c2=$('#ltC'); setTimeout(()=>play(a,()=>{ b.classList.add('v'); setTimeout(()=>play(c2),700); }),1100); };
    /* vinyl = tombol musik */
    const vin=$('#vin'); if(vin){ const a=window.audio||document.getElementById('audio'); vin.addEventListener('click',()=>{ a.paused?a.play().catch(()=>{}):a.pause(); }); const sy=()=>vin.classList.toggle('on',!a.paused); a.addEventListener('play',sy); a.addEventListener('pause',sy); sy(); }
  })();
  (function(){ const a=document.getElementById('addCal'); if(!a) return;
    a.addEventListener('click',e=>{ e.preventDefault();
      const pad=n=>String(n).padStart(2,'0'); const ev=getEvents(); const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
      let s='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Pleasure.in//Invitation//ID\r\nCALSCALE:GREGORIAN\r\n';
      ev.forEach((x,i)=>{ const m=String(x.time||'09.00').match(/(\d{1,2})[.:](\d{2})/); const h=m?+m[1]:9, mi=m?+m[2]:0; const d=x.iso.replace(/-/g,'');
        const loc=[x.venue,x.addr].filter(Boolean).join(', ').replace(/\r?\n/g,' ').replace(/([,;])/g,'\\$1');
        s+='BEGIN:VEVENT\r\nUID:'+Date.now()+i+'@pleasure.in\r\nDTSTAMP:'+stamp+'\r\nDTSTART:'+d+'T'+pad(h)+pad(mi)+'00\r\nDTEND:'+d+'T'+pad((h+2)%24)+pad(mi)+'00\r\nSUMMARY:'+(x.tE||x.tI)+' - '+nk1+' & '+nk2+'\r\nLOCATION:'+loc+'\r\nEND:VEVENT\r\n'; });
      s+='END:VCALENDAR';
      const url=URL.createObjectURL(new Blob([s],{type:'text/calendar'})); const l=document.createElement('a'); l.href=url; l.download='undangan-pernikahan.ics'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(()=>URL.revokeObjectURL(url),2000); }); })();
  applyLang();
  loadWishes();
  fitAll();
})();
