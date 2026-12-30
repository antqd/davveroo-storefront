var $m=Object.create;var da=Object.defineProperty;var tv=Object.getOwnPropertyDescriptor;var ev=Object.getOwnPropertyNames;var cv=Object.getPrototypeOf,nv=Object.prototype.hasOwnProperty;var Zt=(c,t)=>()=>(c&&(t=c(c=0)),t);var q4=(c,t)=>()=>(t||c((t={exports:{}}).exports,t),t.exports),iv=(c,t)=>{for(var e in t)da(c,e,{get:t[e],enumerable:!0})},av=(c,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ev(t))!nv.call(c,i)&&i!==e&&da(c,i,{get:()=>t[i],enumerable:!(n=tv(t,i))||n.enumerable});return c};var d4=(c,t,e)=>(e=c!=null?$m(cv(c)):{},av(t||!c||!c.__esModule?da(e,"default",{value:c,enumerable:!0}):e,c));var wo=q4(V1=>{"use strict";var ga=Symbol.for("react.transitional.element"),rv=Symbol.for("react.portal"),sv=Symbol.for("react.fragment"),lv=Symbol.for("react.strict_mode"),ov=Symbol.for("react.profiler"),uv=Symbol.for("react.consumer"),hv=Symbol.for("react.context"),dv=Symbol.for("react.forward_ref"),fv=Symbol.for("react.suspense"),pv=Symbol.for("react.memo"),zo=Symbol.for("react.lazy"),gv=Symbol.for("react.activity"),mo=Symbol.iterator;function mv(c){return c===null||typeof c!="object"?null:(c=mo&&c[mo]||c["@@iterator"],typeof c=="function"?c:null)}var Lo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Co=Object.assign,_o={};function O6(c,t,e){this.props=c,this.context=t,this.refs=_o,this.updater=e||Lo}O6.prototype.isReactComponent={};O6.prototype.setState=function(c,t){if(typeof c!="object"&&typeof c!="function"&&c!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,c,t,"setState")};O6.prototype.forceUpdate=function(c){this.updater.enqueueForceUpdate(this,c,"forceUpdate")};function yo(){}yo.prototype=O6.prototype;function ma(c,t,e){this.props=c,this.context=t,this.refs=_o,this.updater=e||Lo}var va=ma.prototype=new yo;va.constructor=ma;Co(va,O6.prototype);va.isPureReactComponent=!0;var vo=Array.isArray;function pa(){}var w2={H:null,A:null,T:null,S:null},So=Object.prototype.hasOwnProperty;function xa(c,t,e){var n=e.ref;return{$$typeof:ga,type:c,key:t,ref:n!==void 0?n:null,props:e}}function vv(c,t){return xa(c.type,t,c.props)}function Ma(c){return typeof c=="object"&&c!==null&&c.$$typeof===ga}function xv(c){var t={"=":"=0",":":"=2"};return"$"+c.replace(/[=:]/g,function(e){return t[e]})}var xo=/\/+/g;function fa(c,t){return typeof c=="object"&&c!==null&&c.key!=null?xv(""+c.key):t.toString(36)}function Mv(c){switch(c.status){case"fulfilled":return c.value;case"rejected":throw c.reason;default:switch(typeof c.status=="string"?c.then(pa,pa):(c.status="pending",c.then(function(t){c.status==="pending"&&(c.status="fulfilled",c.value=t)},function(t){c.status==="pending"&&(c.status="rejected",c.reason=t)})),c.status){case"fulfilled":return c.value;case"rejected":throw c.reason}}throw c}function P6(c,t,e,n,i){var a=typeof c;(a==="undefined"||a==="boolean")&&(c=null);var r=!1;if(c===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(c.$$typeof){case ga:case rv:r=!0;break;case zo:return r=c._init,P6(r(c._payload),t,e,n,i)}}if(r)return i=i(c),r=n===""?"."+fa(c,0):n,vo(i)?(e="",r!=null&&(e=r.replace(xo,"$&/")+"/"),P6(i,t,e,"",function(o){return o})):i!=null&&(Ma(i)&&(i=vv(i,e+(i.key==null||c&&c.key===i.key?"":(""+i.key).replace(xo,"$&/")+"/")+r)),t.push(i)),1;r=0;var s=n===""?".":n+":";if(vo(c))for(var l=0;l<c.length;l++)n=c[l],a=s+fa(n,l),r+=P6(n,t,e,a,i);else if(l=mv(c),typeof l=="function")for(c=l.call(c),l=0;!(n=c.next()).done;)n=n.value,a=s+fa(n,l++),r+=P6(n,t,e,a,i);else if(a==="object"){if(typeof c.then=="function")return P6(Mv(c),t,e,n,i);throw t=String(c),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(c).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function b7(c,t,e){if(c==null)return c;var n=[],i=0;return P6(c,n,"","",function(a){return t.call(e,a,i++)}),n}function zv(c){if(c._status===-1){var t=c._result;t=t(),t.then(function(e){(c._status===0||c._status===-1)&&(c._status=1,c._result=e)},function(e){(c._status===0||c._status===-1)&&(c._status=2,c._result=e)}),c._status===-1&&(c._status=0,c._result=t)}if(c._status===1)return c._result.default;throw c._result}var Mo=typeof reportError=="function"?reportError:function(c){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof c=="object"&&c!==null&&typeof c.message=="string"?String(c.message):String(c),error:c});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",c);return}console.error(c)},Lv={map:b7,forEach:function(c,t,e){b7(c,function(){t.apply(this,arguments)},e)},count:function(c){var t=0;return b7(c,function(){t++}),t},toArray:function(c){return b7(c,function(t){return t})||[]},only:function(c){if(!Ma(c))throw Error("React.Children.only expected to receive a single React element child.");return c}};V1.Activity=gv;V1.Children=Lv;V1.Component=O6;V1.Fragment=sv;V1.Profiler=ov;V1.PureComponent=ma;V1.StrictMode=lv;V1.Suspense=fv;V1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w2;V1.__COMPILER_RUNTIME={__proto__:null,c:function(c){return w2.H.useMemoCache(c)}};V1.cache=function(c){return function(){return c.apply(null,arguments)}};V1.cacheSignal=function(){return null};V1.cloneElement=function(c,t,e){if(c==null)throw Error("The argument must be a React element, but you passed "+c+".");var n=Co({},c.props),i=c.key;if(t!=null)for(a in t.key!==void 0&&(i=""+t.key),t)!So.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(n[a]=t[a]);var a=arguments.length-2;if(a===1)n.children=e;else if(1<a){for(var r=Array(a),s=0;s<a;s++)r[s]=arguments[s+2];n.children=r}return xa(c.type,i,n)};V1.createContext=function(c){return c={$$typeof:hv,_currentValue:c,_currentValue2:c,_threadCount:0,Provider:null,Consumer:null},c.Provider=c,c.Consumer={$$typeof:uv,_context:c},c};V1.createElement=function(c,t,e){var n,i={},a=null;if(t!=null)for(n in t.key!==void 0&&(a=""+t.key),t)So.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=t[n]);var r=arguments.length-2;if(r===1)i.children=e;else if(1<r){for(var s=Array(r),l=0;l<r;l++)s[l]=arguments[l+2];i.children=s}if(c&&c.defaultProps)for(n in r=c.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return xa(c,a,i)};V1.createRef=function(){return{current:null}};V1.forwardRef=function(c){return{$$typeof:dv,render:c}};V1.isValidElement=Ma;V1.lazy=function(c){return{$$typeof:zo,_payload:{_status:-1,_result:c},_init:zv}};V1.memo=function(c,t){return{$$typeof:pv,type:c,compare:t===void 0?null:t}};V1.startTransition=function(c){var t=w2.T,e={};w2.T=e;try{var n=c(),i=w2.S;i!==null&&i(e,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(pa,Mo)}catch(a){Mo(a)}finally{t!==null&&e.types!==null&&(t.types=e.types),w2.T=t}};V1.unstable_useCacheRefresh=function(){return w2.H.useCacheRefresh()};V1.use=function(c){return w2.H.use(c)};V1.useActionState=function(c,t,e){return w2.H.useActionState(c,t,e)};V1.useCallback=function(c,t){return w2.H.useCallback(c,t)};V1.useContext=function(c){return w2.H.useContext(c)};V1.useDebugValue=function(){};V1.useDeferredValue=function(c,t){return w2.H.useDeferredValue(c,t)};V1.useEffect=function(c,t){return w2.H.useEffect(c,t)};V1.useEffectEvent=function(c){return w2.H.useEffectEvent(c)};V1.useId=function(){return w2.H.useId()};V1.useImperativeHandle=function(c,t,e){return w2.H.useImperativeHandle(c,t,e)};V1.useInsertionEffect=function(c,t){return w2.H.useInsertionEffect(c,t)};V1.useLayoutEffect=function(c,t){return w2.H.useLayoutEffect(c,t)};V1.useMemo=function(c,t){return w2.H.useMemo(c,t)};V1.useOptimistic=function(c,t){return w2.H.useOptimistic(c,t)};V1.useReducer=function(c,t,e){return w2.H.useReducer(c,t,e)};V1.useRef=function(c){return w2.H.useRef(c)};V1.useState=function(c){return w2.H.useState(c)};V1.useSyncExternalStore=function(c,t,e){return w2.H.useSyncExternalStore(c,t,e)};V1.useTransition=function(){return w2.H.useTransition()};V1.version="19.2.0"});var ct=q4((pw,bo)=>{"use strict";bo.exports=wo()});var Io=q4(F2=>{"use strict";function _a(c,t){var e=c.length;c.push(t);t:for(;0<e;){var n=e-1>>>1,i=c[n];if(0<A7(i,t))c[n]=t,c[e]=i,e=n;else break t}}function Z4(c){return c.length===0?null:c[0]}function E7(c){if(c.length===0)return null;var t=c[0],e=c.pop();if(e!==t){c[0]=e;t:for(var n=0,i=c.length,a=i>>>1;n<a;){var r=2*(n+1)-1,s=c[r],l=r+1,o=c[l];if(0>A7(s,e))l<i&&0>A7(o,s)?(c[n]=o,c[l]=e,n=l):(c[n]=s,c[r]=e,n=r);else if(l<i&&0>A7(o,e))c[n]=o,c[l]=e,n=l;else break t}}return t}function A7(c,t){var e=c.sortIndex-t.sortIndex;return e!==0?e:c.id-t.id}F2.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Ao=performance,F2.unstable_now=function(){return Ao.now()}):(za=Date,To=za.now(),F2.unstable_now=function(){return za.now()-To});var Ao,za,To,x0=[],nt=[],Cv=1,f4=null,z3=3,ya=!1,C8=!1,_8=!1,Sa=!1,Fo=typeof setTimeout=="function"?setTimeout:null,Ro=typeof clearTimeout=="function"?clearTimeout:null,Eo=typeof setImmediate<"u"?setImmediate:null;function T7(c){for(var t=Z4(nt);t!==null;){if(t.callback===null)E7(nt);else if(t.startTime<=c)E7(nt),t.sortIndex=t.expirationTime,_a(x0,t);else break;t=Z4(nt)}}function wa(c){if(_8=!1,T7(c),!C8)if(Z4(x0)!==null)C8=!0,V6||(V6=!0,H6());else{var t=Z4(nt);t!==null&&ba(wa,t.startTime-c)}}var V6=!1,y8=-1,Do=5,No=-1;function Uo(){return Sa?!0:!(F2.unstable_now()-No<Do)}function La(){if(Sa=!1,V6){var c=F2.unstable_now();No=c;var t=!0;try{t:{C8=!1,_8&&(_8=!1,Ro(y8),y8=-1),ya=!0;var e=z3;try{e:{for(T7(c),f4=Z4(x0);f4!==null&&!(f4.expirationTime>c&&Uo());){var n=f4.callback;if(typeof n=="function"){f4.callback=null,z3=f4.priorityLevel;var i=n(f4.expirationTime<=c);if(c=F2.unstable_now(),typeof i=="function"){f4.callback=i,T7(c),t=!0;break e}f4===Z4(x0)&&E7(x0),T7(c)}else E7(x0);f4=Z4(x0)}if(f4!==null)t=!0;else{var a=Z4(nt);a!==null&&ba(wa,a.startTime-c),t=!1}}break t}finally{f4=null,z3=e,ya=!1}t=void 0}}finally{t?H6():V6=!1}}}var H6;typeof Eo=="function"?H6=function(){Eo(La)}:typeof MessageChannel<"u"?(Ca=new MessageChannel,Bo=Ca.port2,Ca.port1.onmessage=La,H6=function(){Bo.postMessage(null)}):H6=function(){Fo(La,0)};var Ca,Bo;function ba(c,t){y8=Fo(function(){c(F2.unstable_now())},t)}F2.unstable_IdlePriority=5;F2.unstable_ImmediatePriority=1;F2.unstable_LowPriority=4;F2.unstable_NormalPriority=3;F2.unstable_Profiling=null;F2.unstable_UserBlockingPriority=2;F2.unstable_cancelCallback=function(c){c.callback=null};F2.unstable_forceFrameRate=function(c){0>c||125<c?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Do=0<c?Math.floor(1e3/c):5};F2.unstable_getCurrentPriorityLevel=function(){return z3};F2.unstable_next=function(c){switch(z3){case 1:case 2:case 3:var t=3;break;default:t=z3}var e=z3;z3=t;try{return c()}finally{z3=e}};F2.unstable_requestPaint=function(){Sa=!0};F2.unstable_runWithPriority=function(c,t){switch(c){case 1:case 2:case 3:case 4:case 5:break;default:c=3}var e=z3;z3=c;try{return t()}finally{z3=e}};F2.unstable_scheduleCallback=function(c,t,e){var n=F2.unstable_now();switch(typeof e=="object"&&e!==null?(e=e.delay,e=typeof e=="number"&&0<e?n+e:n):e=n,c){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=e+i,c={id:Cv++,callback:t,priorityLevel:c,startTime:e,expirationTime:i,sortIndex:-1},e>n?(c.sortIndex=e,_a(nt,c),Z4(x0)===null&&c===Z4(nt)&&(_8?(Ro(y8),y8=-1):_8=!0,ba(wa,e-n))):(c.sortIndex=i,_a(x0,c),C8||ya||(C8=!0,V6||(V6=!0,H6()))),c};F2.unstable_shouldYield=Uo;F2.unstable_wrapCallback=function(c){var t=z3;return function(){var e=z3;z3=t;try{return c.apply(this,arguments)}finally{z3=e}}}});var Oo=q4((mw,Po)=>{"use strict";Po.exports=Io()});var Vo=q4(A3=>{"use strict";var _v=ct();function Ho(c){var t="https://react.dev/errors/"+c;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)t+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+c+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function it(){}var b3={d:{f:it,r:function(){throw Error(Ho(522))},D:it,C:it,L:it,m:it,X:it,S:it,M:it},p:0,findDOMNode:null},yv=Symbol.for("react.portal");function Sv(c,t,e){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:yv,key:n==null?null:""+n,children:c,containerInfo:t,implementation:e}}var S8=_v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function B7(c,t){if(c==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}A3.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b3;A3.createPortal=function(c,t){var e=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Ho(299));return Sv(c,t,null,e)};A3.flushSync=function(c){var t=S8.T,e=b3.p;try{if(S8.T=null,b3.p=2,c)return c()}finally{S8.T=t,b3.p=e,b3.d.f()}};A3.preconnect=function(c,t){typeof c=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,b3.d.C(c,t))};A3.prefetchDNS=function(c){typeof c=="string"&&b3.d.D(c)};A3.preinit=function(c,t){if(typeof c=="string"&&t&&typeof t.as=="string"){var e=t.as,n=B7(e,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;e==="style"?b3.d.S(c,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:a}):e==="script"&&b3.d.X(c,{crossOrigin:n,integrity:i,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};A3.preinitModule=function(c,t){if(typeof c=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var e=B7(t.as,t.crossOrigin);b3.d.M(c,{crossOrigin:e,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&b3.d.M(c)};A3.preload=function(c,t){if(typeof c=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var e=t.as,n=B7(e,t.crossOrigin);b3.d.L(c,e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};A3.preloadModule=function(c,t){if(typeof c=="string")if(t){var e=B7(t.as,t.crossOrigin);b3.d.m(c,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:e,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else b3.d.m(c)};A3.requestFormReset=function(c){b3.d.r(c)};A3.unstable_batchedUpdates=function(c,t){return c(t)};A3.useFormState=function(c,t,e){return S8.H.useFormState(c,t,e)};A3.useFormStatus=function(){return S8.H.useHostTransitionStatus()};A3.version="19.2.0"});var Wo=q4((xw,ko)=>{"use strict";function Go(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Go)}catch(c){console.error(c)}}Go(),ko.exports=Vo()});var np=q4(cn=>{"use strict";var Q2=Oo(),mh=ct(),wv=Wo();function $(c){var t="https://react.dev/errors/"+c;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)t+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+c+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function vh(c){return!(!c||c.nodeType!==1&&c.nodeType!==9&&c.nodeType!==11)}function h5(c){var t=c,e=c;if(c.alternate)for(;t.return;)t=t.return;else{c=t;do t=c,(t.flags&4098)!==0&&(e=t.return),c=t.return;while(c)}return t.tag===3?e:null}function xh(c){if(c.tag===13){var t=c.memoizedState;if(t===null&&(c=c.alternate,c!==null&&(t=c.memoizedState)),t!==null)return t.dehydrated}return null}function Mh(c){if(c.tag===31){var t=c.memoizedState;if(t===null&&(c=c.alternate,c!==null&&(t=c.memoizedState)),t!==null)return t.dehydrated}return null}function Xo(c){if(h5(c)!==c)throw Error($(188))}function bv(c){var t=c.alternate;if(!t){if(t=h5(c),t===null)throw Error($(188));return t!==c?null:c}for(var e=c,n=t;;){var i=e.return;if(i===null)break;var a=i.alternate;if(a===null){if(n=i.return,n!==null){e=n;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===e)return Xo(i),c;if(a===n)return Xo(i),t;a=a.sibling}throw Error($(188))}if(e.return!==n.return)e=i,n=a;else{for(var r=!1,s=i.child;s;){if(s===e){r=!0,e=i,n=a;break}if(s===n){r=!0,n=i,e=a;break}s=s.sibling}if(!r){for(s=a.child;s;){if(s===e){r=!0,e=a,n=i;break}if(s===n){r=!0,n=a,e=i;break}s=s.sibling}if(!r)throw Error($(189))}}if(e.alternate!==n)throw Error($(190))}if(e.tag!==3)throw Error($(188));return e.stateNode.current===e?c:t}function zh(c){var t=c.tag;if(t===5||t===26||t===27||t===6)return c;for(c=c.child;c!==null;){if(t=zh(c),t!==null)return t;c=c.sibling}return null}var T2=Object.assign,Av=Symbol.for("react.element"),F7=Symbol.for("react.transitional.element"),R8=Symbol.for("react.portal"),Z6=Symbol.for("react.fragment"),Lh=Symbol.for("react.strict_mode"),s9=Symbol.for("react.profiler"),Ch=Symbol.for("react.consumer"),w0=Symbol.for("react.context"),cr=Symbol.for("react.forward_ref"),l9=Symbol.for("react.suspense"),o9=Symbol.for("react.suspense_list"),nr=Symbol.for("react.memo"),at=Symbol.for("react.lazy"),u9=Symbol.for("react.activity"),Tv=Symbol.for("react.memo_cache_sentinel"),qo=Symbol.iterator;function w8(c){return c===null||typeof c!="object"?null:(c=qo&&c[qo]||c["@@iterator"],typeof c=="function"?c:null)}var Ev=Symbol.for("react.client.reference");function h9(c){if(c==null)return null;if(typeof c=="function")return c.$$typeof===Ev?null:c.displayName||c.name||null;if(typeof c=="string")return c;switch(c){case Z6:return"Fragment";case s9:return"Profiler";case Lh:return"StrictMode";case l9:return"Suspense";case o9:return"SuspenseList";case u9:return"Activity"}if(typeof c=="object")switch(c.$$typeof){case R8:return"Portal";case w0:return c.displayName||"Context";case Ch:return(c._context.displayName||"Context")+".Consumer";case cr:var t=c.render;return c=c.displayName,c||(c=t.displayName||t.name||"",c=c!==""?"ForwardRef("+c+")":"ForwardRef"),c;case nr:return t=c.displayName||null,t!==null?t:h9(c.type)||"Memo";case at:t=c._payload,c=c._init;try{return h9(c(t))}catch{}}return null}var D8=Array.isArray,U1=mh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,h2=wv.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$t={pending:!1,data:null,method:null,action:null},d9=[],Y6=-1;function Q4(c){return{current:c}}function r3(c){0>Y6||(c.current=d9[Y6],d9[Y6]=null,Y6--)}function _2(c,t){Y6++,d9[Y6]=c.current,c.current=t}var j4=Q4(null),j8=Q4(null),mt=Q4(null),hc=Q4(null);function dc(c,t){switch(_2(mt,t),_2(j8,c),_2(j4,null),t.nodeType){case 9:case 11:c=(c=t.documentElement)&&(c=c.namespaceURI)?$u(c):0;break;default:if(c=t.tagName,t=t.namespaceURI)t=$u(t),c=kf(t,c);else switch(c){case"svg":c=1;break;case"math":c=2;break;default:c=0}}r3(j4),_2(j4,c)}function de(){r3(j4),r3(j8),r3(mt)}function f9(c){c.memoizedState!==null&&_2(hc,c);var t=j4.current,e=kf(t,c.type);t!==e&&(_2(j8,c),_2(j4,e))}function fc(c){j8.current===c&&(r3(j4),r3(j8)),hc.current===c&&(r3(hc),l5._currentValue=$t)}var Aa,Zo;function Kt(c){if(Aa===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Aa=t&&t[1]||"",Zo=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Aa+c+Zo}var Ta=!1;function Ea(c,t){if(!c||Ta)return"";Ta=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(f){var h=f}Reflect.construct(c,[],d)}else{try{d.call()}catch(f){h=f}c.call(d.prototype)}}else{try{throw Error()}catch(f){h=f}(d=c())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(f){if(f&&h&&typeof f.stack=="string")return[f.stack,h.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=n.DetermineComponentFrameRoot(),r=a[0],s=a[1];if(r&&s){var l=r.split(`
`),o=s.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<o.length&&!o[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===o.length)for(n=l.length-1,i=o.length-1;1<=n&&0<=i&&l[n]!==o[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==o[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==o[i]){var u=`
`+l[n].replace(" at new "," at ");return c.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",c.displayName)),u}while(1<=n&&0<=i);break}}}finally{Ta=!1,Error.prepareStackTrace=e}return(e=c?c.displayName||c.name:"")?Kt(e):""}function Bv(c,t){switch(c.tag){case 26:case 27:case 5:return Kt(c.type);case 16:return Kt("Lazy");case 13:return c.child!==t&&t!==null?Kt("Suspense Fallback"):Kt("Suspense");case 19:return Kt("SuspenseList");case 0:case 15:return Ea(c.type,!1);case 11:return Ea(c.type.render,!1);case 1:return Ea(c.type,!0);case 31:return Kt("Activity");default:return""}}function Yo(c){try{var t="",e=null;do t+=Bv(c,e),e=c,c=c.return;while(c);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var p9=Object.prototype.hasOwnProperty,ir=Q2.unstable_scheduleCallback,Ba=Q2.unstable_cancelCallback,Fv=Q2.unstable_shouldYield,Rv=Q2.unstable_requestPaint,$3=Q2.unstable_now,Dv=Q2.unstable_getCurrentPriorityLevel,_h=Q2.unstable_ImmediatePriority,yh=Q2.unstable_UserBlockingPriority,pc=Q2.unstable_NormalPriority,Nv=Q2.unstable_LowPriority,Sh=Q2.unstable_IdlePriority,Uv=Q2.log,Iv=Q2.unstable_setDisableYieldValue,d5=null,t4=null;function ht(c){if(typeof Uv=="function"&&Iv(c),t4&&typeof t4.setStrictMode=="function")try{t4.setStrictMode(d5,c)}catch{}}var e4=Math.clz32?Math.clz32:Hv,Pv=Math.log,Ov=Math.LN2;function Hv(c){return c>>>=0,c===0?32:31-(Pv(c)/Ov|0)|0}var R7=256,D7=262144,N7=4194304;function Jt(c){var t=c&42;if(t!==0)return t;switch(c&-c){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return c&261888;case 262144:case 524288:case 1048576:case 2097152:return c&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return c&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return c}}function Hc(c,t,e){var n=c.pendingLanes;if(n===0)return 0;var i=0,a=c.suspendedLanes,r=c.pingedLanes;c=c.warmLanes;var s=n&134217727;return s!==0?(n=s&~a,n!==0?i=Jt(n):(r&=s,r!==0?i=Jt(r):e||(e=s&~c,e!==0&&(i=Jt(e))))):(s=n&~a,s!==0?i=Jt(s):r!==0?i=Jt(r):e||(e=n&~c,e!==0&&(i=Jt(e)))),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,e=t&-t,a>=e||a===32&&(e&4194048)!==0)?t:i}function f5(c,t){return(c.pendingLanes&~(c.suspendedLanes&~c.pingedLanes)&t)===0}function Vv(c,t){switch(c){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wh(){var c=N7;return N7<<=1,(N7&62914560)===0&&(N7=4194304),c}function Fa(c){for(var t=[],e=0;31>e;e++)t.push(c);return t}function p5(c,t){c.pendingLanes|=t,t!==268435456&&(c.suspendedLanes=0,c.pingedLanes=0,c.warmLanes=0)}function Gv(c,t,e,n,i,a){var r=c.pendingLanes;c.pendingLanes=e,c.suspendedLanes=0,c.pingedLanes=0,c.warmLanes=0,c.expiredLanes&=e,c.entangledLanes&=e,c.errorRecoveryDisabledLanes&=e,c.shellSuspendCounter=0;var s=c.entanglements,l=c.expirationTimes,o=c.hiddenUpdates;for(e=r&~e;0<e;){var u=31-e4(e),d=1<<u;s[u]=0,l[u]=-1;var h=o[u];if(h!==null)for(o[u]=null,u=0;u<h.length;u++){var f=h[u];f!==null&&(f.lane&=-536870913)}e&=~d}n!==0&&bh(c,n,0),a!==0&&i===0&&c.tag!==0&&(c.suspendedLanes|=a&~(r&~t))}function bh(c,t,e){c.pendingLanes|=t,c.suspendedLanes&=~t;var n=31-e4(t);c.entangledLanes|=t,c.entanglements[n]=c.entanglements[n]|1073741824|e&261930}function Ah(c,t){var e=c.entangledLanes|=t;for(c=c.entanglements;e;){var n=31-e4(e),i=1<<n;i&t|c[n]&t&&(c[n]|=t),e&=~i}}function Th(c,t){var e=t&-t;return e=(e&42)!==0?1:ar(e),(e&(c.suspendedLanes|t))!==0?0:e}function ar(c){switch(c){case 2:c=1;break;case 8:c=4;break;case 32:c=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:c=128;break;case 268435456:c=134217728;break;default:c=0}return c}function rr(c){return c&=-c,2<c?8<c?(c&134217727)!==0?32:268435456:8:2}function Eh(){var c=h2.p;return c!==0?c:(c=window.event,c===void 0?32:tp(c.type))}function Ko(c,t){var e=h2.p;try{return h2.p=c,t()}finally{h2.p=e}}var Tt=Math.random().toString(36).slice(2),u3="__reactFiber$"+Tt,G3="__reactProps$"+Tt,_e="__reactContainer$"+Tt,g9="__reactEvents$"+Tt,kv="__reactListeners$"+Tt,Wv="__reactHandles$"+Tt,Jo="__reactResources$"+Tt,g5="__reactMarker$"+Tt;function sr(c){delete c[u3],delete c[G3],delete c[g9],delete c[kv],delete c[Wv]}function K6(c){var t=c[u3];if(t)return t;for(var e=c.parentNode;e;){if(t=e[_e]||e[u3]){if(e=t.alternate,t.child!==null||e!==null&&e.child!==null)for(c=ih(c);c!==null;){if(e=c[u3])return e;c=ih(c)}return t}c=e,e=c.parentNode}return null}function ye(c){if(c=c[u3]||c[_e]){var t=c.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return c}return null}function N8(c){var t=c.tag;if(t===5||t===26||t===27||t===6)return c.stateNode;throw Error($(33))}function ae(c){var t=c[Jo];return t||(t=c[Jo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function a3(c){c[g5]=!0}var Bh=new Set,Fh={};function o6(c,t){fe(c,t),fe(c+"Capture",t)}function fe(c,t){for(Fh[c]=t,c=0;c<t.length;c++)Bh.add(t[c])}var Xv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),jo={},Qo={};function qv(c){return p9.call(Qo,c)?!0:p9.call(jo,c)?!1:Xv.test(c)?Qo[c]=!0:(jo[c]=!0,!1)}function J7(c,t,e){if(qv(t))if(e===null)c.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":c.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){c.removeAttribute(t);return}}c.setAttribute(t,""+e)}}function U7(c,t,e){if(e===null)c.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":c.removeAttribute(t);return}c.setAttribute(t,""+e)}}function M0(c,t,e,n){if(n===null)c.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":c.removeAttribute(e);return}c.setAttributeNS(t,e,""+n)}}function g4(c){switch(typeof c){case"bigint":case"boolean":case"number":case"string":case"undefined":return c;case"object":return c;default:return""}}function Rh(c){var t=c.type;return(c=c.nodeName)&&c.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Zv(c,t,e){var n=Object.getOwnPropertyDescriptor(c.constructor.prototype,t);if(!c.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,a=n.set;return Object.defineProperty(c,t,{configurable:!0,get:function(){return i.call(this)},set:function(r){e=""+r,a.call(this,r)}}),Object.defineProperty(c,t,{enumerable:n.enumerable}),{getValue:function(){return e},setValue:function(r){e=""+r},stopTracking:function(){c._valueTracker=null,delete c[t]}}}}function m9(c){if(!c._valueTracker){var t=Rh(c)?"checked":"value";c._valueTracker=Zv(c,t,""+c[t])}}function Dh(c){if(!c)return!1;var t=c._valueTracker;if(!t)return!0;var e=t.getValue(),n="";return c&&(n=Rh(c)?c.checked?"true":"false":c.value),c=n,c!==e?(t.setValue(c),!0):!1}function gc(c){if(c=c||(typeof document<"u"?document:void 0),typeof c>"u")return null;try{return c.activeElement||c.body}catch{return c.body}}var Yv=/[\n"\\]/g;function x4(c){return c.replace(Yv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function v9(c,t,e,n,i,a,r,s){c.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?c.type=r:c.removeAttribute("type"),t!=null?r==="number"?(t===0&&c.value===""||c.value!=t)&&(c.value=""+g4(t)):c.value!==""+g4(t)&&(c.value=""+g4(t)):r!=="submit"&&r!=="reset"||c.removeAttribute("value"),t!=null?x9(c,r,g4(t)):e!=null?x9(c,r,g4(e)):n!=null&&c.removeAttribute("value"),i==null&&a!=null&&(c.defaultChecked=!!a),i!=null&&(c.checked=i&&typeof i!="function"&&typeof i!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?c.name=""+g4(s):c.removeAttribute("name")}function Nh(c,t,e,n,i,a,r,s){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(c.type=a),t!=null||e!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){m9(c);return}e=e!=null?""+g4(e):"",t=t!=null?""+g4(t):e,s||t===c.value||(c.value=t),c.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,c.checked=s?c.checked:!!n,c.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(c.name=r),m9(c)}function x9(c,t,e){t==="number"&&gc(c.ownerDocument)===c||c.defaultValue===""+e||(c.defaultValue=""+e)}function re(c,t,e,n){if(c=c.options,t){t={};for(var i=0;i<e.length;i++)t["$"+e[i]]=!0;for(e=0;e<c.length;e++)i=t.hasOwnProperty("$"+c[e].value),c[e].selected!==i&&(c[e].selected=i),i&&n&&(c[e].defaultSelected=!0)}else{for(e=""+g4(e),t=null,i=0;i<c.length;i++){if(c[i].value===e){c[i].selected=!0,n&&(c[i].defaultSelected=!0);return}t!==null||c[i].disabled||(t=c[i])}t!==null&&(t.selected=!0)}}function Uh(c,t,e){if(t!=null&&(t=""+g4(t),t!==c.value&&(c.value=t),e==null)){c.defaultValue!==t&&(c.defaultValue=t);return}c.defaultValue=e!=null?""+g4(e):""}function Ih(c,t,e,n){if(t==null){if(n!=null){if(e!=null)throw Error($(92));if(D8(n)){if(1<n.length)throw Error($(93));n=n[0]}e=n}e==null&&(e=""),t=e}e=g4(t),c.defaultValue=e,n=c.textContent,n===e&&n!==""&&n!==null&&(c.value=n),m9(c)}function pe(c,t){if(t){var e=c.firstChild;if(e&&e===c.lastChild&&e.nodeType===3){e.nodeValue=t;return}}c.textContent=t}var Kv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $o(c,t,e){var n=t.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?n?c.setProperty(t,""):t==="float"?c.cssFloat="":c[t]="":n?c.setProperty(t,e):typeof e!="number"||e===0||Kv.has(t)?t==="float"?c.cssFloat=e:c[t]=(""+e).trim():c[t]=e+"px"}function Ph(c,t,e){if(t!=null&&typeof t!="object")throw Error($(62));if(c=c.style,e!=null){for(var n in e)!e.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?c.setProperty(n,""):n==="float"?c.cssFloat="":c[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&e[i]!==n&&$o(c,i,n)}else for(var a in t)t.hasOwnProperty(a)&&$o(c,a,t[a])}function lr(c){if(c.indexOf("-")===-1)return!1;switch(c){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),jv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function j7(c){return jv.test(""+c)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":c}function b0(){}var M9=null;function or(c){return c=c.target||c.srcElement||window,c.correspondingUseElement&&(c=c.correspondingUseElement),c.nodeType===3?c.parentNode:c}var J6=null,se=null;function tu(c){var t=ye(c);if(t&&(c=t.stateNode)){var e=c[G3]||null;t:switch(c=t.stateNode,t.type){case"input":if(v9(c,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),t=e.name,e.type==="radio"&&t!=null){for(e=c;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+x4(""+t)+'"][type="radio"]'),t=0;t<e.length;t++){var n=e[t];if(n!==c&&n.form===c.form){var i=n[G3]||null;if(!i)throw Error($(90));v9(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<e.length;t++)n=e[t],n.form===c.form&&Dh(n)}break t;case"textarea":Uh(c,e.value,e.defaultValue);break t;case"select":t=e.value,t!=null&&re(c,!!e.multiple,t,!1)}}}var Ra=!1;function Oh(c,t,e){if(Ra)return c(t,e);Ra=!0;try{var n=c(t);return n}finally{if(Ra=!1,(J6!==null||se!==null)&&(Qc(),J6&&(t=J6,c=se,se=J6=null,tu(t),c)))for(t=0;t<c.length;t++)tu(c[t])}}function Q8(c,t){var e=c.stateNode;if(e===null)return null;var n=e[G3]||null;if(n===null)return null;e=n[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(c=c.type,n=!(c==="button"||c==="input"||c==="select"||c==="textarea")),c=!n;break t;default:c=!1}if(c)return null;if(e&&typeof e!="function")throw Error($(231,t,typeof e));return e}var F0=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),z9=!1;if(F0)try{G6={},Object.defineProperty(G6,"passive",{get:function(){z9=!0}}),window.addEventListener("test",G6,G6),window.removeEventListener("test",G6,G6)}catch{z9=!1}var G6,dt=null,ur=null,Q7=null;function Hh(){if(Q7)return Q7;var c,t=ur,e=t.length,n,i="value"in dt?dt.value:dt.textContent,a=i.length;for(c=0;c<e&&t[c]===i[c];c++);var r=e-c;for(n=1;n<=r&&t[e-n]===i[a-n];n++);return Q7=i.slice(c,1<n?1-n:void 0)}function $7(c){var t=c.keyCode;return"charCode"in c?(c=c.charCode,c===0&&t===13&&(c=13)):c=t,c===10&&(c=13),32<=c||c===13?c:0}function I7(){return!0}function eu(){return!1}function k3(c){function t(e,n,i,a,r){this._reactName=e,this._targetInst=i,this.type=n,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var s in c)c.hasOwnProperty(s)&&(e=c[s],this[s]=e?e(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?I7:eu,this.isPropagationStopped=eu,this}return T2(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=I7)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=I7)},persist:function(){},isPersistent:I7}),t}var u6={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(c){return c.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vc=k3(u6),m5=T2({},u6,{view:0,detail:0}),Qv=k3(m5),Da,Na,b8,Gc=T2({},m5,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hr,button:0,buttons:0,relatedTarget:function(c){return c.relatedTarget===void 0?c.fromElement===c.srcElement?c.toElement:c.fromElement:c.relatedTarget},movementX:function(c){return"movementX"in c?c.movementX:(c!==b8&&(b8&&c.type==="mousemove"?(Da=c.screenX-b8.screenX,Na=c.screenY-b8.screenY):Na=Da=0,b8=c),Da)},movementY:function(c){return"movementY"in c?c.movementY:Na}}),cu=k3(Gc),$v=T2({},Gc,{dataTransfer:0}),tx=k3($v),ex=T2({},m5,{relatedTarget:0}),Ua=k3(ex),cx=T2({},u6,{animationName:0,elapsedTime:0,pseudoElement:0}),nx=k3(cx),ix=T2({},u6,{clipboardData:function(c){return"clipboardData"in c?c.clipboardData:window.clipboardData}}),ax=k3(ix),rx=T2({},u6,{data:0}),nu=k3(rx),sx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ox={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ux(c){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(c):(c=ox[c])?!!t[c]:!1}function hr(){return ux}var hx=T2({},m5,{key:function(c){if(c.key){var t=sx[c.key]||c.key;if(t!=="Unidentified")return t}return c.type==="keypress"?(c=$7(c),c===13?"Enter":String.fromCharCode(c)):c.type==="keydown"||c.type==="keyup"?lx[c.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hr,charCode:function(c){return c.type==="keypress"?$7(c):0},keyCode:function(c){return c.type==="keydown"||c.type==="keyup"?c.keyCode:0},which:function(c){return c.type==="keypress"?$7(c):c.type==="keydown"||c.type==="keyup"?c.keyCode:0}}),dx=k3(hx),fx=T2({},Gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),iu=k3(fx),px=T2({},m5,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hr}),gx=k3(px),mx=T2({},u6,{propertyName:0,elapsedTime:0,pseudoElement:0}),vx=k3(mx),xx=T2({},Gc,{deltaX:function(c){return"deltaX"in c?c.deltaX:"wheelDeltaX"in c?-c.wheelDeltaX:0},deltaY:function(c){return"deltaY"in c?c.deltaY:"wheelDeltaY"in c?-c.wheelDeltaY:"wheelDelta"in c?-c.wheelDelta:0},deltaZ:0,deltaMode:0}),Mx=k3(xx),zx=T2({},u6,{newState:0,oldState:0}),Lx=k3(zx),Cx=[9,13,27,32],dr=F0&&"CompositionEvent"in window,P8=null;F0&&"documentMode"in document&&(P8=document.documentMode);var _x=F0&&"TextEvent"in window&&!P8,Vh=F0&&(!dr||P8&&8<P8&&11>=P8),au=" ",ru=!1;function Gh(c,t){switch(c){case"keyup":return Cx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kh(c){return c=c.detail,typeof c=="object"&&"data"in c?c.data:null}var j6=!1;function yx(c,t){switch(c){case"compositionend":return kh(t);case"keypress":return t.which!==32?null:(ru=!0,au);case"textInput":return c=t.data,c===au&&ru?null:c;default:return null}}function Sx(c,t){if(j6)return c==="compositionend"||!dr&&Gh(c,t)?(c=Hh(),Q7=ur=dt=null,j6=!1,c):null;switch(c){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Vh&&t.locale!=="ko"?null:t.data;default:return null}}var wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function su(c){var t=c&&c.nodeName&&c.nodeName.toLowerCase();return t==="input"?!!wx[c.type]:t==="textarea"}function Wh(c,t,e,n){J6?se?se.push(n):se=[n]:J6=n,t=Rc(t,"onChange"),0<t.length&&(e=new Vc("onChange","change",null,e,n),c.push({event:e,listeners:t}))}var O8=null,$8=null;function bx(c){Hf(c,0)}function kc(c){var t=N8(c);if(Dh(t))return c}function lu(c,t){if(c==="change")return t}var Xh=!1;F0&&(F0?(O7="oninput"in document,O7||(Ia=document.createElement("div"),Ia.setAttribute("oninput","return;"),O7=typeof Ia.oninput=="function"),P7=O7):P7=!1,Xh=P7&&(!document.documentMode||9<document.documentMode));var P7,O7,Ia;function ou(){O8&&(O8.detachEvent("onpropertychange",qh),$8=O8=null)}function qh(c){if(c.propertyName==="value"&&kc($8)){var t=[];Wh(t,$8,c,or(c)),Oh(bx,t)}}function Ax(c,t,e){c==="focusin"?(ou(),O8=t,$8=e,O8.attachEvent("onpropertychange",qh)):c==="focusout"&&ou()}function Tx(c){if(c==="selectionchange"||c==="keyup"||c==="keydown")return kc($8)}function Ex(c,t){if(c==="click")return kc(t)}function Bx(c,t){if(c==="input"||c==="change")return kc(t)}function Fx(c,t){return c===t&&(c!==0||1/c===1/t)||c!==c&&t!==t}var n4=typeof Object.is=="function"?Object.is:Fx;function t5(c,t){if(n4(c,t))return!0;if(typeof c!="object"||c===null||typeof t!="object"||t===null)return!1;var e=Object.keys(c),n=Object.keys(t);if(e.length!==n.length)return!1;for(n=0;n<e.length;n++){var i=e[n];if(!p9.call(t,i)||!n4(c[i],t[i]))return!1}return!0}function uu(c){for(;c&&c.firstChild;)c=c.firstChild;return c}function hu(c,t){var e=uu(c);c=0;for(var n;e;){if(e.nodeType===3){if(n=c+e.textContent.length,c<=t&&n>=t)return{node:e,offset:t-c};c=n}t:{for(;e;){if(e.nextSibling){e=e.nextSibling;break t}e=e.parentNode}e=void 0}e=uu(e)}}function Zh(c,t){return c&&t?c===t?!0:c&&c.nodeType===3?!1:t&&t.nodeType===3?Zh(c,t.parentNode):"contains"in c?c.contains(t):c.compareDocumentPosition?!!(c.compareDocumentPosition(t)&16):!1:!1}function Yh(c){c=c!=null&&c.ownerDocument!=null&&c.ownerDocument.defaultView!=null?c.ownerDocument.defaultView:window;for(var t=gc(c.document);t instanceof c.HTMLIFrameElement;){try{var e=typeof t.contentWindow.location.href=="string"}catch{e=!1}if(e)c=t.contentWindow;else break;t=gc(c.document)}return t}function fr(c){var t=c&&c.nodeName&&c.nodeName.toLowerCase();return t&&(t==="input"&&(c.type==="text"||c.type==="search"||c.type==="tel"||c.type==="url"||c.type==="password")||t==="textarea"||c.contentEditable==="true")}var Rx=F0&&"documentMode"in document&&11>=document.documentMode,Q6=null,L9=null,H8=null,C9=!1;function du(c,t,e){var n=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;C9||Q6==null||Q6!==gc(n)||(n=Q6,"selectionStart"in n&&fr(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),H8&&t5(H8,n)||(H8=n,n=Rc(L9,"onSelect"),0<n.length&&(t=new Vc("onSelect","select",null,t,e),c.push({event:t,listeners:n}),t.target=Q6)))}function Yt(c,t){var e={};return e[c.toLowerCase()]=t.toLowerCase(),e["Webkit"+c]="webkit"+t,e["Moz"+c]="moz"+t,e}var $6={animationend:Yt("Animation","AnimationEnd"),animationiteration:Yt("Animation","AnimationIteration"),animationstart:Yt("Animation","AnimationStart"),transitionrun:Yt("Transition","TransitionRun"),transitionstart:Yt("Transition","TransitionStart"),transitioncancel:Yt("Transition","TransitionCancel"),transitionend:Yt("Transition","TransitionEnd")},Pa={},Kh={};F0&&(Kh=document.createElement("div").style,"AnimationEvent"in window||(delete $6.animationend.animation,delete $6.animationiteration.animation,delete $6.animationstart.animation),"TransitionEvent"in window||delete $6.transitionend.transition);function h6(c){if(Pa[c])return Pa[c];if(!$6[c])return c;var t=$6[c],e;for(e in t)if(t.hasOwnProperty(e)&&e in Kh)return Pa[c]=t[e];return c}var Jh=h6("animationend"),jh=h6("animationiteration"),Qh=h6("animationstart"),Dx=h6("transitionrun"),Nx=h6("transitionstart"),Ux=h6("transitioncancel"),$h=h6("transitionend"),td=new Map,_9="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_9.push("scrollEnd");function N4(c,t){td.set(c,t),o6(t,[c])}var mc=typeof reportError=="function"?reportError:function(c){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof c=="object"&&c!==null&&typeof c.message=="string"?String(c.message):String(c),error:c});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",c);return}console.error(c)},p4=[],te=0,pr=0;function Wc(){for(var c=te,t=pr=te=0;t<c;){var e=p4[t];p4[t++]=null;var n=p4[t];p4[t++]=null;var i=p4[t];p4[t++]=null;var a=p4[t];if(p4[t++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}a!==0&&ed(e,i,a)}}function Xc(c,t,e,n){p4[te++]=c,p4[te++]=t,p4[te++]=e,p4[te++]=n,pr|=n,c.lanes|=n,c=c.alternate,c!==null&&(c.lanes|=n)}function gr(c,t,e,n){return Xc(c,t,e,n),vc(c)}function d6(c,t){return Xc(c,null,null,t),vc(c)}function ed(c,t,e){c.lanes|=e;var n=c.alternate;n!==null&&(n.lanes|=e);for(var i=!1,a=c.return;a!==null;)a.childLanes|=e,n=a.alternate,n!==null&&(n.childLanes|=e),a.tag===22&&(c=a.stateNode,c===null||c._visibility&1||(i=!0)),c=a,a=a.return;return c.tag===3?(a=c.stateNode,i&&t!==null&&(i=31-e4(e),c=a.hiddenUpdates,n=c[i],n===null?c[i]=[t]:n.push(t),t.lane=e|536870912),a):null}function vc(c){if(50<K8)throw K8=0,W9=null,Error($(185));for(var t=c.return;t!==null;)c=t,t=c.return;return c.tag===3?c.stateNode:null}var ee={};function Ix(c,t,e,n){this.tag=c,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function j3(c,t,e,n){return new Ix(c,t,e,n)}function mr(c){return c=c.prototype,!(!c||!c.isReactComponent)}function T0(c,t){var e=c.alternate;return e===null?(e=j3(c.tag,t,c.key,c.mode),e.elementType=c.elementType,e.type=c.type,e.stateNode=c.stateNode,e.alternate=c,c.alternate=e):(e.pendingProps=t,e.type=c.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=c.flags&65011712,e.childLanes=c.childLanes,e.lanes=c.lanes,e.child=c.child,e.memoizedProps=c.memoizedProps,e.memoizedState=c.memoizedState,e.updateQueue=c.updateQueue,t=c.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},e.sibling=c.sibling,e.index=c.index,e.ref=c.ref,e.refCleanup=c.refCleanup,e}function cd(c,t){c.flags&=65011714;var e=c.alternate;return e===null?(c.childLanes=0,c.lanes=t,c.child=null,c.subtreeFlags=0,c.memoizedProps=null,c.memoizedState=null,c.updateQueue=null,c.dependencies=null,c.stateNode=null):(c.childLanes=e.childLanes,c.lanes=e.lanes,c.child=e.child,c.subtreeFlags=0,c.deletions=null,c.memoizedProps=e.memoizedProps,c.memoizedState=e.memoizedState,c.updateQueue=e.updateQueue,c.type=e.type,t=e.dependencies,c.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),c}function tc(c,t,e,n,i,a){var r=0;if(n=c,typeof c=="function")mr(c)&&(r=1);else if(typeof c=="string")r=HM(c,e,j4.current)?26:c==="html"||c==="head"||c==="body"?27:5;else t:switch(c){case u9:return c=j3(31,e,t,i),c.elementType=u9,c.lanes=a,c;case Z6:return t6(e.children,i,a,t);case Lh:r=8,i|=24;break;case s9:return c=j3(12,e,t,i|2),c.elementType=s9,c.lanes=a,c;case l9:return c=j3(13,e,t,i),c.elementType=l9,c.lanes=a,c;case o9:return c=j3(19,e,t,i),c.elementType=o9,c.lanes=a,c;default:if(typeof c=="object"&&c!==null)switch(c.$$typeof){case w0:r=10;break t;case Ch:r=9;break t;case cr:r=11;break t;case nr:r=14;break t;case at:r=16,n=null;break t}r=29,e=Error($(130,c===null?"null":typeof c,"")),n=null}return t=j3(r,e,t,i),t.elementType=c,t.type=n,t.lanes=a,t}function t6(c,t,e,n){return c=j3(7,c,n,t),c.lanes=e,c}function Oa(c,t,e){return c=j3(6,c,null,t),c.lanes=e,c}function nd(c){var t=j3(18,null,null,0);return t.stateNode=c,t}function Ha(c,t,e){return t=j3(4,c.children!==null?c.children:[],c.key,t),t.lanes=e,t.stateNode={containerInfo:c.containerInfo,pendingChildren:null,implementation:c.implementation},t}var fu=new WeakMap;function M4(c,t){if(typeof c=="object"&&c!==null){var e=fu.get(c);return e!==void 0?e:(t={value:c,source:t,stack:Yo(t)},fu.set(c,t),t)}return{value:c,source:t,stack:Yo(t)}}var ce=[],ne=0,xc=null,e5=0,m4=[],v4=0,St=null,Y4=1,K4="";function y0(c,t){ce[ne++]=e5,ce[ne++]=xc,xc=c,e5=t}function id(c,t,e){m4[v4++]=Y4,m4[v4++]=K4,m4[v4++]=St,St=c;var n=Y4;c=K4;var i=32-e4(n)-1;n&=~(1<<i),e+=1;var a=32-e4(t)+i;if(30<a){var r=i-i%5;a=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Y4=1<<32-e4(t)+i|e<<i|n,K4=a+c}else Y4=1<<a|e<<i|n,K4=c}function vr(c){c.return!==null&&(y0(c,1),id(c,1,0))}function xr(c){for(;c===xc;)xc=ce[--ne],ce[ne]=null,e5=ce[--ne],ce[ne]=null;for(;c===St;)St=m4[--v4],m4[v4]=null,K4=m4[--v4],m4[v4]=null,Y4=m4[--v4],m4[v4]=null}function ad(c,t){m4[v4++]=Y4,m4[v4++]=K4,m4[v4++]=St,Y4=t.id,K4=t.overflow,St=c}var h3=null,A2=null,i2=!1,vt=null,z4=!1,y9=Error($(519));function wt(c){var t=Error($(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw c5(M4(t,c)),y9}function pu(c){var t=c.stateNode,e=c.type,n=c.memoizedProps;switch(t[u3]=c,t[G3]=n,e){case"dialog":$1("cancel",t),$1("close",t);break;case"iframe":case"object":case"embed":$1("load",t);break;case"video":case"audio":for(e=0;e<r5.length;e++)$1(r5[e],t);break;case"source":$1("error",t);break;case"img":case"image":case"link":$1("error",t),$1("load",t);break;case"details":$1("toggle",t);break;case"input":$1("invalid",t),Nh(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":$1("invalid",t);break;case"textarea":$1("invalid",t),Ih(t,n.value,n.defaultValue,n.children)}e=n.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||t.textContent===""+e||n.suppressHydrationWarning===!0||Gf(t.textContent,e)?(n.popover!=null&&($1("beforetoggle",t),$1("toggle",t)),n.onScroll!=null&&$1("scroll",t),n.onScrollEnd!=null&&$1("scrollend",t),n.onClick!=null&&(t.onclick=b0),t=!0):t=!1,t||wt(c,!0)}function gu(c){for(h3=c.return;h3;)switch(h3.tag){case 5:case 31:case 13:z4=!1;return;case 27:case 3:z4=!0;return;default:h3=h3.return}}function k6(c){if(c!==h3)return!1;if(!i2)return gu(c),i2=!0,!1;var t=c.tag,e;if((e=t!==3&&t!==27)&&((e=t===5)&&(e=c.type,e=!(e!=="form"&&e!=="button")||K9(c.type,c.memoizedProps)),e=!e),e&&A2&&wt(c),gu(c),t===13){if(c=c.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error($(317));A2=nh(c)}else if(t===31){if(c=c.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error($(317));A2=nh(c)}else t===27?(t=A2,Et(c.type)?(c=$9,$9=null,A2=c):A2=t):A2=h3?C4(c.stateNode.nextSibling):null;return!0}function i6(){A2=h3=null,i2=!1}function Va(){var c=vt;return c!==null&&(H3===null?H3=c:H3.push.apply(H3,c),vt=null),c}function c5(c){vt===null?vt=[c]:vt.push(c)}var S9=Q4(null),f6=null,A0=null;function st(c,t,e){_2(S9,t._currentValue),t._currentValue=e}function E0(c){c._currentValue=S9.current,r3(S9)}function w9(c,t,e){for(;c!==null;){var n=c.alternate;if((c.childLanes&t)!==t?(c.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),c===e)break;c=c.return}}function b9(c,t,e,n){var i=c.child;for(i!==null&&(i.return=c);i!==null;){var a=i.dependencies;if(a!==null){var r=i.child;a=a.firstContext;t:for(;a!==null;){var s=a;a=i;for(var l=0;l<t.length;l++)if(s.context===t[l]){a.lanes|=e,s=a.alternate,s!==null&&(s.lanes|=e),w9(a.return,e,c),n||(r=null);break t}a=s.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error($(341));r.lanes|=e,a=r.alternate,a!==null&&(a.lanes|=e),w9(r,e,c),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===c){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Se(c,t,e,n){c=null;for(var i=t,a=!1;i!==null;){if(!a){if((i.flags&524288)!==0)a=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error($(387));if(r=r.memoizedProps,r!==null){var s=i.type;n4(i.pendingProps.value,r.value)||(c!==null?c.push(s):c=[s])}}else if(i===hc.current){if(r=i.alternate,r===null)throw Error($(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(c!==null?c.push(l5):c=[l5])}i=i.return}c!==null&&b9(t,c,e,n),t.flags|=262144}function Mc(c){for(c=c.firstContext;c!==null;){if(!n4(c.context._currentValue,c.memoizedValue))return!0;c=c.next}return!1}function a6(c){f6=c,A0=null,c=c.dependencies,c!==null&&(c.firstContext=null)}function d3(c){return rd(f6,c)}function H7(c,t){return f6===null&&a6(c),rd(c,t)}function rd(c,t){var e=t._currentValue;if(t={context:t,memoizedValue:e,next:null},A0===null){if(c===null)throw Error($(308));A0=t,c.dependencies={lanes:0,firstContext:t},c.flags|=524288}else A0=A0.next=t;return e}var Px=typeof AbortController<"u"?AbortController:function(){var c=[],t=this.signal={aborted:!1,addEventListener:function(e,n){c.push(n)}};this.abort=function(){t.aborted=!0,c.forEach(function(e){return e()})}},Ox=Q2.unstable_scheduleCallback,Hx=Q2.unstable_NormalPriority,q2={$$typeof:w0,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mr(){return{controller:new Px,data:new Map,refCount:0}}function v5(c){c.refCount--,c.refCount===0&&Ox(Hx,function(){c.controller.abort()})}var V8=null,A9=0,ge=0,le=null;function Vx(c,t){if(V8===null){var e=V8=[];A9=0,ge=Wr(),le={status:"pending",value:void 0,then:function(n){e.push(n)}}}return A9++,t.then(mu,mu),t}function mu(){if(--A9===0&&V8!==null){le!==null&&(le.status="fulfilled");var c=V8;V8=null,ge=0,le=null;for(var t=0;t<c.length;t++)(0,c[t])()}}function Gx(c,t){var e=[],n={status:"pending",value:null,reason:null,then:function(i){e.push(i)}};return c.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<e.length;i++)(0,e[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<e.length;i++)(0,e[i])(void 0)}),n}var vu=U1.S;U1.S=function(c,t){Lf=$3(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Vx(c,t),vu!==null&&vu(c,t)};var e6=Q4(null);function zr(){var c=e6.current;return c!==null?c:z2.pooledCache}function ec(c,t){t===null?_2(e6,e6.current):_2(e6,t.pool)}function sd(){var c=zr();return c===null?null:{parent:q2._currentValue,pool:c}}var we=Error($(460)),Lr=Error($(474)),qc=Error($(542)),zc={then:function(){}};function xu(c){return c=c.status,c==="fulfilled"||c==="rejected"}function ld(c,t,e){switch(e=c[e],e===void 0?c.push(t):e!==t&&(t.then(b0,b0),t=e),t.status){case"fulfilled":return t.value;case"rejected":throw c=t.reason,zu(c),c;default:if(typeof t.status=="string")t.then(b0,b0);else{if(c=z2,c!==null&&100<c.shellSuspendCounter)throw Error($(482));c=t,c.status="pending",c.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw c=t.reason,zu(c),c}throw c6=t,we}}function jt(c){try{var t=c._init;return t(c._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(c6=e,we):e}}var c6=null;function Mu(){if(c6===null)throw Error($(459));var c=c6;return c6=null,c}function zu(c){if(c===we||c===qc)throw Error($(483))}var oe=null,n5=0;function V7(c){var t=n5;return n5+=1,oe===null&&(oe=[]),ld(oe,c,t)}function A8(c,t){t=t.props.ref,c.ref=t!==void 0?t:null}function G7(c,t){throw t.$$typeof===Av?Error($(525)):(c=Object.prototype.toString.call(t),Error($(31,c==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":c)))}function od(c){function t(p,x){if(c){var z=p.deletions;z===null?(p.deletions=[x],p.flags|=16):z.push(x)}}function e(p,x){if(!c)return null;for(;x!==null;)t(p,x),x=x.sibling;return null}function n(p){for(var x=new Map;p!==null;)p.key!==null?x.set(p.key,p):x.set(p.index,p),p=p.sibling;return x}function i(p,x){return p=T0(p,x),p.index=0,p.sibling=null,p}function a(p,x,z){return p.index=z,c?(z=p.alternate,z!==null?(z=z.index,z<x?(p.flags|=67108866,x):z):(p.flags|=67108866,x)):(p.flags|=1048576,x)}function r(p){return c&&p.alternate===null&&(p.flags|=67108866),p}function s(p,x,z,M){return x===null||x.tag!==6?(x=Oa(z,p.mode,M),x.return=p,x):(x=i(x,z),x.return=p,x)}function l(p,x,z,M){var w=z.type;return w===Z6?u(p,x,z.props.children,M,z.key):x!==null&&(x.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===at&&jt(w)===x.type)?(x=i(x,z.props),A8(x,z),x.return=p,x):(x=tc(z.type,z.key,z.props,null,p.mode,M),A8(x,z),x.return=p,x)}function o(p,x,z,M){return x===null||x.tag!==4||x.stateNode.containerInfo!==z.containerInfo||x.stateNode.implementation!==z.implementation?(x=Ha(z,p.mode,M),x.return=p,x):(x=i(x,z.children||[]),x.return=p,x)}function u(p,x,z,M,w){return x===null||x.tag!==7?(x=t6(z,p.mode,M,w),x.return=p,x):(x=i(x,z),x.return=p,x)}function d(p,x,z){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return x=Oa(""+x,p.mode,z),x.return=p,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case F7:return z=tc(x.type,x.key,x.props,null,p.mode,z),A8(z,x),z.return=p,z;case R8:return x=Ha(x,p.mode,z),x.return=p,x;case at:return x=jt(x),d(p,x,z)}if(D8(x)||w8(x))return x=t6(x,p.mode,z,null),x.return=p,x;if(typeof x.then=="function")return d(p,V7(x),z);if(x.$$typeof===w0)return d(p,H7(p,x),z);G7(p,x)}return null}function h(p,x,z,M){var w=x!==null?x.key:null;if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return w!==null?null:s(p,x,""+z,M);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case F7:return z.key===w?l(p,x,z,M):null;case R8:return z.key===w?o(p,x,z,M):null;case at:return z=jt(z),h(p,x,z,M)}if(D8(z)||w8(z))return w!==null?null:u(p,x,z,M,null);if(typeof z.then=="function")return h(p,x,V7(z),M);if(z.$$typeof===w0)return h(p,x,H7(p,z),M);G7(p,z)}return null}function f(p,x,z,M,w){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return p=p.get(z)||null,s(x,p,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case F7:return p=p.get(M.key===null?z:M.key)||null,l(x,p,M,w);case R8:return p=p.get(M.key===null?z:M.key)||null,o(x,p,M,w);case at:return M=jt(M),f(p,x,z,M,w)}if(D8(M)||w8(M))return p=p.get(z)||null,u(x,p,M,w,null);if(typeof M.then=="function")return f(p,x,z,V7(M),w);if(M.$$typeof===w0)return f(p,x,z,H7(x,M),w);G7(x,M)}return null}function m(p,x,z,M){for(var w=null,S=null,g=x,y=x=0,E=null;g!==null&&y<z.length;y++){g.index>y?(E=g,g=null):E=g.sibling;var A=h(p,g,z[y],M);if(A===null){g===null&&(g=E);break}c&&g&&A.alternate===null&&t(p,g),x=a(A,x,y),S===null?w=A:S.sibling=A,S=A,g=E}if(y===z.length)return e(p,g),i2&&y0(p,y),w;if(g===null){for(;y<z.length;y++)g=d(p,z[y],M),g!==null&&(x=a(g,x,y),S===null?w=g:S.sibling=g,S=g);return i2&&y0(p,y),w}for(g=n(g);y<z.length;y++)E=f(g,p,y,z[y],M),E!==null&&(c&&E.alternate!==null&&g.delete(E.key===null?y:E.key),x=a(E,x,y),S===null?w=E:S.sibling=E,S=E);return c&&g.forEach(function(D){return t(p,D)}),i2&&y0(p,y),w}function L(p,x,z,M){if(z==null)throw Error($(151));for(var w=null,S=null,g=x,y=x=0,E=null,A=z.next();g!==null&&!A.done;y++,A=z.next()){g.index>y?(E=g,g=null):E=g.sibling;var D=h(p,g,A.value,M);if(D===null){g===null&&(g=E);break}c&&g&&D.alternate===null&&t(p,g),x=a(D,x,y),S===null?w=D:S.sibling=D,S=D,g=E}if(A.done)return e(p,g),i2&&y0(p,y),w;if(g===null){for(;!A.done;y++,A=z.next())A=d(p,A.value,M),A!==null&&(x=a(A,x,y),S===null?w=A:S.sibling=A,S=A);return i2&&y0(p,y),w}for(g=n(g);!A.done;y++,A=z.next())A=f(g,p,y,A.value,M),A!==null&&(c&&A.alternate!==null&&g.delete(A.key===null?y:A.key),x=a(A,x,y),S===null?w=A:S.sibling=A,S=A);return c&&g.forEach(function(V){return t(p,V)}),i2&&y0(p,y),w}function v(p,x,z,M){if(typeof z=="object"&&z!==null&&z.type===Z6&&z.key===null&&(z=z.props.children),typeof z=="object"&&z!==null){switch(z.$$typeof){case F7:t:{for(var w=z.key;x!==null;){if(x.key===w){if(w=z.type,w===Z6){if(x.tag===7){e(p,x.sibling),M=i(x,z.props.children),M.return=p,p=M;break t}}else if(x.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===at&&jt(w)===x.type){e(p,x.sibling),M=i(x,z.props),A8(M,z),M.return=p,p=M;break t}e(p,x);break}else t(p,x);x=x.sibling}z.type===Z6?(M=t6(z.props.children,p.mode,M,z.key),M.return=p,p=M):(M=tc(z.type,z.key,z.props,null,p.mode,M),A8(M,z),M.return=p,p=M)}return r(p);case R8:t:{for(w=z.key;x!==null;){if(x.key===w)if(x.tag===4&&x.stateNode.containerInfo===z.containerInfo&&x.stateNode.implementation===z.implementation){e(p,x.sibling),M=i(x,z.children||[]),M.return=p,p=M;break t}else{e(p,x);break}else t(p,x);x=x.sibling}M=Ha(z,p.mode,M),M.return=p,p=M}return r(p);case at:return z=jt(z),v(p,x,z,M)}if(D8(z))return m(p,x,z,M);if(w8(z)){if(w=w8(z),typeof w!="function")throw Error($(150));return z=w.call(z),L(p,x,z,M)}if(typeof z.then=="function")return v(p,x,V7(z),M);if(z.$$typeof===w0)return v(p,x,H7(p,z),M);G7(p,z)}return typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint"?(z=""+z,x!==null&&x.tag===6?(e(p,x.sibling),M=i(x,z),M.return=p,p=M):(e(p,x),M=Oa(z,p.mode,M),M.return=p,p=M),r(p)):e(p,x)}return function(p,x,z,M){try{n5=0;var w=v(p,x,z,M);return oe=null,w}catch(g){if(g===we||g===qc)throw g;var S=j3(29,g,null,p.mode);return S.lanes=M,S.return=p,S}}}var r6=od(!0),ud=od(!1),rt=!1;function Cr(c){c.updateQueue={baseState:c.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function T9(c,t){c=c.updateQueue,t.updateQueue===c&&(t.updateQueue={baseState:c.baseState,firstBaseUpdate:c.firstBaseUpdate,lastBaseUpdate:c.lastBaseUpdate,shared:c.shared,callbacks:null})}function xt(c){return{lane:c,tag:0,payload:null,callback:null,next:null}}function Mt(c,t,e){var n=c.updateQueue;if(n===null)return null;if(n=n.shared,(u2&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=vc(c),ed(c,null,e),t}return Xc(c,n,t,e),vc(c)}function G8(c,t,e){if(t=t.updateQueue,t!==null&&(t=t.shared,(e&4194048)!==0)){var n=t.lanes;n&=c.pendingLanes,e|=n,t.lanes=e,Ah(c,e)}}function Ga(c,t){var e=c.updateQueue,n=c.alternate;if(n!==null&&(n=n.updateQueue,e===n)){var i=null,a=null;if(e=e.firstBaseUpdate,e!==null){do{var r={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};a===null?i=a=r:a=a.next=r,e=e.next}while(e!==null);a===null?i=a=t:a=a.next=t}else i=a=t;e={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:n.shared,callbacks:n.callbacks},c.updateQueue=e;return}c=e.lastBaseUpdate,c===null?e.firstBaseUpdate=t:c.next=t,e.lastBaseUpdate=t}var E9=!1;function k8(){if(E9){var c=le;if(c!==null)throw c}}function W8(c,t,e,n){E9=!1;var i=c.updateQueue;rt=!1;var a=i.firstBaseUpdate,r=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var l=s,o=l.next;l.next=null,r===null?a=o:r.next=o,r=l;var u=c.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==r&&(s===null?u.firstBaseUpdate=o:s.next=o,u.lastBaseUpdate=l))}if(a!==null){var d=i.baseState;r=0,u=o=l=null,s=a;do{var h=s.lane&-536870913,f=h!==s.lane;if(f?(n2&h)===h:(n&h)===h){h!==0&&h===ge&&(E9=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});t:{var m=c,L=s;h=t;var v=e;switch(L.tag){case 1:if(m=L.payload,typeof m=="function"){d=m.call(v,d,h);break t}d=m;break t;case 3:m.flags=m.flags&-65537|128;case 0:if(m=L.payload,h=typeof m=="function"?m.call(v,d,h):m,h==null)break t;d=T2({},d,h);break t;case 2:rt=!0}}h=s.callback,h!==null&&(c.flags|=64,f&&(c.flags|=8192),f=i.callbacks,f===null?i.callbacks=[h]:f.push(h))}else f={lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(o=u=f,l=d):u=u.next=f,r|=h;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;f=s,s=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);u===null&&(l=d),i.baseState=l,i.firstBaseUpdate=o,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),At|=r,c.lanes=r,c.memoizedState=d}}function hd(c,t){if(typeof c!="function")throw Error($(191,c));c.call(t)}function dd(c,t){var e=c.callbacks;if(e!==null)for(c.callbacks=null,c=0;c<e.length;c++)hd(e[c],t)}var me=Q4(null),Lc=Q4(0);function Lu(c,t){c=U0,_2(Lc,c),_2(me,t),U0=c|t.baseLanes}function B9(){_2(Lc,U0),_2(me,me.current)}function _r(){U0=Lc.current,r3(me),r3(Lc)}var i4=Q4(null),L4=null;function lt(c){var t=c.alternate;_2(V2,V2.current&1),_2(i4,c),L4===null&&(t===null||me.current!==null||t.memoizedState!==null)&&(L4=c)}function F9(c){_2(V2,V2.current),_2(i4,c),L4===null&&(L4=c)}function fd(c){c.tag===22?(_2(V2,V2.current),_2(i4,c),L4===null&&(L4=c)):ot(c)}function ot(){_2(V2,V2.current),_2(i4,i4.current)}function J3(c){r3(i4),L4===c&&(L4=null),r3(V2)}var V2=Q4(0);function Cc(c){for(var t=c;t!==null;){if(t.tag===13){var e=t.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||j9(e)||Q9(e)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===c)break;for(;t.sibling===null;){if(t.return===null||t.return===c)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var R0=0,k1=null,v2=null,W2=null,_c=!1,ue=!1,s6=!1,yc=0,i5=0,he=null,kx=0;function P2(){throw Error($(321))}function yr(c,t){if(t===null)return!1;for(var e=0;e<t.length&&e<c.length;e++)if(!n4(c[e],t[e]))return!1;return!0}function Sr(c,t,e,n,i,a){return R0=a,k1=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,U1.H=c===null||c.memoizedState===null?Wd:Ur,s6=!1,a=e(n,i),s6=!1,ue&&(a=gd(t,e,n,i)),pd(c),a}function pd(c){U1.H=a5;var t=v2!==null&&v2.next!==null;if(R0=0,W2=v2=k1=null,_c=!1,i5=0,he=null,t)throw Error($(300));c===null||Z2||(c=c.dependencies,c!==null&&Mc(c)&&(Z2=!0))}function gd(c,t,e,n){k1=c;var i=0;do{if(ue&&(he=null),i5=0,ue=!1,25<=i)throw Error($(301));if(i+=1,W2=v2=null,c.updateQueue!=null){var a=c.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}U1.H=Xd,a=t(e,n)}while(ue);return a}function Wx(){var c=U1.H,t=c.useState()[0];return t=typeof t.then=="function"?x5(t):t,c=c.useState()[0],(v2!==null?v2.memoizedState:null)!==c&&(k1.flags|=1024),t}function wr(){var c=yc!==0;return yc=0,c}function br(c,t,e){t.updateQueue=c.updateQueue,t.flags&=-2053,c.lanes&=~e}function Ar(c){if(_c){for(c=c.memoizedState;c!==null;){var t=c.queue;t!==null&&(t.pending=null),c=c.next}_c=!1}R0=0,W2=v2=k1=null,ue=!1,i5=yc=0,he=null}function T3(){var c={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return W2===null?k1.memoizedState=W2=c:W2=W2.next=c,W2}function G2(){if(v2===null){var c=k1.alternate;c=c!==null?c.memoizedState:null}else c=v2.next;var t=W2===null?k1.memoizedState:W2.next;if(t!==null)W2=t,v2=c;else{if(c===null)throw k1.alternate===null?Error($(467)):Error($(310));v2=c,c={memoizedState:v2.memoizedState,baseState:v2.baseState,baseQueue:v2.baseQueue,queue:v2.queue,next:null},W2===null?k1.memoizedState=W2=c:W2=W2.next=c}return W2}function Zc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function x5(c){var t=i5;return i5+=1,he===null&&(he=[]),c=ld(he,c,t),t=k1,(W2===null?t.memoizedState:W2.next)===null&&(t=t.alternate,U1.H=t===null||t.memoizedState===null?Wd:Ur),c}function Yc(c){if(c!==null&&typeof c=="object"){if(typeof c.then=="function")return x5(c);if(c.$$typeof===w0)return d3(c)}throw Error($(438,String(c)))}function Tr(c){var t=null,e=k1.updateQueue;if(e!==null&&(t=e.memoCache),t==null){var n=k1.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),e===null&&(e=Zc(),k1.updateQueue=e),e.memoCache=t,e=t.data[t.index],e===void 0)for(e=t.data[t.index]=Array(c),n=0;n<c;n++)e[n]=Tv;return t.index++,e}function D0(c,t){return typeof t=="function"?t(c):t}function cc(c){var t=G2();return Er(t,v2,c)}function Er(c,t,e){var n=c.queue;if(n===null)throw Error($(311));n.lastRenderedReducer=e;var i=c.baseQueue,a=n.pending;if(a!==null){if(i!==null){var r=i.next;i.next=a.next,a.next=r}t.baseQueue=i=a,n.pending=null}if(a=c.baseState,i===null)c.memoizedState=a;else{t=i.next;var s=r=null,l=null,o=t,u=!1;do{var d=o.lane&-536870913;if(d!==o.lane?(n2&d)===d:(R0&d)===d){var h=o.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),d===ge&&(u=!0);else if((R0&h)===h){o=o.next,h===ge&&(u=!0);continue}else d={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},l===null?(s=l=d,r=a):l=l.next=d,k1.lanes|=h,At|=h;d=o.action,s6&&e(a,d),a=o.hasEagerState?o.eagerState:e(a,d)}else h={lane:d,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},l===null?(s=l=h,r=a):l=l.next=h,k1.lanes|=d,At|=d;o=o.next}while(o!==null&&o!==t);if(l===null?r=a:l.next=s,!n4(a,c.memoizedState)&&(Z2=!0,u&&(e=le,e!==null)))throw e;c.memoizedState=a,c.baseState=r,c.baseQueue=l,n.lastRenderedState=a}return i===null&&(n.lanes=0),[c.memoizedState,n.dispatch]}function ka(c){var t=G2(),e=t.queue;if(e===null)throw Error($(311));e.lastRenderedReducer=c;var n=e.dispatch,i=e.pending,a=t.memoizedState;if(i!==null){e.pending=null;var r=i=i.next;do a=c(a,r.action),r=r.next;while(r!==i);n4(a,t.memoizedState)||(Z2=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),e.lastRenderedState=a}return[a,n]}function md(c,t,e){var n=k1,i=G2(),a=i2;if(a){if(e===void 0)throw Error($(407));e=e()}else e=t();var r=!n4((v2||i).memoizedState,e);if(r&&(i.memoizedState=e,Z2=!0),i=i.queue,Br(Md.bind(null,n,i,c),[c]),i.getSnapshot!==t||r||W2!==null&&W2.memoizedState.tag&1){if(n.flags|=2048,ve(9,{destroy:void 0},xd.bind(null,n,i,e,t),null),z2===null)throw Error($(349));a||(R0&127)!==0||vd(n,t,e)}return e}function vd(c,t,e){c.flags|=16384,c={getSnapshot:t,value:e},t=k1.updateQueue,t===null?(t=Zc(),k1.updateQueue=t,t.stores=[c]):(e=t.stores,e===null?t.stores=[c]:e.push(c))}function xd(c,t,e,n){t.value=e,t.getSnapshot=n,zd(t)&&Ld(c)}function Md(c,t,e){return e(function(){zd(t)&&Ld(c)})}function zd(c){var t=c.getSnapshot;c=c.value;try{var e=t();return!n4(c,e)}catch{return!0}}function Ld(c){var t=d6(c,2);t!==null&&V3(t,c,2)}function R9(c){var t=T3();if(typeof c=="function"){var e=c;if(c=e(),s6){ht(!0);try{e()}finally{ht(!1)}}}return t.memoizedState=t.baseState=c,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:D0,lastRenderedState:c},t}function Cd(c,t,e,n){return c.baseState=e,Er(c,v2,typeof n=="function"?n:D0)}function Xx(c,t,e,n,i){if(Jc(c))throw Error($(485));if(c=t.action,c!==null){var a={payload:i,action:c,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};U1.T!==null?e(!0):a.isTransition=!1,n(a),e=t.pending,e===null?(a.next=t.pending=a,_d(t,a)):(a.next=e.next,t.pending=e.next=a)}}function _d(c,t){var e=t.action,n=t.payload,i=c.state;if(t.isTransition){var a=U1.T,r={};U1.T=r;try{var s=e(i,n),l=U1.S;l!==null&&l(r,s),Cu(c,t,s)}catch(o){D9(c,t,o)}finally{a!==null&&r.types!==null&&(a.types=r.types),U1.T=a}}else try{a=e(i,n),Cu(c,t,a)}catch(o){D9(c,t,o)}}function Cu(c,t,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(n){_u(c,t,n)},function(n){return D9(c,t,n)}):_u(c,t,e)}function _u(c,t,e){t.status="fulfilled",t.value=e,yd(t),c.state=e,t=c.pending,t!==null&&(e=t.next,e===t?c.pending=null:(e=e.next,t.next=e,_d(c,e)))}function D9(c,t,e){var n=c.pending;if(c.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=e,yd(t),t=t.next;while(t!==n)}c.action=null}function yd(c){c=c.listeners;for(var t=0;t<c.length;t++)(0,c[t])()}function Sd(c,t){return t}function yu(c,t){if(i2){var e=z2.formState;if(e!==null){t:{var n=k1;if(i2){if(A2){e:{for(var i=A2,a=z4;i.nodeType!==8;){if(!a){i=null;break e}if(i=C4(i.nextSibling),i===null){i=null;break e}}a=i.data,i=a==="F!"||a==="F"?i:null}if(i){A2=C4(i.nextSibling),n=i.data==="F!";break t}}wt(n)}n=!1}n&&(t=e[0])}}return e=T3(),e.memoizedState=e.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sd,lastRenderedState:t},e.queue=n,e=Vd.bind(null,k1,n),n.dispatch=e,n=R9(!1),a=Nr.bind(null,k1,!1,n.queue),n=T3(),i={state:t,dispatch:null,action:c,pending:null},n.queue=i,e=Xx.bind(null,k1,i,a,e),i.dispatch=e,n.memoizedState=c,[t,e,!1]}function Su(c){var t=G2();return wd(t,v2,c)}function wd(c,t,e){if(t=Er(c,t,Sd)[0],c=cc(D0)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=x5(t)}catch(r){throw r===we?qc:r}else n=t;t=G2();var i=t.queue,a=i.dispatch;return e!==t.memoizedState&&(k1.flags|=2048,ve(9,{destroy:void 0},qx.bind(null,i,e),null)),[n,a,c]}function qx(c,t){c.action=t}function wu(c){var t=G2(),e=v2;if(e!==null)return wd(t,e,c);G2(),t=t.memoizedState,e=G2();var n=e.queue.dispatch;return e.memoizedState=c,[t,n,!1]}function ve(c,t,e,n){return c={tag:c,create:e,deps:n,inst:t,next:null},t=k1.updateQueue,t===null&&(t=Zc(),k1.updateQueue=t),e=t.lastEffect,e===null?t.lastEffect=c.next=c:(n=e.next,e.next=c,c.next=n,t.lastEffect=c),c}function bd(){return G2().memoizedState}function nc(c,t,e,n){var i=T3();k1.flags|=c,i.memoizedState=ve(1|t,{destroy:void 0},e,n===void 0?null:n)}function Kc(c,t,e,n){var i=G2();n=n===void 0?null:n;var a=i.memoizedState.inst;v2!==null&&n!==null&&yr(n,v2.memoizedState.deps)?i.memoizedState=ve(t,a,e,n):(k1.flags|=c,i.memoizedState=ve(1|t,a,e,n))}function bu(c,t){nc(8390656,8,c,t)}function Br(c,t){Kc(2048,8,c,t)}function Zx(c){k1.flags|=4;var t=k1.updateQueue;if(t===null)t=Zc(),k1.updateQueue=t,t.events=[c];else{var e=t.events;e===null?t.events=[c]:e.push(c)}}function Ad(c){var t=G2().memoizedState;return Zx({ref:t,nextImpl:c}),function(){if((u2&2)!==0)throw Error($(440));return t.impl.apply(void 0,arguments)}}function Td(c,t){return Kc(4,2,c,t)}function Ed(c,t){return Kc(4,4,c,t)}function Bd(c,t){if(typeof t=="function"){c=c();var e=t(c);return function(){typeof e=="function"?e():t(null)}}if(t!=null)return c=c(),t.current=c,function(){t.current=null}}function Fd(c,t,e){e=e!=null?e.concat([c]):null,Kc(4,4,Bd.bind(null,t,c),e)}function Fr(){}function Rd(c,t){var e=G2();t=t===void 0?null:t;var n=e.memoizedState;return t!==null&&yr(t,n[1])?n[0]:(e.memoizedState=[c,t],c)}function Dd(c,t){var e=G2();t=t===void 0?null:t;var n=e.memoizedState;if(t!==null&&yr(t,n[1]))return n[0];if(n=c(),s6){ht(!0);try{c()}finally{ht(!1)}}return e.memoizedState=[n,t],n}function Rr(c,t,e){return e===void 0||(R0&1073741824)!==0&&(n2&261930)===0?c.memoizedState=t:(c.memoizedState=e,c=_f(),k1.lanes|=c,At|=c,e)}function Nd(c,t,e,n){return n4(e,t)?e:me.current!==null?(c=Rr(c,e,n),n4(c,t)||(Z2=!0),c):(R0&42)===0||(R0&1073741824)!==0&&(n2&261930)===0?(Z2=!0,c.memoizedState=e):(c=_f(),k1.lanes|=c,At|=c,t)}function Ud(c,t,e,n,i){var a=h2.p;h2.p=a!==0&&8>a?a:8;var r=U1.T,s={};U1.T=s,Nr(c,!1,t,e);try{var l=i(),o=U1.S;if(o!==null&&o(s,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=Gx(l,n);X8(c,t,u,c4(c))}else X8(c,t,n,c4(c))}catch(d){X8(c,t,{then:function(){},status:"rejected",reason:d},c4())}finally{h2.p=a,r!==null&&s.types!==null&&(r.types=s.types),U1.T=r}}function Yx(){}function N9(c,t,e,n){if(c.tag!==5)throw Error($(476));var i=Id(c).queue;Ud(c,i,t,$t,e===null?Yx:function(){return Pd(c),e(n)})}function Id(c){var t=c.memoizedState;if(t!==null)return t;t={memoizedState:$t,baseState:$t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:D0,lastRenderedState:$t},next:null};var e={};return t.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:D0,lastRenderedState:e},next:null},c.memoizedState=t,c=c.alternate,c!==null&&(c.memoizedState=t),t}function Pd(c){var t=Id(c);t.next===null&&(t=c.alternate.memoizedState),X8(c,t.next.queue,{},c4())}function Dr(){return d3(l5)}function Od(){return G2().memoizedState}function Hd(){return G2().memoizedState}function Kx(c){for(var t=c.return;t!==null;){switch(t.tag){case 24:case 3:var e=c4();c=xt(e);var n=Mt(t,c,e);n!==null&&(V3(n,t,e),G8(n,t,e)),t={cache:Mr()},c.payload=t;return}t=t.return}}function Jx(c,t,e){var n=c4();e={lane:n,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},Jc(c)?Gd(t,e):(e=gr(c,t,e,n),e!==null&&(V3(e,c,n),kd(e,t,n)))}function Vd(c,t,e){var n=c4();X8(c,t,e,n)}function X8(c,t,e,n){var i={lane:n,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(Jc(c))Gd(t,i);else{var a=c.alternate;if(c.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,s=a(r,e);if(i.hasEagerState=!0,i.eagerState=s,n4(s,r))return Xc(c,t,i,0),z2===null&&Wc(),!1}catch{}if(e=gr(c,t,i,n),e!==null)return V3(e,c,n),kd(e,t,n),!0}return!1}function Nr(c,t,e,n){if(n={lane:2,revertLane:Wr(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Jc(c)){if(t)throw Error($(479))}else t=gr(c,e,n,2),t!==null&&V3(t,c,2)}function Jc(c){var t=c.alternate;return c===k1||t!==null&&t===k1}function Gd(c,t){ue=_c=!0;var e=c.pending;e===null?t.next=t:(t.next=e.next,e.next=t),c.pending=t}function kd(c,t,e){if((e&4194048)!==0){var n=t.lanes;n&=c.pendingLanes,e|=n,t.lanes=e,Ah(c,e)}}var a5={readContext:d3,use:Yc,useCallback:P2,useContext:P2,useEffect:P2,useImperativeHandle:P2,useLayoutEffect:P2,useInsertionEffect:P2,useMemo:P2,useReducer:P2,useRef:P2,useState:P2,useDebugValue:P2,useDeferredValue:P2,useTransition:P2,useSyncExternalStore:P2,useId:P2,useHostTransitionStatus:P2,useFormState:P2,useActionState:P2,useOptimistic:P2,useMemoCache:P2,useCacheRefresh:P2};a5.useEffectEvent=P2;var Wd={readContext:d3,use:Yc,useCallback:function(c,t){return T3().memoizedState=[c,t===void 0?null:t],c},useContext:d3,useEffect:bu,useImperativeHandle:function(c,t,e){e=e!=null?e.concat([c]):null,nc(4194308,4,Bd.bind(null,t,c),e)},useLayoutEffect:function(c,t){return nc(4194308,4,c,t)},useInsertionEffect:function(c,t){nc(4,2,c,t)},useMemo:function(c,t){var e=T3();t=t===void 0?null:t;var n=c();if(s6){ht(!0);try{c()}finally{ht(!1)}}return e.memoizedState=[n,t],n},useReducer:function(c,t,e){var n=T3();if(e!==void 0){var i=e(t);if(s6){ht(!0);try{e(t)}finally{ht(!1)}}}else i=t;return n.memoizedState=n.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:c,lastRenderedState:i},n.queue=c,c=c.dispatch=Jx.bind(null,k1,c),[n.memoizedState,c]},useRef:function(c){var t=T3();return c={current:c},t.memoizedState=c},useState:function(c){c=R9(c);var t=c.queue,e=Vd.bind(null,k1,t);return t.dispatch=e,[c.memoizedState,e]},useDebugValue:Fr,useDeferredValue:function(c,t){var e=T3();return Rr(e,c,t)},useTransition:function(){var c=R9(!1);return c=Ud.bind(null,k1,c.queue,!0,!1),T3().memoizedState=c,[!1,c]},useSyncExternalStore:function(c,t,e){var n=k1,i=T3();if(i2){if(e===void 0)throw Error($(407));e=e()}else{if(e=t(),z2===null)throw Error($(349));(n2&127)!==0||vd(n,t,e)}i.memoizedState=e;var a={value:e,getSnapshot:t};return i.queue=a,bu(Md.bind(null,n,a,c),[c]),n.flags|=2048,ve(9,{destroy:void 0},xd.bind(null,n,a,e,t),null),e},useId:function(){var c=T3(),t=z2.identifierPrefix;if(i2){var e=K4,n=Y4;e=(n&~(1<<32-e4(n)-1)).toString(32)+e,t="_"+t+"R_"+e,e=yc++,0<e&&(t+="H"+e.toString(32)),t+="_"}else e=kx++,t="_"+t+"r_"+e.toString(32)+"_";return c.memoizedState=t},useHostTransitionStatus:Dr,useFormState:yu,useActionState:yu,useOptimistic:function(c){var t=T3();t.memoizedState=t.baseState=c;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=e,t=Nr.bind(null,k1,!0,e),e.dispatch=t,[c,t]},useMemoCache:Tr,useCacheRefresh:function(){return T3().memoizedState=Kx.bind(null,k1)},useEffectEvent:function(c){var t=T3(),e={impl:c};return t.memoizedState=e,function(){if((u2&2)!==0)throw Error($(440));return e.impl.apply(void 0,arguments)}}},Ur={readContext:d3,use:Yc,useCallback:Rd,useContext:d3,useEffect:Br,useImperativeHandle:Fd,useInsertionEffect:Td,useLayoutEffect:Ed,useMemo:Dd,useReducer:cc,useRef:bd,useState:function(){return cc(D0)},useDebugValue:Fr,useDeferredValue:function(c,t){var e=G2();return Nd(e,v2.memoizedState,c,t)},useTransition:function(){var c=cc(D0)[0],t=G2().memoizedState;return[typeof c=="boolean"?c:x5(c),t]},useSyncExternalStore:md,useId:Od,useHostTransitionStatus:Dr,useFormState:Su,useActionState:Su,useOptimistic:function(c,t){var e=G2();return Cd(e,v2,c,t)},useMemoCache:Tr,useCacheRefresh:Hd};Ur.useEffectEvent=Ad;var Xd={readContext:d3,use:Yc,useCallback:Rd,useContext:d3,useEffect:Br,useImperativeHandle:Fd,useInsertionEffect:Td,useLayoutEffect:Ed,useMemo:Dd,useReducer:ka,useRef:bd,useState:function(){return ka(D0)},useDebugValue:Fr,useDeferredValue:function(c,t){var e=G2();return v2===null?Rr(e,c,t):Nd(e,v2.memoizedState,c,t)},useTransition:function(){var c=ka(D0)[0],t=G2().memoizedState;return[typeof c=="boolean"?c:x5(c),t]},useSyncExternalStore:md,useId:Od,useHostTransitionStatus:Dr,useFormState:wu,useActionState:wu,useOptimistic:function(c,t){var e=G2();return v2!==null?Cd(e,v2,c,t):(e.baseState=c,[c,e.queue.dispatch])},useMemoCache:Tr,useCacheRefresh:Hd};Xd.useEffectEvent=Ad;function Wa(c,t,e,n){t=c.memoizedState,e=e(n,t),e=e==null?t:T2({},t,e),c.memoizedState=e,c.lanes===0&&(c.updateQueue.baseState=e)}var U9={enqueueSetState:function(c,t,e){c=c._reactInternals;var n=c4(),i=xt(n);i.payload=t,e!=null&&(i.callback=e),t=Mt(c,i,n),t!==null&&(V3(t,c,n),G8(t,c,n))},enqueueReplaceState:function(c,t,e){c=c._reactInternals;var n=c4(),i=xt(n);i.tag=1,i.payload=t,e!=null&&(i.callback=e),t=Mt(c,i,n),t!==null&&(V3(t,c,n),G8(t,c,n))},enqueueForceUpdate:function(c,t){c=c._reactInternals;var e=c4(),n=xt(e);n.tag=2,t!=null&&(n.callback=t),t=Mt(c,n,e),t!==null&&(V3(t,c,e),G8(t,c,e))}};function Au(c,t,e,n,i,a,r){return c=c.stateNode,typeof c.shouldComponentUpdate=="function"?c.shouldComponentUpdate(n,a,r):t.prototype&&t.prototype.isPureReactComponent?!t5(e,n)||!t5(i,a):!0}function Tu(c,t,e,n){c=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(e,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(e,n),t.state!==c&&U9.enqueueReplaceState(t,t.state,null)}function l6(c,t){var e=t;if("ref"in t){e={};for(var n in t)n!=="ref"&&(e[n]=t[n])}if(c=c.defaultProps){e===t&&(e=T2({},e));for(var i in c)e[i]===void 0&&(e[i]=c[i])}return e}function qd(c){mc(c)}function Zd(c){console.error(c)}function Yd(c){mc(c)}function Sc(c,t){try{var e=c.onUncaughtError;e(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Eu(c,t,e){try{var n=c.onCaughtError;n(e.value,{componentStack:e.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function I9(c,t,e){return e=xt(e),e.tag=3,e.payload={element:null},e.callback=function(){Sc(c,t)},e}function Kd(c){return c=xt(c),c.tag=3,c}function Jd(c,t,e,n){var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var a=n.value;c.payload=function(){return i(a)},c.callback=function(){Eu(t,e,n)}}var r=e.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(c.callback=function(){Eu(t,e,n),typeof i!="function"&&(zt===null?zt=new Set([this]):zt.add(this));var s=n.stack;this.componentDidCatch(n.value,{componentStack:s!==null?s:""})})}function jx(c,t,e,n,i){if(e.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=e.alternate,t!==null&&Se(t,e,i,!0),e=i4.current,e!==null){switch(e.tag){case 31:case 13:return L4===null?Ec():e.alternate===null&&O2===0&&(O2=3),e.flags&=-257,e.flags|=65536,e.lanes=i,n===zc?e.flags|=16384:(t=e.updateQueue,t===null?e.updateQueue=new Set([n]):t.add(n),e9(c,n,i)),!1;case 22:return e.flags|=65536,n===zc?e.flags|=16384:(t=e.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},e.updateQueue=t):(e=t.retryQueue,e===null?t.retryQueue=new Set([n]):e.add(n)),e9(c,n,i)),!1}throw Error($(435,e.tag))}return e9(c,n,i),Ec(),!1}if(i2)return t=i4.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==y9&&(c=Error($(422),{cause:n}),c5(M4(c,e)))):(n!==y9&&(t=Error($(423),{cause:n}),c5(M4(t,e))),c=c.current.alternate,c.flags|=65536,i&=-i,c.lanes|=i,n=M4(n,e),i=I9(c.stateNode,n,i),Ga(c,i),O2!==4&&(O2=2)),!1;var a=Error($(520),{cause:n});if(a=M4(a,e),Y8===null?Y8=[a]:Y8.push(a),O2!==4&&(O2=2),t===null)return!0;n=M4(n,e),e=t;do{switch(e.tag){case 3:return e.flags|=65536,c=i&-i,e.lanes|=c,c=I9(e.stateNode,n,c),Ga(e,c),!1;case 1:if(t=e.type,a=e.stateNode,(e.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(zt===null||!zt.has(a))))return e.flags|=65536,i&=-i,e.lanes|=i,i=Kd(i),Jd(i,c,e,n),Ga(e,i),!1}e=e.return}while(e!==null);return!1}var Ir=Error($(461)),Z2=!1;function o3(c,t,e,n){t.child=c===null?ud(t,null,e,n):r6(t,c.child,e,n)}function Bu(c,t,e,n,i){e=e.render;var a=t.ref;if("ref"in n){var r={};for(var s in n)s!=="ref"&&(r[s]=n[s])}else r=n;return a6(t),n=Sr(c,t,e,r,a,i),s=wr(),c!==null&&!Z2?(br(c,t,i),N0(c,t,i)):(i2&&s&&vr(t),t.flags|=1,o3(c,t,n,i),t.child)}function Fu(c,t,e,n,i){if(c===null){var a=e.type;return typeof a=="function"&&!mr(a)&&a.defaultProps===void 0&&e.compare===null?(t.tag=15,t.type=a,jd(c,t,a,n,i)):(c=tc(e.type,null,n,t,t.mode,i),c.ref=t.ref,c.return=t,t.child=c)}if(a=c.child,!Pr(c,i)){var r=a.memoizedProps;if(e=e.compare,e=e!==null?e:t5,e(r,n)&&c.ref===t.ref)return N0(c,t,i)}return t.flags|=1,c=T0(a,n),c.ref=t.ref,c.return=t,t.child=c}function jd(c,t,e,n,i){if(c!==null){var a=c.memoizedProps;if(t5(a,n)&&c.ref===t.ref)if(Z2=!1,t.pendingProps=n=a,Pr(c,i))(c.flags&131072)!==0&&(Z2=!0);else return t.lanes=c.lanes,N0(c,t,i)}return P9(c,t,e,n,i)}function Qd(c,t,e,n){var i=n.children,a=c!==null?c.memoizedState:null;if(c===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|e:e,c!==null){for(n=t.child=c.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~a}else n=0,t.child=null;return Ru(c,t,a,e,n)}if((e&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},c!==null&&ec(t,a!==null?a.cachePool:null),a!==null?Lu(t,a):B9(),fd(t);else return n=t.lanes=536870912,Ru(c,t,a!==null?a.baseLanes|e:e,e,n)}else a!==null?(ec(t,a.cachePool),Lu(t,a),ot(t),t.memoizedState=null):(c!==null&&ec(t,null),B9(),ot(t));return o3(c,t,i,e),t.child}function U8(c,t){return c!==null&&c.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Ru(c,t,e,n,i){var a=zr();return a=a===null?null:{parent:q2._currentValue,pool:a},t.memoizedState={baseLanes:e,cachePool:a},c!==null&&ec(t,null),B9(),fd(t),c!==null&&Se(c,t,n,!0),t.childLanes=i,null}function ic(c,t){return t=wc({mode:t.mode,children:t.children},c.mode),t.ref=c.ref,c.child=t,t.return=c,t}function Du(c,t,e){return r6(t,c.child,null,e),c=ic(t,t.pendingProps),c.flags|=2,J3(t),t.memoizedState=null,c}function Qx(c,t,e){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,c===null){if(i2){if(n.mode==="hidden")return c=ic(t,n),t.lanes=536870912,U8(null,c);if(F9(t),(c=A2)?(c=Xf(c,z4),c=c!==null&&c.data==="&"?c:null,c!==null&&(t.memoizedState={dehydrated:c,treeContext:St!==null?{id:Y4,overflow:K4}:null,retryLane:536870912,hydrationErrors:null},e=nd(c),e.return=t,t.child=e,h3=t,A2=null)):c=null,c===null)throw wt(t);return t.lanes=536870912,null}return ic(t,n)}var a=c.memoizedState;if(a!==null){var r=a.dehydrated;if(F9(t),i)if(t.flags&256)t.flags&=-257,t=Du(c,t,e);else if(t.memoizedState!==null)t.child=c.child,t.flags|=128,t=null;else throw Error($(558));else if(Z2||Se(c,t,e,!1),i=(e&c.childLanes)!==0,Z2||i){if(n=z2,n!==null&&(r=Th(n,e),r!==0&&r!==a.retryLane))throw a.retryLane=r,d6(c,r),V3(n,c,r),Ir;Ec(),t=Du(c,t,e)}else c=a.treeContext,A2=C4(r.nextSibling),h3=t,i2=!0,vt=null,z4=!1,c!==null&&ad(t,c),t=ic(t,n),t.flags|=4096;return t}return c=T0(c.child,{mode:n.mode,children:n.children}),c.ref=t.ref,t.child=c,c.return=t,c}function ac(c,t){var e=t.ref;if(e===null)c!==null&&c.ref!==null&&(t.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error($(284));(c===null||c.ref!==e)&&(t.flags|=4194816)}}function P9(c,t,e,n,i){return a6(t),e=Sr(c,t,e,n,void 0,i),n=wr(),c!==null&&!Z2?(br(c,t,i),N0(c,t,i)):(i2&&n&&vr(t),t.flags|=1,o3(c,t,e,i),t.child)}function Nu(c,t,e,n,i,a){return a6(t),t.updateQueue=null,e=gd(t,n,e,i),pd(c),n=wr(),c!==null&&!Z2?(br(c,t,a),N0(c,t,a)):(i2&&n&&vr(t),t.flags|=1,o3(c,t,e,a),t.child)}function Uu(c,t,e,n,i){if(a6(t),t.stateNode===null){var a=ee,r=e.contextType;typeof r=="object"&&r!==null&&(a=d3(r)),a=new e(n,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=U9,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=n,a.state=t.memoizedState,a.refs={},Cr(t),r=e.contextType,a.context=typeof r=="object"&&r!==null?d3(r):ee,a.state=t.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(Wa(t,e,r,n),a.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&U9.enqueueReplaceState(a,a.state,null),W8(t,n,a,i),k8(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(c===null){a=t.stateNode;var s=t.memoizedProps,l=l6(e,s);a.props=l;var o=a.context,u=e.contextType;r=ee,typeof u=="object"&&u!==null&&(r=d3(u));var d=e.getDerivedStateFromProps;u=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s||o!==r)&&Tu(t,a,n,r),rt=!1;var h=t.memoizedState;a.state=h,W8(t,n,a,i),k8(),o=t.memoizedState,s||h!==o||rt?(typeof d=="function"&&(Wa(t,e,d,n),o=t.memoizedState),(l=rt||Au(t,e,l,n,h,o,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=o),a.props=n,a.state=o,a.context=r,n=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{a=t.stateNode,T9(c,t),r=t.memoizedProps,u=l6(e,r),a.props=u,d=t.pendingProps,h=a.context,o=e.contextType,l=ee,typeof o=="object"&&o!==null&&(l=d3(o)),s=e.getDerivedStateFromProps,(o=typeof s=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||h!==l)&&Tu(t,a,n,l),rt=!1,h=t.memoizedState,a.state=h,W8(t,n,a,i),k8();var f=t.memoizedState;r!==d||h!==f||rt||c!==null&&c.dependencies!==null&&Mc(c.dependencies)?(typeof s=="function"&&(Wa(t,e,s,n),f=t.memoizedState),(u=rt||Au(t,e,u,n,h,f,l)||c!==null&&c.dependencies!==null&&Mc(c.dependencies))?(o||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(n,f,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(n,f,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===c.memoizedProps&&h===c.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===c.memoizedProps&&h===c.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=f),a.props=n,a.state=f,a.context=l,n=u):(typeof a.componentDidUpdate!="function"||r===c.memoizedProps&&h===c.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===c.memoizedProps&&h===c.memoizedState||(t.flags|=1024),n=!1)}return a=n,ac(c,t),n=(t.flags&128)!==0,a||n?(a=t.stateNode,e=n&&typeof e.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,c!==null&&n?(t.child=r6(t,c.child,null,i),t.child=r6(t,null,e,i)):o3(c,t,e,i),t.memoizedState=a.state,c=t.child):c=N0(c,t,i),c}function Iu(c,t,e,n){return i6(),t.flags|=256,o3(c,t,e,n),t.child}var Xa={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qa(c){return{baseLanes:c,cachePool:sd()}}function Za(c,t,e){return c=c!==null?c.childLanes&~e:0,t&&(c|=Q3),c}function $d(c,t,e){var n=t.pendingProps,i=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=c!==null&&c.memoizedState===null?!1:(V2.current&2)!==0),r&&(i=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,c===null){if(i2){if(i?lt(t):ot(t),(c=A2)?(c=Xf(c,z4),c=c!==null&&c.data!=="&"?c:null,c!==null&&(t.memoizedState={dehydrated:c,treeContext:St!==null?{id:Y4,overflow:K4}:null,retryLane:536870912,hydrationErrors:null},e=nd(c),e.return=t,t.child=e,h3=t,A2=null)):c=null,c===null)throw wt(t);return Q9(c)?t.lanes=32:t.lanes=536870912,null}var s=n.children;return n=n.fallback,i?(ot(t),i=t.mode,s=wc({mode:"hidden",children:s},i),n=t6(n,i,e,null),s.return=t,n.return=t,s.sibling=n,t.child=s,n=t.child,n.memoizedState=qa(e),n.childLanes=Za(c,r,e),t.memoizedState=Xa,U8(null,n)):(lt(t),O9(t,s))}var l=c.memoizedState;if(l!==null&&(s=l.dehydrated,s!==null)){if(a)t.flags&256?(lt(t),t.flags&=-257,t=Ya(c,t,e)):t.memoizedState!==null?(ot(t),t.child=c.child,t.flags|=128,t=null):(ot(t),s=n.fallback,i=t.mode,n=wc({mode:"visible",children:n.children},i),s=t6(s,i,e,null),s.flags|=2,n.return=t,s.return=t,n.sibling=s,t.child=n,r6(t,c.child,null,e),n=t.child,n.memoizedState=qa(e),n.childLanes=Za(c,r,e),t.memoizedState=Xa,t=U8(null,n));else if(lt(t),Q9(s)){if(r=s.nextSibling&&s.nextSibling.dataset,r)var o=r.dgst;r=o,n=Error($(419)),n.stack="",n.digest=r,c5({value:n,source:null,stack:null}),t=Ya(c,t,e)}else if(Z2||Se(c,t,e,!1),r=(e&c.childLanes)!==0,Z2||r){if(r=z2,r!==null&&(n=Th(r,e),n!==0&&n!==l.retryLane))throw l.retryLane=n,d6(c,n),V3(r,c,n),Ir;j9(s)||Ec(),t=Ya(c,t,e)}else j9(s)?(t.flags|=192,t.child=c.child,t=null):(c=l.treeContext,A2=C4(s.nextSibling),h3=t,i2=!0,vt=null,z4=!1,c!==null&&ad(t,c),t=O9(t,n.children),t.flags|=4096);return t}return i?(ot(t),s=n.fallback,i=t.mode,l=c.child,o=l.sibling,n=T0(l,{mode:"hidden",children:n.children}),n.subtreeFlags=l.subtreeFlags&65011712,o!==null?s=T0(o,s):(s=t6(s,i,e,null),s.flags|=2),s.return=t,n.return=t,n.sibling=s,t.child=n,U8(null,n),n=t.child,s=c.child.memoizedState,s===null?s=qa(e):(i=s.cachePool,i!==null?(l=q2._currentValue,i=i.parent!==l?{parent:l,pool:l}:i):i=sd(),s={baseLanes:s.baseLanes|e,cachePool:i}),n.memoizedState=s,n.childLanes=Za(c,r,e),t.memoizedState=Xa,U8(c.child,n)):(lt(t),e=c.child,c=e.sibling,e=T0(e,{mode:"visible",children:n.children}),e.return=t,e.sibling=null,c!==null&&(r=t.deletions,r===null?(t.deletions=[c],t.flags|=16):r.push(c)),t.child=e,t.memoizedState=null,e)}function O9(c,t){return t=wc({mode:"visible",children:t},c.mode),t.return=c,c.child=t}function wc(c,t){return c=j3(22,c,null,t),c.lanes=0,c}function Ya(c,t,e){return r6(t,c.child,null,e),c=O9(t,t.pendingProps.children),c.flags|=2,t.memoizedState=null,c}function Pu(c,t,e){c.lanes|=t;var n=c.alternate;n!==null&&(n.lanes|=t),w9(c.return,t,e)}function Ka(c,t,e,n,i,a){var r=c.memoizedState;r===null?c.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:e,tailMode:i,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=e,r.tailMode=i,r.treeForkCount=a)}function tf(c,t,e){var n=t.pendingProps,i=n.revealOrder,a=n.tail;n=n.children;var r=V2.current,s=(r&2)!==0;if(s?(r=r&1|2,t.flags|=128):r&=1,_2(V2,r),o3(c,t,n,e),n=i2?e5:0,!s&&c!==null&&(c.flags&128)!==0)t:for(c=t.child;c!==null;){if(c.tag===13)c.memoizedState!==null&&Pu(c,e,t);else if(c.tag===19)Pu(c,e,t);else if(c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break t;for(;c.sibling===null;){if(c.return===null||c.return===t)break t;c=c.return}c.sibling.return=c.return,c=c.sibling}switch(i){case"forwards":for(e=t.child,i=null;e!==null;)c=e.alternate,c!==null&&Cc(c)===null&&(i=e),e=e.sibling;e=i,e===null?(i=t.child,t.child=null):(i=e.sibling,e.sibling=null),Ka(t,!1,i,e,a,n);break;case"backwards":case"unstable_legacy-backwards":for(e=null,i=t.child,t.child=null;i!==null;){if(c=i.alternate,c!==null&&Cc(c)===null){t.child=i;break}c=i.sibling,i.sibling=e,e=i,i=c}Ka(t,!0,e,null,a,n);break;case"together":Ka(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function N0(c,t,e){if(c!==null&&(t.dependencies=c.dependencies),At|=t.lanes,(e&t.childLanes)===0)if(c!==null){if(Se(c,t,e,!1),(e&t.childLanes)===0)return null}else return null;if(c!==null&&t.child!==c.child)throw Error($(153));if(t.child!==null){for(c=t.child,e=T0(c,c.pendingProps),t.child=e,e.return=t;c.sibling!==null;)c=c.sibling,e=e.sibling=T0(c,c.pendingProps),e.return=t;e.sibling=null}return t.child}function Pr(c,t){return(c.lanes&t)!==0?!0:(c=c.dependencies,!!(c!==null&&Mc(c)))}function $x(c,t,e){switch(t.tag){case 3:dc(t,t.stateNode.containerInfo),st(t,q2,c.memoizedState.cache),i6();break;case 27:case 5:f9(t);break;case 4:dc(t,t.stateNode.containerInfo);break;case 10:st(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,F9(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(lt(t),t.flags|=128,null):(e&t.child.childLanes)!==0?$d(c,t,e):(lt(t),c=N0(c,t,e),c!==null?c.sibling:null);lt(t);break;case 19:var i=(c.flags&128)!==0;if(n=(e&t.childLanes)!==0,n||(Se(c,t,e,!1),n=(e&t.childLanes)!==0),i){if(n)return tf(c,t,e);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),_2(V2,V2.current),n)break;return null;case 22:return t.lanes=0,Qd(c,t,e,t.pendingProps);case 24:st(t,q2,c.memoizedState.cache)}return N0(c,t,e)}function ef(c,t,e){if(c!==null)if(c.memoizedProps!==t.pendingProps)Z2=!0;else{if(!Pr(c,e)&&(t.flags&128)===0)return Z2=!1,$x(c,t,e);Z2=(c.flags&131072)!==0}else Z2=!1,i2&&(t.flags&1048576)!==0&&id(t,e5,t.index);switch(t.lanes=0,t.tag){case 16:t:{var n=t.pendingProps;if(c=jt(t.elementType),t.type=c,typeof c=="function")mr(c)?(n=l6(c,n),t.tag=1,t=Uu(null,t,c,n,e)):(t.tag=0,t=P9(null,t,c,n,e));else{if(c!=null){var i=c.$$typeof;if(i===cr){t.tag=11,t=Bu(null,t,c,n,e);break t}else if(i===nr){t.tag=14,t=Fu(null,t,c,n,e);break t}}throw t=h9(c)||c,Error($(306,t,""))}}return t;case 0:return P9(c,t,t.type,t.pendingProps,e);case 1:return n=t.type,i=l6(n,t.pendingProps),Uu(c,t,n,i,e);case 3:t:{if(dc(t,t.stateNode.containerInfo),c===null)throw Error($(387));n=t.pendingProps;var a=t.memoizedState;i=a.element,T9(c,t),W8(t,n,null,e);var r=t.memoizedState;if(n=r.cache,st(t,q2,n),n!==a.cache&&b9(t,[q2],e,!0),k8(),n=r.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Iu(c,t,n,e);break t}else if(n!==i){i=M4(Error($(424)),t),c5(i),t=Iu(c,t,n,e);break t}else for(c=t.stateNode.containerInfo,c.nodeType===9?c=c.body:c=c.nodeName==="HTML"?c.ownerDocument.body:c,A2=C4(c.firstChild),h3=t,i2=!0,vt=null,z4=!0,e=ud(t,null,n,e),t.child=e;e;)e.flags=e.flags&-3|4096,e=e.sibling;else{if(i6(),n===i){t=N0(c,t,e);break t}o3(c,t,n,e)}t=t.child}return t;case 26:return ac(c,t),c===null?(e=rh(t.type,null,t.pendingProps,null))?t.memoizedState=e:i2||(e=t.type,c=t.pendingProps,n=Dc(mt.current).createElement(e),n[u3]=t,n[G3]=c,f3(n,e,c),a3(n),t.stateNode=n):t.memoizedState=rh(t.type,c.memoizedProps,t.pendingProps,c.memoizedState),null;case 27:return f9(t),c===null&&i2&&(n=t.stateNode=qf(t.type,t.pendingProps,mt.current),h3=t,z4=!0,i=A2,Et(t.type)?($9=i,A2=C4(n.firstChild)):A2=i),o3(c,t,t.pendingProps.children,e),ac(c,t),c===null&&(t.flags|=4194304),t.child;case 5:return c===null&&i2&&((i=n=A2)&&(n=bM(n,t.type,t.pendingProps,z4),n!==null?(t.stateNode=n,h3=t,A2=C4(n.firstChild),z4=!1,i=!0):i=!1),i||wt(t)),f9(t),i=t.type,a=t.pendingProps,r=c!==null?c.memoizedProps:null,n=a.children,K9(i,a)?n=null:r!==null&&K9(i,r)&&(t.flags|=32),t.memoizedState!==null&&(i=Sr(c,t,Wx,null,null,e),l5._currentValue=i),ac(c,t),o3(c,t,n,e),t.child;case 6:return c===null&&i2&&((c=e=A2)&&(e=AM(e,t.pendingProps,z4),e!==null?(t.stateNode=e,h3=t,A2=null,c=!0):c=!1),c||wt(t)),null;case 13:return $d(c,t,e);case 4:return dc(t,t.stateNode.containerInfo),n=t.pendingProps,c===null?t.child=r6(t,null,n,e):o3(c,t,n,e),t.child;case 11:return Bu(c,t,t.type,t.pendingProps,e);case 7:return o3(c,t,t.pendingProps,e),t.child;case 8:return o3(c,t,t.pendingProps.children,e),t.child;case 12:return o3(c,t,t.pendingProps.children,e),t.child;case 10:return n=t.pendingProps,st(t,t.type,n.value),o3(c,t,n.children,e),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,a6(t),i=d3(i),n=n(i),t.flags|=1,o3(c,t,n,e),t.child;case 14:return Fu(c,t,t.type,t.pendingProps,e);case 15:return jd(c,t,t.type,t.pendingProps,e);case 19:return tf(c,t,e);case 31:return Qx(c,t,e);case 22:return Qd(c,t,e,t.pendingProps);case 24:return a6(t),n=d3(q2),c===null?(i=zr(),i===null&&(i=z2,a=Mr(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=e),i=a),t.memoizedState={parent:n,cache:i},Cr(t),st(t,q2,i)):((c.lanes&e)!==0&&(T9(c,t),W8(t,null,null,e),k8()),i=c.memoizedState,a=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),st(t,q2,n)):(n=a.cache,st(t,q2,n),n!==i.cache&&b9(t,[q2],e,!0))),o3(c,t,t.pendingProps.children,e),t.child;case 29:throw t.pendingProps}throw Error($(156,t.tag))}function z0(c){c.flags|=4}function Ja(c,t,e,n,i){if((t=(c.mode&32)!==0)&&(t=!1),t){if(c.flags|=16777216,(i&335544128)===i)if(c.stateNode.complete)c.flags|=8192;else if(wf())c.flags|=8192;else throw c6=zc,Lr}else c.flags&=-16777217}function Ou(c,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)c.flags&=-16777217;else if(c.flags|=16777216,!Kf(t))if(wf())c.flags|=8192;else throw c6=zc,Lr}function k7(c,t){t!==null&&(c.flags|=4),c.flags&16384&&(t=c.tag!==22?wh():536870912,c.lanes|=t,xe|=t)}function T8(c,t){if(!i2)switch(c.tailMode){case"hidden":t=c.tail;for(var e=null;t!==null;)t.alternate!==null&&(e=t),t=t.sibling;e===null?c.tail=null:e.sibling=null;break;case"collapsed":e=c.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t||c.tail===null?c.tail=null:c.tail.sibling=null:n.sibling=null}}function b2(c){var t=c.alternate!==null&&c.alternate.child===c.child,e=0,n=0;if(t)for(var i=c.child;i!==null;)e|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=c,i=i.sibling;else for(i=c.child;i!==null;)e|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=c,i=i.sibling;return c.subtreeFlags|=n,c.childLanes=e,t}function tM(c,t,e){var n=t.pendingProps;switch(xr(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return b2(t),null;case 1:return b2(t),null;case 3:return e=t.stateNode,n=null,c!==null&&(n=c.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),E0(q2),de(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(c===null||c.child===null)&&(k6(t)?z0(t):c===null||c.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Va())),b2(t),null;case 26:var i=t.type,a=t.memoizedState;return c===null?(z0(t),a!==null?(b2(t),Ou(t,a)):(b2(t),Ja(t,i,null,n,e))):a?a!==c.memoizedState?(z0(t),b2(t),Ou(t,a)):(b2(t),t.flags&=-16777217):(c=c.memoizedProps,c!==n&&z0(t),b2(t),Ja(t,i,c,n,e)),null;case 27:if(fc(t),e=mt.current,i=t.type,c!==null&&t.stateNode!=null)c.memoizedProps!==n&&z0(t);else{if(!n){if(t.stateNode===null)throw Error($(166));return b2(t),null}c=j4.current,k6(t)?pu(t,c):(c=qf(i,n,e),t.stateNode=c,z0(t))}return b2(t),null;case 5:if(fc(t),i=t.type,c!==null&&t.stateNode!=null)c.memoizedProps!==n&&z0(t);else{if(!n){if(t.stateNode===null)throw Error($(166));return b2(t),null}if(a=j4.current,k6(t))pu(t,a);else{var r=Dc(mt.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?a.multiple=!0:n.size&&(a.size=n.size);break;default:a=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}a[u3]=t,a[G3]=n;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(f3(a,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break t;case"img":n=!0;break t;default:n=!1}n&&z0(t)}}return b2(t),Ja(t,t.type,c===null?null:c.memoizedProps,t.pendingProps,e),null;case 6:if(c&&t.stateNode!=null)c.memoizedProps!==n&&z0(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error($(166));if(c=mt.current,k6(t)){if(c=t.stateNode,e=t.memoizedProps,n=null,i=h3,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}c[u3]=t,c=!!(c.nodeValue===e||n!==null&&n.suppressHydrationWarning===!0||Gf(c.nodeValue,e)),c||wt(t,!0)}else c=Dc(c).createTextNode(n),c[u3]=t,t.stateNode=c}return b2(t),null;case 31:if(e=t.memoizedState,c===null||c.memoizedState!==null){if(n=k6(t),e!==null){if(c===null){if(!n)throw Error($(318));if(c=t.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error($(557));c[u3]=t}else i6(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;b2(t),c=!1}else e=Va(),c!==null&&c.memoizedState!==null&&(c.memoizedState.hydrationErrors=e),c=!0;if(!c)return t.flags&256?(J3(t),t):(J3(t),null);if((t.flags&128)!==0)throw Error($(558))}return b2(t),null;case 13:if(n=t.memoizedState,c===null||c.memoizedState!==null&&c.memoizedState.dehydrated!==null){if(i=k6(t),n!==null&&n.dehydrated!==null){if(c===null){if(!i)throw Error($(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error($(317));i[u3]=t}else i6(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;b2(t),i=!1}else i=Va(),c!==null&&c.memoizedState!==null&&(c.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(J3(t),t):(J3(t),null)}return J3(t),(t.flags&128)!==0?(t.lanes=e,t):(e=n!==null,c=c!==null&&c.memoizedState!==null,e&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==i&&(n.flags|=2048)),e!==c&&e&&(t.child.flags|=8192),k7(t,t.updateQueue),b2(t),null);case 4:return de(),c===null&&Xr(t.stateNode.containerInfo),b2(t),null;case 10:return E0(t.type),b2(t),null;case 19:if(r3(V2),n=t.memoizedState,n===null)return b2(t),null;if(i=(t.flags&128)!==0,a=n.rendering,a===null)if(i)T8(n,!1);else{if(O2!==0||c!==null&&(c.flags&128)!==0)for(c=t.child;c!==null;){if(a=Cc(c),a!==null){for(t.flags|=128,T8(n,!1),c=a.updateQueue,t.updateQueue=c,k7(t,c),t.subtreeFlags=0,c=e,e=t.child;e!==null;)cd(e,c),e=e.sibling;return _2(V2,V2.current&1|2),i2&&y0(t,n.treeForkCount),t.child}c=c.sibling}n.tail!==null&&$3()>Ac&&(t.flags|=128,i=!0,T8(n,!1),t.lanes=4194304)}else{if(!i)if(c=Cc(a),c!==null){if(t.flags|=128,i=!0,c=c.updateQueue,t.updateQueue=c,k7(t,c),T8(n,!0),n.tail===null&&n.tailMode==="hidden"&&!a.alternate&&!i2)return b2(t),null}else 2*$3()-n.renderingStartTime>Ac&&e!==536870912&&(t.flags|=128,i=!0,T8(n,!1),t.lanes=4194304);n.isBackwards?(a.sibling=t.child,t.child=a):(c=n.last,c!==null?c.sibling=a:t.child=a,n.last=a)}return n.tail!==null?(c=n.tail,n.rendering=c,n.tail=c.sibling,n.renderingStartTime=$3(),c.sibling=null,e=V2.current,_2(V2,i?e&1|2:e&1),i2&&y0(t,n.treeForkCount),c):(b2(t),null);case 22:case 23:return J3(t),_r(),n=t.memoizedState!==null,c!==null?c.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(e&536870912)!==0&&(t.flags&128)===0&&(b2(t),t.subtreeFlags&6&&(t.flags|=8192)):b2(t),e=t.updateQueue,e!==null&&k7(t,e.retryQueue),e=null,c!==null&&c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(e=c.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==e&&(t.flags|=2048),c!==null&&r3(e6),null;case 24:return e=null,c!==null&&(e=c.memoizedState.cache),t.memoizedState.cache!==e&&(t.flags|=2048),E0(q2),b2(t),null;case 25:return null;case 30:return null}throw Error($(156,t.tag))}function eM(c,t){switch(xr(t),t.tag){case 1:return c=t.flags,c&65536?(t.flags=c&-65537|128,t):null;case 3:return E0(q2),de(),c=t.flags,(c&65536)!==0&&(c&128)===0?(t.flags=c&-65537|128,t):null;case 26:case 27:case 5:return fc(t),null;case 31:if(t.memoizedState!==null){if(J3(t),t.alternate===null)throw Error($(340));i6()}return c=t.flags,c&65536?(t.flags=c&-65537|128,t):null;case 13:if(J3(t),c=t.memoizedState,c!==null&&c.dehydrated!==null){if(t.alternate===null)throw Error($(340));i6()}return c=t.flags,c&65536?(t.flags=c&-65537|128,t):null;case 19:return r3(V2),null;case 4:return de(),null;case 10:return E0(t.type),null;case 22:case 23:return J3(t),_r(),c!==null&&r3(e6),c=t.flags,c&65536?(t.flags=c&-65537|128,t):null;case 24:return E0(q2),null;case 25:return null;default:return null}}function cf(c,t){switch(xr(t),t.tag){case 3:E0(q2),de();break;case 26:case 27:case 5:fc(t);break;case 4:de();break;case 31:t.memoizedState!==null&&J3(t);break;case 13:J3(t);break;case 19:r3(V2);break;case 10:E0(t.type);break;case 22:case 23:J3(t),_r(),c!==null&&r3(e6);break;case 24:E0(q2)}}function M5(c,t){try{var e=t.updateQueue,n=e!==null?e.lastEffect:null;if(n!==null){var i=n.next;e=i;do{if((e.tag&c)===c){n=void 0;var a=e.create,r=e.inst;n=a(),r.destroy=n}e=e.next}while(e!==i)}}catch(s){g2(t,t.return,s)}}function bt(c,t,e){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&c)===c){var r=n.inst,s=r.destroy;if(s!==void 0){r.destroy=void 0,i=t;var l=e,o=s;try{o()}catch(u){g2(i,l,u)}}}n=n.next}while(n!==a)}}catch(u){g2(t,t.return,u)}}function nf(c){var t=c.updateQueue;if(t!==null){var e=c.stateNode;try{dd(t,e)}catch(n){g2(c,c.return,n)}}}function af(c,t,e){e.props=l6(c.type,c.memoizedProps),e.state=c.memoizedState;try{e.componentWillUnmount()}catch(n){g2(c,t,n)}}function q8(c,t){try{var e=c.ref;if(e!==null){switch(c.tag){case 26:case 27:case 5:var n=c.stateNode;break;case 30:n=c.stateNode;break;default:n=c.stateNode}typeof e=="function"?c.refCleanup=e(n):e.current=n}}catch(i){g2(c,t,i)}}function J4(c,t){var e=c.ref,n=c.refCleanup;if(e!==null)if(typeof n=="function")try{n()}catch(i){g2(c,t,i)}finally{c.refCleanup=null,c=c.alternate,c!=null&&(c.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(i){g2(c,t,i)}else e.current=null}function rf(c){var t=c.type,e=c.memoizedProps,n=c.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":e.autoFocus&&n.focus();break t;case"img":e.src?n.src=e.src:e.srcSet&&(n.srcset=e.srcSet)}}catch(i){g2(c,c.return,i)}}function ja(c,t,e){try{var n=c.stateNode;LM(n,c.type,e,t),n[G3]=t}catch(i){g2(c,c.return,i)}}function sf(c){return c.tag===5||c.tag===3||c.tag===26||c.tag===27&&Et(c.type)||c.tag===4}function Qa(c){t:for(;;){for(;c.sibling===null;){if(c.return===null||sf(c.return))return null;c=c.return}for(c.sibling.return=c.return,c=c.sibling;c.tag!==5&&c.tag!==6&&c.tag!==18;){if(c.tag===27&&Et(c.type)||c.flags&2||c.child===null||c.tag===4)continue t;c.child.return=c,c=c.child}if(!(c.flags&2))return c.stateNode}}function H9(c,t,e){var n=c.tag;if(n===5||n===6)c=c.stateNode,t?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(c,t):(t=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.appendChild(c),e=e._reactRootContainer,e!=null||t.onclick!==null||(t.onclick=b0));else if(n!==4&&(n===27&&Et(c.type)&&(e=c.stateNode,t=null),c=c.child,c!==null))for(H9(c,t,e),c=c.sibling;c!==null;)H9(c,t,e),c=c.sibling}function bc(c,t,e){var n=c.tag;if(n===5||n===6)c=c.stateNode,t?e.insertBefore(c,t):e.appendChild(c);else if(n!==4&&(n===27&&Et(c.type)&&(e=c.stateNode),c=c.child,c!==null))for(bc(c,t,e),c=c.sibling;c!==null;)bc(c,t,e),c=c.sibling}function lf(c){var t=c.stateNode,e=c.memoizedProps;try{for(var n=c.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);f3(t,n,e),t[u3]=c,t[G3]=e}catch(a){g2(c,c.return,a)}}var S0=!1,X2=!1,$a=!1,Hu=typeof WeakSet=="function"?WeakSet:Set,i3=null;function cM(c,t){if(c=c.containerInfo,Z9=Pc,c=Yh(c),fr(c)){if("selectionStart"in c)var e={start:c.selectionStart,end:c.selectionEnd};else t:{e=(e=c.ownerDocument)&&e.defaultView||window;var n=e.getSelection&&e.getSelection();if(n&&n.rangeCount!==0){e=n.anchorNode;var i=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{e.nodeType,a.nodeType}catch{e=null;break t}var r=0,s=-1,l=-1,o=0,u=0,d=c,h=null;e:for(;;){for(var f;d!==e||i!==0&&d.nodeType!==3||(s=r+i),d!==a||n!==0&&d.nodeType!==3||(l=r+n),d.nodeType===3&&(r+=d.nodeValue.length),(f=d.firstChild)!==null;)h=d,d=f;for(;;){if(d===c)break e;if(h===e&&++o===i&&(s=r),h===a&&++u===n&&(l=r),(f=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=f}e=s===-1||l===-1?null:{start:s,end:l}}else e=null}e=e||{start:0,end:0}}else e=null;for(Y9={focusedElem:c,selectionRange:e},Pc=!1,i3=t;i3!==null;)if(t=i3,c=t.child,(t.subtreeFlags&1028)!==0&&c!==null)c.return=t,i3=c;else for(;i3!==null;){switch(t=i3,a=t.alternate,c=t.flags,t.tag){case 0:if((c&4)!==0&&(c=t.updateQueue,c=c!==null?c.events:null,c!==null))for(e=0;e<c.length;e++)i=c[e],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((c&1024)!==0&&a!==null){c=void 0,e=t,i=a.memoizedProps,a=a.memoizedState,n=e.stateNode;try{var m=l6(e.type,i);c=n.getSnapshotBeforeUpdate(m,a),n.__reactInternalSnapshotBeforeUpdate=c}catch(L){g2(e,e.return,L)}}break;case 3:if((c&1024)!==0){if(c=t.stateNode.containerInfo,e=c.nodeType,e===9)J9(c);else if(e===1)switch(c.nodeName){case"HEAD":case"HTML":case"BODY":J9(c);break;default:c.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((c&1024)!==0)throw Error($(163))}if(c=t.sibling,c!==null){c.return=t.return,i3=c;break}i3=t.return}}function of(c,t,e){var n=e.flags;switch(e.tag){case 0:case 11:case 15:C0(c,e),n&4&&M5(5,e);break;case 1:if(C0(c,e),n&4)if(c=e.stateNode,t===null)try{c.componentDidMount()}catch(r){g2(e,e.return,r)}else{var i=l6(e.type,t.memoizedProps);t=t.memoizedState;try{c.componentDidUpdate(i,t,c.__reactInternalSnapshotBeforeUpdate)}catch(r){g2(e,e.return,r)}}n&64&&nf(e),n&512&&q8(e,e.return);break;case 3:if(C0(c,e),n&64&&(c=e.updateQueue,c!==null)){if(t=null,e.child!==null)switch(e.child.tag){case 27:case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}try{dd(c,t)}catch(r){g2(e,e.return,r)}}break;case 27:t===null&&n&4&&lf(e);case 26:case 5:C0(c,e),t===null&&n&4&&rf(e),n&512&&q8(e,e.return);break;case 12:C0(c,e);break;case 31:C0(c,e),n&4&&df(c,e);break;case 13:C0(c,e),n&4&&ff(c,e),n&64&&(c=e.memoizedState,c!==null&&(c=c.dehydrated,c!==null&&(e=hM.bind(null,e),TM(c,e))));break;case 22:if(n=e.memoizedState!==null||S0,!n){t=t!==null&&t.memoizedState!==null||X2,i=S0;var a=X2;S0=n,(X2=t)&&!a?_0(c,e,(e.subtreeFlags&8772)!==0):C0(c,e),S0=i,X2=a}break;case 30:break;default:C0(c,e)}}function uf(c){var t=c.alternate;t!==null&&(c.alternate=null,uf(t)),c.child=null,c.deletions=null,c.sibling=null,c.tag===5&&(t=c.stateNode,t!==null&&sr(t)),c.stateNode=null,c.return=null,c.dependencies=null,c.memoizedProps=null,c.memoizedState=null,c.pendingProps=null,c.stateNode=null,c.updateQueue=null}var R2=null,O3=!1;function L0(c,t,e){for(e=e.child;e!==null;)hf(c,t,e),e=e.sibling}function hf(c,t,e){if(t4&&typeof t4.onCommitFiberUnmount=="function")try{t4.onCommitFiberUnmount(d5,e)}catch{}switch(e.tag){case 26:X2||J4(e,t),L0(c,t,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:X2||J4(e,t);var n=R2,i=O3;Et(e.type)&&(R2=e.stateNode,O3=!1),L0(c,t,e),J8(e.stateNode),R2=n,O3=i;break;case 5:X2||J4(e,t);case 6:if(n=R2,i=O3,R2=null,L0(c,t,e),R2=n,O3=i,R2!==null)if(O3)try{(R2.nodeType===9?R2.body:R2.nodeName==="HTML"?R2.ownerDocument.body:R2).removeChild(e.stateNode)}catch(a){g2(e,t,a)}else try{R2.removeChild(e.stateNode)}catch(a){g2(e,t,a)}break;case 18:R2!==null&&(O3?(c=R2,eh(c.nodeType===9?c.body:c.nodeName==="HTML"?c.ownerDocument.body:c,e.stateNode),Ce(c)):eh(R2,e.stateNode));break;case 4:n=R2,i=O3,R2=e.stateNode.containerInfo,O3=!0,L0(c,t,e),R2=n,O3=i;break;case 0:case 11:case 14:case 15:bt(2,e,t),X2||bt(4,e,t),L0(c,t,e);break;case 1:X2||(J4(e,t),n=e.stateNode,typeof n.componentWillUnmount=="function"&&af(e,t,n)),L0(c,t,e);break;case 21:L0(c,t,e);break;case 22:X2=(n=X2)||e.memoizedState!==null,L0(c,t,e),X2=n;break;default:L0(c,t,e)}}function df(c,t){if(t.memoizedState===null&&(c=t.alternate,c!==null&&(c=c.memoizedState,c!==null))){c=c.dehydrated;try{Ce(c)}catch(e){g2(t,t.return,e)}}}function ff(c,t){if(t.memoizedState===null&&(c=t.alternate,c!==null&&(c=c.memoizedState,c!==null&&(c=c.dehydrated,c!==null))))try{Ce(c)}catch(e){g2(t,t.return,e)}}function nM(c){switch(c.tag){case 31:case 13:case 19:var t=c.stateNode;return t===null&&(t=c.stateNode=new Hu),t;case 22:return c=c.stateNode,t=c._retryCache,t===null&&(t=c._retryCache=new Hu),t;default:throw Error($(435,c.tag))}}function W7(c,t){var e=nM(c);t.forEach(function(n){if(!e.has(n)){e.add(n);var i=dM.bind(null,c,n);n.then(i,i)}})}function I3(c,t){var e=t.deletions;if(e!==null)for(var n=0;n<e.length;n++){var i=e[n],a=c,r=t,s=r;t:for(;s!==null;){switch(s.tag){case 27:if(Et(s.type)){R2=s.stateNode,O3=!1;break t}break;case 5:R2=s.stateNode,O3=!1;break t;case 3:case 4:R2=s.stateNode.containerInfo,O3=!0;break t}s=s.return}if(R2===null)throw Error($(160));hf(a,r,i),R2=null,O3=!1,a=i.alternate,a!==null&&(a.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)pf(t,c),t=t.sibling}var D4=null;function pf(c,t){var e=c.alternate,n=c.flags;switch(c.tag){case 0:case 11:case 14:case 15:I3(t,c),P3(c),n&4&&(bt(3,c,c.return),M5(3,c),bt(5,c,c.return));break;case 1:I3(t,c),P3(c),n&512&&(X2||e===null||J4(e,e.return)),n&64&&S0&&(c=c.updateQueue,c!==null&&(n=c.callbacks,n!==null&&(e=c.shared.hiddenCallbacks,c.shared.hiddenCallbacks=e===null?n:e.concat(n))));break;case 26:var i=D4;if(I3(t,c),P3(c),n&512&&(X2||e===null||J4(e,e.return)),n&4){var a=e!==null?e.memoizedState:null;if(n=c.memoizedState,e===null)if(n===null)if(c.stateNode===null){t:{n=c.type,e=c.memoizedProps,i=i.ownerDocument||i;e:switch(n){case"title":a=i.getElementsByTagName("title")[0],(!a||a[g5]||a[u3]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(n),i.head.insertBefore(a,i.querySelector("head > title"))),f3(a,n,e),a[u3]=c,a3(a),n=a;break t;case"link":var r=lh("link","href",i).get(n+(e.href||""));if(r){for(var s=0;s<r.length;s++)if(a=r[s],a.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&a.getAttribute("rel")===(e.rel==null?null:e.rel)&&a.getAttribute("title")===(e.title==null?null:e.title)&&a.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){r.splice(s,1);break e}}a=i.createElement(n),f3(a,n,e),i.head.appendChild(a);break;case"meta":if(r=lh("meta","content",i).get(n+(e.content||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("content")===(e.content==null?null:""+e.content)&&a.getAttribute("name")===(e.name==null?null:e.name)&&a.getAttribute("property")===(e.property==null?null:e.property)&&a.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&a.getAttribute("charset")===(e.charSet==null?null:e.charSet)){r.splice(s,1);break e}}a=i.createElement(n),f3(a,n,e),i.head.appendChild(a);break;default:throw Error($(468,n))}a[u3]=c,a3(a),n=a}c.stateNode=n}else oh(i,c.type,c.stateNode);else c.stateNode=sh(i,n,c.memoizedProps);else a!==n?(a===null?e.stateNode!==null&&(e=e.stateNode,e.parentNode.removeChild(e)):a.count--,n===null?oh(i,c.type,c.stateNode):sh(i,n,c.memoizedProps)):n===null&&c.stateNode!==null&&ja(c,c.memoizedProps,e.memoizedProps)}break;case 27:I3(t,c),P3(c),n&512&&(X2||e===null||J4(e,e.return)),e!==null&&n&4&&ja(c,c.memoizedProps,e.memoizedProps);break;case 5:if(I3(t,c),P3(c),n&512&&(X2||e===null||J4(e,e.return)),c.flags&32){i=c.stateNode;try{pe(i,"")}catch(m){g2(c,c.return,m)}}n&4&&c.stateNode!=null&&(i=c.memoizedProps,ja(c,i,e!==null?e.memoizedProps:i)),n&1024&&($a=!0);break;case 6:if(I3(t,c),P3(c),n&4){if(c.stateNode===null)throw Error($(162));n=c.memoizedProps,e=c.stateNode;try{e.nodeValue=n}catch(m){g2(c,c.return,m)}}break;case 3:if(lc=null,i=D4,D4=Nc(t.containerInfo),I3(t,c),D4=i,P3(c),n&4&&e!==null&&e.memoizedState.isDehydrated)try{Ce(t.containerInfo)}catch(m){g2(c,c.return,m)}$a&&($a=!1,gf(c));break;case 4:n=D4,D4=Nc(c.stateNode.containerInfo),I3(t,c),P3(c),D4=n;break;case 12:I3(t,c),P3(c);break;case 31:I3(t,c),P3(c),n&4&&(n=c.updateQueue,n!==null&&(c.updateQueue=null,W7(c,n)));break;case 13:I3(t,c),P3(c),c.child.flags&8192&&c.memoizedState!==null!=(e!==null&&e.memoizedState!==null)&&(jc=$3()),n&4&&(n=c.updateQueue,n!==null&&(c.updateQueue=null,W7(c,n)));break;case 22:i=c.memoizedState!==null;var l=e!==null&&e.memoizedState!==null,o=S0,u=X2;if(S0=o||i,X2=u||l,I3(t,c),X2=u,S0=o,P3(c),n&8192)t:for(t=c.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(e===null||l||S0||X2||Qt(c)),e=null,t=c;;){if(t.tag===5||t.tag===26){if(e===null){l=e=t;try{if(a=l.stateNode,i)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{s=l.stateNode;var d=l.memoizedProps.style,h=d!=null&&d.hasOwnProperty("display")?d.display:null;s.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(m){g2(l,l.return,m)}}}else if(t.tag===6){if(e===null){l=t;try{l.stateNode.nodeValue=i?"":l.memoizedProps}catch(m){g2(l,l.return,m)}}}else if(t.tag===18){if(e===null){l=t;try{var f=l.stateNode;i?ch(f,!0):ch(l.stateNode,!1)}catch(m){g2(l,l.return,m)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===c)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===c)break t;for(;t.sibling===null;){if(t.return===null||t.return===c)break t;e===t&&(e=null),t=t.return}e===t&&(e=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=c.updateQueue,n!==null&&(e=n.retryQueue,e!==null&&(n.retryQueue=null,W7(c,e))));break;case 19:I3(t,c),P3(c),n&4&&(n=c.updateQueue,n!==null&&(c.updateQueue=null,W7(c,n)));break;case 30:break;case 21:break;default:I3(t,c),P3(c)}}function P3(c){var t=c.flags;if(t&2){try{for(var e,n=c.return;n!==null;){if(sf(n)){e=n;break}n=n.return}if(e==null)throw Error($(160));switch(e.tag){case 27:var i=e.stateNode,a=Qa(c);bc(c,a,i);break;case 5:var r=e.stateNode;e.flags&32&&(pe(r,""),e.flags&=-33);var s=Qa(c);bc(c,s,r);break;case 3:case 4:var l=e.stateNode.containerInfo,o=Qa(c);H9(c,o,l);break;default:throw Error($(161))}}catch(u){g2(c,c.return,u)}c.flags&=-3}t&4096&&(c.flags&=-4097)}function gf(c){if(c.subtreeFlags&1024)for(c=c.child;c!==null;){var t=c;gf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),c=c.sibling}}function C0(c,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)of(c,t.alternate,t),t=t.sibling}function Qt(c){for(c=c.child;c!==null;){var t=c;switch(t.tag){case 0:case 11:case 14:case 15:bt(4,t,t.return),Qt(t);break;case 1:J4(t,t.return);var e=t.stateNode;typeof e.componentWillUnmount=="function"&&af(t,t.return,e),Qt(t);break;case 27:J8(t.stateNode);case 26:case 5:J4(t,t.return),Qt(t);break;case 22:t.memoizedState===null&&Qt(t);break;case 30:Qt(t);break;default:Qt(t)}c=c.sibling}}function _0(c,t,e){for(e=e&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=c,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:_0(i,a,e),M5(4,a);break;case 1:if(_0(i,a,e),n=a,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(o){g2(n,n.return,o)}if(n=a,i=n.updateQueue,i!==null){var s=n.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)hd(l[i],s)}catch(o){g2(n,n.return,o)}}e&&r&64&&nf(a),q8(a,a.return);break;case 27:lf(a);case 26:case 5:_0(i,a,e),e&&n===null&&r&4&&rf(a),q8(a,a.return);break;case 12:_0(i,a,e);break;case 31:_0(i,a,e),e&&r&4&&df(i,a);break;case 13:_0(i,a,e),e&&r&4&&ff(i,a);break;case 22:a.memoizedState===null&&_0(i,a,e),q8(a,a.return);break;case 30:break;default:_0(i,a,e)}t=t.sibling}}function Or(c,t){var e=null;c!==null&&c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(e=c.memoizedState.cachePool.pool),c=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(c=t.memoizedState.cachePool.pool),c!==e&&(c!=null&&c.refCount++,e!=null&&v5(e))}function Hr(c,t){c=null,t.alternate!==null&&(c=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==c&&(t.refCount++,c!=null&&v5(c))}function R4(c,t,e,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)mf(c,t,e,n),t=t.sibling}function mf(c,t,e,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:R4(c,t,e,n),i&2048&&M5(9,t);break;case 1:R4(c,t,e,n);break;case 3:R4(c,t,e,n),i&2048&&(c=null,t.alternate!==null&&(c=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==c&&(t.refCount++,c!=null&&v5(c)));break;case 12:if(i&2048){R4(c,t,e,n),c=t.stateNode;try{var a=t.memoizedProps,r=a.id,s=a.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(l){g2(t,t.return,l)}}else R4(c,t,e,n);break;case 31:R4(c,t,e,n);break;case 13:R4(c,t,e,n);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?R4(c,t,e,n):Z8(c,t):a._visibility&2?R4(c,t,e,n):(a._visibility|=2,X6(c,t,e,n,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Or(r,t);break;case 24:R4(c,t,e,n),i&2048&&Hr(t.alternate,t);break;default:R4(c,t,e,n)}}function X6(c,t,e,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=c,r=t,s=e,l=n,o=r.flags;switch(r.tag){case 0:case 11:case 15:X6(a,r,s,l,i),M5(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?X6(a,r,s,l,i):Z8(a,r):(u._visibility|=2,X6(a,r,s,l,i)),i&&o&2048&&Or(r.alternate,r);break;case 24:X6(a,r,s,l,i),i&&o&2048&&Hr(r.alternate,r);break;default:X6(a,r,s,l,i)}t=t.sibling}}function Z8(c,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var e=c,n=t,i=n.flags;switch(n.tag){case 22:Z8(e,n),i&2048&&Or(n.alternate,n);break;case 24:Z8(e,n),i&2048&&Hr(n.alternate,n);break;default:Z8(e,n)}t=t.sibling}}var I8=8192;function W6(c,t,e){if(c.subtreeFlags&I8)for(c=c.child;c!==null;)vf(c,t,e),c=c.sibling}function vf(c,t,e){switch(c.tag){case 26:W6(c,t,e),c.flags&I8&&c.memoizedState!==null&&VM(e,D4,c.memoizedState,c.memoizedProps);break;case 5:W6(c,t,e);break;case 3:case 4:var n=D4;D4=Nc(c.stateNode.containerInfo),W6(c,t,e),D4=n;break;case 22:c.memoizedState===null&&(n=c.alternate,n!==null&&n.memoizedState!==null?(n=I8,I8=16777216,W6(c,t,e),I8=n):W6(c,t,e));break;default:W6(c,t,e)}}function xf(c){var t=c.alternate;if(t!==null&&(c=t.child,c!==null)){t.child=null;do t=c.sibling,c.sibling=null,c=t;while(c!==null)}}function E8(c){var t=c.deletions;if((c.flags&16)!==0){if(t!==null)for(var e=0;e<t.length;e++){var n=t[e];i3=n,zf(n,c)}xf(c)}if(c.subtreeFlags&10256)for(c=c.child;c!==null;)Mf(c),c=c.sibling}function Mf(c){switch(c.tag){case 0:case 11:case 15:E8(c),c.flags&2048&&bt(9,c,c.return);break;case 3:E8(c);break;case 12:E8(c);break;case 22:var t=c.stateNode;c.memoizedState!==null&&t._visibility&2&&(c.return===null||c.return.tag!==13)?(t._visibility&=-3,rc(c)):E8(c);break;default:E8(c)}}function rc(c){var t=c.deletions;if((c.flags&16)!==0){if(t!==null)for(var e=0;e<t.length;e++){var n=t[e];i3=n,zf(n,c)}xf(c)}for(c=c.child;c!==null;){switch(t=c,t.tag){case 0:case 11:case 15:bt(8,t,t.return),rc(t);break;case 22:e=t.stateNode,e._visibility&2&&(e._visibility&=-3,rc(t));break;default:rc(t)}c=c.sibling}}function zf(c,t){for(;i3!==null;){var e=i3;switch(e.tag){case 0:case 11:case 15:bt(8,e,t);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var n=e.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:v5(e.memoizedState.cache)}if(n=e.child,n!==null)n.return=e,i3=n;else t:for(e=c;i3!==null;){n=i3;var i=n.sibling,a=n.return;if(uf(n),n===e){i3=null;break t}if(i!==null){i.return=a,i3=i;break t}i3=a}}}var iM={getCacheForType:function(c){var t=d3(q2),e=t.data.get(c);return e===void 0&&(e=c(),t.data.set(c,e)),e},cacheSignal:function(){return d3(q2).controller.signal}},aM=typeof WeakMap=="function"?WeakMap:Map,u2=0,z2=null,t2=null,n2=0,p2=0,K3=null,ft=!1,be=!1,Vr=!1,U0=0,O2=0,At=0,n6=0,Gr=0,Q3=0,xe=0,Y8=null,H3=null,V9=!1,jc=0,Lf=0,Ac=1/0,Tc=null,zt=null,j2=0,Lt=null,Me=null,B0=0,G9=0,k9=null,Cf=null,K8=0,W9=null;function c4(){return(u2&2)!==0&&n2!==0?n2&-n2:U1.T!==null?Wr():Eh()}function _f(){if(Q3===0)if((n2&536870912)===0||i2){var c=D7;D7<<=1,(D7&3932160)===0&&(D7=262144),Q3=c}else Q3=536870912;return c=i4.current,c!==null&&(c.flags|=32),Q3}function V3(c,t,e){(c===z2&&(p2===2||p2===9)||c.cancelPendingCommit!==null)&&(ze(c,0),pt(c,n2,Q3,!1)),p5(c,e),((u2&2)===0||c!==z2)&&(c===z2&&((u2&2)===0&&(n6|=e),O2===4&&pt(c,n2,Q3,!1)),$4(c))}function yf(c,t,e){if((u2&6)!==0)throw Error($(327));var n=!e&&(t&127)===0&&(t&c.expiredLanes)===0||f5(c,t),i=n?lM(c,t):t9(c,t,!0),a=n;do{if(i===0){be&&!n&&pt(c,t,0,!1);break}else{if(e=c.current.alternate,a&&!rM(e)){i=t9(c,t,!1),a=!1;continue}if(i===2){if(a=t,c.errorRecoveryDisabledLanes&a)var r=0;else r=c.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var s=c;i=Y8;var l=s.current.memoizedState.isDehydrated;if(l&&(ze(s,r).flags|=256),r=t9(s,r,!1),r!==2){if(Vr&&!l){s.errorRecoveryDisabledLanes|=a,n6|=a,i=4;break t}a=H3,H3=i,a!==null&&(H3===null?H3=a:H3.push.apply(H3,a))}i=r}if(a=!1,i!==2)continue}}if(i===1){ze(c,0),pt(c,t,0,!0);break}t:{switch(n=c,a=i,a){case 0:case 1:throw Error($(345));case 4:if((t&4194048)!==t)break;case 6:pt(n,t,Q3,!ft);break t;case 2:H3=null;break;case 3:case 5:break;default:throw Error($(329))}if((t&62914560)===t&&(i=jc+300-$3(),10<i)){if(pt(n,t,Q3,!ft),Hc(n,0,!0)!==0)break t;B0=t,n.timeoutHandle=Wf(Vu.bind(null,n,e,H3,Tc,V9,t,Q3,n6,xe,ft,a,"Throttled",-0,0),i);break t}Vu(n,e,H3,Tc,V9,t,Q3,n6,xe,ft,a,null,-0,0)}}break}while(!0);$4(c)}function Vu(c,t,e,n,i,a,r,s,l,o,u,d,h,f){if(c.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:b0},vf(t,a,d);var m=(a&62914560)===a?jc-$3():(a&4194048)===a?Lf-$3():0;if(m=GM(d,m),m!==null){B0=a,c.cancelPendingCommit=m(ku.bind(null,c,t,a,e,n,i,r,s,l,u,d,null,h,f)),pt(c,a,r,!o);return}}ku(c,t,a,e,n,i,r,s,l)}function rM(c){for(var t=c;;){var e=t.tag;if((e===0||e===11||e===15)&&t.flags&16384&&(e=t.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var n=0;n<e.length;n++){var i=e[n],a=i.getSnapshot;i=i.value;try{if(!n4(a(),i))return!1}catch{return!1}}if(e=t.child,t.subtreeFlags&16384&&e!==null)e.return=t,t=e;else{if(t===c)break;for(;t.sibling===null;){if(t.return===null||t.return===c)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pt(c,t,e,n){t&=~Gr,t&=~n6,c.suspendedLanes|=t,c.pingedLanes&=~t,n&&(c.warmLanes|=t),n=c.expirationTimes;for(var i=t;0<i;){var a=31-e4(i),r=1<<a;n[a]=-1,i&=~r}e!==0&&bh(c,e,t)}function Qc(){return(u2&6)===0?(z5(0,!1),!1):!0}function kr(){if(t2!==null){if(p2===0)var c=t2.return;else c=t2,A0=f6=null,Ar(c),oe=null,n5=0,c=t2;for(;c!==null;)cf(c.alternate,c),c=c.return;t2=null}}function ze(c,t){var e=c.timeoutHandle;e!==-1&&(c.timeoutHandle=-1,yM(e)),e=c.cancelPendingCommit,e!==null&&(c.cancelPendingCommit=null,e()),B0=0,kr(),z2=c,t2=e=T0(c.current,null),n2=t,p2=0,K3=null,ft=!1,be=f5(c,t),Vr=!1,xe=Q3=Gr=n6=At=O2=0,H3=Y8=null,V9=!1,(t&8)!==0&&(t|=t&32);var n=c.entangledLanes;if(n!==0)for(c=c.entanglements,n&=t;0<n;){var i=31-e4(n),a=1<<i;t|=c[i],n&=~a}return U0=t,Wc(),e}function Sf(c,t){k1=null,U1.H=a5,t===we||t===qc?(t=Mu(),p2=3):t===Lr?(t=Mu(),p2=4):p2=t===Ir?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,K3=t,t2===null&&(O2=1,Sc(c,M4(t,c.current)))}function wf(){var c=i4.current;return c===null?!0:(n2&4194048)===n2?L4===null:(n2&62914560)===n2||(n2&536870912)!==0?c===L4:!1}function bf(){var c=U1.H;return U1.H=a5,c===null?a5:c}function Af(){var c=U1.A;return U1.A=iM,c}function Ec(){O2=4,ft||(n2&4194048)!==n2&&i4.current!==null||(be=!0),(At&134217727)===0&&(n6&134217727)===0||z2===null||pt(z2,n2,Q3,!1)}function t9(c,t,e){var n=u2;u2|=2;var i=bf(),a=Af();(z2!==c||n2!==t)&&(Tc=null,ze(c,t)),t=!1;var r=O2;t:do try{if(p2!==0&&t2!==null){var s=t2,l=K3;switch(p2){case 8:kr(),r=6;break t;case 3:case 2:case 9:case 6:i4.current===null&&(t=!0);var o=p2;if(p2=0,K3=null,ie(c,s,l,o),e&&be){r=0;break t}break;default:o=p2,p2=0,K3=null,ie(c,s,l,o)}}sM(),r=O2;break}catch(u){Sf(c,u)}while(!0);return t&&c.shellSuspendCounter++,A0=f6=null,u2=n,U1.H=i,U1.A=a,t2===null&&(z2=null,n2=0,Wc()),r}function sM(){for(;t2!==null;)Tf(t2)}function lM(c,t){var e=u2;u2|=2;var n=bf(),i=Af();z2!==c||n2!==t?(Tc=null,Ac=$3()+500,ze(c,t)):be=f5(c,t);t:do try{if(p2!==0&&t2!==null){t=t2;var a=K3;e:switch(p2){case 1:p2=0,K3=null,ie(c,t,a,1);break;case 2:case 9:if(xu(a)){p2=0,K3=null,Gu(t);break}t=function(){p2!==2&&p2!==9||z2!==c||(p2=7),$4(c)},a.then(t,t);break t;case 3:p2=7;break t;case 4:p2=5;break t;case 7:xu(a)?(p2=0,K3=null,Gu(t)):(p2=0,K3=null,ie(c,t,a,7));break;case 5:var r=null;switch(t2.tag){case 26:r=t2.memoizedState;case 5:case 27:var s=t2;if(r?Kf(r):s.stateNode.complete){p2=0,K3=null;var l=s.sibling;if(l!==null)t2=l;else{var o=s.return;o!==null?(t2=o,$c(o)):t2=null}break e}}p2=0,K3=null,ie(c,t,a,5);break;case 6:p2=0,K3=null,ie(c,t,a,6);break;case 8:kr(),O2=6;break t;default:throw Error($(462))}}oM();break}catch(u){Sf(c,u)}while(!0);return A0=f6=null,U1.H=n,U1.A=i,u2=e,t2!==null?0:(z2=null,n2=0,Wc(),O2)}function oM(){for(;t2!==null&&!Fv();)Tf(t2)}function Tf(c){var t=ef(c.alternate,c,U0);c.memoizedProps=c.pendingProps,t===null?$c(c):t2=t}function Gu(c){var t=c,e=t.alternate;switch(t.tag){case 15:case 0:t=Nu(e,t,t.pendingProps,t.type,void 0,n2);break;case 11:t=Nu(e,t,t.pendingProps,t.type.render,t.ref,n2);break;case 5:Ar(t);default:cf(e,t),t=t2=cd(t,U0),t=ef(e,t,U0)}c.memoizedProps=c.pendingProps,t===null?$c(c):t2=t}function ie(c,t,e,n){A0=f6=null,Ar(t),oe=null,n5=0;var i=t.return;try{if(jx(c,i,t,e,n2)){O2=1,Sc(c,M4(e,c.current)),t2=null;return}}catch(a){if(i!==null)throw t2=i,a;O2=1,Sc(c,M4(e,c.current)),t2=null;return}t.flags&32768?(i2||n===1?c=!0:be||(n2&536870912)!==0?c=!1:(ft=c=!0,(n===2||n===9||n===3||n===6)&&(n=i4.current,n!==null&&n.tag===13&&(n.flags|=16384))),Ef(t,c)):$c(t)}function $c(c){var t=c;do{if((t.flags&32768)!==0){Ef(t,ft);return}c=t.return;var e=tM(t.alternate,t,U0);if(e!==null){t2=e;return}if(t=t.sibling,t!==null){t2=t;return}t2=t=c}while(t!==null);O2===0&&(O2=5)}function Ef(c,t){do{var e=eM(c.alternate,c);if(e!==null){e.flags&=32767,t2=e;return}if(e=c.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!t&&(c=c.sibling,c!==null)){t2=c;return}t2=c=e}while(c!==null);O2=6,t2=null}function ku(c,t,e,n,i,a,r,s,l){c.cancelPendingCommit=null;do tn();while(j2!==0);if((u2&6)!==0)throw Error($(327));if(t!==null){if(t===c.current)throw Error($(177));if(a=t.lanes|t.childLanes,a|=pr,Gv(c,e,a,r,s,l),c===z2&&(t2=z2=null,n2=0),Me=t,Lt=c,B0=e,G9=a,k9=i,Cf=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(c.callbackNode=null,c.callbackPriority=0,fM(pc,function(){return Nf(),null})):(c.callbackNode=null,c.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=U1.T,U1.T=null,i=h2.p,h2.p=2,r=u2,u2|=4;try{cM(c,t,e)}finally{u2=r,h2.p=i,U1.T=n}}j2=1,Bf(),Ff(),Rf()}}function Bf(){if(j2===1){j2=0;var c=Lt,t=Me,e=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||e){e=U1.T,U1.T=null;var n=h2.p;h2.p=2;var i=u2;u2|=4;try{pf(t,c);var a=Y9,r=Yh(c.containerInfo),s=a.focusedElem,l=a.selectionRange;if(r!==s&&s&&s.ownerDocument&&Zh(s.ownerDocument.documentElement,s)){if(l!==null&&fr(s)){var o=l.start,u=l.end;if(u===void 0&&(u=o),"selectionStart"in s)s.selectionStart=o,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var f=h.getSelection(),m=s.textContent.length,L=Math.min(l.start,m),v=l.end===void 0?L:Math.min(l.end,m);!f.extend&&L>v&&(r=v,v=L,L=r);var p=hu(s,L),x=hu(s,v);if(p&&x&&(f.rangeCount!==1||f.anchorNode!==p.node||f.anchorOffset!==p.offset||f.focusNode!==x.node||f.focusOffset!==x.offset)){var z=d.createRange();z.setStart(p.node,p.offset),f.removeAllRanges(),L>v?(f.addRange(z),f.extend(x.node,x.offset)):(z.setEnd(x.node,x.offset),f.addRange(z))}}}}for(d=[],f=s;f=f.parentNode;)f.nodeType===1&&d.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<d.length;s++){var M=d[s];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Pc=!!Z9,Y9=Z9=null}finally{u2=i,h2.p=n,U1.T=e}}c.current=t,j2=2}}function Ff(){if(j2===2){j2=0;var c=Lt,t=Me,e=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||e){e=U1.T,U1.T=null;var n=h2.p;h2.p=2;var i=u2;u2|=4;try{of(c,t.alternate,t)}finally{u2=i,h2.p=n,U1.T=e}}j2=3}}function Rf(){if(j2===4||j2===3){j2=0,Rv();var c=Lt,t=Me,e=B0,n=Cf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?j2=5:(j2=0,Me=Lt=null,Df(c,c.pendingLanes));var i=c.pendingLanes;if(i===0&&(zt=null),rr(e),t=t.stateNode,t4&&typeof t4.onCommitFiberRoot=="function")try{t4.onCommitFiberRoot(d5,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=U1.T,i=h2.p,h2.p=2,U1.T=null;try{for(var a=c.onRecoverableError,r=0;r<n.length;r++){var s=n[r];a(s.value,{componentStack:s.stack})}}finally{U1.T=t,h2.p=i}}(B0&3)!==0&&tn(),$4(c),i=c.pendingLanes,(e&261930)!==0&&(i&42)!==0?c===W9?K8++:(K8=0,W9=c):K8=0,z5(0,!1)}}function Df(c,t){(c.pooledCacheLanes&=t)===0&&(t=c.pooledCache,t!=null&&(c.pooledCache=null,v5(t)))}function tn(){return Bf(),Ff(),Rf(),Nf()}function Nf(){if(j2!==5)return!1;var c=Lt,t=G9;G9=0;var e=rr(B0),n=U1.T,i=h2.p;try{h2.p=32>e?32:e,U1.T=null,e=k9,k9=null;var a=Lt,r=B0;if(j2=0,Me=Lt=null,B0=0,(u2&6)!==0)throw Error($(331));var s=u2;if(u2|=4,Mf(a.current),mf(a,a.current,r,e),u2=s,z5(0,!1),t4&&typeof t4.onPostCommitFiberRoot=="function")try{t4.onPostCommitFiberRoot(d5,a)}catch{}return!0}finally{h2.p=i,U1.T=n,Df(c,t)}}function Wu(c,t,e){t=M4(e,t),t=I9(c.stateNode,t,2),c=Mt(c,t,2),c!==null&&(p5(c,2),$4(c))}function g2(c,t,e){if(c.tag===3)Wu(c,c,e);else for(;t!==null;){if(t.tag===3){Wu(t,c,e);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(zt===null||!zt.has(n))){c=M4(e,c),e=Kd(2),n=Mt(t,e,2),n!==null&&(Jd(e,n,t,c),p5(n,2),$4(n));break}}t=t.return}}function e9(c,t,e){var n=c.pingCache;if(n===null){n=c.pingCache=new aM;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(e)||(Vr=!0,i.add(e),c=uM.bind(null,c,t,e),t.then(c,c))}function uM(c,t,e){var n=c.pingCache;n!==null&&n.delete(t),c.pingedLanes|=c.suspendedLanes&e,c.warmLanes&=~e,z2===c&&(n2&e)===e&&(O2===4||O2===3&&(n2&62914560)===n2&&300>$3()-jc?(u2&2)===0&&ze(c,0):Gr|=e,xe===n2&&(xe=0)),$4(c)}function Uf(c,t){t===0&&(t=wh()),c=d6(c,t),c!==null&&(p5(c,t),$4(c))}function hM(c){var t=c.memoizedState,e=0;t!==null&&(e=t.retryLane),Uf(c,e)}function dM(c,t){var e=0;switch(c.tag){case 31:case 13:var n=c.stateNode,i=c.memoizedState;i!==null&&(e=i.retryLane);break;case 19:n=c.stateNode;break;case 22:n=c.stateNode._retryCache;break;default:throw Error($(314))}n!==null&&n.delete(t),Uf(c,e)}function fM(c,t){return ir(c,t)}var Bc=null,q6=null,X9=!1,Fc=!1,c9=!1,gt=0;function $4(c){c!==q6&&c.next===null&&(q6===null?Bc=q6=c:q6=q6.next=c),Fc=!0,X9||(X9=!0,gM())}function z5(c,t){if(!c9&&Fc){c9=!0;do for(var e=!1,n=Bc;n!==null;){if(!t)if(c!==0){var i=n.pendingLanes;if(i===0)var a=0;else{var r=n.suspendedLanes,s=n.pingedLanes;a=(1<<31-e4(42|c)+1)-1,a&=i&~(r&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(e=!0,Xu(n,a))}else a=n2,a=Hc(n,n===z2?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(a&3)===0||f5(n,a)||(e=!0,Xu(n,a));n=n.next}while(e);c9=!1}}function pM(){If()}function If(){Fc=X9=!1;var c=0;gt!==0&&_M()&&(c=gt);for(var t=$3(),e=null,n=Bc;n!==null;){var i=n.next,a=Pf(n,t);a===0?(n.next=null,e===null?Bc=i:e.next=i,i===null&&(q6=e)):(e=n,(c!==0||(a&3)!==0)&&(Fc=!0)),n=i}j2!==0&&j2!==5||z5(c,!1),gt!==0&&(gt=0)}function Pf(c,t){for(var e=c.suspendedLanes,n=c.pingedLanes,i=c.expirationTimes,a=c.pendingLanes&-62914561;0<a;){var r=31-e4(a),s=1<<r,l=i[r];l===-1?((s&e)===0||(s&n)!==0)&&(i[r]=Vv(s,t)):l<=t&&(c.expiredLanes|=s),a&=~s}if(t=z2,e=n2,e=Hc(c,c===t?e:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),n=c.callbackNode,e===0||c===t&&(p2===2||p2===9)||c.cancelPendingCommit!==null)return n!==null&&n!==null&&Ba(n),c.callbackNode=null,c.callbackPriority=0;if((e&3)===0||f5(c,e)){if(t=e&-e,t===c.callbackPriority)return t;switch(n!==null&&Ba(n),rr(e)){case 2:case 8:e=yh;break;case 32:e=pc;break;case 268435456:e=Sh;break;default:e=pc}return n=Of.bind(null,c),e=ir(e,n),c.callbackPriority=t,c.callbackNode=e,t}return n!==null&&n!==null&&Ba(n),c.callbackPriority=2,c.callbackNode=null,2}function Of(c,t){if(j2!==0&&j2!==5)return c.callbackNode=null,c.callbackPriority=0,null;var e=c.callbackNode;if(tn()&&c.callbackNode!==e)return null;var n=n2;return n=Hc(c,c===z2?n:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),n===0?null:(yf(c,n,t),Pf(c,$3()),c.callbackNode!=null&&c.callbackNode===e?Of.bind(null,c):null)}function Xu(c,t){if(tn())return null;yf(c,t,!0)}function gM(){SM(function(){(u2&6)!==0?ir(_h,pM):If()})}function Wr(){if(gt===0){var c=ge;c===0&&(c=R7,R7<<=1,(R7&261888)===0&&(R7=256)),gt=c}return gt}function qu(c){return c==null||typeof c=="symbol"||typeof c=="boolean"?null:typeof c=="function"?c:j7(""+c)}function Zu(c,t){var e=t.ownerDocument.createElement("input");return e.name=t.name,e.value=t.value,c.id&&e.setAttribute("form",c.id),t.parentNode.insertBefore(e,t),c=new FormData(c),e.parentNode.removeChild(e),c}function mM(c,t,e,n,i){if(t==="submit"&&e&&e.stateNode===i){var a=qu((i[G3]||null).action),r=n.submitter;r&&(t=(t=r[G3]||null)?qu(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var s=new Vc("action","action",null,n,i);c.push({event:s,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(gt!==0){var l=r?Zu(i,r):new FormData(i);N9(e,{pending:!0,data:l,method:i.method,action:a},null,l)}}else typeof a=="function"&&(s.preventDefault(),l=r?Zu(i,r):new FormData(i),N9(e,{pending:!0,data:l,method:i.method,action:a},a,l))},currentTarget:i}]})}}for(X7=0;X7<_9.length;X7++)q7=_9[X7],Yu=q7.toLowerCase(),Ku=q7[0].toUpperCase()+q7.slice(1),N4(Yu,"on"+Ku);var q7,Yu,Ku,X7;N4(Jh,"onAnimationEnd");N4(jh,"onAnimationIteration");N4(Qh,"onAnimationStart");N4("dblclick","onDoubleClick");N4("focusin","onFocus");N4("focusout","onBlur");N4(Dx,"onTransitionRun");N4(Nx,"onTransitionStart");N4(Ux,"onTransitionCancel");N4($h,"onTransitionEnd");fe("onMouseEnter",["mouseout","mouseover"]);fe("onMouseLeave",["mouseout","mouseover"]);fe("onPointerEnter",["pointerout","pointerover"]);fe("onPointerLeave",["pointerout","pointerover"]);o6("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));o6("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));o6("onBeforeInput",["compositionend","keypress","textInput","paste"]);o6("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));o6("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));o6("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var r5="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(r5));function Hf(c,t){t=(t&4)!==0;for(var e=0;e<c.length;e++){var n=c[e],i=n.event;n=n.listeners;t:{var a=void 0;if(t)for(var r=n.length-1;0<=r;r--){var s=n[r],l=s.instance,o=s.currentTarget;if(s=s.listener,l!==a&&i.isPropagationStopped())break t;a=s,i.currentTarget=o;try{a(i)}catch(u){mc(u)}i.currentTarget=null,a=l}else for(r=0;r<n.length;r++){if(s=n[r],l=s.instance,o=s.currentTarget,s=s.listener,l!==a&&i.isPropagationStopped())break t;a=s,i.currentTarget=o;try{a(i)}catch(u){mc(u)}i.currentTarget=null,a=l}}}}function $1(c,t){var e=t[g9];e===void 0&&(e=t[g9]=new Set);var n=c+"__bubble";e.has(n)||(Vf(t,c,2,!1),e.add(n))}function n9(c,t,e){var n=0;t&&(n|=4),Vf(e,c,n,t)}var Z7="_reactListening"+Math.random().toString(36).slice(2);function Xr(c){if(!c[Z7]){c[Z7]=!0,Bh.forEach(function(e){e!=="selectionchange"&&(vM.has(e)||n9(e,!1,c),n9(e,!0,c))});var t=c.nodeType===9?c:c.ownerDocument;t===null||t[Z7]||(t[Z7]=!0,n9("selectionchange",!1,t))}}function Vf(c,t,e,n){switch(tp(t)){case 2:var i=XM;break;case 8:i=qM;break;default:i=Kr}e=i.bind(null,t,e,c),i=void 0,!z9||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?c.addEventListener(t,e,{capture:!0,passive:i}):c.addEventListener(t,e,!0):i!==void 0?c.addEventListener(t,e,{passive:i}):c.addEventListener(t,e,!1)}function i9(c,t,e,n,i){var a=n;if((t&1)===0&&(t&2)===0&&n!==null)t:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var s=n.stateNode.containerInfo;if(s===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;s!==null;){if(r=K6(s),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=a=r;continue t}s=s.parentNode}}n=n.return}Oh(function(){var o=a,u=or(e),d=[];t:{var h=td.get(c);if(h!==void 0){var f=Vc,m=c;switch(c){case"keypress":if($7(e)===0)break t;case"keydown":case"keyup":f=dx;break;case"focusin":m="focus",f=Ua;break;case"focusout":m="blur",f=Ua;break;case"beforeblur":case"afterblur":f=Ua;break;case"click":if(e.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=cu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=tx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=gx;break;case Jh:case jh:case Qh:f=nx;break;case $h:f=vx;break;case"scroll":case"scrollend":f=Qv;break;case"wheel":f=Mx;break;case"copy":case"cut":case"paste":f=ax;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=iu;break;case"toggle":case"beforetoggle":f=Lx}var L=(t&4)!==0,v=!L&&(c==="scroll"||c==="scrollend"),p=L?h!==null?h+"Capture":null:h;L=[];for(var x=o,z;x!==null;){var M=x;if(z=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||z===null||p===null||(M=Q8(x,p),M!=null&&L.push(s5(x,M,z))),v)break;x=x.return}0<L.length&&(h=new f(h,m,null,e,u),d.push({event:h,listeners:L}))}}if((t&7)===0){t:{if(h=c==="mouseover"||c==="pointerover",f=c==="mouseout"||c==="pointerout",h&&e!==M9&&(m=e.relatedTarget||e.fromElement)&&(K6(m)||m[_e]))break t;if((f||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,f?(m=e.relatedTarget||e.toElement,f=o,m=m?K6(m):null,m!==null&&(v=h5(m),L=m.tag,m!==v||L!==5&&L!==27&&L!==6)&&(m=null)):(f=null,m=o),f!==m)){if(L=cu,M="onMouseLeave",p="onMouseEnter",x="mouse",(c==="pointerout"||c==="pointerover")&&(L=iu,M="onPointerLeave",p="onPointerEnter",x="pointer"),v=f==null?h:N8(f),z=m==null?h:N8(m),h=new L(M,x+"leave",f,e,u),h.target=v,h.relatedTarget=z,M=null,K6(u)===o&&(L=new L(p,x+"enter",m,e,u),L.target=z,L.relatedTarget=v,M=L),v=M,f&&m)e:{for(L=xM,p=f,x=m,z=0,M=p;M;M=L(M))z++;M=0;for(var w=x;w;w=L(w))M++;for(;0<z-M;)p=L(p),z--;for(;0<M-z;)x=L(x),M--;for(;z--;){if(p===x||x!==null&&p===x.alternate){L=p;break e}p=L(p),x=L(x)}L=null}else L=null;f!==null&&Ju(d,h,f,L,!1),m!==null&&v!==null&&Ju(d,v,m,L,!0)}}t:{if(h=o?N8(o):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var S=lu;else if(su(h))if(Xh)S=Bx;else{S=Tx;var g=Ax}else f=h.nodeName,!f||f.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?o&&lr(o.elementType)&&(S=lu):S=Ex;if(S&&(S=S(c,o))){Wh(d,S,e,u);break t}g&&g(c,h,o),c==="focusout"&&o&&h.type==="number"&&o.memoizedProps.value!=null&&x9(h,"number",h.value)}switch(g=o?N8(o):window,c){case"focusin":(su(g)||g.contentEditable==="true")&&(Q6=g,L9=o,H8=null);break;case"focusout":H8=L9=Q6=null;break;case"mousedown":C9=!0;break;case"contextmenu":case"mouseup":case"dragend":C9=!1,du(d,e,u);break;case"selectionchange":if(Rx)break;case"keydown":case"keyup":du(d,e,u)}var y;if(dr)t:{switch(c){case"compositionstart":var E="onCompositionStart";break t;case"compositionend":E="onCompositionEnd";break t;case"compositionupdate":E="onCompositionUpdate";break t}E=void 0}else j6?Gh(c,e)&&(E="onCompositionEnd"):c==="keydown"&&e.keyCode===229&&(E="onCompositionStart");E&&(Vh&&e.locale!=="ko"&&(j6||E!=="onCompositionStart"?E==="onCompositionEnd"&&j6&&(y=Hh()):(dt=u,ur="value"in dt?dt.value:dt.textContent,j6=!0)),g=Rc(o,E),0<g.length&&(E=new nu(E,c,null,e,u),d.push({event:E,listeners:g}),y?E.data=y:(y=kh(e),y!==null&&(E.data=y)))),(y=_x?yx(c,e):Sx(c,e))&&(E=Rc(o,"onBeforeInput"),0<E.length&&(g=new nu("onBeforeInput","beforeinput",null,e,u),d.push({event:g,listeners:E}),g.data=y)),mM(d,c,o,e,u)}Hf(d,t)})}function s5(c,t,e){return{instance:c,listener:t,currentTarget:e}}function Rc(c,t){for(var e=t+"Capture",n=[];c!==null;){var i=c,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Q8(c,e),i!=null&&n.unshift(s5(c,i,a)),i=Q8(c,t),i!=null&&n.push(s5(c,i,a))),c.tag===3)return n;c=c.return}return[]}function xM(c){if(c===null)return null;do c=c.return;while(c&&c.tag!==5&&c.tag!==27);return c||null}function Ju(c,t,e,n,i){for(var a=t._reactName,r=[];e!==null&&e!==n;){var s=e,l=s.alternate,o=s.stateNode;if(s=s.tag,l!==null&&l===n)break;s!==5&&s!==26&&s!==27||o===null||(l=o,i?(o=Q8(e,a),o!=null&&r.unshift(s5(e,o,l))):i||(o=Q8(e,a),o!=null&&r.push(s5(e,o,l)))),e=e.return}r.length!==0&&c.push({event:t,listeners:r})}var MM=/\r\n?/g,zM=/\u0000|\uFFFD/g;function ju(c){return(typeof c=="string"?c:""+c).replace(MM,`
`).replace(zM,"")}function Gf(c,t){return t=ju(t),ju(c)===t}function m2(c,t,e,n,i,a){switch(e){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||pe(c,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&pe(c,""+n);break;case"className":U7(c,"class",n);break;case"tabIndex":U7(c,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":U7(c,e,n);break;case"style":Ph(c,n,a);break;case"data":if(t!=="object"){U7(c,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||e!=="href")){c.removeAttribute(e);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){c.removeAttribute(e);break}n=j7(""+n),c.setAttribute(e,n);break;case"action":case"formAction":if(typeof n=="function"){c.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(e==="formAction"?(t!=="input"&&m2(c,t,"name",i.name,i,null),m2(c,t,"formEncType",i.formEncType,i,null),m2(c,t,"formMethod",i.formMethod,i,null),m2(c,t,"formTarget",i.formTarget,i,null)):(m2(c,t,"encType",i.encType,i,null),m2(c,t,"method",i.method,i,null),m2(c,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){c.removeAttribute(e);break}n=j7(""+n),c.setAttribute(e,n);break;case"onClick":n!=null&&(c.onclick=b0);break;case"onScroll":n!=null&&$1("scroll",c);break;case"onScrollEnd":n!=null&&$1("scrollend",c);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error($(61));if(e=n.__html,e!=null){if(i.children!=null)throw Error($(60));c.innerHTML=e}}break;case"multiple":c.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":c.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){c.removeAttribute("xlink:href");break}e=j7(""+n),c.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?c.setAttribute(e,""+n):c.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?c.setAttribute(e,""):c.removeAttribute(e);break;case"capture":case"download":n===!0?c.setAttribute(e,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?c.setAttribute(e,n):c.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?c.setAttribute(e,n):c.removeAttribute(e);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?c.removeAttribute(e):c.setAttribute(e,n);break;case"popover":$1("beforetoggle",c),$1("toggle",c),J7(c,"popover",n);break;case"xlinkActuate":M0(c,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":M0(c,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":M0(c,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":M0(c,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":M0(c,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":M0(c,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":M0(c,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":M0(c,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":M0(c,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":J7(c,"is",n);break;case"innerText":case"textContent":break;default:(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(e=Jv.get(e)||e,J7(c,e,n))}}function q9(c,t,e,n,i,a){switch(e){case"style":Ph(c,n,a);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error($(61));if(e=n.__html,e!=null){if(i.children!=null)throw Error($(60));c.innerHTML=e}}break;case"children":typeof n=="string"?pe(c,n):(typeof n=="number"||typeof n=="bigint")&&pe(c,""+n);break;case"onScroll":n!=null&&$1("scroll",c);break;case"onScrollEnd":n!=null&&$1("scrollend",c);break;case"onClick":n!=null&&(c.onclick=b0);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Fh.hasOwnProperty(e))t:{if(e[0]==="o"&&e[1]==="n"&&(i=e.endsWith("Capture"),t=e.slice(2,i?e.length-7:void 0),a=c[G3]||null,a=a!=null?a[e]:null,typeof a=="function"&&c.removeEventListener(t,a,i),typeof n=="function")){typeof a!="function"&&a!==null&&(e in c?c[e]=null:c.hasAttribute(e)&&c.removeAttribute(e)),c.addEventListener(t,n,i);break t}e in c?c[e]=n:n===!0?c.setAttribute(e,""):J7(c,e,n)}}}function f3(c,t,e){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$1("error",c),$1("load",c);var n=!1,i=!1,a;for(a in e)if(e.hasOwnProperty(a)){var r=e[a];if(r!=null)switch(a){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error($(137,t));default:m2(c,t,a,r,e,null)}}i&&m2(c,t,"srcSet",e.srcSet,e,null),n&&m2(c,t,"src",e.src,e,null);return;case"input":$1("invalid",c);var s=a=r=i=null,l=null,o=null;for(n in e)if(e.hasOwnProperty(n)){var u=e[n];if(u!=null)switch(n){case"name":i=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":o=u;break;case"value":a=u;break;case"defaultValue":s=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error($(137,t));break;default:m2(c,t,n,u,e,null)}}Nh(c,a,s,l,o,r,i,!1);return;case"select":$1("invalid",c),n=r=a=null;for(i in e)if(e.hasOwnProperty(i)&&(s=e[i],s!=null))switch(i){case"value":a=s;break;case"defaultValue":r=s;break;case"multiple":n=s;default:m2(c,t,i,s,e,null)}t=a,e=r,c.multiple=!!n,t!=null?re(c,!!n,t,!1):e!=null&&re(c,!!n,e,!0);return;case"textarea":$1("invalid",c),a=i=n=null;for(r in e)if(e.hasOwnProperty(r)&&(s=e[r],s!=null))switch(r){case"value":n=s;break;case"defaultValue":i=s;break;case"children":a=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error($(91));break;default:m2(c,t,r,s,e,null)}Ih(c,n,i,a);return;case"option":for(l in e)e.hasOwnProperty(l)&&(n=e[l],n!=null)&&(l==="selected"?c.selected=n&&typeof n!="function"&&typeof n!="symbol":m2(c,t,l,n,e,null));return;case"dialog":$1("beforetoggle",c),$1("toggle",c),$1("cancel",c),$1("close",c);break;case"iframe":case"object":$1("load",c);break;case"video":case"audio":for(n=0;n<r5.length;n++)$1(r5[n],c);break;case"image":$1("error",c),$1("load",c);break;case"details":$1("toggle",c);break;case"embed":case"source":case"link":$1("error",c),$1("load",c);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in e)if(e.hasOwnProperty(o)&&(n=e[o],n!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error($(137,t));default:m2(c,t,o,n,e,null)}return;default:if(lr(t)){for(u in e)e.hasOwnProperty(u)&&(n=e[u],n!==void 0&&q9(c,t,u,n,e,void 0));return}}for(s in e)e.hasOwnProperty(s)&&(n=e[s],n!=null&&m2(c,t,s,n,e,null))}function LM(c,t,e,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,a=null,r=null,s=null,l=null,o=null,u=null;for(f in e){var d=e[f];if(e.hasOwnProperty(f)&&d!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":l=d;default:n.hasOwnProperty(f)||m2(c,t,f,null,n,d)}}for(var h in n){var f=n[h];if(d=e[h],n.hasOwnProperty(h)&&(f!=null||d!=null))switch(h){case"type":a=f;break;case"name":i=f;break;case"checked":o=f;break;case"defaultChecked":u=f;break;case"value":r=f;break;case"defaultValue":s=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error($(137,t));break;default:f!==d&&m2(c,t,h,f,n,d)}}v9(c,r,s,l,o,u,a,i);return;case"select":f=r=s=h=null;for(a in e)if(l=e[a],e.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":f=l;default:n.hasOwnProperty(a)||m2(c,t,a,null,n,l)}for(i in n)if(a=n[i],l=e[i],n.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case"value":h=a;break;case"defaultValue":s=a;break;case"multiple":r=a;default:a!==l&&m2(c,t,i,a,n,l)}t=s,e=r,n=f,h!=null?re(c,!!e,h,!1):!!n!=!!e&&(t!=null?re(c,!!e,t,!0):re(c,!!e,e?[]:"",!1));return;case"textarea":f=h=null;for(s in e)if(i=e[s],e.hasOwnProperty(s)&&i!=null&&!n.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:m2(c,t,s,null,n,i)}for(r in n)if(i=n[r],a=e[r],n.hasOwnProperty(r)&&(i!=null||a!=null))switch(r){case"value":h=i;break;case"defaultValue":f=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error($(91));break;default:i!==a&&m2(c,t,r,i,n,a)}Uh(c,h,f);return;case"option":for(var m in e)h=e[m],e.hasOwnProperty(m)&&h!=null&&!n.hasOwnProperty(m)&&(m==="selected"?c.selected=!1:m2(c,t,m,null,n,h));for(l in n)h=n[l],f=e[l],n.hasOwnProperty(l)&&h!==f&&(h!=null||f!=null)&&(l==="selected"?c.selected=h&&typeof h!="function"&&typeof h!="symbol":m2(c,t,l,h,n,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var L in e)h=e[L],e.hasOwnProperty(L)&&h!=null&&!n.hasOwnProperty(L)&&m2(c,t,L,null,n,h);for(o in n)if(h=n[o],f=e[o],n.hasOwnProperty(o)&&h!==f&&(h!=null||f!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error($(137,t));break;default:m2(c,t,o,h,n,f)}return;default:if(lr(t)){for(var v in e)h=e[v],e.hasOwnProperty(v)&&h!==void 0&&!n.hasOwnProperty(v)&&q9(c,t,v,void 0,n,h);for(u in n)h=n[u],f=e[u],!n.hasOwnProperty(u)||h===f||h===void 0&&f===void 0||q9(c,t,u,h,n,f);return}}for(var p in e)h=e[p],e.hasOwnProperty(p)&&h!=null&&!n.hasOwnProperty(p)&&m2(c,t,p,null,n,h);for(d in n)h=n[d],f=e[d],!n.hasOwnProperty(d)||h===f||h==null&&f==null||m2(c,t,d,h,n,f)}function Qu(c){switch(c){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function CM(){if(typeof performance.getEntriesByType=="function"){for(var c=0,t=0,e=performance.getEntriesByType("resource"),n=0;n<e.length;n++){var i=e[n],a=i.transferSize,r=i.initiatorType,s=i.duration;if(a&&s&&Qu(r)){for(r=0,s=i.responseEnd,n+=1;n<e.length;n++){var l=e[n],o=l.startTime;if(o>s)break;var u=l.transferSize,d=l.initiatorType;u&&Qu(d)&&(l=l.responseEnd,r+=u*(l<s?1:(s-o)/(l-o)))}if(--n,t+=8*(a+r)/(i.duration/1e3),c++,10<c)break}}if(0<c)return t/c/1e6}return navigator.connection&&(c=navigator.connection.downlink,typeof c=="number")?c:5}var Z9=null,Y9=null;function Dc(c){return c.nodeType===9?c:c.ownerDocument}function $u(c){switch(c){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kf(c,t){if(c===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return c===1&&t==="foreignObject"?0:c}function K9(c,t){return c==="textarea"||c==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var a9=null;function _M(){var c=window.event;return c&&c.type==="popstate"?c===a9?!1:(a9=c,!0):(a9=null,!1)}var Wf=typeof setTimeout=="function"?setTimeout:void 0,yM=typeof clearTimeout=="function"?clearTimeout:void 0,th=typeof Promise=="function"?Promise:void 0,SM=typeof queueMicrotask=="function"?queueMicrotask:typeof th<"u"?function(c){return th.resolve(null).then(c).catch(wM)}:Wf;function wM(c){setTimeout(function(){throw c})}function Et(c){return c==="head"}function eh(c,t){var e=t,n=0;do{var i=e.nextSibling;if(c.removeChild(e),i&&i.nodeType===8)if(e=i.data,e==="/$"||e==="/&"){if(n===0){c.removeChild(i),Ce(t);return}n--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")n++;else if(e==="html")J8(c.ownerDocument.documentElement);else if(e==="head"){e=c.ownerDocument.head,J8(e);for(var a=e.firstChild;a;){var r=a.nextSibling,s=a.nodeName;a[g5]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&a.rel.toLowerCase()==="stylesheet"||e.removeChild(a),a=r}}else e==="body"&&J8(c.ownerDocument.body);e=i}while(e);Ce(t)}function ch(c,t){var e=c;c=0;do{var n=e.nextSibling;if(e.nodeType===1?t?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(t?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),n&&n.nodeType===8)if(e=n.data,e==="/$"){if(c===0)break;c--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||c++;e=n}while(e)}function J9(c){var t=c.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var e=t;switch(t=t.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":J9(e),sr(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}c.removeChild(e)}}function bM(c,t,e,n){for(;c.nodeType===1;){var i=e;if(c.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(c.nodeName!=="INPUT"||c.type!=="hidden"))break}else if(n){if(!c[g5])switch(t){case"meta":if(!c.hasAttribute("itemprop"))break;return c;case"link":if(a=c.getAttribute("rel"),a==="stylesheet"&&c.hasAttribute("data-precedence"))break;if(a!==i.rel||c.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||c.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||c.getAttribute("title")!==(i.title==null?null:i.title))break;return c;case"style":if(c.hasAttribute("data-precedence"))break;return c;case"script":if(a=c.getAttribute("src"),(a!==(i.src==null?null:i.src)||c.getAttribute("type")!==(i.type==null?null:i.type)||c.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&c.hasAttribute("async")&&!c.hasAttribute("itemprop"))break;return c;default:return c}}else if(t==="input"&&c.type==="hidden"){var a=i.name==null?null:""+i.name;if(i.type==="hidden"&&c.getAttribute("name")===a)return c}else return c;if(c=C4(c.nextSibling),c===null)break}return null}function AM(c,t,e){if(t==="")return null;for(;c.nodeType!==3;)if((c.nodeType!==1||c.nodeName!=="INPUT"||c.type!=="hidden")&&!e||(c=C4(c.nextSibling),c===null))return null;return c}function Xf(c,t){for(;c.nodeType!==8;)if((c.nodeType!==1||c.nodeName!=="INPUT"||c.type!=="hidden")&&!t||(c=C4(c.nextSibling),c===null))return null;return c}function j9(c){return c.data==="$?"||c.data==="$~"}function Q9(c){return c.data==="$!"||c.data==="$?"&&c.ownerDocument.readyState!=="loading"}function TM(c,t){var e=c.ownerDocument;if(c.data==="$~")c._reactRetry=t;else if(c.data!=="$?"||e.readyState!=="loading")t();else{var n=function(){t(),e.removeEventListener("DOMContentLoaded",n)};e.addEventListener("DOMContentLoaded",n),c._reactRetry=n}}function C4(c){for(;c!=null;c=c.nextSibling){var t=c.nodeType;if(t===1||t===3)break;if(t===8){if(t=c.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return c}var $9=null;function nh(c){c=c.nextSibling;for(var t=0;c;){if(c.nodeType===8){var e=c.data;if(e==="/$"||e==="/&"){if(t===0)return C4(c.nextSibling);t--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||t++}c=c.nextSibling}return null}function ih(c){c=c.previousSibling;for(var t=0;c;){if(c.nodeType===8){var e=c.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(t===0)return c;t--}else e!=="/$"&&e!=="/&"||t++}c=c.previousSibling}return null}function qf(c,t,e){switch(t=Dc(e),c){case"html":if(c=t.documentElement,!c)throw Error($(452));return c;case"head":if(c=t.head,!c)throw Error($(453));return c;case"body":if(c=t.body,!c)throw Error($(454));return c;default:throw Error($(451))}}function J8(c){for(var t=c.attributes;t.length;)c.removeAttributeNode(t[0]);sr(c)}var _4=new Map,ah=new Set;function Nc(c){return typeof c.getRootNode=="function"?c.getRootNode():c.nodeType===9?c:c.ownerDocument}var I0=h2.d;h2.d={f:EM,r:BM,D:FM,C:RM,L:DM,m:NM,X:IM,S:UM,M:PM};function EM(){var c=I0.f(),t=Qc();return c||t}function BM(c){var t=ye(c);t!==null&&t.tag===5&&t.type==="form"?Pd(t):I0.r(c)}var Ae=typeof document>"u"?null:document;function Zf(c,t,e){var n=Ae;if(n&&typeof t=="string"&&t){var i=x4(t);i='link[rel="'+c+'"][href="'+i+'"]',typeof e=="string"&&(i+='[crossorigin="'+e+'"]'),ah.has(i)||(ah.add(i),c={rel:c,crossOrigin:e,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),f3(t,"link",c),a3(t),n.head.appendChild(t)))}}function FM(c){I0.D(c),Zf("dns-prefetch",c,null)}function RM(c,t){I0.C(c,t),Zf("preconnect",c,t)}function DM(c,t,e){I0.L(c,t,e);var n=Ae;if(n&&c&&t){var i='link[rel="preload"][as="'+x4(t)+'"]';t==="image"&&e&&e.imageSrcSet?(i+='[imagesrcset="'+x4(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(i+='[imagesizes="'+x4(e.imageSizes)+'"]')):i+='[href="'+x4(c)+'"]';var a=i;switch(t){case"style":a=Le(c);break;case"script":a=Te(c)}_4.has(a)||(c=T2({rel:"preload",href:t==="image"&&e&&e.imageSrcSet?void 0:c,as:t},e),_4.set(a,c),n.querySelector(i)!==null||t==="style"&&n.querySelector(L5(a))||t==="script"&&n.querySelector(C5(a))||(t=n.createElement("link"),f3(t,"link",c),a3(t),n.head.appendChild(t)))}}function NM(c,t){I0.m(c,t);var e=Ae;if(e&&c){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+x4(n)+'"][href="'+x4(c)+'"]',a=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Te(c)}if(!_4.has(a)&&(c=T2({rel:"modulepreload",href:c},t),_4.set(a,c),e.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(C5(a)))return}n=e.createElement("link"),f3(n,"link",c),a3(n),e.head.appendChild(n)}}}function UM(c,t,e){I0.S(c,t,e);var n=Ae;if(n&&c){var i=ae(n).hoistableStyles,a=Le(c);t=t||"default";var r=i.get(a);if(!r){var s={loading:0,preload:null};if(r=n.querySelector(L5(a)))s.loading=5;else{c=T2({rel:"stylesheet",href:c,"data-precedence":t},e),(e=_4.get(a))&&qr(c,e);var l=r=n.createElement("link");a3(l),f3(l,"link",c),l._p=new Promise(function(o,u){l.onload=o,l.onerror=u}),l.addEventListener("load",function(){s.loading|=1}),l.addEventListener("error",function(){s.loading|=2}),s.loading|=4,sc(r,t,n)}r={type:"stylesheet",instance:r,count:1,state:s},i.set(a,r)}}}function IM(c,t){I0.X(c,t);var e=Ae;if(e&&c){var n=ae(e).hoistableScripts,i=Te(c),a=n.get(i);a||(a=e.querySelector(C5(i)),a||(c=T2({src:c,async:!0},t),(t=_4.get(i))&&Zr(c,t),a=e.createElement("script"),a3(a),f3(a,"link",c),e.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},n.set(i,a))}}function PM(c,t){I0.M(c,t);var e=Ae;if(e&&c){var n=ae(e).hoistableScripts,i=Te(c),a=n.get(i);a||(a=e.querySelector(C5(i)),a||(c=T2({src:c,async:!0,type:"module"},t),(t=_4.get(i))&&Zr(c,t),a=e.createElement("script"),a3(a),f3(a,"link",c),e.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},n.set(i,a))}}function rh(c,t,e,n){var i=(i=mt.current)?Nc(i):null;if(!i)throw Error($(446));switch(c){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(t=Le(e.href),e=ae(i).hoistableStyles,n=e.get(t),n||(n={type:"style",instance:null,count:0,state:null},e.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){c=Le(e.href);var a=ae(i).hoistableStyles,r=a.get(c);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(c,r),(a=i.querySelector(L5(c)))&&!a._p&&(r.instance=a,r.state.loading=5),_4.has(c)||(e={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},_4.set(c,e),a||OM(i,c,e,r.state))),t&&n===null)throw Error($(528,""));return r}if(t&&n!==null)throw Error($(529,""));return null;case"script":return t=e.async,e=e.src,typeof e=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Te(e),e=ae(i).hoistableScripts,n=e.get(t),n||(n={type:"script",instance:null,count:0,state:null},e.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error($(444,c))}}function Le(c){return'href="'+x4(c)+'"'}function L5(c){return'link[rel="stylesheet"]['+c+"]"}function Yf(c){return T2({},c,{"data-precedence":c.precedence,precedence:null})}function OM(c,t,e,n){c.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=c.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),f3(t,"link",e),a3(t),c.head.appendChild(t))}function Te(c){return'[src="'+x4(c)+'"]'}function C5(c){return"script[async]"+c}function sh(c,t,e){if(t.count++,t.instance===null)switch(t.type){case"style":var n=c.querySelector('style[data-href~="'+x4(e.href)+'"]');if(n)return t.instance=n,a3(n),n;var i=T2({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return n=(c.ownerDocument||c).createElement("style"),a3(n),f3(n,"style",i),sc(n,e.precedence,c),t.instance=n;case"stylesheet":i=Le(e.href);var a=c.querySelector(L5(i));if(a)return t.state.loading|=4,t.instance=a,a3(a),a;n=Yf(e),(i=_4.get(i))&&qr(n,i),a=(c.ownerDocument||c).createElement("link"),a3(a);var r=a;return r._p=new Promise(function(s,l){r.onload=s,r.onerror=l}),f3(a,"link",n),t.state.loading|=4,sc(a,e.precedence,c),t.instance=a;case"script":return a=Te(e.src),(i=c.querySelector(C5(a)))?(t.instance=i,a3(i),i):(n=e,(i=_4.get(a))&&(n=T2({},e),Zr(n,i)),c=c.ownerDocument||c,i=c.createElement("script"),a3(i),f3(i,"link",n),c.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error($(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,sc(n,e.precedence,c));return t.instance}function sc(c,t,e){for(var n=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,a=i,r=0;r<n.length;r++){var s=n[r];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(c,a.nextSibling):(t=e.nodeType===9?e.head:e,t.insertBefore(c,t.firstChild))}function qr(c,t){c.crossOrigin==null&&(c.crossOrigin=t.crossOrigin),c.referrerPolicy==null&&(c.referrerPolicy=t.referrerPolicy),c.title==null&&(c.title=t.title)}function Zr(c,t){c.crossOrigin==null&&(c.crossOrigin=t.crossOrigin),c.referrerPolicy==null&&(c.referrerPolicy=t.referrerPolicy),c.integrity==null&&(c.integrity=t.integrity)}var lc=null;function lh(c,t,e){if(lc===null){var n=new Map,i=lc=new Map;i.set(e,n)}else i=lc,n=i.get(e),n||(n=new Map,i.set(e,n));if(n.has(c))return n;for(n.set(c,null),e=e.getElementsByTagName(c),i=0;i<e.length;i++){var a=e[i];if(!(a[g5]||a[u3]||c==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=c+r;var s=n.get(r);s?s.push(a):n.set(r,[a])}}return n}function oh(c,t,e){c=c.ownerDocument||c,c.head.insertBefore(e,t==="title"?c.querySelector("head > title"):null)}function HM(c,t,e){if(e===1||t.itemProp!=null)return!1;switch(c){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(c=t.disabled,typeof t.precedence=="string"&&c==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Kf(c){return!(c.type==="stylesheet"&&(c.state.loading&3)===0)}function VM(c,t,e,n){if(e.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var i=Le(n.href),a=t.querySelector(L5(i));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(c.count++,c=Uc.bind(c),t.then(c,c)),e.state.loading|=4,e.instance=a,a3(a);return}a=t.ownerDocument||t,n=Yf(n),(i=_4.get(i))&&qr(n,i),a=a.createElement("link"),a3(a);var r=a;r._p=new Promise(function(s,l){r.onload=s,r.onerror=l}),f3(a,"link",n),e.instance=a}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(e,t),(t=e.state.preload)&&(e.state.loading&3)===0&&(c.count++,e=Uc.bind(c),t.addEventListener("load",e),t.addEventListener("error",e))}}var r9=0;function GM(c,t){return c.stylesheets&&c.count===0&&oc(c,c.stylesheets),0<c.count||0<c.imgCount?function(e){var n=setTimeout(function(){if(c.stylesheets&&oc(c,c.stylesheets),c.unsuspend){var a=c.unsuspend;c.unsuspend=null,a()}},6e4+t);0<c.imgBytes&&r9===0&&(r9=62500*CM());var i=setTimeout(function(){if(c.waitingForImages=!1,c.count===0&&(c.stylesheets&&oc(c,c.stylesheets),c.unsuspend)){var a=c.unsuspend;c.unsuspend=null,a()}},(c.imgBytes>r9?50:800)+t);return c.unsuspend=e,function(){c.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Uc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)oc(this,this.stylesheets);else if(this.unsuspend){var c=this.unsuspend;this.unsuspend=null,c()}}}var Ic=null;function oc(c,t){c.stylesheets=null,c.unsuspend!==null&&(c.count++,Ic=new Map,t.forEach(kM,c),Ic=null,Uc.call(c))}function kM(c,t){if(!(t.state.loading&4)){var e=Ic.get(c);if(e)var n=e.get(null);else{e=new Map,Ic.set(c,e);for(var i=c.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<i.length;a++){var r=i[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(e.set(r.dataset.precedence,r),n=r)}n&&e.set(null,n)}i=t.instance,r=i.getAttribute("data-precedence"),a=e.get(r)||n,a===n&&e.set(null,i),e.set(r,i),this.count++,n=Uc.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),a?a.parentNode.insertBefore(i,a.nextSibling):(c=c.nodeType===9?c.head:c,c.insertBefore(i,c.firstChild)),t.state.loading|=4}}var l5={$$typeof:w0,Provider:null,Consumer:null,_currentValue:$t,_currentValue2:$t,_threadCount:0};function WM(c,t,e,n,i,a,r,s,l){this.tag=1,this.containerInfo=c,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fa(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fa(0),this.hiddenUpdates=Fa(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function Jf(c,t,e,n,i,a,r,s,l,o,u,d){return c=new WM(c,t,e,r,l,o,u,d,s),t=1,a===!0&&(t|=24),a=j3(3,null,null,t),c.current=a,a.stateNode=c,t=Mr(),t.refCount++,c.pooledCache=t,t.refCount++,a.memoizedState={element:n,isDehydrated:e,cache:t},Cr(a),c}function jf(c){return c?(c=ee,c):ee}function Qf(c,t,e,n,i,a){i=jf(i),n.context===null?n.context=i:n.pendingContext=i,n=xt(t),n.payload={element:e},a=a===void 0?null:a,a!==null&&(n.callback=a),e=Mt(c,n,t),e!==null&&(V3(e,c,t),G8(e,c,t))}function uh(c,t){if(c=c.memoizedState,c!==null&&c.dehydrated!==null){var e=c.retryLane;c.retryLane=e!==0&&e<t?e:t}}function Yr(c,t){uh(c,t),(c=c.alternate)&&uh(c,t)}function $f(c){if(c.tag===13||c.tag===31){var t=d6(c,67108864);t!==null&&V3(t,c,67108864),Yr(c,67108864)}}function hh(c){if(c.tag===13||c.tag===31){var t=c4();t=ar(t);var e=d6(c,t);e!==null&&V3(e,c,t),Yr(c,t)}}var Pc=!0;function XM(c,t,e,n){var i=U1.T;U1.T=null;var a=h2.p;try{h2.p=2,Kr(c,t,e,n)}finally{h2.p=a,U1.T=i}}function qM(c,t,e,n){var i=U1.T;U1.T=null;var a=h2.p;try{h2.p=8,Kr(c,t,e,n)}finally{h2.p=a,U1.T=i}}function Kr(c,t,e,n){if(Pc){var i=tr(n);if(i===null)i9(c,t,n,Oc,e),dh(c,n);else if(YM(i,c,t,e,n))n.stopPropagation();else if(dh(c,n),t&4&&-1<ZM.indexOf(c)){for(;i!==null;){var a=ye(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=Jt(a.pendingLanes);if(r!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;r;){var l=1<<31-e4(r);s.entanglements[1]|=l,r&=~l}$4(a),(u2&6)===0&&(Ac=$3()+500,z5(0,!1))}}break;case 31:case 13:s=d6(a,2),s!==null&&V3(s,a,2),Qc(),Yr(a,2)}if(a=tr(n),a===null&&i9(c,t,n,Oc,e),a===i)break;i=a}i!==null&&n.stopPropagation()}else i9(c,t,n,null,e)}}function tr(c){return c=or(c),Jr(c)}var Oc=null;function Jr(c){if(Oc=null,c=K6(c),c!==null){var t=h5(c);if(t===null)c=null;else{var e=t.tag;if(e===13){if(c=xh(t),c!==null)return c;c=null}else if(e===31){if(c=Mh(t),c!==null)return c;c=null}else if(e===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;c=null}else t!==c&&(c=null)}}return Oc=c,null}function tp(c){switch(c){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dv()){case _h:return 2;case yh:return 8;case pc:case Nv:return 32;case Sh:return 268435456;default:return 32}default:return 32}}var er=!1,Ct=null,_t=null,yt=null,o5=new Map,u5=new Map,ut=[],ZM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function dh(c,t){switch(c){case"focusin":case"focusout":Ct=null;break;case"dragenter":case"dragleave":_t=null;break;case"mouseover":case"mouseout":yt=null;break;case"pointerover":case"pointerout":o5.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":u5.delete(t.pointerId)}}function B8(c,t,e,n,i,a){return c===null||c.nativeEvent!==a?(c={blockedOn:t,domEventName:e,eventSystemFlags:n,nativeEvent:a,targetContainers:[i]},t!==null&&(t=ye(t),t!==null&&$f(t)),c):(c.eventSystemFlags|=n,t=c.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),c)}function YM(c,t,e,n,i){switch(t){case"focusin":return Ct=B8(Ct,c,t,e,n,i),!0;case"dragenter":return _t=B8(_t,c,t,e,n,i),!0;case"mouseover":return yt=B8(yt,c,t,e,n,i),!0;case"pointerover":var a=i.pointerId;return o5.set(a,B8(o5.get(a)||null,c,t,e,n,i)),!0;case"gotpointercapture":return a=i.pointerId,u5.set(a,B8(u5.get(a)||null,c,t,e,n,i)),!0}return!1}function ep(c){var t=K6(c.target);if(t!==null){var e=h5(t);if(e!==null){if(t=e.tag,t===13){if(t=xh(e),t!==null){c.blockedOn=t,Ko(c.priority,function(){hh(e)});return}}else if(t===31){if(t=Mh(e),t!==null){c.blockedOn=t,Ko(c.priority,function(){hh(e)});return}}else if(t===3&&e.stateNode.current.memoizedState.isDehydrated){c.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}c.blockedOn=null}function uc(c){if(c.blockedOn!==null)return!1;for(var t=c.targetContainers;0<t.length;){var e=tr(c.nativeEvent);if(e===null){e=c.nativeEvent;var n=new e.constructor(e.type,e);M9=n,e.target.dispatchEvent(n),M9=null}else return t=ye(e),t!==null&&$f(t),c.blockedOn=e,!1;t.shift()}return!0}function fh(c,t,e){uc(c)&&e.delete(t)}function KM(){er=!1,Ct!==null&&uc(Ct)&&(Ct=null),_t!==null&&uc(_t)&&(_t=null),yt!==null&&uc(yt)&&(yt=null),o5.forEach(fh),u5.forEach(fh)}function Y7(c,t){c.blockedOn===t&&(c.blockedOn=null,er||(er=!0,Q2.unstable_scheduleCallback(Q2.unstable_NormalPriority,KM)))}var K7=null;function ph(c){K7!==c&&(K7=c,Q2.unstable_scheduleCallback(Q2.unstable_NormalPriority,function(){K7===c&&(K7=null);for(var t=0;t<c.length;t+=3){var e=c[t],n=c[t+1],i=c[t+2];if(typeof n!="function"){if(Jr(n||e)===null)continue;break}var a=ye(e);a!==null&&(c.splice(t,3),t-=3,N9(a,{pending:!0,data:i,method:e.method,action:n},n,i))}}))}function Ce(c){function t(l){return Y7(l,c)}Ct!==null&&Y7(Ct,c),_t!==null&&Y7(_t,c),yt!==null&&Y7(yt,c),o5.forEach(t),u5.forEach(t);for(var e=0;e<ut.length;e++){var n=ut[e];n.blockedOn===c&&(n.blockedOn=null)}for(;0<ut.length&&(e=ut[0],e.blockedOn===null);)ep(e),e.blockedOn===null&&ut.shift();if(e=(c.ownerDocument||c).$$reactFormReplay,e!=null)for(n=0;n<e.length;n+=3){var i=e[n],a=e[n+1],r=i[G3]||null;if(typeof a=="function")r||ph(e);else if(r){var s=null;if(a&&a.hasAttribute("formAction")){if(i=a,r=a[G3]||null)s=r.formAction;else if(Jr(i)!==null)continue}else s=r.action;typeof s=="function"?e[n+1]=s:(e.splice(n,3),n-=3),ph(e)}}}function cp(){function c(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(e,20)}function e(){if(!n&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",c),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(e,100),function(){n=!0,navigation.removeEventListener("navigate",c),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function jr(c){this._internalRoot=c}en.prototype.render=jr.prototype.render=function(c){var t=this._internalRoot;if(t===null)throw Error($(409));var e=t.current,n=c4();Qf(e,n,c,t,null,null)};en.prototype.unmount=jr.prototype.unmount=function(){var c=this._internalRoot;if(c!==null){this._internalRoot=null;var t=c.containerInfo;Qf(c.current,2,null,c,null,null),Qc(),t[_e]=null}};function en(c){this._internalRoot=c}en.prototype.unstable_scheduleHydration=function(c){if(c){var t=Eh();c={blockedOn:null,target:c,priority:t};for(var e=0;e<ut.length&&t!==0&&t<ut[e].priority;e++);ut.splice(e,0,c),e===0&&ep(c)}};var gh=mh.version;if(gh!=="19.2.0")throw Error($(527,gh,"19.2.0"));h2.findDOMNode=function(c){var t=c._reactInternals;if(t===void 0)throw typeof c.render=="function"?Error($(188)):(c=Object.keys(c).join(","),Error($(268,c)));return c=bv(t),c=c!==null?zh(c):null,c=c===null?null:c.stateNode,c};var JM={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:U1,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(F8=__REACT_DEVTOOLS_GLOBAL_HOOK__,!F8.isDisabled&&F8.supportsFiber))try{d5=F8.inject(JM),t4=F8}catch{}var F8;cn.createRoot=function(c,t){if(!vh(c))throw Error($(299));var e=!1,n="",i=qd,a=Zd,r=Yd;return t!=null&&(t.unstable_strictMode===!0&&(e=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Jf(c,1,!1,null,null,e,n,null,i,a,r,cp),c[_e]=t.current,Xr(c),new jr(t)};cn.hydrateRoot=function(c,t,e){if(!vh(c))throw Error($(299));var n=!1,i="",a=qd,r=Zd,s=Yd,l=null;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(r=e.onCaughtError),e.onRecoverableError!==void 0&&(s=e.onRecoverableError),e.formState!==void 0&&(l=e.formState)),t=Jf(c,1,!0,t,e??null,n,i,l,a,r,s,cp),t.context=jf(null),e=t.current,n=c4(),n=ar(n),i=xt(n),i.callback=null,Mt(e,i,n),e=n,t.current.lanes=e,p5(t,e),$4(t),c[_e]=t.current,Xr(c),new en(t)};cn.version="19.2.0"});var rp=q4((zw,ap)=>{"use strict";function ip(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ip)}catch(c){console.error(c)}}ip(),ap.exports=np()});var vp=q4(rn=>{"use strict";var iz=Symbol.for("react.transitional.element"),az=Symbol.for("react.fragment");function mp(c,t,e){var n=null;if(e!==void 0&&(n=""+e),t.key!==void 0&&(n=""+t.key),"key"in t){e={};for(var i in t)i!=="key"&&(e[i]=t[i])}else e=t;return t=e.ref,{$$typeof:iz,type:c,key:n,ref:t!==void 0?t:null,props:e}}rn.Fragment=az;rn.jsx=mp;rn.jsxs=mp});var p6=q4((Dw,xp)=>{"use strict";xp.exports=vp()});function rz(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}function lz(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function Ke(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}function kg(){let c=Ke("canvas");return c.style.display="block",c}function I5(...c){let t="THREE."+c.shift();Je?Je("log",t,...c):console.log(t,...c)}function Wg(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function A1(...c){c=Wg(c);let t="THREE."+c.shift();if(Je)Je("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}function D1(...c){c=Wg(c);let t="THREE."+c.shift();if(Je)Je("error",t,...c);else{let e=c[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...c)}}function b4(...c){let t=c.join(" ");t in Mp||(Mp[t]=!0,A1(...c))}function Xg(c,t,e){return new Promise(function(n,i){function a(){switch(c.clientWaitSync(t,c.SYNC_FLUSH_COMMANDS_BIT,0)){case c.WAIT_FAILED:i();break;case c.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function p0(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(L3[c&255]+L3[c>>8&255]+L3[c>>16&255]+L3[c>>24&255]+"-"+L3[t&255]+L3[t>>8&255]+"-"+L3[t>>16&15|64]+L3[t>>24&255]+"-"+L3[e&63|128]+L3[e>>8&255]+"-"+L3[e>>16&255]+L3[e>>24&255]+L3[n&255]+L3[n>>8&255]+L3[n>>16&255]+L3[n>>24&255]).toLowerCase()}function Q1(c,t,e){return Math.max(t,Math.min(e,c))}function sl(c,t){return(c%t+t)%t}function oz(c,t,e,n,i){return n+(c-t)*(i-n)/(e-t)}function uz(c,t,e){return c!==t?(e-c)/(t-c):0}function D5(c,t,e){return(1-e)*c+e*t}function hz(c,t,e,n){return D5(c,t,1-Math.exp(-e*n))}function dz(c,t=1){return t-Math.abs(sl(c,t*2)-t)}function fz(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*(3-2*c))}function pz(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*c*(c*(c*6-15)+10))}function gz(c,t){return c+Math.floor(Math.random()*(t-c+1))}function mz(c,t){return c+Math.random()*(t-c)}function vz(c){return c*(.5-Math.random())}function xz(c){c!==void 0&&(zp=c);let t=zp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mz(c){return c*R5}function zz(c){return c*y6}function Lz(c){return c>0&&Number.isInteger(c)&&2**Math.round(Math.log2(c))===c}function Cz(c){return Math.pow(2,Math.ceil(Math.log2(c)))}function x7(c){return Math.pow(2,Math.floor(Math.log2(c)))}function _z(c,t,e,n,i){let a=Math.cos,r=Math.sin,s=a(e/2),l=r(e/2),o=a((t+n)/2),u=r((t+n)/2),d=a((t-n)/2),h=r((t-n)/2),f=a((n-t)/2),m=r((n-t)/2);switch(i){case"XYX":c.set(s*u,l*d,l*h,s*o);break;case"YZY":c.set(l*h,s*u,l*d,s*o);break;case"ZXZ":c.set(l*d,l*h,s*u,s*o);break;case"XZX":c.set(s*u,l*m,l*f,s*o);break;case"YXY":c.set(l*f,s*u,l*m,s*o);break;case"ZYZ":c.set(l*m,l*f,s*u,s*o);break;default:A1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ji(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ll(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=ji(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/e,-1)}function ol(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=ji(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*e)}function yz(){let c={enabled:!0,workingColorSpace:F3,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===d2&&(i.r=W0(i.r),i.g=W0(i.g),i.b=W0(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===d2&&(i.r=Xe(i.r),i.g=Xe(i.g),i.b=Xe(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===tt?U5:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return c.define({[F3]:{primaries:t,whitePoint:n,transfer:U5,toXYZ:Cp,fromXYZ:_p,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$2},outputColorSpaceConfig:{drawingBufferColorSpace:$2}},[$2]:{primaries:t,whitePoint:n,transfer:d2,toXYZ:Cp,fromXYZ:_p,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$2}}}),c}function W0(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function Xe(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}function ns(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?qn.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(A1("Texture: Unable to serialize Texture."),{})}function ls(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}function ms(c,t,e,n,i){for(let a=0,r=c.length-3;a<=r;a+=3){v6.fromArray(c,a);let s=i.x*Math.abs(v6.x)+i.y*Math.abs(v6.y)+i.z*Math.abs(v6.z),l=t.dot(v6),o=e.dot(v6),u=n.dot(v6);if(Math.max(-Math.max(l,o,u),Math.min(l,o,u))>s)return!1}return!0}function Fp(c){return c.buffer._uuid===void 0&&(c.buffer._uuid=p0()),c.byteOffset===0&&c.byteLength===c.buffer.byteLength?c.buffer._uuid:c.buffer._uuid+":"+c.byteOffset+":"+c.byteLength}function Vz(c,t,e,n,i,a,r,s){let l;if(t.side===m3?l=n.intersectTriangle(r,a,i,!0,s):l=n.intersectTriangle(i,a,r,t.side===u0,s),l===null)return null;Sn.copy(s),Sn.applyMatrix4(c.matrixWorld);let o=e.ray.origin.distanceTo(Sn);return o<e.near||o>e.far?null:{distance:o,point:Sn.clone(),object:c}}function wn(c,t,e,n,i,a,r,s,l,o){c.getVertexAttribute("position",s,xn),c.getVertexAttribute("position",l,Mn),c.getVertexAttribute("position",o,zn);let u=Vz(c,t,e,n,xn,Mn,zn,Pp);if(u){let d=new N;H5.getBarycoord(Pp,xn,Mn,zn,d),i&&(c.getVertexAttribute("uv",s,Ln),c.getVertexAttribute("uv",l,Cn),c.getVertexAttribute("uv",o,_n),u.uv=new G1().addScaledVector(Ln,d.x).addScaledVector(Cn,d.y).addScaledVector(_n,d.z)),a&&(c.getVertexAttribute("uv1",s,Ln),c.getVertexAttribute("uv1",l,Cn),c.getVertexAttribute("uv1",o,_n),u.uv1=new G1().addScaledVector(Ln,d.x).addScaledVector(Cn,d.y).addScaledVector(_n,d.z)),r&&(c.getVertexAttribute("normal",s,Np),c.getVertexAttribute("normal",l,Up),c.getVertexAttribute("normal",o,Ip),u.normal=new N().addScaledVector(Np,d.x).addScaledVector(Up,d.y).addScaledVector(Ip,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:s,b:l,c:o,normal:new N,materialIndex:0};H5.getNormal(xn,Mn,zn,h.normal),u.face=h,u.barycoord=d}return u}function Bn(c,t,e,n,i,a,r){let s=c.geometry.attributes.position;if(Jn.fromBufferAttribute(s,i),jn.fromBufferAttribute(s,a),e.distanceSqToSegment(Jn,jn,ys,Yp)>n)return;ys.applyMatrix4(c.matrixWorld);let o=t.ray.origin.distanceTo(ys);if(!(o<t.near||o>t.far))return{distance:o,point:Yp.clone().applyMatrix4(c.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:c}}function Qp(c,t,e,n,i,a,r){let s=Ts.distanceSqToPoint(c);if(s<e){let l=new N;Ts.closestPointToPoint(c,l),l.applyMatrix4(n);let o=i.ray.origin.distanceTo(l);if(o<i.near||o>i.far)return;a.push({distance:o,distanceToRay:Math.sqrt(s),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}function U6(c){let t={};for(let e in c){t[e]={};for(let n in c[e]){let i=c[e][n];if($p(i))i.isRenderTargetTexture?(A1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if($p(i[0])){let a=[];for(let r=0,s=i.length;r<s;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function S3(c){let t={};for(let e=0;e<c.length;e++){let n=U6(c[e]);for(let i in n)t[i]=n[i]}return t}function $p(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function Xz(c){let t=[];for(let e=0;e<c.length;e++)t.push(c[e].clone());return t}function ul(c){let t=c.getRenderTarget();return t===null?c.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K1.workingColorSpace}function Ut(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function F5(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}function Yz(c){function t(i,a){return c[i]-c[a]}let e=c.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function tg(c,t,e){let n=c.length,i=new c.constructor(n);for(let a=0,r=0;r!==n;++a){let s=e[a]*t;for(let l=0;l!==t;++l)i[r++]=c[s+l]}return i}function Kz(c,t,e,n){let i=1,a=c[0];for(;a!==void 0&&a[n]===void 0;)a=c[i++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(t.push(a.time),e.push(...r)),a=c[i++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(t.push(a.time),r.toArray(e,e.length)),a=c[i++];while(a!==void 0);else do r=a[n],r!==void 0&&(t.push(a.time),e.push(r)),a=c[i++];while(a!==void 0)}function Kg(c,t,e,n,i){let a=1-c;return a*a*a*t+3*a*a*c*e+3*a*c*c*n+c*c*c*i}function Jz(c,t,e,n,i){let a=1-c;return 3*a*a*(e-t)+6*a*c*(n-e)+3*c*c*(i-n)}function jz(c,t,e,n,i){let a=(c-t)/(i-t);for(let r=0;r<8;r++){let s=Kg(a,t,e,n,i)-c;if(Math.abs(s)<1e-10)break;let l=Jz(a,t,e,n,i);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-s/l))}return a}function eg(c,t){for(let e=0,n=c.length;e!==n;e+=2)c[e]+=t}function cg(c,t){for(let e=0,n=c.length;e!==n;e+=2)c[e]*=t}function Qz(c){switch(c.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Y0;case"vector":case"vector2":case"vector3":case"vector4":return Ht;case"color":return Q5;case"quaternion":return K0;case"bool":case"boolean":return Z0;case"string":return J0}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+c)}function $z(c){if(c.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Qz(c.type);if(c.times===void 0){let n=[],i=[];Kz(c.keys,n,i,"value"),c.times=n,c.values=i}let e;return t.parse!==void 0?e=t.parse(c):e=new t(c.name,c.times,c.values,c.interpolation),F5(c.settings)&&(e.settings={inTangents:Ut(c.settings.inTangents,Float32Array),outTangents:Ut(c.settings.outTangents,Float32Array)}),e}function ng(c){try{let t=c.slice(c.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function fl(c,t,e,n){let i=oL(n);switch(e){case $s:return c*t;case gi:return c*t/i.components*i.byteLength;case mi:return c*t/i.components*i.byteLength;case Gt:return c*t*2/i.components*i.byteLength;case vi:return c*t*2/i.components*i.byteLength;case tl:return c*t*3/i.components*i.byteLength;case T4:return c*t*4/i.components*i.byteLength;case xi:return c*t*4/i.components*i.byteLength;case u7:case h7:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case d7:case f7:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case zi:case Ci:return Math.max(c,16)*Math.max(t,8)/4;case Mi:case Li:return Math.max(c,8)*Math.max(t,8)/2;case _i:case yi:case wi:case bi:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case Si:case p7:case Ai:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Ti:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Ei:return Math.floor((c+4)/5)*Math.floor((t+3)/4)*16;case Bi:return Math.floor((c+4)/5)*Math.floor((t+4)/5)*16;case Fi:return Math.floor((c+5)/6)*Math.floor((t+4)/5)*16;case Ri:return Math.floor((c+5)/6)*Math.floor((t+5)/6)*16;case Di:return Math.floor((c+7)/8)*Math.floor((t+4)/5)*16;case Ni:return Math.floor((c+7)/8)*Math.floor((t+5)/6)*16;case Ui:return Math.floor((c+7)/8)*Math.floor((t+7)/8)*16;case Ii:return Math.floor((c+9)/10)*Math.floor((t+4)/5)*16;case Pi:return Math.floor((c+9)/10)*Math.floor((t+5)/6)*16;case Oi:return Math.floor((c+9)/10)*Math.floor((t+7)/8)*16;case Hi:return Math.floor((c+9)/10)*Math.floor((t+9)/10)*16;case Vi:return Math.floor((c+11)/12)*Math.floor((t+9)/10)*16;case Gi:return Math.floor((c+11)/12)*Math.floor((t+11)/12)*16;case ki:case Wi:case Xi:return Math.ceil(c/4)*Math.ceil(t/4)*16;case qi:case Zi:return Math.ceil(c/4)*Math.ceil(t/4)*8;case g7:case Yi:return Math.ceil(c/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function oL(c){switch(c){case Z3:case Ks:return{byteLength:1,components:1};case f8:case Js:case k4:return{byteLength:2,components:1};case fi:case pi:return{byteLength:2,components:4};case G4:case di:case N3:return{byteLength:4,components:1};case js:case Qs:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${c}.`)}var lg,Us,og,a7,ug,u8,u0,m3,A4,R6,h8,Is,Ps,Os,hg,D6,dg,fg,pg,gg,mg,vg,xg,Mg,Hs,Vs,zg,Lg,Cg,_g,yg,Sg,wg,bg,Ag,On,Hn,Vn,qe,Gn,kn,Wn,Xn,ui,Tg,Eg,h0,Gs,ks,Ws,r7,Xs,qs,Zs,bs,Bg,Ys,$0,Vt,s7,l7,It,S4,Ze,y2,d8,o7,t3,hi,d0,Z3,Ks,Js,f8,di,G4,N3,k4,fi,pi,N6,js,Qs,$s,tl,T4,n0,f0,gi,mi,Gt,vi,xi,u7,h7,d7,f7,Mi,zi,Li,Ci,_i,yi,Si,wi,bi,p7,Ai,Ti,Ei,Bi,Fi,Ri,Di,Ni,Ui,Ii,Pi,Oi,Hi,Vi,Gi,ki,Wi,Xi,qi,Zi,g7,Yi,Ki,Fg,Rg,C6,_6,In,As,z6,L6,N5,Ji,Dg,el,m7,p8,Ng,v7,Ug,tt,$2,F3,U5,d2,Pn,Ig,Pg,Og,Hg,cl,Vg,Gg,nl,il,al,rl,w4,Ye,sz,Mp,Je,qg,V4,L3,zp,R5,y6,Qi,G1,_3,N,es,Lp,I1,cs,Cp,_p,K1,Be,qn,Sz,je,wz,is,s3,l2,Zn,l4,P5,Yn,W1,Fe,U4,bz,Az,Ft,sn,a4,yp,Sp,i0,O5,Tz,wp,Re,P0,ln,_5,Ez,Bz,bp,Ap,Tp,Ep,Fz,De,as,rs,ss,D2,s4,Rz,Qe,Zg,I4,g6,E1,C3,S6,P4,O0,os,H0,Ne,Ue,Bp,us,hs,ds,fs,ps,gs,H5,y3,V0,O4,on,Ie,Pe,Oe,Rt,Dt,m6,y5,un,hn,v6,Dz,Y2,dn,Nz,g3,$e,t8,B3,Uz,S5,vs,W3,Iz,y4,xs,He,r4,w5,t0,fn,pn,X3,e8,E3,c8,Ms,Pz,Oz,H4,Hz,R3,G0,zs,gn,mn,w6,a0,Rp,x6,vn,Dp,xn,Mn,zn,Np,Up,Ip,Ln,Cn,_n,Ls,yn,Pp,Sn,N2,b5,Op,Hp,Vp,A5,bn,Cs,Gp,_s,V5,n8,i8,kp,Gz,G5,X0,Ve,Wp,An,Xp,kz,T5,E5,b6,M6,Wz,Tn,Pt,qp,Kn,a8,Jn,jn,Zp,B5,En,ys,Yp,A6,Kp,Jp,k5,W5,r8,jp,Ts,Fn,Rn,X5,q5,q0,Z5,Y5,Ot,K5,Yg,qz,Zz,r0,Qn,s0,D3,J5,$n,ti,l0,ei,j5,ci,ni,q3,Z0,Q5,Y0,ii,K0,J0,Ht,T6,c0,ai,Jg,o0,k0,Es,s8,Ge,ri,$5,E6,t7,Ss,ig,ag,l8,Dn,Nn,e0,e7,Nt,rg,sg,p3,Bs,c7,Fs,B6,j0,Rs,F6,Q0,ws,n7,ke,We,o8,si,li,hl,tL,dl,eL,cL,nL,iL,aL,rL,sL,Un,Ds,x2,oi,lL,i7,Ns,pl=Zt(()=>{lg=0,Us=1,og=2,a7=1,ug=2,u8=3,u0=0,m3=1,A4=2,R6=0,h8=1,Is=2,Ps=3,Os=4,hg=5,D6=100,dg=101,fg=102,pg=103,gg=104,mg=200,vg=201,xg=202,Mg=203,Hs=204,Vs=205,zg=206,Lg=207,Cg=208,_g=209,yg=210,Sg=211,wg=212,bg=213,Ag=214,On=0,Hn=1,Vn=2,qe=3,Gn=4,kn=5,Wn=6,Xn=7,ui=0,Tg=1,Eg=2,h0=0,Gs=1,ks=2,Ws=3,r7=4,Xs=5,qs=6,Zs=7,bs="attached",Bg="detached",Ys=300,$0=301,Vt=302,s7=303,l7=304,It=1e3,S4=1001,Ze=1002,y2=1003,d8=1004,o7=1005,t3=1006,hi=1007,d0=1008,Z3=1009,Ks=1010,Js=1011,f8=1012,di=1013,G4=1014,N3=1015,k4=1016,fi=1017,pi=1018,N6=1020,js=35902,Qs=35899,$s=1021,tl=1022,T4=1023,n0=1026,f0=1027,gi=1028,mi=1029,Gt=1030,vi=1031,xi=1033,u7=33776,h7=33777,d7=33778,f7=33779,Mi=35840,zi=35841,Li=35842,Ci=35843,_i=36196,yi=37492,Si=37496,wi=37488,bi=37489,p7=37490,Ai=37491,Ti=37808,Ei=37809,Bi=37810,Fi=37811,Ri=37812,Di=37813,Ni=37814,Ui=37815,Ii=37816,Pi=37817,Oi=37818,Hi=37819,Vi=37820,Gi=37821,ki=36492,Wi=36494,Xi=36495,qi=36283,Zi=36284,g7=36285,Yi=36286,Ki=2200,Fg=2201,Rg=2202,C6=2300,_6=2301,In=2302,As=2303,z6=2400,L6=2401,N5=2402,Ji=2500,Dg=2501,el=0,m7=1,p8=2,Ng=3200,v7=0,Ug=1,tt="",$2="srgb",F3="srgb-linear",U5="linear",d2="srgb",Pn=7680,Ig=519,Pg=512,Og=513,Hg=514,cl=515,Vg=516,Gg=517,nl=518,il=519,al=35044,rl="300 es",w4=2e3,Ye=2001;sz={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sz.Float16Array=Float16Array);Mp={},Je=null;qg={[On]:On,[Vn]:Wn,[Gn]:Gn,[qe]:kn,[Hn]:Hn,[Wn]:Vn,[Xn]:Xn,[kn]:qe},V4=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}},L3=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zp=1234567,R5=Math.PI/180,y6=180/Math.PI;Qi={DEG2RAD:R5,RAD2DEG:y6,generateUUID:p0,clamp:Q1,euclideanModulo:sl,mapLinear:oz,inverseLerp:uz,lerp:D5,damp:hz,pingpong:dz,smoothstep:fz,smootherstep:pz,randInt:gz,randFloat:mz,randFloatSpread:vz,seededRandom:xz,degToRad:Mz,radToDeg:zz,isPowerOfTwo:Lz,ceilPowerOfTwo:Cz,floorPowerOfTwo:x7,setQuaternionFromProperEuler:_z,normalize:ol,denormalize:ll},G1=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Q1(this.x,t.x,e.x),this.y=Q1(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Q1(this.x,t,e),this.y=Q1(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q1(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Q1(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_3=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,s){let l=n[i+0],o=n[i+1],u=n[i+2],d=n[i+3],h=a[r+0],f=a[r+1],m=a[r+2],L=a[r+3];if(d!==L||l!==h||o!==f||u!==m){let v=l*h+o*f+u*m+d*L;v<0&&(h=-h,f=-f,m=-m,L=-L,v=-v);let p=1-s;if(v<.9995){let x=Math.acos(v),z=Math.sin(x);p=Math.sin(p*x)/z,s=Math.sin(s*x)/z,l=l*p+h*s,o=o*p+f*s,u=u*p+m*s,d=d*p+L*s}else{l=l*p+h*s,o=o*p+f*s,u=u*p+m*s,d=d*p+L*s;let x=1/Math.sqrt(l*l+o*o+u*u+d*d);l*=x,o*=x,u*=x,d*=x}}t[e]=l,t[e+1]=o,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,a,r){let s=n[i],l=n[i+1],o=n[i+2],u=n[i+3],d=a[r],h=a[r+1],f=a[r+2],m=a[r+3];return t[e]=s*m+u*d+l*f-o*h,t[e+1]=l*m+u*h+o*d-s*f,t[e+2]=o*m+u*f+s*h-l*d,t[e+3]=u*m-s*d-l*h-o*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,a=t._z,r=t._order,s=Math.cos,l=Math.sin,o=s(n/2),u=s(i/2),d=s(a/2),h=l(n/2),f=l(i/2),m=l(a/2);switch(r){case"XYZ":this._x=h*u*d+o*f*m,this._y=o*f*d-h*u*m,this._z=o*u*m+h*f*d,this._w=o*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+o*f*m,this._y=o*f*d-h*u*m,this._z=o*u*m-h*f*d,this._w=o*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-o*f*m,this._y=o*f*d+h*u*m,this._z=o*u*m+h*f*d,this._w=o*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-o*f*m,this._y=o*f*d+h*u*m,this._z=o*u*m-h*f*d,this._w=o*u*d+h*f*m;break;case"YZX":this._x=h*u*d+o*f*m,this._y=o*f*d+h*u*m,this._z=o*u*m-h*f*d,this._w=o*u*d-h*f*m;break;case"XZY":this._x=h*u*d-o*f*m,this._y=o*f*d-h*u*m,this._z=o*u*m+h*f*d,this._w=o*u*d+h*f*m;break;default:A1("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],s=e[5],l=e[9],o=e[2],u=e[6],d=e[10],h=n+s+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-o)*f,this._z=(r-i)*f}else if(n>s&&n>d){let f=2*Math.sqrt(1+n-s-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+o)/f}else if(s>d){let f=2*Math.sqrt(1+s-n-d);this._w=(a-o)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-s);this._w=(r-i)/f,this._x=(a+o)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Q1(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,s=e._x,l=e._y,o=e._z,u=e._w;return this._x=n*u+r*s+i*o-a*l,this._y=i*u+r*l+a*s-n*o,this._z=a*u+r*o+n*l-i*s,this._w=r*u-n*s-i*l-a*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,s=this.dot(t);s<0&&(n=-n,i=-i,a=-a,r=-r,s=-s);let l=1-e;if(s<.9995){let o=Math.acos(s),u=Math.sin(o);l=Math.sin(l*o)/u,e=Math.sin(e*o)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,s=t.z,l=t.w,o=2*(r*i-s*n),u=2*(s*e-a*i),d=2*(a*n-r*e);return this.x=e+l*o+r*d-s*u,this.y=n+l*u+s*o-a*d,this.z=i+l*d+a*u-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Q1(this.x,t.x,e.x),this.y=Q1(this.y,t.y,e.y),this.z=Q1(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Q1(this.x,t,e),this.y=Q1(this.y,t,e),this.z=Q1(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q1(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,a=t.z,r=e.x,s=e.y,l=e.z;return this.x=i*l-a*s,this.y=a*r-n*l,this.z=n*s-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return es.copy(this).projectOnVector(t),this.sub(es)}reflect(t){return this.sub(es.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Q1(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},es=new N,Lp=new _3,I1=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,a,r,s,l,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,s,l,o)}set(t,e,n,i,a,r,s,l,o){let u=this.elements;return u[0]=t,u[1]=i,u[2]=s,u[3]=e,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,a=this.elements,r=n[0],s=n[3],l=n[6],o=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],L=i[0],v=i[3],p=i[6],x=i[1],z=i[4],M=i[7],w=i[2],S=i[5],g=i[8];return a[0]=r*L+s*x+l*w,a[3]=r*v+s*z+l*S,a[6]=r*p+s*M+l*g,a[1]=o*L+u*x+d*w,a[4]=o*v+u*z+d*S,a[7]=o*p+u*M+d*g,a[2]=h*L+f*x+m*w,a[5]=h*v+f*z+m*S,a[8]=h*p+f*M+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],s=t[5],l=t[6],o=t[7],u=t[8];return e*r*u-e*s*o-n*a*u+n*s*l+i*a*o-i*r*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],s=t[5],l=t[6],o=t[7],u=t[8],d=u*r-s*o,h=s*l-u*a,f=o*a-r*l,m=e*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/m;return t[0]=d*L,t[1]=(i*o-u*n)*L,t[2]=(s*n-i*r)*L,t[3]=h*L,t[4]=(u*e-i*l)*L,t[5]=(i*a-s*e)*L,t[6]=f*L,t[7]=(n*l-o*e)*L,t[8]=(r*e-n*a)*L,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,s){let l=Math.cos(a),o=Math.sin(a);return this.set(n*l,n*o,-n*(l*r+o*s)+r+t,-i*o,i*l,-i*(-o*r+l*s)+s+e,0,0,1),this}scale(t,e){return b4("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cs.makeScale(t,e)),this}rotate(t){return b4("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cs.makeRotation(-t)),this}translate(t,e){return b4("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cs=new I1,Cp=new I1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_p=new I1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);K1=yz();qn=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Be===void 0&&(Be=Ke("canvas")),Be.width=t.width,Be.height=t.height;let i=Be.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Be}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ke("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=W0(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(W0(e[n]/255)*255):e[n]=W0(e[n]);return{data:e,width:t.width,height:t.height}}else return A1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sz=0,je=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sz++}),this.uuid=p0(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,s=i.length;r<s;r++)i[r].isDataTexture?a.push(ns(i[r].image)):a.push(ns(i[r]))}else a=ns(i);n.url=a}return e||(t.images[this.uuid]=n),n}};wz=0,is=new N,s3=class c extends V4{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,n=S4,i=S4,a=t3,r=d0,s=T4,l=Z3,o=c.DEFAULT_ANISOTROPY,u=tt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wz++}),this.uuid=p0(),this.name="",this.source=new je(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=o,this.format=s,this.internalFormat=null,this.type=l,this.offset=new G1(0,0),this.repeat=new G1(1,1),this.center=new G1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I1,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(is).x}get height(){return this.source.getSize(is).y}get depth(){return this.source.getSize(is).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){A1(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){A1(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ys)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case It:t.x=t.x-Math.floor(t.x);break;case S4:t.x=t.x<0?0:1;break;case Ze:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case It:t.y=t.y-Math.floor(t.y);break;case S4:t.y=t.y<0?0:1;break;case Ze:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};s3.DEFAULT_IMAGE=null;s3.DEFAULT_MAPPING=Ys;s3.DEFAULT_ANISOTROPY=1;l2=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Q1(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a,l=t.elements,o=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],L=l[2],v=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-L)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+L)<.1&&Math.abs(m+v)<.1&&Math.abs(o+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(o+1)/2,M=(f+1)/2,w=(p+1)/2,S=(u+h)/4,g=(d+L)/4,y=(m+v)/4;return z>M&&z>w?z<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(z),i=S/n,a=g/n):M>w?M<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(M),n=S/i,a=y/i):w<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(w),n=g/a,i=y/a),this.set(n,i,a,e),this}let x=Math.sqrt((v-m)*(v-m)+(d-L)*(d-L)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(v-m)/x,this.y=(d-L)/x,this.z=(h-u)/x,this.w=Math.acos((o+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Q1(this.x,t.x,e.x),this.y=Q1(this.y,t.y,e.y),this.z=Q1(this.z,t.z,e.z),this.w=Q1(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Q1(this.x,t,e),this.y=Q1(this.y,t,e),this.z=Q1(this.z,t,e),this.w=Q1(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Q1(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zn=class extends V4{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:t3,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new l2(0,0,t,e),this.scissorTest=!1,this.viewport=new l2(0,0,t,e),this.textures=[];let i=n.count;for(let a=0;a<i;a++)this.textures[a]=new s3({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:t3,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let s=this.textures[a],l=s.images?s.images[0]:s.image;l.width=t,l.height=e,l.depth=n,s.isData3DTexture!==!0&&(s.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new je(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},l4=class extends Zn{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},P5=class extends s3{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=y2,this.minFilter=y2,this.wrapR=S4,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Yn=class extends s3{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=y2,this.minFilter=y2,this.wrapR=S4,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},W1=class c{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,a,r,s,l,o,u,d,h,f,m,L,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,s,l,o,u,d,h,f,m,L,v)}set(t,e,n,i,a,r,s,l,o,u,d,h,f,m,L,v){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=a,p[5]=r,p[9]=s,p[13]=l,p[2]=o,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=L,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fe.setFromMatrixColumn(t,0).length(),a=1/Fe.setFromMatrixColumn(t,1).length(),r=1/Fe.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),s=Math.sin(n),l=Math.cos(i),o=Math.sin(i),u=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let h=r*u,f=r*d,m=s*u,L=s*d;e[0]=l*u,e[4]=-l*d,e[8]=o,e[1]=f+m*o,e[5]=h-L*o,e[9]=-s*l,e[2]=L-h*o,e[6]=m+f*o,e[10]=r*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,m=o*u,L=o*d;e[0]=h+L*s,e[4]=m*s-f,e[8]=r*o,e[1]=r*d,e[5]=r*u,e[9]=-s,e[2]=f*s-m,e[6]=L+h*s,e[10]=r*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,m=o*u,L=o*d;e[0]=h-L*s,e[4]=-r*d,e[8]=m+f*s,e[1]=f+m*s,e[5]=r*u,e[9]=L-h*s,e[2]=-r*o,e[6]=s,e[10]=r*l}else if(t.order==="ZYX"){let h=r*u,f=r*d,m=s*u,L=s*d;e[0]=l*u,e[4]=m*o-f,e[8]=h*o+L,e[1]=l*d,e[5]=L*o+h,e[9]=f*o-m,e[2]=-o,e[6]=s*l,e[10]=r*l}else if(t.order==="YZX"){let h=r*l,f=r*o,m=s*l,L=s*o;e[0]=l*u,e[4]=L-h*d,e[8]=m*d+f,e[1]=d,e[5]=r*u,e[9]=-s*u,e[2]=-o*u,e[6]=f*d+m,e[10]=h-L*d}else if(t.order==="XZY"){let h=r*l,f=r*o,m=s*l,L=s*o;e[0]=l*u,e[4]=-d,e[8]=o*u,e[1]=h*d+L,e[5]=r*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=s*u,e[10]=L*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bz,t,Az)}lookAt(t,e,n){let i=this.elements;return a4.subVectors(t,e),a4.lengthSq()===0&&(a4.z=1),a4.normalize(),Ft.crossVectors(n,a4),Ft.lengthSq()===0&&(Math.abs(n.z)===1?a4.x+=1e-4:a4.z+=1e-4,a4.normalize(),Ft.crossVectors(n,a4)),Ft.normalize(),sn.crossVectors(a4,Ft),i[0]=Ft.x,i[4]=sn.x,i[8]=a4.x,i[1]=Ft.y,i[5]=sn.y,i[9]=a4.y,i[2]=Ft.z,i[6]=sn.z,i[10]=a4.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,a=this.elements,r=n[0],s=n[4],l=n[8],o=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],L=n[6],v=n[10],p=n[14],x=n[3],z=n[7],M=n[11],w=n[15],S=i[0],g=i[4],y=i[8],E=i[12],A=i[1],D=i[5],V=i[9],R=i[13],H=i[2],W=i[6],q=i[10],O=i[14],Q=i[3],G=i[7],J=i[11],d1=i[15];return a[0]=r*S+s*A+l*H+o*Q,a[4]=r*g+s*D+l*W+o*G,a[8]=r*y+s*V+l*q+o*J,a[12]=r*E+s*R+l*O+o*d1,a[1]=u*S+d*A+h*H+f*Q,a[5]=u*g+d*D+h*W+f*G,a[9]=u*y+d*V+h*q+f*J,a[13]=u*E+d*R+h*O+f*d1,a[2]=m*S+L*A+v*H+p*Q,a[6]=m*g+L*D+v*W+p*G,a[10]=m*y+L*V+v*q+p*J,a[14]=m*E+L*R+v*O+p*d1,a[3]=x*S+z*A+M*H+w*Q,a[7]=x*g+z*D+M*W+w*G,a[11]=x*y+z*V+M*q+w*J,a[15]=x*E+z*R+M*O+w*d1,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],s=t[5],l=t[9],o=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],L=t[7],v=t[11],p=t[15],x=l*f-o*h,z=s*f-o*d,M=s*h-l*d,w=r*f-o*u,S=r*h-l*u,g=r*d-s*u;return e*(L*x-v*z+p*M)-n*(m*x-v*w+p*S)+i*(m*z-L*w+p*g)-a*(m*M-L*S+v*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],a=t[1],r=t[5],s=t[9],l=t[2],o=t[6],u=t[10];return e*(r*u-s*o)-n*(a*u-s*l)+i*(a*o-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],s=t[5],l=t[6],o=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],L=t[13],v=t[14],p=t[15],x=e*s-n*r,z=e*l-i*r,M=e*o-a*r,w=n*l-i*s,S=n*o-a*s,g=i*o-a*l,y=u*L-d*m,E=u*v-h*m,A=u*p-f*m,D=d*v-h*L,V=d*p-f*L,R=h*p-f*v,H=x*R-z*V+M*D+w*A-S*E+g*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return t[0]=(s*R-l*V+o*D)*W,t[1]=(i*V-n*R-a*D)*W,t[2]=(L*g-v*S+p*w)*W,t[3]=(h*S-d*g-f*w)*W,t[4]=(l*A-r*R-o*E)*W,t[5]=(e*R-i*A+a*E)*W,t[6]=(v*M-m*g-p*z)*W,t[7]=(u*g-h*M+f*z)*W,t[8]=(r*V-s*A+o*y)*W,t[9]=(n*A-e*V-a*y)*W,t[10]=(m*S-L*M+p*x)*W,t[11]=(d*M-u*S-f*x)*W,t[12]=(s*E-r*D-l*y)*W,t[13]=(e*D-n*E+i*y)*W,t[14]=(L*z-m*w-v*x)*W,t[15]=(u*w-d*z+h*x)*W,this}scale(t){let e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,s=t.y,l=t.z,o=a*r,u=a*s;return this.set(o*r+n,o*s-i*l,o*l+i*s,0,o*s+i*l,u*s+n,u*l-i*r,0,o*l-i*s,u*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,a=e._x,r=e._y,s=e._z,l=e._w,o=a+a,u=r+r,d=s+s,h=a*o,f=a*u,m=a*d,L=r*u,v=r*d,p=s*d,x=l*o,z=l*u,M=l*d,w=n.x,S=n.y,g=n.z;return i[0]=(1-(L+p))*w,i[1]=(f+M)*w,i[2]=(m-z)*w,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(h+p))*S,i[6]=(v+x)*S,i[7]=0,i[8]=(m+z)*g,i[9]=(v-x)*g,i[10]=(1-(h+L))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Fe.set(i[0],i[1],i[2]).length(),s=Fe.set(i[4],i[5],i[6]).length(),l=Fe.set(i[8],i[9],i[10]).length();a<0&&(r=-r),U4.copy(this);let o=1/r,u=1/s,d=1/l;return U4.elements[0]*=o,U4.elements[1]*=o,U4.elements[2]*=o,U4.elements[4]*=u,U4.elements[5]*=u,U4.elements[6]*=u,U4.elements[8]*=d,U4.elements[9]*=d,U4.elements[10]*=d,e.setFromRotationMatrix(U4),n.x=r,n.y=s,n.z=l,this}makePerspective(t,e,n,i,a,r,s=w4,l=!1){let o=this.elements,u=2*a/(e-t),d=2*a/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),m,L;if(l)m=a/(r-a),L=r*a/(r-a);else if(s===w4)m=-(r+a)/(r-a),L=-2*r*a/(r-a);else if(s===Ye)m=-r/(r-a),L=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return o[0]=u,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=d,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=L,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,a,r,s=w4,l=!1){let o=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),m,L;if(l)m=1/(r-a),L=r/(r-a);else if(s===w4)m=-2/(r-a),L=-(r+a)/(r-a);else if(s===Ye)m=-1/(r-a),L=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return o[0]=u,o[4]=0,o[8]=0,o[12]=h,o[1]=0,o[5]=d,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=m,o[14]=L,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fe=new N,U4=new W1,bz=new N(0,0,0),Az=new N(1,1,1),Ft=new N,sn=new N,a4=new N,yp=new W1,Sp=new _3,i0=class c{constructor(t=0,e=0,n=0,i=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,a=i[0],r=i[4],s=i[8],l=i[1],o=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Q1(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Q1(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,f),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Q1(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Q1(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(Q1(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,o),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(s,f));break;case"XZY":this._z=Math.asin(-Q1(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,o),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:A1("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};i0.DEFAULT_ORDER="XYZ";O5=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tz=0,wp=new N,Re=new _3,P0=new W1,ln=new N,_5=new N,Ez=new N,Bz=new _3,bp=new N(1,0,0),Ap=new N(0,1,0),Tp=new N(0,0,1),Ep={type:"added"},Fz={type:"removed"},De={type:"childadded",child:null},as={type:"childremoved",child:null},rs=!0,ss=!0,D2=class c extends V4{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tz++}),this.uuid=p0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new N,e=new i0,n=new _3,i=new N(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W1},normalMatrix:{value:new I1}}),this.matrix=new W1,this.matrixWorld=new W1,this.matrixAutoUpdate=rs,this.matrixWorldAutoUpdate=ss,this.matrixWorldNeedsUpdate=!1,this.layers=new O5,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Re.setFromAxisAngle(t,e),this.quaternion.multiply(Re),this}rotateOnWorldAxis(t,e){return Re.setFromAxisAngle(t,e),this.quaternion.premultiply(Re),this}rotateX(t){return this.rotateOnAxis(bp,t)}rotateY(t){return this.rotateOnAxis(Ap,t)}rotateZ(t){return this.rotateOnAxis(Tp,t)}translateOnAxis(t,e){return wp.copy(t).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bp,t)}translateY(t){return this.translateOnAxis(Ap,t)}translateZ(t){return this.translateOnAxis(Tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(P0.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ln.copy(t):ln.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_5.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?P0.lookAt(_5,ln,this.up):P0.lookAt(ln,_5,this.up),this.quaternion.setFromRotationMatrix(P0),i&&(P0.extractRotation(i.matrixWorld),Re.setFromRotationMatrix(P0),this.quaternion.premultiply(Re.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(D1("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ep),De.child=t,this.dispatchEvent(De),De.child=null):D1("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fz),as.child=t,this.dispatchEvent(as),as.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),P0.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),P0.multiply(t.parent.matrixWorld)),t.applyMatrix4(P0),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ep),De.child=t,this.dispatchEvent(De),De.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_5,t,Ez),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_5,Bz,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(s=>({...s})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let o=0,u=l.length;o<u;o++){let d=l[o];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,o=this.material.length;l<o;l++)s.push(a(t.materials,this.material[l]));i.material=s}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];i.animations.push(a(t.animations,l))}}if(e){let s=r(t.geometries),l=r(t.materials),o=r(t.textures),u=r(t.images),d=r(t.shapes),h=r(t.skeletons),f=r(t.animations),m=r(t.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),o.length>0&&(n.textures=o),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(s){let l=[];for(let o in s){let u=s[o];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return b4('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rs}static set DEFAULT_MATRIX_AUTO_UPDATE(t){b4('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rs=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return b4('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ss}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){b4('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ss=t}};D2.DEFAULT_UP=new N(0,1,0);s4=class extends D2{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rz={type:"move"},Qe=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new s4,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new s4,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new s4,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null,s=this._targetRay,l=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){r=!0;for(let L of t.hand.values()){let v=e.getJointPose(L,n),p=this._getHandJoint(o,L);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let u=o.joints["index-finger-tip"],d=o.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;o.inputState.pinching&&h>f+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&h<=f-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));s!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Rz)))}return s!==null&&(s.visible=i!==null),l!==null&&(l.visible=a!==null),o!==null&&(o.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new s4;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},I4={h:0,s:0,l:0},g6={h:0,s:0,l:0};E1=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$2){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,K1.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=K1.workingColorSpace){return this.r=t,this.g=e,this.b=n,K1.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=K1.workingColorSpace){if(t=sl(t,1),e=Q1(e,0,1),n=Q1(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=ls(r,a,t+1/3),this.g=ls(r,a,t),this.b=ls(r,a,t-1/3)}return K1.colorSpaceToWorking(this,i),this}setStyle(t,e=$2){function n(a){a!==void 0&&parseFloat(a)<1&&A1("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=i[1],s=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:A1("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);A1("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$2){let n=Zg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):A1("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=W0(t.r),this.g=W0(t.g),this.b=W0(t.b),this}copyLinearToSRGB(t){return this.r=Xe(t.r),this.g=Xe(t.g),this.b=Xe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$2){return K1.workingToColorSpace(C3.copy(this),t),Math.round(Q1(C3.r*255,0,255))*65536+Math.round(Q1(C3.g*255,0,255))*256+Math.round(Q1(C3.b*255,0,255))}getHexString(t=$2){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=K1.workingColorSpace){K1.workingToColorSpace(C3.copy(this),e);let n=C3.r,i=C3.g,a=C3.b,r=Math.max(n,i,a),s=Math.min(n,i,a),l,o,u=(s+r)/2;if(s===r)l=0,o=0;else{let d=r-s;switch(o=u<=.5?d/(r+s):d/(2-r-s),r){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=o,t.l=u,t}getRGB(t,e=K1.workingColorSpace){return K1.workingToColorSpace(C3.copy(this),e),t.r=C3.r,t.g=C3.g,t.b=C3.b,t}getStyle(t=$2){K1.workingToColorSpace(C3.copy(this),t);let e=C3.r,n=C3.g,i=C3.b;return t!==$2?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(I4),this.setHSL(I4.h+t,I4.s+e,I4.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(I4),t.getHSL(g6),I4.s===0&&(I4.h=g6.h),g6.s===0&&(g6.h=I4.h);let n=D5(I4.h,g6.h,e),i=D5(I4.s,g6.s,e),a=D5(I4.l,g6.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},C3=new E1;E1.NAMES=Zg;S6=class extends D2{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new i0,this.environmentIntensity=1,this.environmentRotation=new i0,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},P4=new N,O0=new N,os=new N,H0=new N,Ne=new N,Ue=new N,Bp=new N,us=new N,hs=new N,ds=new N,fs=new l2,ps=new l2,gs=new l2,H5=class c{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),P4.subVectors(t,e),i.cross(P4);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){P4.subVectors(i,e),O0.subVectors(n,e),os.subVectors(t,e);let r=P4.dot(P4),s=P4.dot(O0),l=P4.dot(os),o=O0.dot(O0),u=O0.dot(os),d=r*o-s*s;if(d===0)return a.set(0,0,0),null;let h=1/d,f=(o*l-s*u)*h,m=(r*u-s*l)*h;return a.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,H0)===null?!1:H0.x>=0&&H0.y>=0&&H0.x+H0.y<=1}static getInterpolation(t,e,n,i,a,r,s,l){return this.getBarycoord(t,e,n,i,H0)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,H0.x),l.addScaledVector(r,H0.y),l.addScaledVector(s,H0.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return fs.setScalar(0),ps.setScalar(0),gs.setScalar(0),fs.fromBufferAttribute(t,e),ps.fromBufferAttribute(t,n),gs.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(fs,a.x),r.addScaledVector(ps,a.y),r.addScaledVector(gs,a.z),r}static isFrontFacing(t,e,n,i){return P4.subVectors(n,e),O0.subVectors(t,e),P4.cross(O0).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return P4.subVectors(this.c,this.b),O0.subVectors(this.a,this.b),P4.cross(O0).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return c.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return c.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,a=this.c,r,s;Ne.subVectors(i,n),Ue.subVectors(a,n),us.subVectors(t,n);let l=Ne.dot(us),o=Ue.dot(us);if(l<=0&&o<=0)return e.copy(n);hs.subVectors(t,i);let u=Ne.dot(hs),d=Ue.dot(hs);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*o;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),e.copy(n).addScaledVector(Ne,r);ds.subVectors(t,a);let f=Ne.dot(ds),m=Ue.dot(ds);if(m>=0&&f<=m)return e.copy(a);let L=f*o-l*m;if(L<=0&&o>=0&&m<=0)return s=o/(o-m),e.copy(n).addScaledVector(Ue,s);let v=u*m-f*d;if(v<=0&&d-u>=0&&f-m>=0)return Bp.subVectors(a,i),s=(d-u)/(d-u+(f-m)),e.copy(i).addScaledVector(Bp,s);let p=1/(v+L+h);return r=L*p,s=h*p,e.copy(n).addScaledVector(Ne,r).addScaledVector(Ue,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},y3=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(O4.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(O4.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=O4.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,s=a.count;r<s;r++)t.isMesh===!0?t.getVertexPosition(r,O4):O4.fromBufferAttribute(a,r),O4.applyMatrix4(t.matrixWorld),this.expandByPoint(O4);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),on.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),on.copy(n.boundingBox)),on.applyMatrix4(t.matrixWorld),this.union(on)}let i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,O4),O4.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(y5),un.subVectors(this.max,y5),Ie.subVectors(t.a,y5),Pe.subVectors(t.b,y5),Oe.subVectors(t.c,y5),!ms(Dz,Ie,Pe,Oe,un)))return!1;Rt.subVectors(Pe,Ie),Dt.subVectors(Oe,Pe),m6.subVectors(Ie,Oe);let e=[0,-Rt.z,Rt.y,0,-Dt.z,Dt.y,0,-m6.z,m6.y,Rt.z,0,-Rt.x,Dt.z,0,-Dt.x,m6.z,0,-m6.x,-Rt.y,Rt.x,0,-Dt.y,Dt.x,0,-m6.y,m6.x,0];return ms(e,Ie,Pe,Oe,un)?(hn.crossVectors(Rt,Dt),e=[hn.x,hn.y,hn.z],ms(e,Ie,Pe,Oe,un)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,O4).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(O4).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(V0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),V0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),V0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),V0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),V0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),V0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),V0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),V0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(V0),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},V0=[new N,new N,new N,new N,new N,new N,new N,new N],O4=new N,on=new y3,Ie=new N,Pe=new N,Oe=new N,Rt=new N,Dt=new N,m6=new N,y5=new N,un=new N,hn=new N,v6=new N,Dz=[1,0,0,0,1,0,0,0,1];Y2=new N,dn=new G1,Nz=0,g3=class extends V4{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nz++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=N3,this.version=0,this._normalizationScale=t!==void 0?ji(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXY(e,dn.x,dn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Y2.fromBufferAttribute(this,e),Y2.applyMatrix3(t),this.setXYZ(e,Y2.x,Y2.y,Y2.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Y2.fromBufferAttribute(this,e),Y2.applyMatrix4(t),this.setXYZ(e,Y2.x,Y2.y,Y2.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Y2.fromBufferAttribute(this,e),Y2.applyNormalMatrix(t),this.setXYZ(e,Y2.x,Y2.y,Y2.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Y2.fromBufferAttribute(this,e),Y2.transformDirection(t),this.setXYZ(e,Y2.x,Y2.y,Y2.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ll(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ol(t,this.array)}},$e=class extends g3{constructor(t,e,n){super(new Uint16Array(t),e,n)}},t8=class extends g3{constructor(t,e,n){super(new Uint32Array(t),e,n)}},B3=class extends g3{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uz=new y3,S5=new N,vs=new N,W3=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Uz.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;S5.subVectors(t,this.center);let e=S5.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(S5,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(S5.copy(t.center).add(vs)),this.expandByPoint(S5.copy(t.center).sub(vs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Iz=0,y4=new W1,xs=new D2,He=new N,r4=new y3,w5=new y3,t0=new N,fn=new N,pn=new N,X3=class c extends V4{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iz++}),this.uuid=p0(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rz(t)?t8:$e)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new I1().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return y4.makeRotationFromQuaternion(t),this.applyMatrix4(y4),this}rotateX(t){return y4.makeRotationX(t),this.applyMatrix4(y4),this}rotateY(t){return y4.makeRotationY(t),this.applyMatrix4(y4),this}rotateZ(t){return y4.makeRotationZ(t),this.applyMatrix4(y4),this}translate(t,e,n){return y4.makeTranslation(t,e,n),this.applyMatrix4(y4),this}scale(t,e,n){return y4.makeScale(t,e,n),this.applyMatrix4(y4),this}lookAt(t){return xs.lookAt(t),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(He).negate(),this.translate(He.x,He.y,He.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,a=t.length;i<a;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new B3(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&A1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new y3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){D1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let a=e[n];r4.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,r4.min),pn.addVectors(this.boundingBox.max,r4.max),this.boundingBox.expandByPoint(fn),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(r4.min),this.boundingBox.expandByPoint(r4.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&D1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new W3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){D1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(r4.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){let s=e[a];w5.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(r4.min,w5.min),pn.addVectors(r4.max,w5.max),r4.expandByPoint(fn),r4.expandByPoint(pn)):(r4.expandByPoint(w5.min),r4.expandByPoint(w5.max))}r4.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)t0.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(t0));if(e)for(let a=0,r=e.length;a<r;a++){let s=e[a],l=this.morphTargetsRelative;for(let o=0,u=s.count;o<u;o++)t0.fromBufferAttribute(s,o),l&&(He.fromBufferAttribute(t,o),t0.add(He)),i=Math.max(i,n.distanceToSquared(t0))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&D1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){D1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,a=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new g3(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let s=[],l=[],o=new Uint8Array(n.count);for(let E=0;E<n.count;E++)s[E]=new N,l[E]=new N;let u=new N,d=new N,h=new N,f=new G1,m=new G1,L=new G1,v=new N,p=new N;function x(E,A,D){o[E]=o[A]=o[D]=1,u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,A),h.fromBufferAttribute(n,D),f.fromBufferAttribute(a,E),m.fromBufferAttribute(a,A),L.fromBufferAttribute(a,D),d.sub(u),h.sub(u),m.sub(f),L.sub(f);let V=1/(m.x*L.y-L.x*m.y);isFinite(V)&&(v.copy(d).multiplyScalar(L.y).addScaledVector(h,-m.y).multiplyScalar(V),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-L.x).multiplyScalar(V),s[E].add(v),s[A].add(v),s[D].add(v),l[E].add(p),l[A].add(p),l[D].add(p))}let z=this.groups;z.length===0&&(z=[{start:0,count:t.count}]);for(let E=0,A=z.length;E<A;++E){let D=z[E],V=D.start,R=D.count;for(let H=V,W=Math.min(t.count,V+R);H<W;H+=3)x(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new N,w=new N,S=new N,g=new N;function y(E){S.fromBufferAttribute(i,E),g.copy(S);let A=s[E];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),w.crossVectors(g,A);let V=w.dot(l[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,V)}for(let E=0,A=n.count;E<A;++E)o[E]&&y(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new g3(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new N,a=new N,r=new N,s=new N,l=new N,o=new N,u=new N,d=new N;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),L=t.getX(h+1),v=t.getX(h+2);i.fromBufferAttribute(e,m),a.fromBufferAttribute(e,L),r.fromBufferAttribute(e,v),u.subVectors(r,a),d.subVectors(i,a),u.cross(d),s.fromBufferAttribute(n,m),l.fromBufferAttribute(n,L),o.fromBufferAttribute(n,v),s.add(u),l.add(u),o.add(u),n.setXYZ(m,s.x,s.y,s.z),n.setXYZ(L,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,a),d.subVectors(i,a),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)t0.fromBufferAttribute(t,e),t0.normalize(),t.setXYZ(e,t0.x,t0.y,t0.z)}toNonIndexed(){function t(s,l){let o=s.array,u=s.itemSize,d=s.normalized,h=new o.constructor(l.length*u),f=0,m=0;for(let L=0,v=l.length;L<v;L++){s.isInterleavedBufferAttribute?f=l[L]*s.data.stride+s.offset:f=l[L]*u;for(let p=0;p<u;p++)h[m++]=o[f++]}return new g3(h,u,d)}if(this.index===null)return A1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new c,n=this.index.array,i=this.attributes;for(let s in i){let l=i[s],o=t(l,n);e.setAttribute(s,o)}let a=this.morphAttributes;for(let s in a){let l=[],o=a[s];for(let u=0,d=o.length;u<d;u++){let h=o[u],f=t(h,n);l.push(f)}e.morphAttributes[s]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let s=0,l=r.length;s<l;s++){let o=r[s];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(t[o]=l[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let o=n[l];t.data.attributes[l]=o.toJSON(t.data)}let i={},a=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],u=[];for(let d=0,h=o.length;d<h;d++){let f=o[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let s=this.boundingSphere;return s!==null&&(t.data.boundingSphere=s.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let o in i){let u=i[o];this.setAttribute(o,u.clone(e))}let a=t.morphAttributes;for(let o in a){let u=[],d=a[o];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[o]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let o=0,u=r.length;o<u;o++){let d=r[o];this.addGroup(d.start,d.count,d.materialIndex)}let s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},e8=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=p0()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};E3=new N,c8=class c{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ji(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)E3.fromBufferAttribute(this,e),E3.applyMatrix4(t),this.setXYZ(e,E3.x,E3.y,E3.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)E3.fromBufferAttribute(this,e),E3.applyNormalMatrix(t),this.setXYZ(e,E3.x,E3.y,E3.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)E3.fromBufferAttribute(this,e),E3.transformDirection(t),this.setXYZ(e,E3.x,E3.y,E3.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){I5("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new g3(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new c(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){I5("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ll(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ol(t,this.data.array)}},Ms=new N,Pz=new N,Oz=new I1,H4=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ms.subVectors(n,e).cross(Pz.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ms),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Oz.getNormalMatrix(t),i=this.coplanarPoint(Ms).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hz=0,R3=class extends V4{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hz++}),this.uuid=p0(),this.name="",this.type="Material",this.blending=h8,this.side=u0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hs,this.blendDst=Vs,this.blendEquation=D6,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new E1(0,0,0),this.blendAlpha=0,this.depthFunc=qe,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ig,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pn,this.stencilZFail=Pn,this.stencilZPass=Pn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){A1(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){A1(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){let r=[];for(let s in a){let l=a[s];delete l.metadata,r.push(l)}return r}if(e){let a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new E1().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new H4().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new G1().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G1().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},G0=new N,zs=new N,gn=new N,mn=new N,w6=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,G0)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=G0.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(G0.copy(this.origin).addScaledVector(this.direction,e),G0.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zs.copy(t).add(e).multiplyScalar(.5),gn.copy(e).sub(t).normalize(),mn.copy(this.origin).sub(zs);let a=t.distanceTo(e)*.5,r=-this.direction.dot(gn),s=mn.dot(this.direction),l=-mn.dot(gn),o=mn.lengthSq(),u=Math.abs(1-r*r),d,h,f,m;if(u>0)if(d=r*l-s,h=r*s-l,m=a*u,d>=0)if(h>=-m)if(h<=m){let L=1/u;d*=L,h*=L,f=d*(d+r*h+2*s)+h*(r*d+h+2*l)+o}else h=a,d=Math.max(0,-(r*h+s)),f=-d*d+h*(h+2*l)+o;else h=-a,d=Math.max(0,-(r*h+s)),f=-d*d+h*(h+2*l)+o;else h<=-m?(d=Math.max(0,-(-r*a+s)),h=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+h*(h+2*l)+o):h<=m?(d=0,h=Math.min(Math.max(-a,-l),a),f=h*(h+2*l)+o):(d=Math.max(0,-(r*a+s)),h=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+h*(h+2*l)+o);else h=r>0?-a:a,d=Math.max(0,-(r*h+s)),f=-d*d+h*(h+2*l)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(zs).addScaledVector(gn,h),f}intersectSphere(t,e){if(t.radius<0)return null;G0.subVectors(t.center,this.origin);let n=G0.dot(this.direction),i=G0.dot(G0)-n*n,a=t.radius*t.radius;if(i>a)return null;let r=Math.sqrt(a-i),s=n-r,l=n+r;return l<0?null:s<0?this.at(l,e):this.at(s,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,s,l,o=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return o>=0?(n=(t.min.x-h.x)*o,i=(t.max.x-h.x)*o):(n=(t.max.x-h.x)*o,i=(t.min.x-h.x)*o),u>=0?(a=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(s=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(s=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||s>i)||((s>n||n!==n)&&(n=s),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,G0)!==null}intersectTriangle(t,e,n,i,a){let r=this.origin,s=this.direction,l=s.x,o=s.y,u=s.z,d=t.x-r.x,h=t.y-r.y,f=t.z-r.z,m=e.x-r.x,L=e.y-r.y,v=e.z-r.z,p=n.x-r.x,x=n.y-r.y,z=n.z-r.z,M=Math.abs(l),w=Math.abs(o),S=Math.abs(u),g,y,E,A,D,V,R,H,W,q,O,Q;if(M>=w&&M>=S?(E=l,V=d,W=m,Q=p,l>=0?(g=o,y=u,A=h,D=f,R=L,H=v,q=x,O=z):(g=u,y=o,A=f,D=h,R=v,H=L,q=z,O=x)):w>=S?(E=o,V=h,W=L,Q=x,o>=0?(g=u,y=l,A=f,D=d,R=v,H=m,q=z,O=p):(g=l,y=u,A=d,D=f,R=m,H=v,q=p,O=z)):(E=u,V=f,W=v,Q=z,u>=0?(g=l,y=o,A=d,D=h,R=m,H=L,q=p,O=x):(g=o,y=l,A=h,D=d,R=L,H=m,q=x,O=p)),E===0)return null;let G=g/E,J=y/E,d1=1/E,M1=A-G*V,P1=D-J*V,Z=R-G*W,i1=H-J*W,z1=q-G*Q,b1=O-J*Q,f1=z1*i1-b1*Z,B1=M1*b1-P1*z1,H1=Z*P1-i1*M1;if(i){if(f1<0||B1<0||H1<0)return null}else if((f1<0||B1<0||H1<0)&&(f1>0||B1>0||H1>0))return null;let t1=f1+B1+H1;if(t1===0)return null;let L1=d1*(f1*V+B1*W+H1*Q);return(t1>0?L1<0:L1>0)?null:this.at(L1/t1,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},a0=class extends R3{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new E1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new i0,this.combine=ui,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rp=new W1,x6=new w6,vn=new W3,Dp=new N,xn=new N,Mn=new N,zn=new N,Np=new N,Up=new N,Ip=new N,Ln=new G1,Cn=new G1,_n=new G1,Ls=new l2,yn=new l2,Pp=new N,Sn=new N,N2=class extends D2{constructor(t=new X3,e=new a0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,a=i.attributes[t],r=i.morphAttributes[t],s=i.morphTargetsRelative;n.fromBufferAttribute(a,e);let l=this.morphTargetInfluences;if(r&&l){yn.setScalar(0);for(let o=0,u=r.length;o<u;o++){let d=l[o];d!==0&&(Ls.fromBufferAttribute(r[o],e),s?yn.addScaledVector(Ls,d):yn.addScaledVector(Ls.sub(n),d))}n.add(yn)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vn.copy(n.boundingSphere),vn.applyMatrix4(a),x6.copy(t.ray).recast(t.near),!(vn.containsPoint(x6.origin)===!1&&(x6.intersectSphere(vn,Dp)===null||x6.origin.distanceToSquared(Dp)>(t.far-t.near)**2))&&(Rp.copy(a).invert(),x6.copy(t.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&x6.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,x6)))}_computeIntersections(t,e,n){let i,a=this.geometry,r=this.material,s=a.index,l=a.attributes.position,o=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,h=a.groups,f=a.drawRange;if(s!==null)if(Array.isArray(r))for(let m=0,L=h.length;m<L;m++){let v=h[m],p=r[v.materialIndex],x=Math.max(v.start,f.start),z=Math.min(s.count,Math.min(v.start+v.count,f.start+f.count));for(let M=x,w=z;M<w;M+=3){let S=s.getX(M),g=s.getX(M+1),y=s.getX(M+2);i=wn(this,p,t,n,o,u,d,S,g,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),L=Math.min(s.count,f.start+f.count);for(let v=m,p=L;v<p;v+=3){let x=s.getX(v),z=s.getX(v+1),M=s.getX(v+2);i=wn(this,r,t,n,o,u,d,x,z,M),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,L=h.length;m<L;m++){let v=h[m],p=r[v.materialIndex],x=Math.max(v.start,f.start),z=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let M=x,w=z;M<w;M+=3){let S=M,g=M+1,y=M+2;i=wn(this,p,t,n,o,u,d,S,g,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),L=Math.min(l.count,f.start+f.count);for(let v=m,p=L;v<p;v+=3){let x=v,z=v+1,M=v+2;i=wn(this,r,t,n,o,u,d,x,z,M),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}};b5=new l2,Op=new l2,Hp=new l2,Vp=new l2,A5=new l2,bn=new N,Cs=new W3,Gp=new W1,_s=new w6,V5=class extends N2{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bs,this.bindMatrix=new W1,this.bindMatrixInverse=new W1,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new y3),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bn),this.boundingBox.expandByPoint(bn)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new W3),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bn),this.boundingSphere.expandByPoint(bn)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(i),t.ray.intersectsSphere(Cs)!==!1&&(Gp.copy(i).invert(),_s.copy(t.ray).applyMatrix4(Gp),!(this.boundingBox!==null&&_s.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(A5.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,A5),n.x=A5.x,n.y=A5.y,n.z=A5.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new l2,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===bs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bg?this.bindMatrixInverse.copy(this.bindMatrix).invert():A1("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Op.fromBufferAttribute(i.attributes.skinIndex,t),Hp.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(b5.copy(e),e.set(0,0,0,0)):(b5.set(e.x,e.y,e.z,1),e.set(0,0,0)),b5.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=Hp.getComponent(a);if(r!==0){let s=Op.getComponent(a);Vp.copy(b5).applyMatrix4(n.boneInverses[s]).applyMatrix4(n.bones[s].matrixWorld),e.addScaledVector(Vp,r)}}return e.isVector4&&(e.w=b5.w),e.applyMatrix4(this.bindMatrixInverse)}},n8=class extends D2{constructor(){super(),this.isBone=!0,this.type="Bone"}},i8=class extends s3{constructor(t=null,e=1,n=1,i,a,r,s,l,o=y2,u=y2,d,h){super(null,r,s,l,o,u,i,a,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kp=new W1,Gz=new W1,G5=class c{constructor(t=[],e=[]){this.uuid=p0(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){A1("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new W1)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new W1;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,r=t.length;a<r;a++){let s=t[a]?t[a].matrixWorld:Gz;kp.multiplyMatrices(s,e[a]),kp.toArray(n,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new c(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new i8(e,t,t,T4,N3);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let a=t.bones[n],r=e[a];r===void 0&&(A1("Skeleton: No bone found with UUID:",a),r=new n8),this.bones.push(r),this.boneInverses.push(new W1().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,a=e.length;i<a;i++){let r=e[i];t.bones.push(r.uuid);let s=n[i];t.boneInverses.push(s.toArray())}return t}},X0=class extends g3{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ve=new W1,Wp=new W1,An=[],Xp=new y3,kz=new W1,T5=new N2,E5=new W3,b6=class extends N2{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new X0(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kz)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new y3),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ve),Xp.copy(t.boundingBox).applyMatrix4(Ve),this.boundingBox.union(Xp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new W3),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ve),E5.copy(t.boundingSphere).applyMatrix4(Ve),this.boundingSphere.union(E5)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let s=0;s<n.length;s++)n[s]=i[r+s]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(T5.geometry=this.geometry,T5.material=this.material,T5.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),E5.copy(this.boundingSphere),E5.applyMatrix4(n),t.ray.intersectsSphere(E5)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Ve),Wp.multiplyMatrices(n,Ve),T5.matrixWorld=Wp,T5.raycast(t,An);for(let r=0,s=An.length;r<s;r++){let l=An[r];l.instanceId=a,l.object=this,e.push(l)}An.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new X0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new i8(new Float32Array(i*this.count),i,this.count,gi,N3));let a=this.morphTexture.source.data.data,r=0;for(let o=0;o<n.length;o++)r+=n[o];let s=this.geometry.morphTargetsRelative?1:1-r,l=i*t;return a[l]=s,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},M6=new W3,Wz=new G1(.5,.5),Tn=new N,Pt=class{constructor(t=new H4,e=new H4,n=new H4,i=new H4,a=new H4,r=new H4){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){let s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy(n),s[3].copy(i),s[4].copy(a),s[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=w4,n=!1){let i=this.planes,a=t.elements,r=a[0],s=a[1],l=a[2],o=a[3],u=a[4],d=a[5],h=a[6],f=a[7],m=a[8],L=a[9],v=a[10],p=a[11],x=a[12],z=a[13],M=a[14],w=a[15];if(i[0].setComponents(o-r,f-u,p-m,w-x).normalize(),i[1].setComponents(o+r,f+u,p+m,w+x).normalize(),i[2].setComponents(o+s,f+d,p+L,w+z).normalize(),i[3].setComponents(o-s,f-d,p-L,w-z).normalize(),n)i[4].setComponents(l,h,v,M).normalize(),i[5].setComponents(o-l,f-h,p-v,w-M).normalize();else if(i[4].setComponents(o-l,f-h,p-v,w-M).normalize(),e===w4)i[5].setComponents(o+l,f+h,p+v,w+M).normalize();else if(e===Ye)i[5].setComponents(l,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),M6.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),M6.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(M6)}intersectsSprite(t){M6.center.set(0,0,0);let e=Wz.distanceTo(t.center);return M6.radius=.7071067811865476+e,M6.applyMatrix4(t.matrixWorld),this.intersectsSphere(M6)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Tn.x=i.normal.x>0?t.max.x:t.min.x,Tn.y=i.normal.y>0?t.max.y:t.min.y,Tn.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Tn)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qp=new W1,Kn=class c{constructor(){this.coordinateSystem=w4,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let a=e[i];qp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new Pt),n[i].setFromProjectionMatrix(qp,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Pt),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new c().copy(this)}},a8=class extends R3{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new E1(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jn=new N,jn=new N,Zp=new W1,B5=new w6,En=new W3,ys=new N,Yp=new N,A6=class extends D2{constructor(t=new X3,e=new a8){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)Jn.fromBufferAttribute(e,i-1),jn.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jn.distanceTo(jn);t.setAttribute("lineDistance",new B3(n,1))}else A1("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),En.copy(n.boundingSphere),En.applyMatrix4(i),En.radius+=a,t.ray.intersectsSphere(En)===!1)return;Zp.copy(i).invert(),B5.copy(t.ray).applyMatrix4(Zp);let s=a/i.getMaxScaleOnAxis(),l=s*s,o=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let L=f,v=m-1;L<v;L+=o){let p=u.getX(L),x=u.getX(L+1),z=Bn(this,t,B5,l,p,x,L);z&&e.push(z)}if(this.isLineLoop){let L=u.getX(m-1),v=u.getX(f),p=Bn(this,t,B5,l,L,v,m-1);p&&e.push(p)}}else{let f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let L=f,v=m-1;L<v;L+=o){let p=Bn(this,t,B5,l,L,L+1,L);p&&e.push(p)}if(this.isLineLoop){let L=Bn(this,t,B5,l,m-1,f,m-1);L&&e.push(L)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};Kp=new N,Jp=new N,k5=class extends A6{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)Kp.fromBufferAttribute(e,i),Jp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kp.distanceTo(Jp);t.setAttribute("lineDistance",new B3(n,1))}else A1("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},W5=class extends A6{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},r8=class extends R3{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new E1(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jp=new W1,Ts=new w6,Fn=new W3,Rn=new N,X5=class extends D2{constructor(t=new X3,e=new r8){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fn.copy(n.boundingSphere),Fn.applyMatrix4(i),Fn.radius+=a,t.ray.intersectsSphere(Fn)===!1)return;jp.copy(i).invert(),Ts.copy(t.ray).applyMatrix4(jp);let s=a/i.getMaxScaleOnAxis(),l=s*s,o=n.index,d=n.attributes.position;if(o!==null){let h=Math.max(0,r.start),f=Math.min(o.count,r.start+r.count);for(let m=h,L=f;m<L;m++){let v=o.getX(m);Rn.fromBufferAttribute(d,v),Qp(Rn,v,l,i,t,e,this)}}else{let h=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=h,L=f;m<L;m++)Rn.fromBufferAttribute(d,m),Qp(Rn,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};q5=class extends s3{constructor(t=[],e=$0,n,i,a,r,s,l,o,u){super(t,e,n,i,a,r,s,l,o,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},q0=class extends s3{constructor(t,e,n=G4,i,a,r,s=y2,l=y2,o,u=n0,d=1){if(u!==n0&&u!==f0)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,a,r,s,l,u,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new je(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Z5=class extends q0{constructor(t,e=G4,n=$0,i,a,r=y2,s=y2,l,o=n0){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,a,r,s,l,o),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Y5=class extends s3{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ot=class c extends X3{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};let s=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);let l=[],o=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,e,t,r,a,0),m("z","y","x",1,-1,n,e,-t,r,a,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,a,4),m("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new B3(o,3)),this.setAttribute("normal",new B3(u,3)),this.setAttribute("uv",new B3(d,2));function m(L,v,p,x,z,M,w,S,g,y,E){let A=M/g,D=w/y,V=M/2,R=w/2,H=S/2,W=g+1,q=y+1,O=0,Q=0,G=new N;for(let J=0;J<q;J++){let d1=J*D-R;for(let M1=0;M1<W;M1++){let P1=M1*A-V;G[L]=P1*x,G[v]=d1*z,G[p]=H,o.push(G.x,G.y,G.z),G[L]=0,G[v]=0,G[p]=S>0?1:-1,u.push(G.x,G.y,G.z),d.push(M1/g),d.push(1-J/y),O+=1}}for(let J=0;J<y;J++)for(let d1=0;d1<g;d1++){let M1=h+d1+W*J,P1=h+d1+W*(J+1),Z=h+(d1+1)+W*(J+1),i1=h+(d1+1)+W*J;l.push(M1,P1,i1),l.push(P1,Z,i1),Q+=6}s.addGroup(f,Q,E),f+=Q,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},K5=class c extends X3{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let a=t/2,r=e/2,s=Math.floor(n),l=Math.floor(i),o=s+1,u=l+1,d=t/s,h=e/l,f=[],m=[],L=[],v=[];for(let p=0;p<u;p++){let x=p*h-r;for(let z=0;z<o;z++){let M=z*d-a;m.push(M,-x,0),L.push(0,0,1),v.push(z/s),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<s;x++){let z=x+o*p,M=x+o*(p+1),w=x+1+o*(p+1),S=x+1+o*p;f.push(z,M,S),f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new B3(m,3)),this.setAttribute("normal",new B3(L,3)),this.setAttribute("uv",new B3(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.widthSegments,t.heightSegments)}};Yg={clone:U6,merge:S3},qz=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zz=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,r0=class extends R3{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qz,this.fragmentShader=Zz,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=U6(t.uniforms),this.uniformsGroups=Xz(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new E1().setHex(i.value);break;case"v2":this.uniforms[n].value=new G1().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new l2().fromArray(i.value);break;case"m3":this.uniforms[n].value=new I1().fromArray(i.value);break;case"m4":this.uniforms[n].value=new W1().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qn=class extends r0{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},s0=class extends R3{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new E1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new E1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=v7,this.normalScale=new G1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new i0,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},D3=class extends s0{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G1(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new E1(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new E1(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new E1(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Q1(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return b4('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){b4('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},J5=class extends R3{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new E1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new E1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=v7,this.normalScale=new G1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new i0,this.combine=ui,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$n=class extends R3{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ti=class extends R3{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};l0=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],a=e[n-1];t:{e:{let r;c:{n:if(!(t<i)){for(let s=n+2;;){if(i===void 0){if(t<a)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(a=i,i=e[++n],t<i)break e}r=e.length;break c}if(!(t>=a)){let s=e[1];t<s&&(n=2,a=s);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=e[--n-1],t>=a)break e}r=n,n=0;break c}break t}for(;n<r;){let s=n+r>>>1;t<e[s]?r=s:n=s+1}if(i=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=t*i;for(let r=0;r!==i;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ei=class extends l0{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:z6,endingEnd:z6}}intervalChanged_(t,e,n){let i=this.parameterPositions,a=t-2,r=t+1,s=i[a],l=i[r];if(s===void 0)switch(this.getSettings_().endingStart){case L6:a=t,s=2*e-n;break;case N5:a=i.length-2,s=e+i[a]-i[a+1];break;default:a=t,s=n}if(l===void 0)switch(this.getSettings_().endingEnd){case L6:r=t,l=2*n-e;break;case N5:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}let o=(n-e)*.5,u=this.valueSize;this._weightPrev=o/(e-s),this._weightNext=o/(l-n),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,e,n,i){let a=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=t*s,o=l-s,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),L=m*m,v=L*m,p=-h*v+2*h*L-h*m,x=(1+h)*v+(-1.5-2*h)*L+(-.5+h)*m+1,z=(-1-f)*v+(1.5+f)*L+.5*m,M=f*v-f*L;for(let w=0;w!==s;++w)a[w]=p*r[u+w]+x*r[o+w]+z*r[l+w]+M*r[d+w];return a}},j5=class extends l0{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let a=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=t*s,o=l-s,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==s;++h)a[h]=r[o+h]*d+r[l+h]*u;return a}},ci=class extends l0{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ni=class extends l0{interpolate_(t,e,n,i){let a=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=t*s,o=l-s,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-e)/(i-e),L=1-m;for(let v=0;v!==s;++v)a[v]=r[o+v]*L+r[l+v]*m;return a}let h=s*2,f=t-1;for(let m=0;m!==s;++m){let L=r[o+m],v=r[l+m],p=f*h+m*2,x=d[p],z=d[p+1],M=t*h+m*2,w=u[M],S=u[M+1],g=jz(n,e,x,w,i);a[m]=Kg(g,L,z,S,v)}return a}};q3=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ut(e,this.TimeBufferType),this.values=Ut(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ut(t.times,Array),values:Ut(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),F5(t.settings)&&(n.settings={inTangents:Ut(t.settings.inTangents,Array),outTangents:Ut(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ci(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new j5(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ei(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ni(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case C6:e=this.InterpolantFactoryMethodDiscrete;break;case _6:e=this.InterpolantFactoryMethodLinear;break;case In:e=this.InterpolantFactoryMethodSmooth;break;case As:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return A1("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C6;case this.InterpolantFactoryMethodLinear:return _6;case this.InterpolantFactoryMethodSmooth:return In;case this.InterpolantFactoryMethodBezier:return As}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;F5(this.settings)&&(eg(this.settings.inTangents,t),eg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;F5(this.settings)&&(cg(this.settings.inTangents,t),cg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,a=0,r=i-1;for(;a!==i&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);let s=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*s,r*s)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(D1("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,a=n.length;a===0&&(D1("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let s=0;s!==a;s++){let l=n[s];if(typeof l=="number"&&isNaN(l)){D1("KeyframeTrack: Time is not a valid number.",this,s,l),t=!1;break}if(r!==null&&r>l){D1("KeyframeTrack: Out of order keys.",this,s,l,r),t=!1;break}r=l}if(i!==void 0&&lz(i))for(let s=0,l=i.length;s!==l;++s){let o=i[s];if(isNaN(o)){D1("KeyframeTrack: Value is not a valid number.",this,s,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===In,a=t.length-1,r=1;for(let s=1;s<a;++s){let l=!1,o=t[s],u=t[s+1];if(o!==u&&(s!==1||o!==t[0]))if(i)l=!0;else{let d=s*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let L=e[d+m];if(L!==e[h+m]||L!==e[f+m]){l=!0;break}}}if(l){if(s!==r){t[r]=t[s];let d=s*n,h=r*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++r}}if(a>0){t[r]=t[a];for(let s=a*n,l=r*n,o=0;o!==n;++o)e[l+o]=e[s+o];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,F5(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};q3.prototype.ValueTypeName="";q3.prototype.TimeBufferType=Float32Array;q3.prototype.ValueBufferType=Float32Array;q3.prototype.DefaultInterpolation=_6;Z0=class extends q3{constructor(t,e,n){super(t,e,n)}};Z0.prototype.ValueTypeName="bool";Z0.prototype.ValueBufferType=Array;Z0.prototype.DefaultInterpolation=C6;Z0.prototype.InterpolantFactoryMethodLinear=void 0;Z0.prototype.InterpolantFactoryMethodSmooth=void 0;Q5=class extends q3{constructor(t,e,n,i){super(t,e,n,i)}};Q5.prototype.ValueTypeName="color";Y0=class extends q3{constructor(t,e,n,i){super(t,e,n,i)}};Y0.prototype.ValueTypeName="number";ii=class extends l0{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let a=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=(n-e)/(i-e),o=t*s;for(let u=o+s;o!==u;o+=4)_3.slerpFlat(a,0,r,o-s,r,o,l);return a}},K0=class extends q3{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ii(this.times,this.values,this.getValueSize(),t)}};K0.prototype.ValueTypeName="quaternion";K0.prototype.InterpolantFactoryMethodSmooth=void 0;J0=class extends q3{constructor(t,e,n){super(t,e,n)}};J0.prototype.ValueTypeName="string";J0.prototype.ValueBufferType=Array;J0.prototype.DefaultInterpolation=C6;J0.prototype.InterpolantFactoryMethodLinear=void 0;J0.prototype.InterpolantFactoryMethodSmooth=void 0;Ht=class extends q3{constructor(t,e,n,i){super(t,e,n,i)}};Ht.prototype.ValueTypeName="vector";T6=class{constructor(t="",e=-1,n=[],i=Ji){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=p0(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let r=0,s=n.length;r!==s;++r)e.push($z(n[r]).scale(i));let a=new this(t.name,t.duration,e,t.blendMode);return a.uuid=t.uuid,a.userData=JSON.parse(t.userData||"{}"),a}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let a=0,r=n.length;a!==r;++a)e.push(q3.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let a=e.length,r=[];for(let s=0;s<a;s++){let l=[],o=[];l.push((s+a-1)%a,s,(s+1)%a),o.push(0,1,0);let u=Yz(l);l=tg(l,1,u),o=tg(o,1,u),!i&&l[0]===0&&(l.push(a),o.push(o[0])),r.push(new Y0(".morphTargetInfluences["+e[s].name+"]",l,o).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,l=t.length;s<l;s++){let o=t[s],u=o.name.match(a);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(o)}}let r=[];for(let s in i)r.push(this.CreateFromMorphTargetSequence(s,i[s],e,n));return r}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let a=this.tracks[n];e=Math.max(e,a.times[a.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};c0={enabled:!1,files:{},add:function(c,t){this.enabled!==!1&&(ng(c)||(this.files[c]=t))},get:function(c){if(this.enabled!==!1&&!ng(c))return this.files[c]},remove:function(c){delete this.files[c]},clear:function(){this.files={}}};ai=class{constructor(t,e,n){let i=this,a=!1,r=0,s=0,l,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){s++,a===!1&&i.onStart!==void 0&&i.onStart(u,r,s),a=!0},this.itemEnd=function(u){r++,i.onProgress!==void 0&&i.onProgress(u,r,s),r===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return o.push(u,d),this},this.removeHandler=function(u){let d=o.indexOf(u);return d!==-1&&o.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=o.length;d<h;d+=2){let f=o[d],m=o[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jg=new ai,o0=class{constructor(t){this.manager=t!==void 0?t:Jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,a){n.load(t,i,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};o0.DEFAULT_MATERIAL_NAME="__DEFAULT";k0={},Es=class extends Error{constructor(t,e){super(t),this.response=e}},s8=class extends o0{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=c0.get(`file:${t}`);if(a!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(a),this.manager.itemEnd(t)},0);return}if(k0[t]!==void 0){k0[t].push({onLoad:e,onProgress:n,onError:i});return}k0[t]=[],k0[t].push({onLoad:e,onProgress:n,onError:i});let r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,l=this.responseType;fetch(r).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&A1("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let u=k0[t],d=o.body.getReader(),h=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0,L=0,v=new ReadableStream({start(p){x();function x(){d.read().then(({done:z,value:M})=>{if(z)p.close();else{L+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:L,total:f});for(let S=0,g=u.length;S<g;S++){let y=u[S];y.onProgress&&y.onProgress(w)}p.enqueue(M),x()}},z=>{p.error(z)})}}});return new Response(v)}else throw new Es(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(l){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(u=>new DOMParser().parseFromString(u,s));case"json":return o.json();default:if(s==="")return o.text();{let d=/charset="?([^;"\s]*)"?/i.exec(s),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return o.arrayBuffer().then(m=>f.decode(m))}}}).then(o=>{c0.add(`file:${t}`,o);let u=k0[t];delete k0[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(o)}}).catch(o=>{let u=k0[t];if(u===void 0)throw this.manager.itemError(t),o;delete k0[t];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(o)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ge=new WeakMap,ri=class extends o0{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,r=c0.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);else{let d=Ge.get(r);d===void 0&&(d=[],Ge.set(r,d)),d.push({onLoad:e,onError:i})}return r}let s=Ke("img");function l(){u(),e&&e(this);let d=Ge.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Ge.delete(this),a.manager.itemEnd(t)}function o(d){u(),i&&i(d),c0.remove(`image:${t}`);let h=Ge.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(d)}Ge.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function u(){s.removeEventListener("load",l,!1),s.removeEventListener("error",o,!1)}return s.addEventListener("load",l,!1),s.addEventListener("error",o,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),c0.add(`image:${t}`,s),a.manager.itemStart(t),s.fetchPriority=this.priority,s.src=t,s}},$5=class extends o0{constructor(t){super(t)}load(t,e,n,i){let a=new s3,r=new ri(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(s){a.image=s,a.needsUpdate=!0,e!==void 0&&e(a)},n,i),a}},E6=class extends D2{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new E1(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},t7=class extends E6{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(D2.DEFAULT_UP),this.updateMatrix(),this.groundColor=new E1(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ss=new W1,ig=new N,ag=new N,l8=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G1(512,512),this.mapType=Z3,this.map=null,this.mapPass=null,this.matrix=new W1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pt,this._frameExtents=new G1(1,1),this._viewportCount=1,this._viewports=[new l2(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ig.setFromMatrixPosition(t.matrixWorld),e.position.copy(ig),ag.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ag),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ss.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ss,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=i?i.z/a.x:1,s=i?i.w/a.y:1,l=i?i.x/a.x:0,o=i?i.y/a.y:0;t.coordinateSystem===Ye||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*s,0,.5*s+o,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*s,0,.5*s+o,0,0,.5,.5,0,0,0,1),e.multiply(Ss)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Dn=new N,Nn=new _3,e0=new N,e7=class extends D2{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new W1,this.projectionMatrix=new W1,this.projectionMatrixInverse=new W1,this.coordinateSystem=w4,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Dn,Nn,e0),e0.x===1&&e0.y===1&&e0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dn,Nn,e0.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Dn,Nn,e0),e0.x===1&&e0.y===1&&e0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dn,Nn,e0.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Nt=new N,rg=new G1,sg=new G1,p3=class extends e7{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=y6*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(R5*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return y6*2*Math.atan(Math.tan(R5*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nt.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nt.x,Nt.y).multiplyScalar(-t/Nt.z),Nt.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nt.x,Nt.y).multiplyScalar(-t/Nt.z)}getViewSize(t,e){return this.getViewBounds(t,rg,sg),e.subVectors(sg,rg)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(R5*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,o=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/o,i*=r.width/l,n*=r.height/o}let s=this.filmOffset;s!==0&&(a+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=class extends l8{constructor(){super(new p3(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=y6*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},c7=class extends E6{constructor(t,e,n=0,i=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(D2.DEFAULT_UP),this.updateMatrix(),this.target=new D2,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Bs}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Fs=class extends l8{constructor(){super(new p3(90,1,.5,500)),this.isPointLightShadow=!0}},B6=class extends E6{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Fs}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},j0=class extends e7{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-t,r=n+t,s=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,r=a+o*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rs=class extends l8{constructor(){super(new j0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},F6=class extends E6{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(D2.DEFAULT_UP),this.updateMatrix(),this.target=new D2,this.shadow=new Rs}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Q0=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ws=new WeakMap,n7=class extends o0{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&A1("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&A1("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,r=c0.get(`image-bitmap:${t}`);if(r!==void 0){if(a.manager.itemStart(t),r.then){r.then(o=>{ws.has(r)===!0?(i&&i(ws.get(r)),a.manager.itemError(t),a.manager.itemEnd(t)):(e&&e(o),a.manager.itemEnd(t))});return}setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);return}let s={};s.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",s.headers=this.requestHeader,s.priority=this.priority,s.cache=this.cache,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,s).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(o){return c0.add(`image-bitmap:${t}`,o),e&&e(o),a.manager.itemEnd(t),o}).catch(function(o){i&&i(o),ws.set(l,o),c0.remove(`image-bitmap:${t}`),a.manager.itemError(t),a.manager.itemEnd(t)});c0.add(`image-bitmap:${t}`,l),a.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ke=-90,We=1,o8=class extends D2{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new p3(ke,We,t,e);i.layers=this.layers,this.add(i);let a=new p3(ke,We,t,e);a.layers=this.layers,this.add(a);let r=new p3(ke,We,t,e);r.layers=this.layers,this.add(r);let s=new p3(ke,We,t,e);s.layers=this.layers,this.add(s);let l=new p3(ke,We,t,e);l.layers=this.layers,this.add(l);let o=new p3(ke,We,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,s,l]=e;for(let o of e)this.remove(o);if(t===w4)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ye)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,s,l,o,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let L=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,3,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=L,t.setRenderTarget(n,5,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},si=class extends p3{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},li=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,a,r;switch(e){case"quaternion":i=this._slerp,a=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,a=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,a=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=a,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,a=t*i+i,r=this.cumulativeWeight;if(r===0){for(let s=0;s!==i;++s)n[a+s]=n[s];r=e}else{r+=e;let s=e/r;this._mixBufferRegion(n,a,0,s,i)}this.cumulativeWeight=r}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,a=this.cumulativeWeight,r=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-a,e)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,o=e+e;l!==o;++l)if(n[l]!==n[l+e]){s.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let a=n,r=i;a!==r;++a)e[a]=e[i+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,a){if(i>=.5)for(let r=0;r!==a;++r)t[e+r]=t[n+r]}_slerp(t,e,n,i){_3.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,a){let r=this._workIndex*a;_3.multiplyQuaternionsFlat(t,r,t,e,t,n),_3.slerpFlat(t,e,t,e,t,r,i)}_lerp(t,e,n,i,a){let r=1-i;for(let s=0;s!==a;++s){let l=e+s;t[l]=t[l]*r+t[n+s]*i}}_lerpAdditive(t,e,n,i,a){for(let r=0;r!==a;++r){let s=e+r;t[s]=t[s]+t[n+r]*i}}},hl="\\[\\]\\.:\\/",tL=new RegExp("["+hl+"]","g"),dl="[^"+hl+"]",eL="[^"+hl.replace("\\.","")+"]",cL=/((?:WC+[\/:])*)/.source.replace("WC",dl),nL=/(WCOD+)?/.source.replace("WCOD",eL),iL=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),aL=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),rL=new RegExp("^"+cL+nL+iL+aL+"$"),sL=["material","materials","bones","map"],Un=["__proto__","constructor","prototype"],Ds=class{constructor(t,e,n){let i=n||x2.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},x2=class c{constructor(t,e,n){this.path=e,this.parsedPath=n||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,n):new c(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tL,"")}static parseTrackName(t){let e=rL.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);sL.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let r=0;r<a.length;r++){let s=a[r];if(s.name===e||s.uuid===e)return s;let l=n(s.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,a=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){A1("PropertyBinding: No target node found for track: "+this.path+".");return}if(Un.includes(n)||Un.includes(e.objectIndex)||Un.includes(i)||Un.includes(a)){D1("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){D1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){D1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){D1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===o){o=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){D1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){D1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){D1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){D1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let r=t[i];if(r===void 0){let o=e.nodeName;D1("PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){D1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){D1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){D1("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};x2.Composite=Ds;x2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};x2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};x2.prototype.GetterByBindingType=[x2.prototype._getValue_direct,x2.prototype._getValue_array,x2.prototype._getValue_arrayElement,x2.prototype._getValue_toArray];x2.prototype.SetterByBindingTypeAndVersioning=[[x2.prototype._setValue_direct,x2.prototype._setValue_direct_setNeedsUpdate,x2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[x2.prototype._setValue_array,x2.prototype._setValue_array_setNeedsUpdate,x2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[x2.prototype._setValue_arrayElement,x2.prototype._setValue_arrayElement_setNeedsUpdate,x2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[x2.prototype._setValue_fromArray,x2.prototype._setValue_fromArray_setNeedsUpdate,x2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];oi=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let a=e.tracks,r=a.length,s=new Array(r),l={endingStart:z6,endingEnd:z6};for(let o=0;o!==r;++o){let u=a[o].createInterpolant(null);s[o]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=s,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Fg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,a=t._clip.duration,r=a/i,s=i/a;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,r,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,a=i.time,r=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=i._lendControlInterpolant(),this._timeScaleInterpolant=s);let l=s.parameterPositions,o=s.sampleValues;return l[0]=a,l[1]=a+n,o[0]=t/r,o[1]=e/r,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let a=this._startTime;if(a!==null){let l=(t-a)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let r=this._updateTime(e),s=this._updateWeight(t);if(s>0){let l=this._interpolants,o=this._propertyBindings;switch(this.blendMode){case Dg:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(r),o[u].accumulateAdditive(s);break;case Ji:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(r),o[u].accumulate(i,s)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,a=this._loopCount,r=n===Rg;if(t===0)return a===-1?i:r&&(a&1)===1?e-i:i;if(n===Ki){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(a===-1&&(t>=0?(a=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=e||i<0){let s=Math.floor(i/e);i-=e*s,a+=Math.abs(s);let l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let o=t<0;this._setEndings(o,!o,r)}else this._setEndings(!1,!1,r);this._loopCount=a,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this._loopCount=a,this.time=i;if(r&&(a&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,a=i.endingStart,r=i.endingEnd;if(n?(i.endingStart=L6,i.endingEnd=L6):(t?i.endingStart=this.zeroSlopeAtStart?L6:z6:i.endingStart=N5,e?i.endingEnd=this.zeroSlopeAtEnd?L6:z6:i.endingEnd=N5),i.endingStart!==a||i.endingEnd!==r){let s=this._interpolants;for(let l=0,o=s.length;l!==o;++l)s[l]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,a=i.time,r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);let s=r.parameterPositions,l=r.sampleValues;return s[0]=a,l[0]=e,s[1]=a+t,l[1]=n,this}},lL=new Float32Array(1),i7=class extends V4{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,a=i.length,r=t._propertyBindings,s=t._interpolants,l=n.uuid,o=this._bindingsByRootAndName,u=o.get(l);u===void 0&&(u=new Map,o.set(l,u));for(let d=0;d!==a;++d){let h=i[d],f=h.name,m=u.get(f);if(m!==void 0)++m.referenceCount,r[d]=m;else{if(m=r[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let L=e&&e._propertyBindings[d].binding.parsedPath;m=new li(x2.create(n,f,L),h.ValueTypeName,h.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),r[d]=m}s[d].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,a=this._actionsByClip.get(i);this._bindAction(t,a&&a.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let a=e[n];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let a=e[n];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,a=this._actionsByClip,r=a.get(e);if(r===void 0)r={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,a.set(e,r);else{let s=r.knownActions;t._byClipCacheIndex=s.length,s.push(t)}t._cacheIndex=i.length,i.push(t),r.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let a=t._clip.uuid,r=this._actionsByClip,s=r.get(a),l=s.knownActions,o=l[l.length-1],u=t._byClipCacheIndex;o._byClipCacheIndex=u,l[u]=o,l.pop(),t._byClipCacheIndex=null;let d=s.actionByRoot,h=(t._localRoot||this._root).uuid;d.delete(h),l.length===0&&r.delete(a),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let a=e[n];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,a=e[i];t._cacheIndex=i,e[i]=t,a._cacheIndex=n,e[n]=a}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,a=e[i];t._cacheIndex=i,e[i]=t,a._cacheIndex=n,e[n]=a}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,a=this._bindings,r=i.get(e);r===void 0&&(r=new Map,i.set(e,r)),r.set(n,t),t._cacheIndex=a.length,a.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,a=n.path,r=this._bindingsByRootAndName,s=r.get(i),l=e[e.length-1],o=t._cacheIndex;l._cacheIndex=o,e[o]=l,e.pop(),s.delete(a),s.size===0&&r.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,a=e[i];t._cacheIndex=i,e[i]=t,a._cacheIndex=n,e[n]=a}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,a=e[i];t._cacheIndex=i,e[i]=t,a._cacheIndex=n,e[n]=a}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new j5(new Float32Array(2),new Float32Array(2),1,lL),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,a=e[i];t.__cacheIndex=i,e[i]=t,a.__cacheIndex=n,e[n]=a}clipAction(t,e,n){let i=e||this._root,a=i.uuid,r=typeof t=="string"?T6.findByName(i,t):t,s=r!==null?r.uuid:t,l=this._actionsByClip.get(s),o=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Ji),l!==void 0){let d=l.actionByRoot.get(a);if(d!==void 0&&d.blendMode===n)return d;o=l.knownActions[0],r===null&&(r=o._clip)}if(r===null)return null;let u=new oi(this,r,e,n);return this._bindAction(u,o),this._addInactiveAction(u,s,a),u}existingAction(t,e){let n=e||this._root,i=n.uuid,a=typeof t=="string"?T6.findByName(n,t):t,r=a?a.uuid:t,s=this._actionsByClip.get(r);return s!==void 0&&s.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,a=Math.sign(t),r=this._accuIndex^=1;for(let o=0;o!==n;++o)e[o]._update(i,t,a,r);let s=this._bindings,l=this._nActiveBindings;for(let o=0;o!==l;++o)s[o].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,a=i.get(n);if(a!==void 0){let r=a.knownActions;for(let s=0,l=r.length;s!==l;++s){let o=r[s];this._deactivateAction(o);let u=o._cacheIndex,d=e[e.length-1];o._cacheIndex=null,o._byClipCacheIndex=null,d._cacheIndex=u,e[u]=d,e.pop(),this._removeInactiveBindingsForAction(o)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let r of n.values()){let s=r.actionByRoot.get(e);s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let i=this._bindingsByRootAndName,a=i.get(e);if(a!==void 0)for(let r of a.values())r.restoreOriginalState(),this._removeInactiveBinding(r)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Ns=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?A1("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function xm(){let c=null,t=!1,e=null,n=null;function i(a,r){n=c.requestAnimationFrame(i),e(a,r)}return{start:function(){t!==!0&&e!==null&&c!==null&&(n=c.requestAnimationFrame(i),t=!0)},stop:function(){c!==null&&c.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){c=a}}}function hL(c){let t=new WeakMap;function e(l,o){let u=l.array,d=l.usage,h=u.byteLength,f=c.createBuffer();c.bindBuffer(o,f),c.bufferData(o,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=c.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=c.HALF_FLOAT;else if(u instanceof Uint16Array)m=c.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=c.SHORT;else if(u instanceof Uint32Array)m=c.UNSIGNED_INT;else if(u instanceof Int32Array)m=c.INT;else if(u instanceof Int8Array)m=c.BYTE;else if(u instanceof Uint8Array)m=c.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=c.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,o,u){let d=o.array,h=o.updateRanges;if(c.bindBuffer(u,l),h.length===0)c.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let m=1;m<h.length;m++){let L=h[f],v=h[m];v.start<=L.start+L.count+1?L.count=Math.max(L.count,v.start+v.count-L.start):(++f,h[f]=v)}h.length=f+1;for(let m=0,L=h.length;m<L;m++){let v=h[m];c.bufferSubData(u,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(l,o){return l.start-o.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=t.get(l);o&&(c.deleteBuffer(o.buffer),t.delete(l))}function s(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,o));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,o),u.version=l.version}}return{get:a,remove:r,update:s}}function ca(c,t,e){return new L7(c,{minFilter:d0,generateMipmaps:t,type:k4,colorSpace:F3,depthBuffer:e})}function v8(c,t,e){return new r0({name:c,uniforms:t,vertexShader:Y1.cube_vert,fragmentShader:e,side:m3,blending:R6,depthTest:!1,depthWrite:!1})}function jg(c){return v8(c+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qg(c){return v8(c+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Z_(){return v8("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function K_(c,t,e,n,i,a){let r=new E1(0),s=i===!0?0:1,l,o,u=null,d=0,h=null,f=new WeakMap,m=null;function L(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let g=S.mapping;(g===$0||g===Vt||g===s7||g===l7)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(w):S=t.get(S)}return S}function v(w){let S=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let y=w.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==y){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new vl(c)),g.renderTarget=m.fromTexture(S,y,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function p(w){let S=!1,g=L(w);g===null?z(r,s):g&&g.isColor&&(z(g,1),S=!0);let y=c.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(c.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),c.clear(c.autoClearColor,c.autoClearDepth,c.autoClearStencil))}function x(w,S){let g=L(S);g&&g.isCubeTexture?(o===void 0&&(o=new N2(new Ot(1,1,1),new r0({name:"BackgroundCubeMaterial",uniforms:U6(m0.backgroundCube.uniforms),vertexShader:m0.backgroundCube.vertexShader,fragmentShader:m0.backgroundCube.fragmentShader,side:m3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(y,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=g,o.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Mm),o.material.toneMapped=K1.getTransfer(g.colorSpace)!==d2,(u!==g||d!==g.version||h!==c.toneMapping)&&(o.material.needsUpdate=!0,u=g,d=g.version,h=c.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new N2(new K5(2,2),new r0({name:"BackgroundMaterial",uniforms:U6(m0.background.uniforms),vertexShader:m0.background.vertexShader,fragmentShader:m0.background.fragmentShader,side:u0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=K1.getTransfer(g.colorSpace)!==d2,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==c.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=c.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function z(w,S){w.getRGB($i,ul(c)),e.buffers.color.setClear($i.r,$i.g,$i.b,S,a)}function M(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return r},setClearColor:function(w,S=1){r.set(w),s=S,z(r,s)},getClearAlpha:function(){return s},setClearAlpha:function(w){s=w,z(r,s)},render:p,addToRenderList:x,dispose:M}}function J_(c,t){let e=c.getParameter(c.MAX_VERTEX_ATTRIBS),n={},i=h(null),a=i,r=!1;function s(D,V,R,H,W){let q=!1,O=d(D,H,R,V);a!==O&&(a=O,o(a.object)),q=f(D,H,R,W),q&&m(D,H,R,W),W!==null&&t.update(W,c.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,M(D,V,R,H),W!==null&&c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return c.createVertexArray()}function o(D){return c.bindVertexArray(D)}function u(D){return c.deleteVertexArray(D)}function d(D,V,R,H){let W=H.wireframe===!0,q=n[V.id];q===void 0&&(q={},n[V.id]=q);let O=D.isInstancedMesh===!0?D.id:0,Q=q[O];Q===void 0&&(Q={},q[O]=Q);let G=Q[R.id];G===void 0&&(G={},Q[R.id]=G);let J=G[W];return J===void 0&&(J=h(l()),G[W]=J),J}function h(D){let V=[],R=[],H=[];for(let W=0;W<e;W++)V[W]=0,R[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:R,attributeDivisors:H,object:D,attributes:{},index:null}}function f(D,V,R,H){let W=a.attributes,q=V.attributes,O=0,Q=R.getAttributes();for(let G in Q)if(Q[G].location>=0){let d1=W[G],M1=q[G];if(M1===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(M1=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(M1=D.instanceColor)),d1===void 0||d1.attribute!==M1||M1&&d1.data!==M1.data)return!0;O++}return a.attributesNum!==O||a.index!==H}function m(D,V,R,H){let W={},q=V.attributes,O=0,Q=R.getAttributes();for(let G in Q)if(Q[G].location>=0){let d1=q[G];d1===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(d1=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(d1=D.instanceColor));let M1={};M1.attribute=d1,d1&&d1.data&&(M1.data=d1.data),W[G]=M1,O++}a.attributes=W,a.attributesNum=O,a.index=H}function L(){let D=a.newAttributes;for(let V=0,R=D.length;V<R;V++)D[V]=0}function v(D){p(D,0)}function p(D,V){let R=a.newAttributes,H=a.enabledAttributes,W=a.attributeDivisors;R[D]=1,H[D]===0&&(c.enableVertexAttribArray(D),H[D]=1),W[D]!==V&&(c.vertexAttribDivisor(D,V),W[D]=V)}function x(){let D=a.newAttributes,V=a.enabledAttributes;for(let R=0,H=V.length;R<H;R++)V[R]!==D[R]&&(c.disableVertexAttribArray(R),V[R]=0)}function z(D,V,R,H,W,q,O){O===!0?c.vertexAttribIPointer(D,V,R,W,q):c.vertexAttribPointer(D,V,R,H,W,q)}function M(D,V,R,H){L();let W=H.attributes,q=R.getAttributes(),O=V.defaultAttributeValues;for(let Q in q){let G=q[Q];if(G.location>=0){let J=W[Q];if(J===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let d1=J.normalized,M1=J.itemSize,P1=t.get(J);if(P1===void 0)continue;let Z=P1.buffer,i1=P1.type,z1=P1.bytesPerElement,b1=i1===c.INT||i1===c.UNSIGNED_INT||J.gpuType===di;if(J.isInterleavedBufferAttribute){let f1=J.data,B1=f1.isInterleavedBuffer===!0?f1.stride:f1.itemSize,H1=J.offset;if(f1.isInstancedInterleavedBuffer||f1.isInstancedBufferAttribute){for(let t1=0;t1<G.locationSize;t1++)p(G.location+t1,f1.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=f1.meshPerAttribute*f1.count)}else for(let t1=0;t1<G.locationSize;t1++)v(G.location+t1);c.bindBuffer(c.ARRAY_BUFFER,Z);for(let t1=0;t1<G.locationSize;t1++)z(G.location+t1,M1/G.locationSize,i1,d1,B1*z1,(H1+M1/G.locationSize*t1)*z1,b1)}else{if(J.isInstancedBufferAttribute){for(let f1=0;f1<G.locationSize;f1++)p(G.location+f1,J.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let f1=0;f1<G.locationSize;f1++)v(G.location+f1);c.bindBuffer(c.ARRAY_BUFFER,Z);for(let f1=0;f1<G.locationSize;f1++)z(G.location+f1,M1/G.locationSize,i1,d1,M1*z1,M1/G.locationSize*f1*z1,b1)}}else if(O!==void 0){let d1=O[Q];if(d1!==void 0)switch(d1.length){case 2:c.vertexAttrib2fv(G.location,d1);break;case 3:c.vertexAttrib3fv(G.location,d1);break;case 4:c.vertexAttrib4fv(G.location,d1);break;default:c.vertexAttrib1fv(G.location,d1)}}}}x()}function w(){E();for(let D in n){let V=n[D];for(let R in V){let H=V[R];for(let W in H){let q=H[W];for(let O in q)u(q[O].object),delete q[O];delete H[W]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let V=n[D.id];for(let R in V){let H=V[R];for(let W in H){let q=H[W];for(let O in q)u(q[O].object),delete q[O];delete H[W]}}delete n[D.id]}function g(D){for(let V in n){let R=n[V];for(let H in R){let W=R[H];if(W[D.id]===void 0)continue;let q=W[D.id];for(let O in q)u(q[O].object),delete q[O];delete W[D.id]}}}function y(D){for(let V in n){let R=n[V],H=D.isInstancedMesh===!0?D.id:0,W=R[H];if(W!==void 0){for(let q in W){let O=W[q];for(let Q in O)u(O[Q].object),delete O[Q];delete W[q]}delete R[H],Object.keys(R).length===0&&delete n[V]}}}function E(){A(),r=!0,a!==i&&(a=i,o(a.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:E,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:L,enableAttribute:v,disableUnusedAttributes:x}}function j_(c,t,e){let n;function i(l){n=l}function a(l,o){c.drawArrays(n,l,o),e.update(o,n,1)}function r(l,o,u){u!==0&&(c.drawArraysInstanced(n,l,o,u),e.update(o,n,u))}function s(l,o,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,o,0,u);let h=0;for(let f=0;f<u;f++)h+=o[f];e.update(h,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=s}function Q_(c,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=c.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(g){return!(g!==T4&&n.convert(g)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(g){let y=g===k4&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Z3&&g!==N3&&!y&&n.convert(g)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.HIGH_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.MEDIUM_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",u=l(o);u!==o&&(A1("WebGLRenderer:",o,"not supported, using",u,"instead."),o=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&A1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&A1("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=c.getParameter(c.MAX_TEXTURE_IMAGE_UNITS),m=c.getParameter(c.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=c.getParameter(c.MAX_TEXTURE_SIZE),v=c.getParameter(c.MAX_CUBE_MAP_TEXTURE_SIZE),p=c.getParameter(c.MAX_VERTEX_ATTRIBS),x=c.getParameter(c.MAX_VERTEX_UNIFORM_VECTORS),z=c.getParameter(c.MAX_VARYING_VECTORS),M=c.getParameter(c.MAX_FRAGMENT_UNIFORM_VECTORS),w=c.getParameter(c.MAX_SAMPLES),S=c.getParameter(c.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:s,precision:o,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:L,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:x,maxVaryings:z,maxFragmentUniforms:M,maxSamples:w,samples:S}}function $_(c){let t=this,e=null,n=0,i=!1,a=!1,r=new H4,s=new I1,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,L=d.clipIntersection,v=d.clipShadows,p=c.get(d);if(!i||m===null||m.length===0||a&&!v)a?u(null):o();else{let x=a?0:n,z=x*4,M=p.clippingState||null;l.value=M,M=u(m,h,z,f);for(let w=0;w!==z;++w)M[w]=e[w];p.clippingState=M,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=x}};function o(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,m){let L=d!==null?d.length:0,v=null;if(L!==0){if(v=l.value,m!==!0||v===null){let p=f+L*4,x=h.matrixWorldInverse;s.getNormalMatrix(x),(v===null||v.length<p)&&(v=new Float32Array(p));for(let z=0,M=f;z!==L;++z,M+=4)r.copy(d[z]).applyMatrix4(x,s),r.normal.toArray(v,M),v[M+3]=r.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,v}}function ay(){return v8("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ry(){return v8("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sy(){return v8("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ey}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ly(c){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?r(h):a(h)}function a(h){if(h&&h.isTexture){let f=h.mapping;if(f===s7||f===l7)if(t.has(h)){let m=t.get(h).texture;return s(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let L=new L7(m.height);return L.fromEquirectangularTexture(c,h),t.set(h,L),h.addEventListener("dispose",o),s(L.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===s7||f===l7,L=f===$0||f===Vt;if(m||L){let v=e.get(h),p=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new m8(c)),v=m?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{let x=h.image;return m&&x&&x.height>0||L&&x&&l(x)?(n===null&&(n=new m8(c)),v=m?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function s(h,f){return f===s7?h.mapping=$0:f===l7&&(h.mapping=Vt),h}function l(h){let f=0,m=6;for(let L=0;L<m;L++)h[L]!==void 0&&f++;return f===m}function o(h){let f=h.target;f.removeEventListener("dispose",o);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function oy(c){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=c.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&b4("WebGLRenderer: "+n+" extension not supported."),i}}}function uy(c,t,e,n){let i={},a=new WeakMap,r=new FinalizationRegistry(m=>delete i[m]);function s(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",s),delete i[m.id],r.unregister(m);let L=a.get(m);L&&(t.remove(L),a.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(m,L){return i[L.id]!==void 0||(L.addEventListener("dispose",s),i[L.id]=new WeakRef(L),r.register(L,L.id,L),e.memory.geometries++),L}function u(m){let L=m.attributes;for(let v in L)t.update(L[v],c.ARRAY_BUFFER)}function d(m){let L=m.index,v=m.attributes.position,p=0;if(v===void 0)return;let x=L!==null?L.count:v.count-1,z=v.count>=65535?t8:$e,M=new z(Math.ceil(x/3)*6,1),w=M.array;if(L!==null){let g=L.array;p=L.version;for(let y=0,E=0;y<x;y+=3){let A=g[y+0],D=g[y+1],V=g[y+2];w[E++]=A,w[E++]=D,w[E++]=D,w[E++]=V,w[E++]=V,w[E++]=A}}else{p=v.version;for(let g=0,y=0;g<x;g+=3){let E=g+0,A=g+1,D=g+2;w[y++]=E,w[y++]=A,w[y++]=A,w[y++]=D,w[y++]=D,w[y++]=E}}M.version=p;let S=a.get(m);S&&t.remove(S),a.set(m,M)}function h(m){let L=a.get(m);if(L){let v=m.index;v!==null&&L.version<v.version&&d(m)}else d(m);return a.get(m)}function f(){for(let m in i){let L=i[m].deref();L!==void 0&&l(L)}}return{get:o,update:u,getWireframeAttribute:h,dispose:f}}function hy(c,t,e){let n;function i(d){n=d}let a,r;function s(d){a=d.type,r=d.bytesPerElement}function l(d,h){c.drawElements(n,h,a,d*r),e.update(h,n,1)}function o(d,h,f){f!==0&&(c.drawElementsInstanced(n,h,a,d*r,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,d,0,f);let L=0;for(let v=0;v<f;v++)L+=h[v];e.update(L,n,1)}this.setMode=i,this.setIndex=s,this.render=l,this.renderInstances=o,this.renderMultiDraw=u}function dy(c){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,s){switch(e.calls++,r){case c.TRIANGLES:e.triangles+=s*(a/3);break;case c.LINES:e.lines+=s*(a/2);break;case c.LINE_STRIP:e.lines+=s*(a-1);break;case c.LINE_LOOP:e.lines+=s*a;break;case c.POINTS:e.points+=s*a;break;default:D1("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function fy(c,t,e){let n=new WeakMap,i=new l2;function a(r,s,l){let o=r.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(s);if(h===void 0||h.count!==d){let E=function(){g.dispose(),n.delete(s),s.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let f=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,L=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],x=s.morphAttributes.color||[],z=0;f===!0&&(z=1),m===!0&&(z=2),L===!0&&(z=3);let M=s.attributes.position.count*z,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*w*4*d),g=new P5(S,M,w,d);g.type=N3,g.needsUpdate=!0;let y=z*4;for(let A=0;A<d;A++){let D=v[A],V=p[A],R=x[A],H=M*w*4*A;for(let W=0;W<D.count;W++){let q=W*y;f===!0&&(i.fromBufferAttribute(D,W),S[H+q+0]=i.x,S[H+q+1]=i.y,S[H+q+2]=i.z,S[H+q+3]=0),m===!0&&(i.fromBufferAttribute(V,W),S[H+q+4]=i.x,S[H+q+5]=i.y,S[H+q+6]=i.z,S[H+q+7]=0),L===!0&&(i.fromBufferAttribute(R,W),S[H+q+8]=i.x,S[H+q+9]=i.y,S[H+q+10]=i.z,S[H+q+11]=R.itemSize===4?i.w:1)}}h={count:d,texture:g,size:new G1(M,w)},n.set(s,h),s.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(c,"morphTexture",r.morphTexture,e);else{let f=0;for(let L=0;L<o.length;L++)f+=o[L];let m=s.morphTargetsRelative?1:1-f;l.getUniforms().setValue(c,"morphTargetBaseInfluence",m),l.getUniforms().setValue(c,"morphTargetInfluences",o)}l.getUniforms().setValue(c,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(c,"morphTargetsTextureSize",h.size)}return{update:a}}function py(c,t,e,n,i){let a=new WeakMap;function r(o){let u=i.render.frame,d=o.geometry,h=t.get(o,d);if(a.get(h)!==u&&(t.update(h),a.set(h,u)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),a.get(o)!==u&&(e.update(o.instanceMatrix,c.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,c.ARRAY_BUFFER),a.set(o,u))),o.isSkinnedMesh){let f=o.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return h}function s(){a=new WeakMap}function l(o){let u=o.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:s}}function my(c,t,e,n,i,a){let r=new l4(t,e,{type:c,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,o=null,u=new X3;u.setAttribute("position",new B3([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new B3([0,2,0,0,2,0],2));let d=new Qn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new N2(u,d),f=new j0(-1,1,1,-1,0,1),m=null,L=null,v=!1,p,x=null,z=[],M=!1,w=performance.now();this.setSize=function(S,g){r.setSize(S,g),s!==null&&s.setSize(S,g),l!==null&&l.setSize(S,g);for(let y=0;y<z.length;y++){let E=z[y];E.setSize&&E.setSize(S,g)}},this.setEffects=function(S){z=S,M=z.length>0&&z[0].isRenderPass===!0;let g=r.width,y=r.height;z.length>0&&s===null&&(s=new l4(g,y,{type:k4,depthBuffer:!1,stencilBuffer:!1}),l=new l4(g,y,{type:k4,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&z.some(A=>A.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&o===null&&(o=new q0(g,y),a===!0&&(o.format=f0,o.type=N6)),r.dispose(),r.depthTexture=E?o:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let A=0;A<z.length;A++){let D=z[A];D.setSize&&D.setSize(g,y),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(o)}},this.begin=function(S,g){if(v||S.toneMapping===h0&&z.length===0)return!1;if(x=g,g!==null){let y=g.width,E=g.height;(r.width!==y||r.height!==E)&&this.setSize(y,E)}return M===!1&&S.setRenderTarget(r),p=S.toneMapping,S.toneMapping=h0,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,v=!0;let g=performance.now(),y=(g-w)/1e3;w=g;let E=r,A=s;for(let D=0;D<z.length;D++){let V=z[D];V.enabled!==!1&&(V.render(S,A,E,y),V.needsSwap!==!1&&(E=A,A=A===s?l:s))}if(m!==S.outputColorSpace||L!==S.toneMapping){m=S.outputColorSpace,L=S.toneMapping,d.defines={},K1.getTransfer(m)===d2&&(d.defines.SRGB_TRANSFER="");let D=gy[L];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(x),S.render(h,f),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),u.dispose(),d.dispose()}}function x8(c,t,e){let n=c[0];if(n<=0||n>0)return c;let i=t*e,a=em[i];if(a===void 0&&(a=new Float32Array(i),em[i]=a),t!==0){n.toArray(a,0);for(let r=1,s=0;r!==t;++r)s+=e,c[r].toArray(a,s)}return a}function e3(c,t){if(c.length!==t.length)return!1;for(let e=0,n=c.length;e<n;e++)if(c[e]!==t[e])return!1;return!0}function c3(c,t){for(let e=0,n=t.length;e<n;e++)c[e]=t[e]}function ia(c,t){let e=cm[t];e===void 0&&(e=new Int32Array(t),cm[t]=e);for(let n=0;n!==t;++n)e[n]=c.allocateTextureUnit();return e}function vy(c,t){let e=this.cache;e[0]!==t&&(c.uniform1f(this.addr,t),e[0]=t)}function xy(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(e3(e,t))return;c.uniform2fv(this.addr,t),c3(e,t)}}function My(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(c.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(e3(e,t))return;c.uniform3fv(this.addr,t),c3(e,t)}}function zy(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(e3(e,t))return;c.uniform4fv(this.addr,t),c3(e,t)}}function Ly(c,t){let e=this.cache,n=t.elements;if(n===void 0){if(e3(e,t))return;c.uniformMatrix2fv(this.addr,!1,t),c3(e,t)}else{if(e3(e,n))return;am.set(n),c.uniformMatrix2fv(this.addr,!1,am),c3(e,n)}}function Cy(c,t){let e=this.cache,n=t.elements;if(n===void 0){if(e3(e,t))return;c.uniformMatrix3fv(this.addr,!1,t),c3(e,t)}else{if(e3(e,n))return;im.set(n),c.uniformMatrix3fv(this.addr,!1,im),c3(e,n)}}function _y(c,t){let e=this.cache,n=t.elements;if(n===void 0){if(e3(e,t))return;c.uniformMatrix4fv(this.addr,!1,t),c3(e,t)}else{if(e3(e,n))return;nm.set(n),c.uniformMatrix4fv(this.addr,!1,nm),c3(e,n)}}function yy(c,t){let e=this.cache;t=Number(t),e[0]!==t&&(c.uniform1i(this.addr,t),e[0]=t)}function Sy(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(e3(e,t))return;c.uniform2iv(this.addr,t),c3(e,t)}}function wy(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(e3(e,t))return;c.uniform3iv(this.addr,t),c3(e,t)}}function by(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(e3(e,t))return;c.uniform4iv(this.addr,t),c3(e,t)}}function Ay(c,t){let e=this.cache;e[0]!==t&&(c.uniform1ui(this.addr,t),e[0]=t)}function Ty(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(e3(e,t))return;c.uniform2uiv(this.addr,t),c3(e,t)}}function Ey(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(e3(e,t))return;c.uniform3uiv(this.addr,t),c3(e,t)}}function By(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(e3(e,t))return;c.uniform4uiv(this.addr,t),c3(e,t)}}function aa(c){return c.version===0&&(c.compareFunction=il,c.needsUpdate=!0),c}function Fy(c,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(c.uniform1i(this.addr,i),n[0]=i);let a;this.type===c.SAMPLER_2D_SHADOW?a=aa(_m):a=Cm,e.setTexture2D(t||a,i)}function Ry(c,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(c.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||wm,i)}function Dy(c,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(c.uniform1i(this.addr,i),n[0]=i);let a;this.type===c.SAMPLER_CUBE_SHADOW?a=aa(ym):a=bm,e.setTextureCube(t||a,i)}function Ny(c,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(c.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sm,i)}function Uy(c){switch(c){case 5126:return vy;case 35664:return xy;case 35665:return My;case 35666:return zy;case 35674:return Ly;case 35675:return Cy;case 35676:return _y;case 5124:case 35670:return yy;case 35667:case 35671:return Sy;case 35668:case 35672:return wy;case 35669:case 35673:return by;case 5125:return Ay;case 36294:return Ty;case 36295:return Ey;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Iy(c,t){c.uniform1fv(this.addr,t)}function Py(c,t){let e=x8(t,this.size,2);c.uniform2fv(this.addr,e)}function Oy(c,t){let e=x8(t,this.size,3);c.uniform3fv(this.addr,e)}function Hy(c,t){let e=x8(t,this.size,4);c.uniform4fv(this.addr,e)}function Vy(c,t){let e=x8(t,this.size,4);c.uniformMatrix2fv(this.addr,!1,e)}function Gy(c,t){let e=x8(t,this.size,9);c.uniformMatrix3fv(this.addr,!1,e)}function ky(c,t){let e=x8(t,this.size,16);c.uniformMatrix4fv(this.addr,!1,e)}function Wy(c,t){c.uniform1iv(this.addr,t)}function Xy(c,t){c.uniform2iv(this.addr,t)}function qy(c,t){c.uniform3iv(this.addr,t)}function Zy(c,t){c.uniform4iv(this.addr,t)}function Yy(c,t){c.uniform1uiv(this.addr,t)}function Ky(c,t){c.uniform2uiv(this.addr,t)}function Jy(c,t){c.uniform3uiv(this.addr,t)}function jy(c,t){c.uniform4uiv(this.addr,t)}function Qy(c,t,e){let n=this.cache,i=t.length,a=ia(e,i);e3(n,a)||(c.uniform1iv(this.addr,a),c3(n,a));let r;this.type===c.SAMPLER_2D_SHADOW?r=aa(_m):r=Cm;for(let s=0;s!==i;++s)e.setTexture2D(t[s]||r,a[s])}function $y(c,t,e){let n=this.cache,i=t.length,a=ia(e,i);e3(n,a)||(c.uniform1iv(this.addr,a),c3(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||wm,a[r])}function tS(c,t,e){let n=this.cache,i=t.length,a=ia(e,i);e3(n,a)||(c.uniform1iv(this.addr,a),c3(n,a));let r;this.type===c.SAMPLER_CUBE_SHADOW?r=aa(ym):r=bm;for(let s=0;s!==i;++s)e.setTextureCube(t[s]||r,a[s])}function eS(c,t,e){let n=this.cache,i=t.length,a=ia(e,i);e3(n,a)||(c.uniform1iv(this.addr,a),c3(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Sm,a[r])}function cS(c){switch(c){case 5126:return Iy;case 35664:return Py;case 35665:return Oy;case 35666:return Hy;case 35674:return Vy;case 35675:return Gy;case 35676:return ky;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Zy;case 5125:return Yy;case 36294:return Ky;case 36295:return Jy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return eS}}function rm(c,t){c.seq.push(t),c.map[t.id]=t}function nS(c,t,e){let n=c.name,i=n.length;for(gl.lastIndex=0;;){let a=gl.exec(n),r=gl.lastIndex,s=a[1],l=a[2]==="]",o=a[3];if(l&&(s=s|0),o===void 0||o==="["&&r+2===i){rm(e,o===void 0?new xl(s,c,t):new Ml(s,c,t));break}else{let d=e.map[s];d===void 0&&(d=new zl(s),rm(e,d)),e=d}}}function sm(c,t,e){let n=c.createShader(t);return c.shaderSource(n,e),c.compileShader(n),n}function rS(c,t){let e=c.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){let s=r+1;n.push(`${s===t?">":" "} ${s}: ${e[r]}`)}return n.join(`
`)}function sS(c){K1._getMatrix(lm,K1.workingColorSpace,c);let t=`mat3( ${lm.elements.map(e=>e.toFixed(4))} )`;switch(K1.getTransfer(c)){case U5:return[t,"LinearTransferOETF"];case d2:return[t,"sRGBTransferOETF"];default:return A1("WebGLProgram: Unsupported color space: ",c),[t,"LinearTransferOETF"]}}function om(c,t,e){let n=c.getShaderParameter(t,c.COMPILE_STATUS),a=(c.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let s=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+rS(c.getShaderSource(t),s)}else return a}function lS(c,t){let e=sS(t);return[`vec4 ${c}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function uS(c,t){let e=oS[t];return e===void 0?(A1("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+c+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+c+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function hS(){K1.getLuminanceCoefficients(ta);let c=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${c}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dS(c){return[c.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",c.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(z7).join(`
`)}function fS(c){let t=[];for(let e in c){let n=c[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pS(c,t){let e={},n=c.getProgramParameter(t,c.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let a=c.getActiveAttrib(t,i),r=a.name,s=1;a.type===c.FLOAT_MAT2&&(s=2),a.type===c.FLOAT_MAT3&&(s=3),a.type===c.FLOAT_MAT4&&(s=4),e[r]={type:a.type,location:c.getAttribLocation(t,r),locationSize:s}}return e}function z7(c){return c!==""}function um(c,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return c.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hm(c,t){return c.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ll(c){return c.replace(gS,mS)}function mS(c,t){let e=Y1[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ll(e)}function dm(c){return c.replace(vS,xS)}function xS(c,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function fm(c){let t=`precision ${c.precision} float;
	precision ${c.precision} int;
	precision ${c.precision} sampler2D;
	precision ${c.precision} samplerCube;
	precision ${c.precision} sampler3D;
	precision ${c.precision} sampler2DArray;
	precision ${c.precision} sampler2DShadow;
	precision ${c.precision} samplerCubeShadow;
	precision ${c.precision} sampler2DArrayShadow;
	precision ${c.precision} isampler2D;
	precision ${c.precision} isampler3D;
	precision ${c.precision} isamplerCube;
	precision ${c.precision} isampler2DArray;
	precision ${c.precision} usampler2D;
	precision ${c.precision} usampler3D;
	precision ${c.precision} usamplerCube;
	precision ${c.precision} usampler2DArray;
	`;return c.precision==="highp"?t+=`
#define HIGH_PRECISION`:c.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:c.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zS(c){return MS[c.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function CS(c){return c.envMap===!1?"ENVMAP_MODE_REFLECTION":LS[c.envMapMode]||"ENVMAP_MODE_REFLECTION"}function yS(c){return c.envMap===!1?"ENVMAP_BLENDING_NONE":_S[c.combine]||"ENVMAP_BLENDING_NONE"}function SS(c,t,e,n){let i=c.getContext(),a=e.defines,r=e.vertexShader,s=e.fragmentShader,l=zS(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=CS(e),d=yS(e),h=dS(e),f=fS(a),m=i.createProgram(),L,v,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(L=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(z7).join(`
`),L.length>0&&(L+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(z7).join(`
`),v.length>0&&(v+=`
`)):(L=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(z7).join(`
`),v=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==h0?"#define TONE_MAPPING":"",e.toneMapping!==h0?Y1.tonemapping_pars_fragment:"",e.toneMapping!==h0?uS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Y1.colorspace_pars_fragment,lS("linearToOutputTexel",e.outputColorSpace),hS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(z7).join(`
`)),r=Ll(r),r=um(r,e),r=hm(r,e),s=Ll(s),s=um(s,e),s=hm(s,e),r=dm(r),s=dm(s),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,L=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,v=["#define varying in",e.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=p+L+r,z=p+v+s,M=sm(i,i.VERTEX_SHADER,x),w=sm(i,i.FRAGMENT_SHADER,z);i.attachShader(m,M),i.attachShader(m,w),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(A){if(c.debug.checkShaderErrors){let D=i.getProgramInfoLog(m)||"",V=i.getShaderInfoLog(M)||"",R=i.getShaderInfoLog(w)||"",H=D.trim(),W=V.trim(),q=R.trim(),O=!0,Q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof c.debug.onShaderError=="function")c.debug.onShaderError(i,m,M,w);else{let G=om(i,M,"vertex"),J=om(i,w,"fragment");D1("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+G+`
`+J)}else H!==""?A1("WebGLProgram: Program Info Log:",H):(W===""||q==="")&&(Q=!1);Q&&(A.diagnostics={runnable:O,programLog:H,vertexShader:{log:W,prefix:L},fragmentShader:{log:q,prefix:v}})}i.deleteShader(M),i.deleteShader(w),g=new g8(i,m),y=pS(i,m)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,iS)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=aS++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}function bS(c){return c===Gt||c===p7||c===g7}function AS(c,t,e,n,i,a){let r=new O5,s=new Cl,l=new Set,o=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,y,E,A,D,V){let R=A.fog,H=D.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=t.get(g.envMap||W,q),Q=h[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&A1("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,d1=J!==void 0?J.length:0,M1=0;H.morphAttributes.position!==void 0&&(M1=1),H.morphAttributes.normal!==void 0&&(M1=2),H.morphAttributes.color!==void 0&&(M1=3);let P1,Z,i1,z1;if(Q){let m1=m0[Q];P1=m1.vertexShader,Z=m1.fragmentShader}else{P1=g.vertexShader,Z=g.fragmentShader;let m1=s.getVertexShaderStage(g),Z1=s.getFragmentShaderStage(g);s.update(g,m1,Z1),i1=m1.id,z1=Z1.id}let b1=c.getRenderTarget(),f1=c.state.buffers.depth.getReversed(),B1=D.isInstancedMesh===!0,H1=D.isBatchedMesh===!0,t1=!!g.map,L1=!!g.matcap,e2=!!O,q1=e2&&O.isPMREMTexture===!0,H2=!!g.aoMap,r2=!!g.lightMap,v3=!!g.bumpMap&&g.wireframe===!1,L2=!!g.normalMap,U3=!!g.displacementMap,l3=!!g.emissiveMap,Y3=!!g.metalnessMap,o4=!!g.roughnessMap,u4=g.anisotropy>0,F=g.clearcoat>0,h4=g.diffuseRoughness>0,E2=g.dispersion>0,B2=g.retroreflectivity>0,l1=g.iridescence>0,K2=g.sheen>0,F1=g.transmission>0,O1=u4&&!!g.anisotropyMap,b=F&&!!g.clearcoatMap,C=F&&!!g.clearcoatNormalMap,U=F&&!!g.clearcoatRoughnessMap,e1=h4&&!!g.diffuseRoughnessMap,j=l1&&!!g.iridescenceMap,r1=l1&&!!g.iridescenceThicknessMap,o1=K2&&!!g.sheenColorMap,Y=K2&&!!g.sheenRoughnessMap,K=!!g.specularMap,s1=!!g.specularColorMap,C1=!!g.specularIntensityMap,T=F1&&!!g.transmissionMap,X=F1&&!!g.thicknessMap,c1=!!g.gradientMap,a1=!!g.alphaMap,p1=g.alphaTest>0,g1=!!g.alphaHash,R1=!!g.extensions,n1=h0;g.toneMapped&&(b1===null||b1.isXRRenderTarget===!0)&&(n1=c.toneMapping);let X1=q1?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,w1={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:P1,fragmentShader:Z,defines:g.defines,customVertexShaderID:i1,customFragmentShaderID:z1,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:H1,batchingColor:H1&&D._colorsTexture!==null,instancing:B1,instancingColor:B1&&D.instanceColor!==null,instancingMorph:B1&&D.morphTexture!==null,outputColorSpace:b1===null?c.outputColorSpace:b1.isXRRenderTarget===!0?b1.texture.colorSpace:K1.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:t1,matcap:L1,envMap:e2,envMapMode:e2&&O.mapping,envMapPMREM:q1,envMapMaxLod:q1?X1.length-1:null,envMapSize:q1?X1[0].width:null,aoMap:H2,lightMap:r2,bumpMap:v3,normalMap:L2,displacementMap:U3,emissiveMap:l3,normalMapObjectSpace:L2&&g.normalMapType===Ug,normalMapTangentSpace:L2&&g.normalMapType===v7,packedNormalMap:L2&&g.normalMapType===v7&&bS(g.normalMap.format),metalnessMap:Y3,roughnessMap:o4,anisotropy:u4,anisotropyMap:O1,clearcoat:F,clearcoatMap:b,clearcoatNormalMap:C,clearcoatRoughnessMap:U,diffuseRoughness:h4,diffuseRoughnessMap:e1,dispersion:E2,retroreflection:B2,iridescence:l1,iridescenceMap:j,iridescenceThicknessMap:r1,sheen:K2,sheenColorMap:o1,sheenRoughnessMap:Y,specularMap:K,specularColorMap:s1,specularIntensityMap:C1,transmission:F1,transmissionMap:T,thicknessMap:X,gradientMap:c1,opaque:g.transparent===!1&&g.blending===h8&&g.alphaToCoverage===!1,alphaMap:a1,alphaTest:p1,alphaHash:g1,combine:g.combine,mapUv:t1&&f(g.map.channel),aoMapUv:H2&&f(g.aoMap.channel),lightMapUv:r2&&f(g.lightMap.channel),bumpMapUv:v3&&f(g.bumpMap.channel),normalMapUv:L2&&f(g.normalMap.channel),displacementMapUv:U3&&f(g.displacementMap.channel),emissiveMapUv:l3&&f(g.emissiveMap.channel),metalnessMapUv:Y3&&f(g.metalnessMap.channel),roughnessMapUv:o4&&f(g.roughnessMap.channel),anisotropyMapUv:O1&&f(g.anisotropyMap.channel),clearcoatMapUv:b&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:e1&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:r1&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:o1&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(g.sheenRoughnessMap.channel),specularMapUv:K&&f(g.specularMap.channel),specularColorMapUv:s1&&f(g.specularColorMap.channel),specularIntensityMapUv:C1&&f(g.specularIntensityMap.channel),transmissionMapUv:T&&f(g.transmissionMap.channel),thicknessMapUv:X&&f(g.thicknessMap.channel),alphaMapUv:a1&&f(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(L2||u4),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(t1||a1),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&L2===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:f1,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:d1,morphTextureStride:M1,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(m1=>m1.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:c.shadowMap.enabled&&E.length>0,shadowMapType:c.shadowMap.type,toneMapping:n1,decodeVideoTexture:t1&&g.map.isVideoTexture===!0&&K1.getTransfer(g.map.colorSpace)===d2,decodeVideoTextureEmissive:l3&&g.emissiveMap.isVideoTexture===!0&&K1.getTransfer(g.emissiveMap.colorSpace)===d2,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===A4,flipSided:g.side===m3,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:R1&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(R1&&g.extensions.multiDraw===!0||H1)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return w1.vertexUv1s=l.has(1),w1.vertexUv2s=l.has(2),w1.vertexUv3s=l.has(3),l.clear(),w1}function L(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)y.push(E),y.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(v(y,g),p(y,g)),y.push(g.customProgramCacheKey),y.join()}function v(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function p(g,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function x(g){let y=h[g.type],E;if(y){let A=m0[y];E=Yg.clone(A.uniforms)}else E=g.uniforms;return E}function z(g,y){let E=u.get(y);return E!==void 0?++E.usedTimes:(E=new SS(c,y,g,i),o.push(E),u.set(y,E)),E}function M(g){if(--g.usedTimes===0){let y=o.indexOf(g);o[y]=o[o.length-1],o.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){s.remove(g)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:L,getUniforms:x,acquireProgram:z,releaseProgram:M,releaseShaderCache:w,programs:o,dispose:S}}function TS(){let c=new WeakMap;function t(r){return c.has(r)}function e(r){let s=c.get(r);return s===void 0&&(s={},c.set(r,s)),s}function n(r){c.delete(r)}function i(r,s,l){c.get(r)[s]=l}function a(){c=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function ES(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.material.id!==t.material.id?c.material.id-t.material.id:c.materialVariant!==t.materialVariant?c.materialVariant-t.materialVariant:c.z!==t.z?c.z-t.z:c.id-t.id}function pm(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.z!==t.z?t.z-c.z:c.id-t.id}function gm(){let c=[],t=0,e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function s(h,f,m,L,v,p){let x=c[t];return x===void 0?(x={id:h.id,object:h,geometry:f,material:m,materialVariant:r(h),groupOrder:L,renderOrder:h.renderOrder,z:v,group:p},c[t]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=m,x.materialVariant=r(h),x.groupOrder=L,x.renderOrder=h.renderOrder,x.z=v,x.group=p),t++,x}function l(h,f,m,L,v,p,x){x.reversedDepth===!0&&(v=-v);let z=s(h,f,m,L,v,p);m.transmission>0?n.push(z):m.transparent===!0?i.push(z):e.push(z)}function o(h,f,m,L,v,p){let x=s(h,f,m,L,v,p);m.transmission>0?n.unshift(x):m.transparent===!0?i.unshift(x):e.unshift(x)}function u(h,f){e.length>1&&e.sort(h||ES),n.length>1&&n.sort(f||pm),i.length>1&&i.sort(f||pm)}function d(){for(let h=t,f=c.length;h<f;h++){let m=c[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:l,unshift:o,finish:d,sort:u}}function BS(){let c=new WeakMap;function t(n,i){let a=c.get(n),r;return a===void 0?(r=new gm,c.set(n,[r])):i>=a.length?(r=new gm,a.push(r)):r=a[i],r}function e(){c=new WeakMap}return{get:t,dispose:e}}function FS(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new E1};break;case"SpotLight":e={position:new N,direction:new N,color:new E1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new E1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new E1,groundColor:new E1};break;case"RectAreaLight":e={color:new E1,position:new N,halfWidth:new N,halfHeight:new N};break}return c[t.id]=e,e}}}function RS(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G1,shadowCameraNear:1,shadowCameraFar:1e3};break}return c[t.id]=e,e}}}function NS(c,t){return(t.castShadow?2:0)-(c.castShadow?2:0)+(t.map?1:0)-(c.map?1:0)}function US(c){let t=new FS,e=RS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,a=new W1,r=new W1;function s(o){let u=0,d=0,h=0,f=0,m=0,L=0,v=0,p=0,x=0,z=0,M=0,w=0,S=0,g=0,y=0,E=0;o.sort(NS);for(let D=0,V=o.length;D<V;D++){let R=o[D],H=R.color,W=R.intensity,q=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Gt?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=H.r*W,d+=H.g*W,h+=H.b*W;else if(R.isSunLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,J=e.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=O;let d1=G.getViewportCount();for(let M1=0;M1<d1;M1++)n.sunShadowMatrix[L+M1]=G.getMatrix(M1),n.sunShadowCascade[L+M1]=G._cascadeData[M1];L+=d1,m++}n.sun[f]=Q,f++}else if(R.isDirectionalLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,J=e.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,n.directionalShadow[v]=J,n.directionalShadowMap[v]=O,n.directionalShadowMatrix[v]=R.shadow.matrix,w++}n.directional[v]=Q,v++}else if(R.isSpotLight){let Q=t.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(H).multiplyScalar(W),Q.distance=q,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,n.spot[x]=Q;let G=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,G.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=G.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=O,g++}x++}else if(R.isRectAreaLight){let Q=t.get(R);Q.color.copy(H).multiplyScalar(W),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),n.rectArea[z]=Q,z++}else if(R.isPointLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){let G=R.shadow,J=e.get(R);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,J.shadowCameraNear=G.camera.near,J.shadowCameraFar=G.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=R.shadow.matrix,S++}n.point[p]=Q,p++}else if(R.isHemisphereLight){let Q=t.get(R);Q.skyColor.copy(R.color).multiplyScalar(W),Q.groundColor.copy(R.groundColor).multiplyScalar(W),n.hemi[M]=Q,M++}}z>0&&(c.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=v1.LTC_FLOAT_1,n.rectAreaLTC2=v1.LTC_FLOAT_2):(n.rectAreaLTC1=v1.LTC_HALF_1,n.rectAreaLTC2=v1.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.sunLength!==f||A.directionalLength!==v||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==z||A.hemiLength!==M||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==S||A.numSpotShadows!==g||A.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=v,n.spot.length=x,n.rectArea.length=z,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=L,n.sunShadowCascade.length=L,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,A.sunLength=f,A.directionalLength=v,A.pointLength=p,A.spotLength=x,A.rectAreaLength=z,A.hemiLength=M,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=S,A.numSpotShadows=g,A.numSpotMaps=y,n.version=DS++)}function l(o,u){let d=0,h=0,f=0,m=0,L=0,v=0,p=u.matrixWorldInverse;for(let x=0,z=o.length;x<z;x++){let M=o[x];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),h++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let w=n.rectArea[L];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),r.identity(),a.copy(M.matrixWorld),a.premultiply(p),r.extractRotation(a),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),L++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let w=n.hemi[v];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),v++}}}return{setup:s,setupView:l,state:n}}function mm(c){let t=new US(c),e=[],n=[],i=[];function a(d){u.camera=d,e.length=0,n.length=0,i.length=0}function r(d){d.isLightProbeGrid?i.push(d):e.push(d)}function s(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function o(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:o,pushLight:r,pushShadow:s}}function IS(c){let t=new WeakMap;function e(i,a=0){let r=t.get(i),s;return r===void 0?(s=new mm(c),t.set(i,[s])):a>=r.length?(s=new mm(c),r.push(s)):s=r[a],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function GS(c,t,e){let n=new Pt,i=new G1,a=new G1,r=new l2,s=new $n,l=new ti,o={},u=e.maxTextureSize,d={[u0]:m3,[m3]:u0,[A4]:A4},h=new r0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G1},radius:{value:4}},vertexShader:PS,fragmentShader:OS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new X3;m.setAttribute("position",new g3(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new N2(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=a7;let p=this.type;this.render=function(S,g,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===ug&&(A1("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=a7);let E=c.getRenderTarget(),A=c.getActiveCubeFace(),D=c.getActiveMipmapLevel(),V=c.state;V.setBlending(R6),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let R=p!==this.type;R&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=S.length;H<W;H++){let q=S[H],O=q.shadow;if(O===void 0){A1("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Q=O.getFrameExtents();i.multiply(Q),a.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/Q.x),i.x=a.x*Q.x,O.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/Q.y),i.y=a.y*Q.y,O.mapSize.y=a.y));let G=c.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===u8){if(q.isPointLight){A1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new l4(i.x,i.y,{format:Gt,type:k4,minFilter:t3,magFilter:t3,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new q0(i.x,i.y,N3),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=n0,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=y2,O.map.depthTexture.magFilter=y2}else q.isPointLight?(O.map=new L7(i.x),O.map.depthTexture=new Z5(i.x,G4)):(O.map=new l4(i.x,i.y),O.map.depthTexture=new q0(i.x,i.y,G4)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=n0,this.type===a7?(O.map.depthTexture.compareFunction=G?nl:cl,O.map.depthTexture.minFilter=t3,O.map.depthTexture.magFilter=t3):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=y2,O.map.depthTexture.magFilter=y2);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,y);let d1=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let M1=0;M1<J;M1++){let P1=O.getCamera(M1);if(q.isPointLight){let Z=O.camera,i1=O.matrix,z1=q.distance||Z.far;z1!==Z.far&&(Z.far=z1,Z.updateProjectionMatrix()),M7.setFromMatrixPosition(q.matrixWorld),Z.position.copy(M7),ml.copy(Z.position),ml.add(HS[M1]),Z.up.copy(VS[M1]),Z.lookAt(ml),Z.updateMatrixWorld(),i1.makeTranslation(-M7.x,-M7.y,-M7.z),vm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(vm,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)c.setRenderTarget(O.map,M1),c.clear();else{M1===0&&(c.setRenderTarget(O.map),c.clear());let Z=O.getViewport(M1);r.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),V.viewport(r)}n=O.getFrustum(M1),M(g,y,P1,q,d1,this.type)}O.isPointLightShadow!==!0&&this.type===u8&&x(O,y),O.needsUpdate=!1}p=this.type,v.needsUpdate=!1,c.setRenderTarget(E,A,D)};function x(S,g){let y=t.update(L);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new l4(i.x,i.y,{format:Gt,type:k4}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,c.setRenderTarget(S.mapPass),c.clear(),c.renderBufferDirect(g,null,y,h,L,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,c.setRenderTarget(S.map),c.clear(),c.renderBufferDirect(g,null,y,f,L,null)}function z(S,g,y,E){let A=null,D=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=y.isPointLight===!0?l:s,c.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=A.uuid,R=g.uuid,H=o[V];H===void 0&&(H={},o[V]=H);let W=H[R];W===void 0&&(W=A.clone(),H[R]=W,g.addEventListener("dispose",w)),A=W}if(A.visible=g.visible,A.wireframe=g.wireframe,E===u8?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let V=c.properties.get(A);V.light=y}return A}function M(S,g,y,E,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===u8)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let H=t.update(S),W=S.material;if(Array.isArray(W)){let q=H.groups;for(let O=0,Q=q.length;O<Q;O++){let G=q[O],J=W[G.materialIndex];if(J&&J.visible){let d1=z(S,J,E,D);S.onBeforeShadow(c,S,g,y,H,d1,G),c.renderBufferDirect(y,null,H,d1,S,G),S.onAfterShadow(c,S,g,y,H,d1,G)}}}else if(W.visible){let q=z(S,W,E,D);S.onBeforeShadow(c,S,g,y,H,q,null),c.renderBufferDirect(y,null,H,q,S,null),S.onAfterShadow(c,S,g,y,H,q,null)}}let R=S.children;for(let H=0,W=R.length;H<W;H++)M(R[H],g,y,E,A,D)}function w(S){S.target.removeEventListener("dispose",w);for(let y in o){let E=o[y],A=S.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function kS(c,t){function e(){let T=!1,X=new l2,c1=null,a1=new l2(0,0,0,0);return{setMask:function(p1){c1!==p1&&!T&&(c.colorMask(p1,p1,p1,p1),c1=p1)},setLocked:function(p1){T=p1},setClear:function(p1,g1,R1,n1,X1){X1===!0&&(p1*=n1,g1*=n1,R1*=n1),X.set(p1,g1,R1,n1),a1.equals(X)===!1&&(c.clearColor(p1,g1,R1,n1),a1.copy(X))},reset:function(){T=!1,c1=null,a1.set(-1,0,0,0)}}}function n(){let T=!1,X=!1,c1=null,a1=null,p1=null;return{setReversed:function(g1){if(X!==g1){let R1=t.get("EXT_clip_control");g1?R1.clipControlEXT(R1.LOWER_LEFT_EXT,R1.ZERO_TO_ONE_EXT):R1.clipControlEXT(R1.LOWER_LEFT_EXT,R1.NEGATIVE_ONE_TO_ONE_EXT),X=g1;let n1=p1;p1=null,this.setClear(n1)}},getReversed:function(){return X},setTest:function(g1){g1?f1(c.DEPTH_TEST):B1(c.DEPTH_TEST)},setMask:function(g1){c1!==g1&&!T&&(c.depthMask(g1),c1=g1)},setFunc:function(g1){if(X&&(g1=qg[g1]),a1!==g1){switch(g1){case On:c.depthFunc(c.NEVER);break;case Hn:c.depthFunc(c.ALWAYS);break;case Vn:c.depthFunc(c.LESS);break;case qe:c.depthFunc(c.LEQUAL);break;case Gn:c.depthFunc(c.EQUAL);break;case kn:c.depthFunc(c.GEQUAL);break;case Wn:c.depthFunc(c.GREATER);break;case Xn:c.depthFunc(c.NOTEQUAL);break;default:c.depthFunc(c.LEQUAL)}a1=g1}},setLocked:function(g1){T=g1},setClear:function(g1){p1!==g1&&(p1=g1,X&&(g1=1-g1),c.clearDepth(g1))},reset:function(){T=!1,c1=null,a1=null,p1=null,X=!1}}}function i(){let T=!1,X=null,c1=null,a1=null,p1=null,g1=null,R1=null,n1=null,X1=null;return{setTest:function(w1){T||(w1?f1(c.STENCIL_TEST):B1(c.STENCIL_TEST))},setMask:function(w1){X!==w1&&!T&&(c.stencilMask(w1),X=w1)},setFunc:function(w1,m1,Z1){(c1!==w1||a1!==m1||p1!==Z1)&&(c.stencilFunc(w1,m1,Z1),c1=w1,a1=m1,p1=Z1)},setOp:function(w1,m1,Z1){(g1!==w1||R1!==m1||n1!==Z1)&&(c.stencilOp(w1,m1,Z1),g1=w1,R1=m1,n1=Z1)},setLocked:function(w1){T=w1},setClear:function(w1){X1!==w1&&(c.clearStencil(w1),X1=w1)},reset:function(){T=!1,X=null,c1=null,a1=null,p1=null,g1=null,R1=null,n1=null,X1=null}}}let a=new e,r=new n,s=new i,l={},o=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],L=null,v=!1,p=null,x=null,z=null,M=null,w=null,S=null,g=null,y=new E1(0,0,0),E=0,A=!1,D=null,V=null,R=null,H=null,W=null,q=c.getParameter(c.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,G=c.getParameter(c.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=Q>=2);let J=null,d1={},M1=c.getParameter(c.SCISSOR_BOX),P1=c.getParameter(c.VIEWPORT),Z=new l2().fromArray(M1),i1=new l2().fromArray(P1);function z1(T,X,c1,a1){let p1=new Uint8Array(4),g1=c.createTexture();c.bindTexture(T,g1),c.texParameteri(T,c.TEXTURE_MIN_FILTER,c.NEAREST),c.texParameteri(T,c.TEXTURE_MAG_FILTER,c.NEAREST);for(let R1=0;R1<c1;R1++)T===c.TEXTURE_3D||T===c.TEXTURE_2D_ARRAY?c.texImage3D(X,0,c.RGBA,1,1,a1,0,c.RGBA,c.UNSIGNED_BYTE,p1):c.texImage2D(X+R1,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,p1);return g1}let b1={};b1[c.TEXTURE_2D]=z1(c.TEXTURE_2D,c.TEXTURE_2D,1),b1[c.TEXTURE_CUBE_MAP]=z1(c.TEXTURE_CUBE_MAP,c.TEXTURE_CUBE_MAP_POSITIVE_X,6),b1[c.TEXTURE_2D_ARRAY]=z1(c.TEXTURE_2D_ARRAY,c.TEXTURE_2D_ARRAY,1,1),b1[c.TEXTURE_3D]=z1(c.TEXTURE_3D,c.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),s.setClear(0),f1(c.DEPTH_TEST),r.setFunc(qe),L2(!1),U3(Us),f1(c.CULL_FACE),r2(R6);function f1(T){u[T]!==!0&&(c.enable(T),u[T]=!0)}function B1(T){u[T]!==!1&&(c.disable(T),u[T]=!1)}function H1(T,X){return T===c.FRAMEBUFFER?h[c.DRAW_FRAMEBUFFER]===X&&h[c.READ_FRAMEBUFFER]===X?!1:(c.bindFramebuffer(c.FRAMEBUFFER,X),h[c.DRAW_FRAMEBUFFER]=X,h[c.READ_FRAMEBUFFER]=X,!0):h[T]===X?!1:(c.bindFramebuffer(T,X),h[T]=X,!0)}function t1(T){return T===c.FRAMEBUFFER&&(T=c.DRAW_FRAMEBUFFER),h[T]||null}function L1(T,X){let c1=m,a1=!1;if(T){c1=f.get(X),c1===void 0&&(c1=[],f.set(X,c1));let p1=T.textures;if(c1.length!==p1.length||c1[0]!==c.COLOR_ATTACHMENT0){for(let g1=0,R1=p1.length;g1<R1;g1++)c1[g1]=c.COLOR_ATTACHMENT0+g1;c1.length=p1.length,a1=!0}}else c1[0]!==c.BACK&&(c1[0]=c.BACK,a1=!0);a1&&c.drawBuffers(c1)}function e2(T){return L!==T?(c.useProgram(T),L=T,!0):!1}let q1={[D6]:c.FUNC_ADD,[dg]:c.FUNC_SUBTRACT,[fg]:c.FUNC_REVERSE_SUBTRACT};q1[pg]=c.MIN,q1[gg]=c.MAX;let H2={[mg]:c.ZERO,[vg]:c.ONE,[xg]:c.SRC_COLOR,[Hs]:c.SRC_ALPHA,[yg]:c.SRC_ALPHA_SATURATE,[Cg]:c.DST_COLOR,[zg]:c.DST_ALPHA,[Mg]:c.ONE_MINUS_SRC_COLOR,[Vs]:c.ONE_MINUS_SRC_ALPHA,[_g]:c.ONE_MINUS_DST_COLOR,[Lg]:c.ONE_MINUS_DST_ALPHA,[Sg]:c.CONSTANT_COLOR,[wg]:c.ONE_MINUS_CONSTANT_COLOR,[bg]:c.CONSTANT_ALPHA,[Ag]:c.ONE_MINUS_CONSTANT_ALPHA};function r2(T,X,c1,a1,p1,g1,R1,n1,X1,w1){if(T===R6){v===!0&&(B1(c.BLEND),v=!1);return}if(v===!1&&(f1(c.BLEND),v=!0),T!==hg){if(T!==p||w1!==A){if((x!==D6||w!==D6)&&(c.blendEquation(c.FUNC_ADD),x=D6,w=D6),w1)switch(T){case h8:c.blendFuncSeparate(c.ONE,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Is:c.blendFunc(c.ONE,c.ONE);break;case Ps:c.blendFuncSeparate(c.ZERO,c.ONE_MINUS_SRC_COLOR,c.ZERO,c.ONE);break;case Os:c.blendFuncSeparate(c.DST_COLOR,c.ONE_MINUS_SRC_ALPHA,c.ZERO,c.ONE);break;default:D1("WebGLState: Invalid blending: ",T);break}else switch(T){case h8:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Is:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE,c.ONE,c.ONE);break;case Ps:D1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Os:D1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:D1("WebGLState: Invalid blending: ",T);break}z=null,M=null,S=null,g=null,y.set(0,0,0),E=0,p=T,A=w1}return}p1=p1||X,g1=g1||c1,R1=R1||a1,(X!==x||p1!==w)&&(c.blendEquationSeparate(q1[X],q1[p1]),x=X,w=p1),(c1!==z||a1!==M||g1!==S||R1!==g)&&(c.blendFuncSeparate(H2[c1],H2[a1],H2[g1],H2[R1]),z=c1,M=a1,S=g1,g=R1),(n1.equals(y)===!1||X1!==E)&&(c.blendColor(n1.r,n1.g,n1.b,X1),y.copy(n1),E=X1),p=T,A=!1}function v3(T,X){T.side===A4?B1(c.CULL_FACE):f1(c.CULL_FACE);let c1=T.side===m3;X&&(c1=!c1),L2(c1),T.blending===h8&&T.transparent===!1?r2(R6):r2(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),r.setFunc(T.depthFunc),r.setTest(T.depthTest),r.setMask(T.depthWrite),a.setMask(T.colorWrite);let a1=T.stencilWrite;s.setTest(a1),a1&&(s.setMask(T.stencilWriteMask),s.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),s.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Y3(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?f1(c.SAMPLE_ALPHA_TO_COVERAGE):B1(c.SAMPLE_ALPHA_TO_COVERAGE)}function L2(T){D!==T&&(T?c.frontFace(c.CW):c.frontFace(c.CCW),D=T)}function U3(T){T!==lg?(f1(c.CULL_FACE),T!==V&&(T===Us?c.cullFace(c.BACK):T===og?c.cullFace(c.FRONT):c.cullFace(c.FRONT_AND_BACK))):B1(c.CULL_FACE),V=T}function l3(T){T!==R&&(O&&c.lineWidth(T),R=T)}function Y3(T,X,c1){T?(f1(c.POLYGON_OFFSET_FILL),(H!==X||W!==c1)&&(H=X,W=c1,r.getReversed()&&(X=-X,c1=-c1),c.polygonOffset(X,c1))):B1(c.POLYGON_OFFSET_FILL)}function o4(T){T?f1(c.SCISSOR_TEST):B1(c.SCISSOR_TEST)}function u4(T){T===void 0&&(T=c.TEXTURE0+q-1),J!==T&&(c.activeTexture(T),J=T)}function F(T,X,c1){c1===void 0&&(J===null?c1=c.TEXTURE0+q-1:c1=J);let a1=d1[c1];a1===void 0&&(a1={type:void 0,texture:void 0},d1[c1]=a1),(a1.type!==T||a1.texture!==X)&&(J!==c1&&(c.activeTexture(c1),J=c1),c.bindTexture(T,X||b1[T]),a1.type=T,a1.texture=X)}function h4(){let T=d1[J];T!==void 0&&T.type!==void 0&&(c.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function E2(){try{c.compressedTexImage2D(...arguments)}catch(T){D1("WebGLState:",T)}}function B2(){try{c.compressedTexImage3D(...arguments)}catch(T){D1("WebGLState:",T)}}function l1(){try{c.texSubImage2D(...arguments)}catch(T){D1("WebGLState:",T)}}function K2(){try{c.texSubImage3D(...arguments)}catch(T){D1("WebGLState:",T)}}function F1(){try{c.compressedTexSubImage2D(...arguments)}catch(T){D1("WebGLState:",T)}}function O1(){try{c.compressedTexSubImage3D(...arguments)}catch(T){D1("WebGLState:",T)}}function b(){try{c.texStorage2D(...arguments)}catch(T){D1("WebGLState:",T)}}function C(){try{c.texStorage3D(...arguments)}catch(T){D1("WebGLState:",T)}}function U(){try{c.texImage2D(...arguments)}catch(T){D1("WebGLState:",T)}}function e1(){try{c.texImage3D(...arguments)}catch(T){D1("WebGLState:",T)}}function j(T){return d[T]!==void 0?d[T]:c.getParameter(T)}function r1(T,X){d[T]!==X&&(c.pixelStorei(T,X),d[T]=X)}function o1(T){Z.equals(T)===!1&&(c.scissor(T.x,T.y,T.z,T.w),Z.copy(T))}function Y(T){i1.equals(T)===!1&&(c.viewport(T.x,T.y,T.z,T.w),i1.copy(T))}function K(T,X){let c1=o.get(X);c1===void 0&&(c1=new WeakMap,o.set(X,c1));let a1=c1.get(T);a1===void 0&&(a1=c.getUniformBlockIndex(X,T.name),c.uniformBlockBinding(X,a1,a1),c1.set(T,a1))}function s1(T,X,c1){let p1=o.get(X).get(T);l[p1]!==c1&&(c.bindBufferBase(c.UNIFORM_BUFFER,p1,c1),l[p1]=c1)}function C1(){c.disable(c.BLEND),c.disable(c.CULL_FACE),c.disable(c.DEPTH_TEST),c.disable(c.POLYGON_OFFSET_FILL),c.disable(c.SCISSOR_TEST),c.disable(c.STENCIL_TEST),c.disable(c.SAMPLE_ALPHA_TO_COVERAGE),c.blendEquation(c.FUNC_ADD),c.blendFunc(c.ONE,c.ZERO),c.blendFuncSeparate(c.ONE,c.ZERO,c.ONE,c.ZERO),c.blendColor(0,0,0,0),c.colorMask(!0,!0,!0,!0),c.clearColor(0,0,0,0),c.depthMask(!0),c.depthFunc(c.LESS),r.setReversed(!1),c.clearDepth(1),c.stencilMask(4294967295),c.stencilFunc(c.ALWAYS,0,4294967295),c.stencilOp(c.KEEP,c.KEEP,c.KEEP),c.clearStencil(0),c.cullFace(c.BACK),c.frontFace(c.CCW),c.polygonOffset(0,0),c.activeTexture(c.TEXTURE0),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),c.bindFramebuffer(c.READ_FRAMEBUFFER,null),c.useProgram(null),c.lineWidth(1),c.scissor(0,0,c.canvas.width,c.canvas.height),c.viewport(0,0,c.canvas.width,c.canvas.height),c.pixelStorei(c.PACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!1),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,c.BROWSER_DEFAULT_WEBGL),c.pixelStorei(c.PACK_ROW_LENGTH,0),c.pixelStorei(c.PACK_SKIP_PIXELS,0),c.pixelStorei(c.PACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_ROW_LENGTH,0),c.pixelStorei(c.UNPACK_IMAGE_HEIGHT,0),c.pixelStorei(c.UNPACK_SKIP_PIXELS,0),c.pixelStorei(c.UNPACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,d1={},h={},l={},f=new WeakMap,m=[],L=null,v=!1,p=null,x=null,z=null,M=null,w=null,S=null,g=null,y=new E1(0,0,0),E=0,A=!1,D=null,V=null,R=null,H=null,W=null,Z.set(0,0,c.canvas.width,c.canvas.height),i1.set(0,0,c.canvas.width,c.canvas.height),a.reset(),r.reset(),s.reset()}return{buffers:{color:a,depth:r,stencil:s},enable:f1,disable:B1,bindFramebuffer:H1,getBoundFramebuffer:t1,drawBuffers:L1,useProgram:e2,setBlending:r2,setMaterial:v3,setFlipSided:L2,setCullFace:U3,setLineWidth:l3,setPolygonOffset:Y3,setScissorTest:o4,activeTexture:u4,bindTexture:F,unbindTexture:h4,compressedTexImage2D:E2,compressedTexImage3D:B2,texImage2D:U,texImage3D:e1,pixelStorei:r1,getParameter:j,updateUBOMapping:K,uniformBlockBinding:s1,texStorage2D:b,texStorage3D:C,texSubImage2D:l1,texSubImage3D:K2,compressedTexSubImage2D:F1,compressedTexSubImage3D:O1,scissor:o1,viewport:Y,reset:C1}}function WS(c,t,e,n,i,a,r){let s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new G1,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,L=new FinalizationRegistry(b=>m.delete(b)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,C){return v?new OffscreenCanvas(b,C):Ke("canvas")}function x(b,C,U){let e1=1,j=O1(b);if((j.width>U||j.height>U)&&(e1=U/Math.max(j.width,j.height)),e1<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let r1=Math.floor(e1*j.width),o1=Math.floor(e1*j.height);h===void 0&&(h=p(r1,o1));let Y=C?p(r1,o1):h;return Y.width=r1,Y.height=o1,Y.getContext("2d").drawImage(b,0,0,r1,o1),A1("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+r1+"x"+o1+")."),Y}else return"data"in b&&A1("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function z(b){return b.type===N3&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function M(b){c.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?c.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?c.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?c.TEXTURE_2D_ARRAY:c.TEXTURE_2D}function S(b,C,U,e1,j,r1=!1){if(b!==null){if(c[b]!==void 0)return c[b];A1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let o1;e1&&(o1=t.get("EXT_texture_norm16"),o1||A1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=C;if(C===c.RED&&(U===c.FLOAT&&(Y=c.R32F),U===c.HALF_FLOAT&&(Y=c.R16F),U===c.UNSIGNED_BYTE&&(Y=c.R8),U===c.UNSIGNED_SHORT&&o1&&(Y=o1.R16_EXT),U===c.SHORT&&o1&&(Y=o1.R16_SNORM_EXT)),C===c.RED_INTEGER&&(U===c.UNSIGNED_BYTE&&(Y=c.R8UI),U===c.UNSIGNED_SHORT&&(Y=c.R16UI),U===c.UNSIGNED_INT&&(Y=c.R32UI),U===c.BYTE&&(Y=c.R8I),U===c.SHORT&&(Y=c.R16I),U===c.INT&&(Y=c.R32I)),C===c.RG&&(U===c.FLOAT&&(Y=c.RG32F),U===c.HALF_FLOAT&&(Y=c.RG16F),U===c.UNSIGNED_BYTE&&(Y=c.RG8),U===c.UNSIGNED_SHORT&&o1&&(Y=o1.RG16_EXT),U===c.SHORT&&o1&&(Y=o1.RG16_SNORM_EXT)),C===c.RG_INTEGER&&(U===c.UNSIGNED_BYTE&&(Y=c.RG8UI),U===c.UNSIGNED_SHORT&&(Y=c.RG16UI),U===c.UNSIGNED_INT&&(Y=c.RG32UI),U===c.BYTE&&(Y=c.RG8I),U===c.SHORT&&(Y=c.RG16I),U===c.INT&&(Y=c.RG32I)),C===c.RGB_INTEGER&&(U===c.UNSIGNED_BYTE&&(Y=c.RGB8UI),U===c.UNSIGNED_SHORT&&(Y=c.RGB16UI),U===c.UNSIGNED_INT&&(Y=c.RGB32UI),U===c.BYTE&&(Y=c.RGB8I),U===c.SHORT&&(Y=c.RGB16I),U===c.INT&&(Y=c.RGB32I)),C===c.RGBA_INTEGER&&(U===c.UNSIGNED_BYTE&&(Y=c.RGBA8UI),U===c.UNSIGNED_SHORT&&(Y=c.RGBA16UI),U===c.UNSIGNED_INT&&(Y=c.RGBA32UI),U===c.BYTE&&(Y=c.RGBA8I),U===c.SHORT&&(Y=c.RGBA16I),U===c.INT&&(Y=c.RGBA32I)),C===c.RGB&&(U===c.UNSIGNED_SHORT&&o1&&(Y=o1.RGB16_EXT),U===c.SHORT&&o1&&(Y=o1.RGB16_SNORM_EXT),U===c.UNSIGNED_INT_5_9_9_9_REV&&(Y=c.RGB9_E5),U===c.UNSIGNED_INT_10F_11F_11F_REV&&(Y=c.R11F_G11F_B10F)),C===c.RGBA){let K=r1?U5:K1.getTransfer(j);U===c.FLOAT&&(Y=c.RGBA32F),U===c.HALF_FLOAT&&(Y=c.RGBA16F),U===c.UNSIGNED_BYTE&&(Y=K===d2?c.SRGB8_ALPHA8:c.RGBA8),U===c.UNSIGNED_SHORT&&o1&&(Y=o1.RGBA16_EXT),U===c.SHORT&&o1&&(Y=o1.RGBA16_SNORM_EXT),U===c.UNSIGNED_SHORT_4_4_4_4&&(Y=c.RGBA4),U===c.UNSIGNED_SHORT_5_5_5_1&&(Y=c.RGB5_A1)}return(Y===c.R16F||Y===c.R32F||Y===c.RG16F||Y===c.RG32F||Y===c.RGBA16F||Y===c.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(b,C){let U;return b?C===null||C===G4||C===N6?U=c.DEPTH24_STENCIL8:C===N3?U=c.DEPTH32F_STENCIL8:C===f8&&(U=c.DEPTH24_STENCIL8,A1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===G4||C===N6?U=c.DEPTH_COMPONENT24:C===N3?U=c.DEPTH_COMPONENT32F:C===f8&&(U=c.DEPTH_COMPONENT16),U}function y(b,C){return z(b)===!0||b.isFramebufferTexture&&b.minFilter!==y2&&b.minFilter!==t3?Math.log2(Math.max(C.width,C.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?C.mipmaps.length:1}function E(b){let C=new WeakRef(b);n.get(b).__ref=C,m.add(C),L.register(b,C,C)}function A(b){let C=n.get(b).__ref;C!==void 0&&(m.delete(C),L.unregister(C))}function D(b){R(b.target)}function V(b){H(b.target)}function R(b){b.removeEventListener("dispose",D),A(b),q(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function H(b){b.removeEventListener("dispose",V),A(b),Q(b)}function W(){for(let b of m){let C=b.deref();C!==void 0&&(C.isRenderTarget===!0?H(C):R(C))}m.clear(),d.clear()}function q(b){let C=n.get(b);if(C.__webglInit===void 0)return;let U=b.source,e1=f.get(U);if(e1){let j=e1[C.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(b),Object.keys(e1).length===0&&f.delete(U)}n.remove(b)}function O(b){let C=n.get(b);c.deleteTexture(C.__webglTexture);let U=b.source,e1=f.get(U);delete e1[C.__cacheKey],r.memory.textures--}function Q(b){let C=n.get(b);C.__depthDisposeCallback&&C.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&R(U),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(C.__webglFramebuffer[j]))for(let r1=0;r1<C.__webglFramebuffer[j].length;r1++)c.deleteFramebuffer(C.__webglFramebuffer[j][r1]);else c.deleteFramebuffer(C.__webglFramebuffer[j]);C.__webglDepthbuffer&&c.deleteRenderbuffer(C.__webglDepthbuffer[j])}else{if(Array.isArray(C.__webglFramebuffer))for(let j=0;j<C.__webglFramebuffer.length;j++)c.deleteFramebuffer(C.__webglFramebuffer[j]);else c.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&c.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&c.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let j=0;j<C.__webglColorRenderbuffer.length;j++)C.__webglColorRenderbuffer[j]&&c.deleteRenderbuffer(C.__webglColorRenderbuffer[j]);C.__webglDepthRenderbuffer&&c.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let e1=b.textures;for(let j=0,r1=e1.length;j<r1;j++){let o1=n.get(e1[j]);o1.__webglTexture&&(c.deleteTexture(o1.__webglTexture),r.memory.textures--),n.remove(e1[j])}n.remove(b)}let G=0;function J(){G=0}function d1(){return G}function M1(b){G=b}function P1(){let b=G;return b>=i.maxTextures&&A1("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,b}function Z(b){let C=[];return C.push(b.wrapS),C.push(b.wrapT),C.push(b.wrapR||0),C.push(b.magFilter),C.push(b.minFilter),C.push(b.anisotropy),C.push(b.internalFormat),C.push(b.format),C.push(b.type),C.push(b.generateMipmaps),C.push(b.mipmapsAutoUpdate),C.push(b.premultiplyAlpha),C.push(b.flipY),C.push(b.unpackAlignment),C.push(b.colorSpace),C.join()}function i1(b,C){let U=n.get(b);if(b.isVideoTexture&&K2(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let e1=b.image;if(e1===null)A1("WebGLRenderer: Texture marked for update but no image data found.");else if(e1.complete===!1)A1("WebGLRenderer: Texture marked for update but image is incomplete");else{r2(U,b,C);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(c.TEXTURE_2D,U.__webglTexture,c.TEXTURE0+C)}function z1(b,C){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){r2(U,b,C);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(c.TEXTURE_2D_ARRAY,U.__webglTexture,c.TEXTURE0+C)}function b1(b,C){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){r2(U,b,C);return}e.bindTexture(c.TEXTURE_3D,U.__webglTexture,c.TEXTURE0+C)}function f1(b,C){let U=n.get(b);if(b.version>0&&U.__version!==b.version){v3(U,b,C);return}e.bindTexture(c.TEXTURE_CUBE_MAP,U.__webglTexture,c.TEXTURE0+C)}let B1={[It]:c.REPEAT,[S4]:c.CLAMP_TO_EDGE,[Ze]:c.MIRRORED_REPEAT},H1={[y2]:c.NEAREST,[d8]:c.NEAREST_MIPMAP_NEAREST,[o7]:c.NEAREST_MIPMAP_LINEAR,[t3]:c.LINEAR,[hi]:c.LINEAR_MIPMAP_NEAREST,[d0]:c.LINEAR_MIPMAP_LINEAR},t1={[Pg]:c.NEVER,[il]:c.ALWAYS,[Og]:c.LESS,[cl]:c.LEQUAL,[Hg]:c.EQUAL,[nl]:c.GEQUAL,[Vg]:c.GREATER,[Gg]:c.NOTEQUAL};function L1(b,C){let U=C.magFilter,e1=C.minFilter;if(C.type===N3&&C.format!==n0&&C.format!==f0&&t.has("OES_texture_float_linear")===!1&&((U!==y2||e1!==y2&&e1!==d8)&&b4("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=y2,e1=e1!==y2&&e1!==t3&&C.mipmaps.length>0?d8:y2),c.texParameteri(b,c.TEXTURE_WRAP_S,B1[C.wrapS]),c.texParameteri(b,c.TEXTURE_WRAP_T,B1[C.wrapT]),(b===c.TEXTURE_3D||b===c.TEXTURE_2D_ARRAY)&&c.texParameteri(b,c.TEXTURE_WRAP_R,B1[C.wrapR]),c.texParameteri(b,c.TEXTURE_MAG_FILTER,H1[U]),c.texParameteri(b,c.TEXTURE_MIN_FILTER,H1[e1]),C.compareFunction&&(c.texParameteri(b,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE),c.texParameteri(b,c.TEXTURE_COMPARE_FUNC,t1[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===y2||C.minFilter!==o7&&C.minFilter!==d0||C.type===N3&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");c.texParameterf(b,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function e2(b,C){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,C.addEventListener("dispose",D),E(C));let e1=C.source,j=f.get(e1);j===void 0&&(j={},f.set(e1,j));let r1=Z(C);if(r1!==b.__cacheKey){j[r1]===void 0&&(j[r1]={texture:c.createTexture(),usedTimes:0},r.memory.textures++,U=!0),j[r1].usedTimes++;let o1=j[b.__cacheKey];o1!==void 0&&(j[b.__cacheKey].usedTimes--,o1.usedTimes===0&&O(C)),b.__cacheKey=r1,b.__webglTexture=j[r1].texture}return U}function q1(b,C,U){return Math.floor(Math.floor(b/U)/C)}function H2(b,C,U,e1){let r1=b.updateRanges;if(r1.length===0)e.texSubImage2D(c.TEXTURE_2D,0,0,0,C.width,C.height,U,e1,C.data);else{r1.sort((C1,T)=>C1.start-T.start);let o1=0;for(let C1=1;C1<r1.length;C1++){let T=r1[o1],X=r1[C1],c1=T.start+T.count,a1=q1(X.start,C.width,4),p1=q1(T.start,C.width,4);X.start<=c1+1&&a1===p1&&q1(X.start+X.count-1,C.width,4)===a1?T.count=Math.max(T.count,X.start+X.count-T.start):(++o1,r1[o1]=X)}r1.length=o1+1;let Y=e.getParameter(c.UNPACK_ROW_LENGTH),K=e.getParameter(c.UNPACK_SKIP_PIXELS),s1=e.getParameter(c.UNPACK_SKIP_ROWS);e.pixelStorei(c.UNPACK_ROW_LENGTH,C.width);for(let C1=0,T=r1.length;C1<T;C1++){let X=r1[C1],c1=Math.floor(X.start/4),a1=Math.ceil(X.count/4),p1=c1%C.width,g1=Math.floor(c1/C.width),R1=a1,n1=1;e.pixelStorei(c.UNPACK_SKIP_PIXELS,p1),e.pixelStorei(c.UNPACK_SKIP_ROWS,g1),e.texSubImage2D(c.TEXTURE_2D,0,p1,g1,R1,n1,U,e1,C.data)}b.clearUpdateRanges(),e.pixelStorei(c.UNPACK_ROW_LENGTH,Y),e.pixelStorei(c.UNPACK_SKIP_PIXELS,K),e.pixelStorei(c.UNPACK_SKIP_ROWS,s1)}}function r2(b,C,U){let e1=c.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(e1=c.TEXTURE_2D_ARRAY),C.isData3DTexture&&(e1=c.TEXTURE_3D);let j=e2(b,C),r1=C.source;e.bindTexture(e1,b.__webglTexture,c.TEXTURE0+U);let o1=n.get(r1);if(r1.version!==o1.__version||j===!0){if(e.activeTexture(c.TEXTURE0+U),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let n1=K1.getPrimaries(K1.workingColorSpace),X1=C.colorSpace===tt?null:K1.getPrimaries(C.colorSpace),w1=C.colorSpace===tt||n1===X1?c.NONE:c.BROWSER_DEFAULT_WEBGL;e.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,w1)}e.pixelStorei(c.UNPACK_ALIGNMENT,C.unpackAlignment);let K=x(C.image,!1,i.maxTextureSize);K=F1(C,K);let s1=a.convert(C.format,C.colorSpace),C1=a.convert(C.type),T=S(C.internalFormat,s1,C1,C.normalized,C.colorSpace,C.isVideoTexture);L1(e1,C);let X,c1=C.mipmaps,a1=C.isVideoTexture!==!0,p1=o1.__version===void 0||j===!0,g1=r1.dataReady,R1=y(C,K);if(C.isDepthTexture)T=g(C.format===f0,C.type),p1&&(a1?e.texStorage2D(c.TEXTURE_2D,1,T,K.width,K.height):e.texImage2D(c.TEXTURE_2D,0,T,K.width,K.height,0,s1,C1,null));else if(C.isDataTexture)if(c1.length>0){a1&&p1&&e.texStorage2D(c.TEXTURE_2D,R1,T,c1[0].width,c1[0].height);for(let n1=0,X1=c1.length;n1<X1;n1++)X=c1[n1],a1?g1&&e.texSubImage2D(c.TEXTURE_2D,n1,0,0,X.width,X.height,s1,C1,X.data):e.texImage2D(c.TEXTURE_2D,n1,T,X.width,X.height,0,s1,C1,X.data);C.generateMipmaps=!1}else a1?(p1&&e.texStorage2D(c.TEXTURE_2D,R1,T,K.width,K.height),g1&&H2(C,K,s1,C1)):e.texImage2D(c.TEXTURE_2D,0,T,K.width,K.height,0,s1,C1,K.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){a1&&p1&&e.texStorage3D(c.TEXTURE_2D_ARRAY,R1,T,c1[0].width,c1[0].height,K.depth);for(let n1=0,X1=c1.length;n1<X1;n1++)if(X=c1[n1],C.format!==T4)if(s1!==null)if(a1){if(g1)if(C.layerUpdates.size>0){let w1=fl(X.width,X.height,C.format,C.type);for(let m1 of C.layerUpdates){let Z1=X.data.subarray(m1*w1/X.data.BYTES_PER_ELEMENT,(m1+1)*w1/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,n1,0,0,m1,X.width,X.height,1,s1,Z1)}}else e.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,n1,0,0,0,X.width,X.height,K.depth,s1,X.data)}else e.compressedTexImage3D(c.TEXTURE_2D_ARRAY,n1,T,X.width,X.height,K.depth,0,X.data,0,0);else A1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else a1?g1&&e.texSubImage3D(c.TEXTURE_2D_ARRAY,n1,0,0,0,X.width,X.height,K.depth,s1,C1,X.data):e.texImage3D(c.TEXTURE_2D_ARRAY,n1,T,X.width,X.height,K.depth,0,s1,C1,X.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{a1&&p1&&e.texStorage2D(c.TEXTURE_2D,R1,T,c1[0].width,c1[0].height);for(let n1=0,X1=c1.length;n1<X1;n1++)X=c1[n1],C.format!==T4?s1!==null?a1?g1&&e.compressedTexSubImage2D(c.TEXTURE_2D,n1,0,0,X.width,X.height,s1,X.data):e.compressedTexImage2D(c.TEXTURE_2D,n1,T,X.width,X.height,0,X.data):A1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):a1?g1&&e.texSubImage2D(c.TEXTURE_2D,n1,0,0,X.width,X.height,s1,C1,X.data):e.texImage2D(c.TEXTURE_2D,n1,T,X.width,X.height,0,s1,C1,X.data)}else if(C.isDataArrayTexture)if(a1){if(p1&&e.texStorage3D(c.TEXTURE_2D_ARRAY,R1,T,K.width,K.height,K.depth),g1)if(C.layerUpdates.size>0){let n1=fl(K.width,K.height,C.format,C.type);for(let X1 of C.layerUpdates){let w1=K.data.subarray(X1*n1/K.data.BYTES_PER_ELEMENT,(X1+1)*n1/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,X1,K.width,K.height,1,s1,C1,w1)}C.clearLayerUpdates()}else e.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,s1,C1,K.data)}else e.texImage3D(c.TEXTURE_2D_ARRAY,0,T,K.width,K.height,K.depth,0,s1,C1,K.data);else if(C.isData3DTexture)a1?(p1&&e.texStorage3D(c.TEXTURE_3D,R1,T,K.width,K.height,K.depth),g1&&e.texSubImage3D(c.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,s1,C1,K.data)):e.texImage3D(c.TEXTURE_3D,0,T,K.width,K.height,K.depth,0,s1,C1,K.data);else if(C.isFramebufferTexture){if(p1)if(a1)e.texStorage2D(c.TEXTURE_2D,R1,T,K.width,K.height);else{let n1=K.width,X1=K.height;for(let w1=0;w1<R1;w1++)e.texImage2D(c.TEXTURE_2D,w1,T,n1,X1,0,s1,C1,null),n1>>=1,X1>>=1}}else if(C.isHTMLTexture){if(typeof c.texElementSubImage2D=="function"){let n1=c.canvas;if(n1.getAttribute("content")!=="drawable"&&n1.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==n1){n1.appendChild(K),d.add(C),n1.onpaint=Z1=>{let k2=Z1.changedElements;for(let B4 of d)k2.includes(B4.image)&&(B4.needsUpdate=!0)},n1.requestPaint();return}let X1;try{X1=n1.getElementImageDefaultSize(K)}catch(Z1){if(Z1.name!=="InvalidStateError")throw Z1;n1.requestPaint();return}let w1=Math.ceil(X1.width),m1=Math.ceil(X1.height);if(w1===0||m1===0)return;(p1||b.__width!==w1||b.__height!==m1)&&(e.texImage2D(c.TEXTURE_2D,0,c.RGBA8,w1,m1,0,c.RGBA,c.UNSIGNED_BYTE,null),b.__width=w1,b.__height=m1),c.texElementSubImage2D(c.TEXTURE_2D,0,0,0,K,{width:w1,height:m1}),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}}else if(c1.length>0){if(a1&&p1){let n1=O1(c1[0]);e.texStorage2D(c.TEXTURE_2D,R1,T,n1.width,n1.height)}for(let n1=0,X1=c1.length;n1<X1;n1++)X=c1[n1],a1?g1&&e.texSubImage2D(c.TEXTURE_2D,n1,0,0,s1,C1,X):e.texImage2D(c.TEXTURE_2D,n1,T,s1,C1,X);C.generateMipmaps=!1}else if(a1){if(p1){let n1=O1(K);e.texStorage2D(c.TEXTURE_2D,R1,T,n1.width,n1.height)}g1&&e.texSubImage2D(c.TEXTURE_2D,0,0,0,s1,C1,K)}else e.texImage2D(c.TEXTURE_2D,0,T,s1,C1,K);z(C)&&C.mipmapsAutoUpdate===!0&&M(e1),o1.__version=r1.version,C.onUpdate&&C.onUpdate(C)}b.__version=C.version}function v3(b,C,U){if(C.image.length!==6)return;let e1=e2(b,C),j=C.source;e.bindTexture(c.TEXTURE_CUBE_MAP,b.__webglTexture,c.TEXTURE0+U);let r1=n.get(j);if(j.version!==r1.__version||e1===!0){e.activeTexture(c.TEXTURE0+U);let o1=K1.getPrimaries(K1.workingColorSpace),Y=C.colorSpace===tt?null:K1.getPrimaries(C.colorSpace),K=C.colorSpace===tt||o1===Y?c.NONE:c.BROWSER_DEFAULT_WEBGL;e.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(c.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let s1=C.isCompressedTexture||C.image[0].isCompressedTexture,C1=C.image[0]&&C.image[0].isDataTexture,T=[];for(let m1=0;m1<6;m1++)!s1&&!C1?T[m1]=x(C.image[m1],!0,i.maxCubemapSize):T[m1]=C1?C.image[m1].image:C.image[m1],T[m1]=F1(C,T[m1]);let X=T[0],c1=a.convert(C.format,C.colorSpace),a1=a.convert(C.type),p1=S(C.internalFormat,c1,a1,C.normalized,C.colorSpace),g1=C.isVideoTexture!==!0,R1=r1.__version===void 0||e1===!0,n1=j.dataReady,X1=y(C,X);L1(c.TEXTURE_CUBE_MAP,C);let w1;if(C.isDepthTexture){if(p1=g(C.format===f0,C.type),R1)if(g1)e.texStorage2D(c.TEXTURE_CUBE_MAP,1,p1,X.width,X.height);else for(let m1=0;m1<6;m1++)e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,p1,X.width,X.height,0,c1,a1,null)}else if(s1){g1&&R1&&e.texStorage2D(c.TEXTURE_CUBE_MAP,X1,p1,X.width,X.height);for(let m1=0;m1<6;m1++){w1=T[m1].mipmaps;for(let Z1=0;Z1<w1.length;Z1++){let k2=w1[Z1];C.format!==T4?c1!==null?g1?n1&&e.compressedTexSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,Z1,0,0,k2.width,k2.height,c1,k2.data):e.compressedTexImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,Z1,p1,k2.width,k2.height,0,k2.data):A1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):g1?n1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,Z1,0,0,k2.width,k2.height,c1,a1,k2.data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,Z1,p1,k2.width,k2.height,0,c1,a1,k2.data)}}}else{if(w1=C.mipmaps,g1&&R1){w1.length>0&&X1++;let m1=O1(T[0]);e.texStorage2D(c.TEXTURE_CUBE_MAP,X1,p1,m1.width,m1.height)}for(let m1=0;m1<6;m1++)if(C1){g1?n1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,0,0,T[m1].width,T[m1].height,c1,a1,T[m1].data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,p1,T[m1].width,T[m1].height,0,c1,a1,T[m1].data);for(let Z1=0;Z1<w1.length;Z1++){let B4=w1[Z1].image[m1].image;g1?n1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,Z1+1,0,0,B4.width,B4.height,c1,a1,B4.data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,Z1+1,p1,B4.width,B4.height,0,c1,a1,B4.data)}}else{g1?n1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,0,0,c1,a1,T[m1]):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,0,p1,c1,a1,T[m1]);for(let Z1=0;Z1<w1.length;Z1++){let k2=w1[Z1];g1?n1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,Z1+1,0,0,c1,a1,k2.image[m1]):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+m1,Z1+1,p1,c1,a1,k2.image[m1])}}}z(C)&&C.mipmapsAutoUpdate===!0&&M(c.TEXTURE_CUBE_MAP),r1.__version=j.version,C.onUpdate&&C.onUpdate(C)}b.__version=C.version}function L2(b,C,U,e1,j,r1){let o1=a.convert(U.format,U.colorSpace),Y=a.convert(U.type),K=S(U.internalFormat,o1,Y,U.normalized,U.colorSpace),s1=n.get(C),C1=n.get(U);if(C1.__renderTarget=C,!s1.__hasExternalTextures){let T=Math.max(1,C.width>>r1),X=Math.max(1,C.height>>r1);j===c.TEXTURE_3D||j===c.TEXTURE_2D_ARRAY?e.texImage3D(j,r1,K,T,X,C.depth,0,o1,Y,null):e.texImage2D(j,r1,K,T,X,0,o1,Y,null)}e.bindFramebuffer(c.FRAMEBUFFER,b),l1(C)?s.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,e1,j,C1.__webglTexture,0,B2(C)):(j===c.TEXTURE_2D||j>=c.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=c.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&c.framebufferTexture2D(c.FRAMEBUFFER,e1,j,C1.__webglTexture,r1),e.bindFramebuffer(c.FRAMEBUFFER,null)}function U3(b,C,U){if(c.bindRenderbuffer(c.RENDERBUFFER,b),C.depthBuffer){let e1=C.depthTexture,j=e1&&e1.isDepthTexture?e1.type:null,r1=g(C.stencilBuffer,j),o1=C.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;l1(C)?s.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,B2(C),r1,C.width,C.height):U?c.renderbufferStorageMultisample(c.RENDERBUFFER,B2(C),r1,C.width,C.height):c.renderbufferStorage(c.RENDERBUFFER,r1,C.width,C.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,o1,c.RENDERBUFFER,b)}else{let e1=C.textures;for(let j=0;j<e1.length;j++){let r1=e1[j],o1=a.convert(r1.format,r1.colorSpace),Y=a.convert(r1.type),K=S(r1.internalFormat,o1,Y,r1.normalized,r1.colorSpace);l1(C)?s.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,B2(C),K,C.width,C.height):U?c.renderbufferStorageMultisample(c.RENDERBUFFER,B2(C),K,C.width,C.height):c.renderbufferStorage(c.RENDERBUFFER,K,C.width,C.height)}}c.bindRenderbuffer(c.RENDERBUFFER,null)}function l3(b,C,U){let e1=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(c.FRAMEBUFFER,b),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(C.depthTexture);j.__renderTarget=C;let r1=e1?C.depthTexture.image[0]:C.depthTexture.image;(!j.__webglTexture||r1.width!==C.width||r1.height!==C.height)&&(r1.width=C.width,r1.height=C.height,C.depthTexture.needsUpdate=!0),e1?f1(C.depthTexture,0):i1(C.depthTexture,0);let o1=j.__webglTexture,Y=B2(C),K=e1?c.TEXTURE_CUBE_MAP_POSITIVE_X+U:c.TEXTURE_2D,s1=C.depthTexture.format===f0?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;if(C.depthTexture.format===n0)l1(C)?s.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,s1,K,o1,0,Y):c.framebufferTexture2D(c.FRAMEBUFFER,s1,K,o1,0);else if(C.depthTexture.format===f0)l1(C)?s.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,s1,K,o1,0,Y):c.framebufferTexture2D(c.FRAMEBUFFER,s1,K,o1,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y3(b){let C=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==b.depthTexture){let e1=b.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),e1){let j=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,e1.removeEventListener("dispose",j)};e1.addEventListener("dispose",j),C.__depthDisposeCallback=j}C.__boundDepthTexture=e1}if(b.depthTexture&&!C.__autoAllocateDepthBuffer)if(U)for(let e1=0;e1<6;e1++)l3(C.__webglFramebuffer[e1],b,e1);else b.texture.mipmaps.length>0?l3(C.__webglFramebuffer[0],b,0):l3(C.__webglFramebuffer,b,0);else if(U){C.__webglDepthbuffer=[];for(let e1=0;e1<6;e1++)if(e.bindFramebuffer(c.FRAMEBUFFER,C.__webglFramebuffer[e1]),C.__webglDepthbuffer[e1]===void 0)C.__webglDepthbuffer[e1]=c.createRenderbuffer(),U3(C.__webglDepthbuffer[e1],b,!1);else{let j=b.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,r1=C.__webglDepthbuffer[e1];c.bindRenderbuffer(c.RENDERBUFFER,r1),c.framebufferRenderbuffer(c.FRAMEBUFFER,j,c.RENDERBUFFER,r1)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(c.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(c.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=c.createRenderbuffer(),U3(C.__webglDepthbuffer,b,!1);else{let j=b.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,r1=C.__webglDepthbuffer;c.bindRenderbuffer(c.RENDERBUFFER,r1),c.framebufferRenderbuffer(c.FRAMEBUFFER,j,c.RENDERBUFFER,r1)}e.bindFramebuffer(c.FRAMEBUFFER,null)}function o4(b,C,U){let e1=n.get(b);C!==void 0&&L2(e1.__webglFramebuffer,b,b.texture,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,0),U!==void 0&&Y3(b)}function u4(b){let C=b.texture,U=n.get(b),e1=n.get(C);b.addEventListener("dispose",V),E(b);let j=b.textures,r1=b.isWebGLCubeRenderTarget===!0,o1=j.length>1;if(o1||(e1.__webglTexture===void 0&&(e1.__webglTexture=c.createTexture()),e1.__version=C.version,r.memory.textures++),r1){U.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(C.mipmaps.length>0){U.__webglFramebuffer[Y]=[];for(let K=0;K<C.mipmaps.length;K++)U.__webglFramebuffer[Y][K]=c.createFramebuffer()}else U.__webglFramebuffer[Y]=c.createFramebuffer()}else{if(C.mipmaps.length>0){U.__webglFramebuffer=[];for(let Y=0;Y<C.mipmaps.length;Y++)U.__webglFramebuffer[Y]=c.createFramebuffer()}else U.__webglFramebuffer=c.createFramebuffer();if(o1)for(let Y=0,K=j.length;Y<K;Y++){let s1=n.get(j[Y]);s1.__webglTexture===void 0&&(s1.__webglTexture=c.createTexture(),r.memory.textures++)}if(b.samples>0&&l1(b)===!1){U.__webglMultisampledFramebuffer=c.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(c.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let K=j[Y];U.__webglColorRenderbuffer[Y]=c.createRenderbuffer(),c.bindRenderbuffer(c.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let s1=a.convert(K.format,K.colorSpace),C1=a.convert(K.type),T=S(K.internalFormat,s1,C1,K.normalized,K.colorSpace,b.isXRRenderTarget===!0),X=B2(b);c.renderbufferStorageMultisample(c.RENDERBUFFER,X,T,b.width,b.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+Y,c.RENDERBUFFER,U.__webglColorRenderbuffer[Y])}c.bindRenderbuffer(c.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=c.createRenderbuffer(),U3(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(c.FRAMEBUFFER,null)}}if(r1){e.bindTexture(c.TEXTURE_CUBE_MAP,e1.__webglTexture),L1(c.TEXTURE_CUBE_MAP,C);for(let Y=0;Y<6;Y++)if(C.mipmaps.length>0)for(let K=0;K<C.mipmaps.length;K++)L2(U.__webglFramebuffer[Y][K],b,C,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else L2(U.__webglFramebuffer[Y],b,C,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);z(C)?M(c.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&c.texParameteri(c.TEXTURE_CUBE_MAP,c.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(o1){for(let Y=0,K=j.length;Y<K;Y++){let s1=j[Y],C1=n.get(s1),T=c.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(T=b.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),e.bindTexture(T,C1.__webglTexture),L1(T,s1),L2(U.__webglFramebuffer,b,s1,c.COLOR_ATTACHMENT0+Y,T,0),z(s1)&&M(T)}e.unbindTexture()}else{let Y=c.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),e.bindTexture(Y,e1.__webglTexture),L1(Y,C),C.mipmaps.length>0)for(let K=0;K<C.mipmaps.length;K++)L2(U.__webglFramebuffer[K],b,C,c.COLOR_ATTACHMENT0,Y,K);else L2(U.__webglFramebuffer,b,C,c.COLOR_ATTACHMENT0,Y,0);z(C)?M(Y):C.mipmaps.length>0&&c.texParameteri(Y,c.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Y3(b)}function F(b){let C=b.textures;for(let U=0,e1=C.length;U<e1;U++){let j=C[U];if(z(j)&&j.mipmapsAutoUpdate===!0){let r1=w(b),o1=n.get(j).__webglTexture;e.bindTexture(r1,o1),M(r1),e.unbindTexture()}}}let h4=[];function E2(b){if(b.samples>0){if(l1(b)===!1){let C=b.textures,U=b.width,e1=b.height,j=c.COLOR_BUFFER_BIT,r1=b.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,o1=n.get(b),Y=C.length>1;if(Y)for(let s1=0;s1<C.length;s1++)e.bindFramebuffer(c.FRAMEBUFFER,o1.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+s1,c.RENDERBUFFER,null),e.bindFramebuffer(c.FRAMEBUFFER,o1.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+s1,c.TEXTURE_2D,null,0);e.bindFramebuffer(c.READ_FRAMEBUFFER,o1.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(c.DRAW_FRAMEBUFFER,o1.__webglFramebuffer[0]):e.bindFramebuffer(c.DRAW_FRAMEBUFFER,o1.__webglFramebuffer);for(let s1=0;s1<C.length;s1++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=c.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=c.STENCIL_BUFFER_BIT)),Y){c.framebufferRenderbuffer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.RENDERBUFFER,o1.__webglColorRenderbuffer[s1]);let C1=n.get(C[s1]).__webglTexture;c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,C1,0)}c.blitFramebuffer(0,0,U,e1,0,0,U,e1,j,c.NEAREST),l===!0&&(h4.length=0,h4.push(c.COLOR_ATTACHMENT0+s1),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&h4.push(r1),c.invalidateFramebuffer(c.READ_FRAMEBUFFER,h4))}if(e.bindFramebuffer(c.READ_FRAMEBUFFER,null),e.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),Y)for(let s1=0;s1<C.length;s1++){e.bindFramebuffer(c.FRAMEBUFFER,o1.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+s1,c.RENDERBUFFER,o1.__webglColorRenderbuffer[s1]);let C1=n.get(C[s1]).__webglTexture;e.bindFramebuffer(c.FRAMEBUFFER,o1.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+s1,c.TEXTURE_2D,C1,0)}e.bindFramebuffer(c.DRAW_FRAMEBUFFER,o1.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let C=b.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;c.invalidateFramebuffer(c.DRAW_FRAMEBUFFER,[C])}}}function B2(b){return Math.min(i.maxSamples,b.samples)}function l1(b){let C=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function K2(b){let C=r.render.frame;u.get(b)!==C&&(u.set(b,C),b.update())}function F1(b,C){let U=b.colorSpace,e1=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==F3&&U!==tt&&(K1.getTransfer(U)===d2?(e1!==T4||j!==Z3)&&A1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):D1("WebGLTextures: Unsupported texture color space:",U)),C}function O1(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(o.width=b.naturalWidth||b.width,o.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(o.width=b.displayWidth,o.height=b.displayHeight):(o.width=b.width,o.height=b.height),o}this.allocateTextureUnit=P1,this.resetTextureUnits=J,this.getTextureUnits=d1,this.setTextureUnits=M1,this.setTexture2D=i1,this.setTexture2DArray=z1,this.setTexture3D=b1,this.setTextureCube=f1,this.rebindTextures=o4,this.setupRenderTarget=u4,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=E2,this.setupDepthRenderbuffer=Y3,this.setupFrameBufferTexture=L2,this.useMultisampledRTT=l1,this.dispose=W}function XS(c,t){function e(n,i=tt){let a,r=K1.getTransfer(i);if(n===Z3)return c.UNSIGNED_BYTE;if(n===fi)return c.UNSIGNED_SHORT_4_4_4_4;if(n===pi)return c.UNSIGNED_SHORT_5_5_5_1;if(n===js)return c.UNSIGNED_INT_5_9_9_9_REV;if(n===Qs)return c.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ks)return c.BYTE;if(n===Js)return c.SHORT;if(n===f8)return c.UNSIGNED_SHORT;if(n===di)return c.INT;if(n===G4)return c.UNSIGNED_INT;if(n===N3)return c.FLOAT;if(n===k4)return c.HALF_FLOAT;if(n===$s)return c.ALPHA;if(n===tl)return c.RGB;if(n===T4)return c.RGBA;if(n===n0)return c.DEPTH_COMPONENT;if(n===f0)return c.DEPTH_STENCIL;if(n===gi)return c.RED;if(n===mi)return c.RED_INTEGER;if(n===Gt)return c.RG;if(n===vi)return c.RG_INTEGER;if(n===xi)return c.RGBA_INTEGER;if(n===u7||n===h7||n===d7||n===f7)if(r===d2)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===u7)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===h7)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===d7)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===f7)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===u7)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===h7)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===d7)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===f7)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mi||n===zi||n===Li||n===Ci)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Mi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Li)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ci)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_i||n===yi||n===Si||n===wi||n===bi||n===p7||n===Ai)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===_i||n===yi)return r===d2?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Si)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===wi)return a.COMPRESSED_R11_EAC;if(n===bi)return a.COMPRESSED_SIGNED_R11_EAC;if(n===p7)return a.COMPRESSED_RG11_EAC;if(n===Ai)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ti||n===Ei||n===Bi||n===Fi||n===Ri||n===Di||n===Ni||n===Ui||n===Ii||n===Pi||n===Oi||n===Hi||n===Vi||n===Gi)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ti)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ei)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bi)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fi)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ri)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Di)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ni)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ui)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ii)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pi)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oi)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hi)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vi)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gi)return r===d2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ki||n===Wi||n===Xi)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ki)return r===d2?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wi)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xi)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qi||n===Zi||n===g7||n===Yi)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===qi)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Zi)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===g7)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yi)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===N6?c.UNSIGNED_INT_24_8:c[n]!==void 0?c[n]:null}return{convert:e}}function KS(c,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,ul(c)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function i(v,p,x,z,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(v,p):p.isMeshLambertMaterial?(a(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(v,p),d(v,p)):p.isMeshPhongMaterial?(a(v,p),u(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(v,p),h(v,p),p.isMeshPhysicalMaterial&&f(v,p,M)):p.isMeshMatcapMaterial?(a(v,p),m(v,p)):p.isMeshDepthMaterial?a(v,p):p.isMeshDistanceMaterial?(a(v,p),L(v,p)):p.isMeshNormalMaterial?a(v,p):p.isLineBasicMaterial?(r(v,p),p.isLineDashedMaterial&&s(v,p)):p.isPointsMaterial?l(v,p,x,z):p.isSpriteMaterial?o(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===m3&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===m3&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let x=t.get(p),z=x.envMap,M=x.envMapRotation;z&&(v.envMap.value=z,v.envMapRotation.value.setFromMatrix4(YS.makeRotationFromEuler(M)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Am),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function r(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function s(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,x,z){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*x,v.scale.value=z*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function h(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function f(v,p,x){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===m3&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function L(v,p){let x=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function JS(c,t,e,n){let i={},a={};function r(x,z){let M=z.program;n.uniformBlockBinding(x,M,i[x.id])}function s(x,z){let M=i[x.id];M===void 0&&(m(x),M=l(x),i[x.id]=M,x.addEventListener("dispose",v));let w=z.program;n.updateUBOMapping(x,w);let S=t.render.frame;a[x.id]!==S&&(o(x),a[x.id]=S)}function l(x){let z=c.createBuffer(),M=x.__size,w=x.usage;return c.bindBuffer(c.UNIFORM_BUFFER,z),c.bufferData(c.UNIFORM_BUFFER,M,w),c.bindBuffer(c.UNIFORM_BUFFER,null),z}function o(x){let z=i[x.id],M=x.uniforms,w=x.__cache;c.bindBuffer(c.UNIFORM_BUFFER,z);for(let S=0,g=M.length;S<g;S++){let y=M[S];if(Array.isArray(y))for(let E=0,A=y.length;E<A;E++)u(y[E],S,E,w);else u(y,S,0,w)}c.bindBuffer(c.UNIFORM_BUFFER,null)}function u(x,z,M,w){if(h(x,z,M,w)===!0){let S=x.__offset,g=x.value;if(Array.isArray(g)){let y=0;for(let E=0;E<g.length;E++){let A=g[E],D=L(A,!0);d(A,x.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,x.__data,0);c.bufferSubData(c.UNIFORM_BUFFER,S,x.__data)}}function d(x,z,M){typeof x=="number"||typeof x=="boolean"?z[M]=x:x.isMatrix3?(z[M]=x.elements[0],z[M+1]=x.elements[1],z[M+2]=x.elements[2],z[M+3]=0,z[M+4]=x.elements[3],z[M+5]=x.elements[4],z[M+6]=x.elements[5],z[M+7]=0,z[M+8]=x.elements[6],z[M+9]=x.elements[7],z[M+10]=x.elements[8],z[M+11]=0):ArrayBuffer.isView(x)?z.set(x.subarray(0,z.length-M),M):x.toArray(z,M)}function h(x,z,M,w){let S=x.value,g=z+"_"+M;if(Array.isArray(S)){w[g]===void 0&&(w[g]=[]);let y=w[g],E=!1;for(let A=0;A<S.length;A++)f(S[A],y,A)===!0&&(E=!0);return E}return f(S,w,g)}function f(x,z,M){if(z[M]===void 0)return typeof x=="number"||typeof x=="boolean"?z[M]=x:ArrayBuffer.isView(x)?z[M]=x.slice():z[M]=x.clone(),!0;{let w=z[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return z[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function m(x){let z=x.uniforms,M=0,w=16;for(let g=0,y=z.length;g<y;g++){let E=Array.isArray(z[g])?z[g]:[z[g]];for(let A=0,D=E.length;A<D;A++){let V=E[A],R=Array.isArray(V.value)?V.value:[V.value],H=Array.isArray(z[g])||Array.isArray(V.value),W=M;for(let O=0,Q=R.length;O<Q;O++){let G=R[O],J=L(G,H),d1=M%w,M1=d1%J.boundary,P1=d1+M1;M+=M1,P1!==0&&w-P1<J.storage&&(M+=w-P1),O===0&&(W=M),M+=J.storage}let q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new q((M-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}let S=M%w;return S>0&&(M+=w-S),x.__size=M,x.__cache={},this}function L(x,z){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?A1("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):A1("WebGLRenderer: Unsupported uniform value type.",x),z===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(x){let z=x.target;z.removeEventListener("dispose",v),c.deleteBuffer(i[z.id]),delete i[z.id],delete a[z.id]}function p(){for(let x in i)c.deleteBuffer(i[x]);i={},a={}}return{bind:r,update:s,dispose:p}}function QS(){return g0===null&&(g0=new i8(jS,16,16,Gt,k4),g0.name="DFG_LUT",g0.minFilter=t3,g0.magFilter=t3,g0.wrapS=S4,g0.wrapT=S4,g0.generateMipmaps=!1,g0.needsUpdate=!0),g0}var dL,fL,pL,gL,mL,vL,xL,ML,zL,LL,CL,_L,yL,SL,wL,bL,AL,TL,EL,BL,FL,RL,DL,NL,UL,IL,PL,OL,HL,VL,GL,kL,WL,XL,qL,ZL,YL,KL,JL,jL,QL,$L,tC,eC,cC,nC,iC,aC,rC,sC,lC,oC,uC,hC,dC,fC,pC,gC,mC,vC,xC,MC,zC,LC,CC,_C,yC,SC,wC,bC,AC,TC,EC,BC,FC,RC,DC,NC,UC,IC,PC,OC,HC,VC,GC,kC,WC,XC,qC,ZC,YC,KC,JC,jC,QC,$C,t_,e_,c_,n_,i_,a_,r_,s_,l_,o_,u_,h_,d_,f_,p_,g_,m_,v_,x_,M_,z_,L_,C_,__,y_,S_,w_,b_,A_,T_,E_,B_,F_,R_,D_,N_,U_,I_,P_,O_,H_,V_,G_,k_,W_,Y1,L7,ea,X_,$g,q_,vl,v1,m0,$i,Y_,Mm,tm,ty,ey,zm,Lm,cy,ny,iy,m8,gy,Cm,_m,ym,Sm,wm,bm,em,cm,nm,im,am,xl,Ml,zl,gl,g8,iS,aS,lm,oS,ta,gS,vS,MS,LS,_S,wS,Cl,_l,DS,PS,OS,HS,VS,vm,M7,ml,qS,ZS,yl,Sl,YS,Am,jS,g0,na,C7=Zt(()=>{pl();pl();dL=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fL=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pL=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gL=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mL=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vL=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xL=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ML=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zL=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,LL=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CL=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_L=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yL=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,SL=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wL=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bL=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,AL=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TL=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EL=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,BL=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,FL=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,RL=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,DL=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,NL=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,UL=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,IL=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PL=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OL=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HL=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VL="gl_FragColor = linearToOutputTexel( gl_FragColor );",GL=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kL=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,WL=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,XL=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qL=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZL=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,YL=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KL=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JL=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jL=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,QL=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$L=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eC=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cC=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,nC=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,iC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aC=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sC=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oC=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,uC=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fC=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,LC=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,CC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_C=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,SC=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,AC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,EC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,BC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,NC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,HC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,VC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZC=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,YC=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,KC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,JC=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QC=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$C=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,r_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,x_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,M_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,z_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,w_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,E_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,F_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,U_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,H_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Y1={alphahash_fragment:dL,alphahash_pars_fragment:fL,alphamap_fragment:pL,alphamap_pars_fragment:gL,alphatest_fragment:mL,alphatest_pars_fragment:vL,aomap_fragment:xL,aomap_pars_fragment:ML,batching_pars_vertex:zL,batching_vertex:LL,begin_vertex:CL,beginnormal_vertex:_L,bsdfs:yL,iridescence_fragment:SL,bumpmap_pars_fragment:wL,clipping_planes_fragment:bL,clipping_planes_pars_fragment:AL,clipping_planes_pars_vertex:TL,clipping_planes_vertex:EL,color_fragment:BL,color_pars_fragment:FL,color_pars_vertex:RL,color_vertex:DL,common:NL,defaultnormal_vertex:UL,displacementmap_pars_vertex:IL,displacementmap_vertex:PL,emissivemap_fragment:OL,emissivemap_pars_fragment:HL,colorspace_fragment:VL,colorspace_pars_fragment:GL,envmap_fragment:kL,envmap_common_pars_fragment:WL,envmap_pars_fragment:XL,envmap_pars_vertex:qL,envmap_physical_pars_fragment:nC,envmap_vertex:ZL,fog_vertex:YL,fog_pars_vertex:KL,fog_fragment:JL,fog_pars_fragment:jL,gradientmap_pars_fragment:QL,lightmap_pars_fragment:$L,lights_lambert_fragment:tC,lights_lambert_pars_fragment:eC,lights_pars_begin:cC,lights_toon_fragment:iC,lights_toon_pars_fragment:aC,lights_phong_fragment:rC,lights_phong_pars_fragment:sC,lights_physical_fragment:lC,lights_physical_pars_fragment:oC,lights_fragment_begin:uC,lights_fragment_maps:hC,lights_fragment_end:dC,lightprobes_pars_fragment:fC,logdepthbuf_fragment:pC,logdepthbuf_pars_fragment:gC,logdepthbuf_pars_vertex:mC,logdepthbuf_vertex:vC,map_fragment:xC,map_pars_fragment:MC,map_particle_fragment:zC,map_particle_pars_fragment:LC,metalnessmap_fragment:CC,metalnessmap_pars_fragment:_C,morphinstance_vertex:yC,morphcolor_vertex:SC,morphnormal_vertex:wC,morphtarget_pars_vertex:bC,morphtarget_vertex:AC,normal_fragment_begin:TC,normal_fragment_maps:EC,normal_pars_fragment:BC,normal_pars_vertex:FC,normal_vertex:RC,normalmap_pars_fragment:DC,clearcoat_normal_fragment_begin:NC,clearcoat_normal_fragment_maps:UC,clearcoat_pars_fragment:IC,iridescence_pars_fragment:PC,opaque_fragment:OC,packing:HC,premultiplied_alpha_fragment:VC,project_vertex:GC,dithering_fragment:kC,dithering_pars_fragment:WC,roughnessmap_fragment:XC,roughnessmap_pars_fragment:qC,shadowmap_pars_fragment:ZC,shadowmap_pars_vertex:YC,shadowmap_vertex:KC,shadowmask_pars_fragment:JC,skinbase_vertex:jC,skinning_pars_vertex:QC,skinning_vertex:$C,skinnormal_vertex:t_,specularmap_fragment:e_,specularmap_pars_fragment:c_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:a_,transmission_pars_fragment:r_,uv_pars_fragment:s_,uv_pars_vertex:l_,uv_vertex:o_,worldpos_vertex:u_,background_vert:h_,background_frag:d_,backgroundCube_vert:f_,backgroundCube_frag:p_,cube_vert:g_,cube_frag:m_,depth_vert:v_,depth_frag:x_,distance_vert:M_,distance_frag:z_,equirect_vert:L_,equirect_frag:C_,linedashed_vert:__,linedashed_frag:y_,meshbasic_vert:S_,meshbasic_frag:w_,meshlambert_vert:b_,meshlambert_frag:A_,meshmatcap_vert:T_,meshmatcap_frag:E_,meshnormal_vert:B_,meshnormal_frag:F_,meshphong_vert:R_,meshphong_frag:D_,meshphysical_vert:N_,meshphysical_frag:U_,meshtoon_vert:I_,meshtoon_frag:P_,points_vert:O_,points_frag:H_,shadow_vert:V_,shadow_frag:G_,sprite_vert:k_,sprite_frag:W_},L7=class extends l4{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new q5(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ot(5,5,5),a=new r0({name:"CubemapFromEquirect",uniforms:U6(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:m3,blending:R6});a.uniforms.tEquirect.value=e;let r=new N2(i,a),s=e.minFilter;return e.minFilter===d0&&(e.minFilter=t3),new o8(1,10,this).update(t,r),e.minFilter=s,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}},ea=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new o8(1,10,null),this._boxMesh=new N2(new Ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$0||t.mapping===Vt?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=t,a.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};X_=256,$g=256,q_=512,vl=class{constructor(t){this._cubeMapGenerator=new ea(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,a=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(x7(6/a),16),X_),s=Math.min(2*r,$g),l=2/s,o=2/r,u=Math.max(Math.sqrt(Math.max(a*a-o*o/3-l*l/6,0)),.25*o);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=ca(r,!1,!1),n.texture.minFilter=t3);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Z_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/s),h.sourceSize.value=s,h.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===$0||t.mapping===Vt?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(x7(i),$g),q_);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ca(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};v1={common:{diffuse:{value:new E1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new I1},alphaMap:{value:null},alphaMapTransform:{value:new I1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I1}},envmap:{envMap:{value:null},envMapRotation:{value:new I1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I1},normalScale:{value:new G1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new E1(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new E1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I1},alphaTest:{value:0},uvTransform:{value:new I1}},sprite:{diffuse:{value:new E1(16777215)},opacity:{value:1},center:{value:new G1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I1},alphaMap:{value:null},alphaMapTransform:{value:new I1},alphaTest:{value:0}}},m0={basic:{uniforms:S3([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.fog]),vertexShader:Y1.meshbasic_vert,fragmentShader:Y1.meshbasic_frag},lambert:{uniforms:S3([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,v1.lights,{emissive:{value:new E1(0)},envMapIntensity:{value:1}}]),vertexShader:Y1.meshlambert_vert,fragmentShader:Y1.meshlambert_frag},phong:{uniforms:S3([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,v1.lights,{emissive:{value:new E1(0)},specular:{value:new E1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y1.meshphong_vert,fragmentShader:Y1.meshphong_frag},standard:{uniforms:S3([v1.common,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.roughnessmap,v1.metalnessmap,v1.fog,v1.lights,{emissive:{value:new E1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y1.meshphysical_vert,fragmentShader:Y1.meshphysical_frag},toon:{uniforms:S3([v1.common,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.gradientmap,v1.fog,v1.lights,{emissive:{value:new E1(0)}}]),vertexShader:Y1.meshtoon_vert,fragmentShader:Y1.meshtoon_frag},matcap:{uniforms:S3([v1.common,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,{matcap:{value:null}}]),vertexShader:Y1.meshmatcap_vert,fragmentShader:Y1.meshmatcap_frag},points:{uniforms:S3([v1.points,v1.fog]),vertexShader:Y1.points_vert,fragmentShader:Y1.points_frag},dashed:{uniforms:S3([v1.common,v1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y1.linedashed_vert,fragmentShader:Y1.linedashed_frag},depth:{uniforms:S3([v1.common,v1.displacementmap]),vertexShader:Y1.depth_vert,fragmentShader:Y1.depth_frag},normal:{uniforms:S3([v1.common,v1.bumpmap,v1.normalmap,v1.displacementmap,{opacity:{value:1}}]),vertexShader:Y1.meshnormal_vert,fragmentShader:Y1.meshnormal_frag},sprite:{uniforms:S3([v1.sprite,v1.fog]),vertexShader:Y1.sprite_vert,fragmentShader:Y1.sprite_frag},background:{uniforms:{uvTransform:{value:new I1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y1.background_vert,fragmentShader:Y1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I1}},vertexShader:Y1.backgroundCube_vert,fragmentShader:Y1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y1.cube_vert,fragmentShader:Y1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y1.equirect_vert,fragmentShader:Y1.equirect_frag},distance:{uniforms:S3([v1.common,v1.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y1.distance_vert,fragmentShader:Y1.distance_frag},shadow:{uniforms:S3([v1.lights,v1.fog,{color:{value:new E1(0)},opacity:{value:1}}]),vertexShader:Y1.shadow_vert,fragmentShader:Y1.shadow_frag}};m0.physical={uniforms:S3([m0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I1},clearcoatNormalScale:{value:new G1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I1},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new I1},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I1},sheen:{value:0},sheenColor:{value:new E1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I1},transmissionSamplerSize:{value:new G1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I1},attenuationDistance:{value:0},attenuationColor:{value:new E1(0)},specularColor:{value:new E1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I1},anisotropyVector:{value:new G1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I1}}]),vertexShader:Y1.meshphysical_vert,fragmentShader:Y1.meshphysical_frag};$i={r:0,b:0,g:0},Y_=new W1,Mm=new I1;Mm.set(-1,0,0,0,1,0,0,0,1);tm=256,ty=3,ey=20,zm=256,Lm=16,cy=3,ny=new N,iy=new E1,m8=class c{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ea(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){let{size:r=256,position:s=ny}=a,l=this._renderer;this._setSize(r);let o=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,L=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,L===null&&(t.background=l.getClearColor(iy));let v=new o8(n,i,u);return v.position.copy(s),v.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,t.background=L,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tm,x7(t))}_fromTexture(t,e){t.mapping===$0||t.mapping===Vt?this._setSize(t.image.length===0?tm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ca(t,!1,!1),n=Math.log2(t)-ty;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ca(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ay(),this._integrationMaterial=ry());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Lm);for(let r=0;r<=n;r++){let s=c.lodToRoughness(r,n);if(r>n-cy)a.roughness.value=s,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=s>0?Math.log2(e)+.5*Math.log2(6/(zm*Math.pow(s,4)))+.5:0;i.roughness.value=s,i.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sy());let n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}};gy={[Gs]:"LINEAR_TONE_MAPPING",[ks]:"REINHARD_TONE_MAPPING",[Ws]:"CINEON_TONE_MAPPING",[r7]:"ACES_FILMIC_TONE_MAPPING",[qs]:"AGX_TONE_MAPPING",[Zs]:"NEUTRAL_TONE_MAPPING",[Xs]:"CUSTOM_TONE_MAPPING"};Cm=new s3,_m=new q0(1,1),ym=new Z5(1),Sm=new P5,wm=new Yn,bm=new q5,em=[],cm=[],nm=new Float32Array(16),im=new Float32Array(9),am=new Float32Array(4);xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uy(e.type)}},Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cS(e.type)}},zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let a=0,r=i.length;a!==r;++a){let s=i[a];s.setValue(t,e[s.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;g8=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),l=t.getUniformLocation(e,s.name);nS(s,l,this)}let i=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){let a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){let s=e[a],l=n[s.id];l.needsUpdate!==!1&&s.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,a=t.length;i!==a;++i){let r=t[i];r.id in e&&n.push(r)}return n}};iS=37297,aS=0;lm=new I1;oS={[Gs]:"Linear",[ks]:"Reinhard",[Ws]:"Cineon",[r7]:"ACESFilmic",[qs]:"AgX",[Zs]:"Neutral",[Xs]:"Custom"};ta=new N;gS=/^[ \t]*#include +<([\w\d./]+)>/gm;vS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;MS={[a7]:"SHADOWMAP_TYPE_PCF",[u8]:"SHADOWMAP_TYPE_VSM"};LS={[Vt]:"ENVMAP_MODE_REFRACTION"};_S={[ui]:"ENVMAP_BLENDING_MULTIPLY",[Tg]:"ENVMAP_BLENDING_MIX",[Eg]:"ENVMAP_BLENDING_ADD"};wS=0,Cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _l(t),e.set(t,n)),n}},_l=class{constructor(t){this.id=wS++,this.code=t,this.usedTimes=0}};DS=0;PS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,HS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],VS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],vm=new W1,M7=new N,ml=new N;qS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Y5(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new r0({vertexShader:qS,fragmentShader:ZS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N2(new K5(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends V4{constructor(t,e){super();let n=this,i=null,a=1,r=null,s="local-floor",l=1,o=null,u=null,d=null,h=null,f=null,m=null,L=typeof XRWebGLBinding<"u",v=new yl,p={},x=e.getContextAttributes(),z=null,M=null,w=[],S=[],g=new G1,y=null,E=null,A=new p3;A.viewport=new l2;let D=new p3;D.viewport=new l2;let V=[A,D],R=new si,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let i1=w[Z];return i1===void 0&&(i1=new Qe,w[Z]=i1),i1.getTargetRaySpace()},this.getControllerGrip=function(Z){let i1=w[Z];return i1===void 0&&(i1=new Qe,w[Z]=i1),i1.getGripSpace()},this.getHand=function(Z){let i1=w[Z];return i1===void 0&&(i1=new Qe,w[Z]=i1),i1.getHandSpace()};function q(Z){let i1=S.indexOf(Z.inputSource);if(i1===-1)return;let z1=w[i1];z1!==void 0&&(z1.update(Z.inputSource,Z.frame,o||r),z1.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<w.length;Z++){let i1=S[Z];i1!==null&&(S[Z]=null,w[Z].disconnect(i1))}H=null,W=null,v.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(z),f=null,h=null,d=null,i=null,M=null,P1.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&A1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){s=Z,n.isPresenting===!0&&A1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||r},this.setReferenceSpace=function(Z){o=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&L&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(z=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",O),i.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let z1=null,b1=null,f1=null;x.depth&&(f1=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z1=x.stencil?f0:n0,b1=x.stencil?N6:G4);let B1={colorFormat:e.RGBA8,depthFormat:f1,scaleFactor:a};d=this.getBinding(),h=d.createProjectionLayer(B1),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new l4(h.textureWidth,h.textureHeight,{format:T4,type:Z3,depthTexture:new q0(h.textureWidth,h.textureHeight,b1,void 0,void 0,void 0,void 0,void 0,void 0,z1),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let z1={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,e,z1),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new l4(f.framebufferWidth,f.framebufferHeight,{format:T4,type:Z3,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),o=null,r=await i.requestReferenceSpace(s),P1.setContext(i),P1.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(Z){for(let i1=0;i1<Z.removed.length;i1++){let z1=Z.removed[i1],b1=S.indexOf(z1);b1>=0&&(S[b1]=null,w[b1].disconnect(z1))}for(let i1=0;i1<Z.added.length;i1++){let z1=Z.added[i1],b1=S.indexOf(z1);if(b1===-1){for(let B1=0;B1<w.length;B1++)if(B1>=S.length){S.push(z1),b1=B1;break}else if(S[B1]===null){S[B1]=z1,b1=B1;break}if(b1===-1)break}let f1=w[b1];f1&&f1.connect(z1)}}function G(Z,i1){i1===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(i1.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let i1=Z.near,z1=Z.far;v.texture!==null&&(v.depthNear>0&&(i1=v.depthNear),v.depthFar>0&&(z1=v.depthFar)),R.near=D.near=A.near=i1,R.far=D.far=A.far=z1,(H!==R.near||W!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,W=R.far),R.layers.mask=Z.layers.mask|6,A.layers.mask=R.layers.mask&-5,D.layers.mask=R.layers.mask&-3;let b1=Z.parent,f1=R.cameras;G(R,b1);for(let B1=0;B1<f1.length;B1++)G(f1[B1],b1);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,R,b1)};function J(Z,i1,z1){z1===null?Z.matrix.copy(i1.matrixWorld):(Z.matrix.copy(z1.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(i1.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(i1.projectionMatrix),Z.projectionMatrixInverse.copy(i1.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=y6*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(Z){return p[Z]};let d1=null;function M1(Z,i1){if(u=i1.getViewerPose(o||r),m=i1,u!==null){let z1=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let b1=!1;z1.length!==R.cameras.length&&(R.cameras.length=0,b1=!0);for(let t1=0;t1<z1.length;t1++){let L1=z1[t1],e2=null;if(f!==null)e2=f.getViewport(L1);else{let H2=d.getViewSubImage(h,L1);e2=H2.viewport,t1===0&&(t.setRenderTargetTextures(M,H2.colorTexture,H2.depthStencilTexture),t.setRenderTarget(M))}let q1=V[t1];q1===void 0&&(q1=new p3,q1.layers.enable(t1),q1.viewport=new l2,V[t1]=q1),q1.matrix.fromArray(L1.transform.matrix),q1.matrix.decompose(q1.position,q1.quaternion,q1.scale),q1.projectionMatrix.fromArray(L1.projectionMatrix),q1.projectionMatrixInverse.copy(q1.projectionMatrix).invert(),q1.viewport.set(e2.x,e2.y,e2.width,e2.height),t1===0&&(R.matrix.copy(q1.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),b1===!0&&R.cameras.push(q1)}let f1=i.enabledFeatures;if(f1&&f1.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&L){d=n.getBinding();let t1=d.getDepthInformation(z1[0]);t1&&t1.isValid&&t1.texture&&v.init(t1,i.renderState)}if(f1&&f1.includes("camera-access")&&L){t.state.unbindTexture(),d=n.getBinding();for(let t1=0;t1<z1.length;t1++){let L1=z1[t1].camera;if(L1){let e2=p[L1];e2||(e2=new Y5,p[L1]=e2);let q1=d.getCameraImage(L1);e2.sourceTexture=q1}}}}for(let z1=0;z1<w.length;z1++){let b1=S[z1],f1=w[z1];b1!==null&&f1!==void 0&&f1.update(b1,i1,o||r)}d1&&d1(Z,i1),i1.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:i1}),m=null}let P1=new xm;P1.setAnimationLoop(M1),this.setAnimationLoop=function(Z){d1=Z},this.dispose=function(){}}},YS=new W1,Am=new I1;Am.set(-1,0,0,0,1,0,0,0,1);jS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g0=null;na=class{constructor(t={}){let{canvas:e=kg(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Z3}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let L=f,v=new Set([xi,vi,mi]),p=new Set([Z3,G4,f8,N6,fi,pi]),x=new Uint32Array(4),z=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,g=[],y=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=h0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,V=null,R=null,H=null,W=null;this._outputColorSpace=$2;let q=0,O=0,Q=null,G=-1,J=null,d1=new l2,M1=new l2,P1=null,Z=new E1(0),i1=0,z1=e.width,b1=e.height,f1=1,B1=null,H1=null,t1=new l2(0,0,z1,b1),L1=new l2(0,0,z1,b1),e2=!1,q1=new Pt,H2=new Kn,r2=!1,v3=!1,L2=new W1,U3=new N,l3=new l2,Y3={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},o4=!1;function u4(){return Q===null?f1:1}let F=n;function h4(_,B){return e.getContext(_,B)}let E2,B2,l1,K2,F1,O1,b,C,U,e1,j,r1,o1,Y,K,s1,C1,T,X,c1,a1,p1,g1;try{let _={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",X1,!1),e.addEventListener("webglcontextrestored",w1,!1),e.addEventListener("webglcontextcreationerror",m1,!1),F===null){let B="webgl2";if(F=h4(B,_),F===null)throw h4(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}R1()}catch(_){throw e.removeEventListener("webglcontextlost",X1,!1),e.removeEventListener("webglcontextrestored",w1,!1),e.removeEventListener("webglcontextcreationerror",m1,!1),D1("WebGLRenderer: "+_.message),_}function R1(){E2=new oy(F),E2.init(),a1=new XS(F,E2),B2=new Q_(F,E2,t,a1),l1=new kS(F,E2),B2.reversedDepthBuffer&&h&&l1.buffers.depth.setReversed(!0),R=F.createFramebuffer(),H=F.createFramebuffer(),W=F.createFramebuffer(),K2=new dy(F),F1=new TS,O1=new WS(F,E2,l1,F1,B2,a1,K2),b=new ly(A),C=new hL(F),p1=new J_(F,C),U=new uy(F,C,K2,p1),e1=new py(F,U,C,p1,K2),T=new fy(F,B2,O1),K=new $_(F1),j=new AS(A,b,E2,B2,p1,K),r1=new KS(A,F1),o1=new BS,Y=new IS(E2),C1=new K_(A,b,l1,e1,m,l),s1=new GS(A,e1,B2),g1=new JS(F,K2,B2,l1),X=new j_(F,E2,K2),c1=new hy(F,E2,K2),K2.programs=j.programs,A.capabilities=B2,A.extensions=E2,A.properties=F1,A.renderLists=o1,A.shadowMap=s1,A.state=l1,A.info=K2}L!==Z3&&(E=new my(L,e.width,e.height,s,i,a));let n1=new Sl(A,F);this.xr=n1,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=E2.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=E2.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return f1},this.setPixelRatio=function(_){_===void 0||_===f1||(f1=_,this.setSize(z1,b1,!1))},this.getSize=function(_){return _.set(z1,b1)},this.setSize=function(_,B,k=!0){if(n1.isPresenting){A1("WebGLRenderer: Can't change size while VR device is presenting.");return}z1=_,b1=B,e.width=Math.floor(_*f1),e.height=Math.floor(B*f1),k===!0&&(e.style.width=_+"px",e.style.height=B+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,_,B)},this.getDrawingBufferSize=function(_){return _.set(z1*f1,b1*f1).floor()},this.setDrawingBufferSize=function(_,B,k){z1=_,b1=B,f1=k,e.width=Math.floor(_*k),e.height=Math.floor(B*k),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,_,B)},this.setEffects=function(_){if(L===Z3){D1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let B=0;B<_.length;B++)if(_[B].isOutputPass===!0){A1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(d1)},this.getViewport=function(_){return _.copy(t1)},this.setViewport=function(_,B,k,I){_.isVector4?t1.set(_.x,_.y,_.z,_.w):t1.set(_,B,k,I),l1.viewport(d1.copy(t1).multiplyScalar(u4()).round())},this.getScissor=function(_){return _.copy(L1)},this.setScissor=function(_,B,k,I){_.isVector4?L1.set(_.x,_.y,_.z,_.w):L1.set(_,B,k,I),l1.scissor(M1.copy(L1).multiplyScalar(u4()).round())},this.getScissorTest=function(){return e2},this.setScissorTest=function(_){l1.setScissorTest(e2=_)},this.setOpaqueSort=function(_){B1=_},this.setTransparentSort=function(_){H1=_},this.getClearColor=function(_){return _.copy(C1.getClearColor())},this.setClearColor=function(){C1.setClearColor(...arguments)},this.getClearAlpha=function(){return C1.getClearAlpha()},this.setClearAlpha=function(){C1.setClearAlpha(...arguments)},this.clear=function(_=!0,B=!0,k=!0){let I=0;if(_){let P=!1;if(Q!==null){let u1=Q.texture.format;P=v.has(u1)}if(P){let u1=Q.texture.type,_1=p.has(u1),h1=C1.getClearColor(),x1=C1.getClearAlpha(),T1=h1.r,N1=h1.g,c2=h1.b;_1?(x[0]=T1,x[1]=N1,x[2]=c2,x[3]=x1,F.clearBufferuiv(F.COLOR,0,x)):(z[0]=T1,z[1]=N1,z[2]=c2,z[3]=x1,F.clearBufferiv(F.COLOR,0,z))}else I|=F.COLOR_BUFFER_BIT}B&&(I|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(I|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&F.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),V=_},this.dispose=function(){e.removeEventListener("webglcontextlost",X1,!1),e.removeEventListener("webglcontextrestored",w1,!1),e.removeEventListener("webglcontextcreationerror",m1,!1),E!==null&&E.dispose(),C1.dispose(),o1.dispose(),Y.dispose(),O1.dispose(),F1.dispose(),b.dispose(),e1.dispose(),U.dispose(),p1.dispose(),g1.dispose(),j.dispose(),n1.dispose(),n1.removeEventListener("sessionstart",ao),n1.removeEventListener("sessionend",ro),Wt.stop()};function X1(_){_.preventDefault(),I5("WebGLRenderer: Context Lost."),D=!0}function w1(){I5("WebGLRenderer: Context Restored."),D=!1;let _=K2.autoReset,B=s1.enabled,k=s1.autoUpdate,I=s1.needsUpdate,P=s1.type;R1(),K2.autoReset=_,s1.enabled=B,s1.autoUpdate=k,s1.needsUpdate=I,s1.type=P}function m1(_){D1("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Z1(_){let B=_.target;B.removeEventListener("dispose",Z1),k2(B)}function k2(_){B4(_),F1.remove(_)}function B4(_){let B=F1.get(_).programs;B!==void 0&&(B.forEach(function(k){j.releaseProgram(k)}),(_.isShaderMaterial||_.isNodeMaterial)&&j.releaseShaderCache(_))}this.renderBufferDirect=function(_,B,k,I,P,u1){B===null&&(B=Y3);let _1=P.isMesh&&P.matrixWorld.determinantAffine()<0,h1=Jm(_,B,k,I,P);l1.setMaterial(I,_1);let x1=k.index,T1=1;if(I.wireframe===!0){if(x1=U.getWireframeAttribute(k),x1===void 0)return;T1=2}let N1=k.drawRange,c2=k.attributes.position,S1=N1.start*T1,j1=(N1.start+N1.count)*T1;u1!==null&&(S1=Math.max(S1,u1.start*T1),j1=Math.min(j1,(u1.start+u1.count)*T1)),x1!==null?(S1=Math.max(S1,0),j1=Math.min(j1,x1.count)):c2!=null&&(S1=Math.max(S1,0),j1=Math.min(j1,c2.count));let I2=j1-S1;if(I2<0||I2===1/0)return;p1.setup(P,I,h1,k,x1);let C2,M2=X;if(x1!==null&&(C2=C.get(x1),M2=c1,M2.setIndex(C2)),P.isMesh)I.wireframe===!0?(l1.setLineWidth(I.wireframeLinewidth*u4()),M2.setMode(F.LINES)):M2.setMode(F.TRIANGLES);else if(P.isLine){let x3=I.linewidth;x3===void 0&&(x3=1),l1.setLineWidth(x3*u4()),P.isLineSegments?M2.setMode(F.LINES):P.isLineLoop?M2.setMode(F.LINE_LOOP):M2.setMode(F.LINE_STRIP)}else P.isPoints?M2.setMode(F.POINTS):P.isSprite&&M2.setMode(F.TRIANGLES);if(P.isBatchedMesh)if(E2.get("WEBGL_multi_draw"))M2.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let x3=P._multiDrawStarts,y1=P._multiDrawCounts,w3=P._multiDrawCount,o2=x1?C.get(x1).bytesPerElement:1,Xt=F1.get(I).currentProgram.getUniforms();for(let M3=0;M3<w3;M3++)Xt.setValue(F,"_gl_DrawID",M3),M2.render(x3[M3]/o2,y1[M3])}else if(P.isInstancedMesh)M2.renderInstances(S1,I2,P.count);else if(k.isInstancedBufferGeometry){let x3=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,y1=Math.min(k.instanceCount,x3);M2.renderInstances(S1,I2,y1)}else M2.render(S1,I2)};function io(_,B,k,I){V!==null&&_.isNodeMaterial&&V.setObject(I,_),r2===!0&&K.setState(_,k,!1),_.transparent===!0&&_.side===A4&&_.forceSinglePass===!1?(_.side=m3,_.needsUpdate=!0,L8(_,B,I),_.side=u0,_.needsUpdate=!0,L8(_,B,I),_.side=A4):L8(_,B,I)}this.compile=function(_,B,k=null){k===null&&(k=_),V!==null&&V.renderStart(_,B,k),S=Y.get(k),S.init(B),y.push(S),k.traverseVisible(function(P){P.isLight&&P.layers.test(B.layers)&&(S.pushLight(P),P.castShadow&&S.pushShadow(P))}),_!==k&&_.traverseVisible(function(P){P.isLight&&P.layers.test(B.layers)&&(S.pushLight(P),P.castShadow&&S.pushShadow(P))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),v3=this.localClippingEnabled,r2=K.init(this.clippingPlanes,v3),r2===!0&&K.setGlobalState(this.clippingPlanes,B),V!==null&&s1.render(S.state.shadowsArray,k,B);let I=new Set;return _.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let u1=P.material;if(u1)if(Array.isArray(u1))for(let _1=0;_1<u1.length;_1++){let h1=u1[_1];io(h1,k,B,P),I.add(h1)}else io(u1,k,B,P),I.add(u1)}),S=y.pop(),V!==null&&V.renderEnd(),I},this.compileAsync=function(_,B,k=null){let I=this.compile(_,B,k);return new Promise(P=>{function u1(){if(I.forEach(function(_1){let x1=F1.get(_1).currentProgram;(x1===void 0||x1.isReady())&&I.delete(_1)}),I.size===0){P(_);return}setTimeout(u1,10)}E2.get("KHR_parallel_shader_compile")!==null?u1():setTimeout(u1,10)})};let ua=null;function Ym(_){ua&&ua(_)}function ao(){Wt.stop()}function ro(){Wt.start()}let Wt=new xm;Wt.setAnimationLoop(Ym),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(_){ua=_,n1.setAnimationLoop(_),_===null?Wt.stop():Wt.start()},n1.addEventListener("sessionstart",ao),n1.addEventListener("sessionend",ro),this.render=function(_,B){if(B!==void 0&&B.isCamera!==!0){D1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;V!==null&&V.renderStart(_,B);let k=n1.enabled===!0&&n1.isPresenting===!0,I=E!==null&&(Q===null||k)&&E.begin(A,Q);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),n1.enabled===!0&&n1.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(n1.cameraAutoUpdate===!0&&n1.updateCamera(B),B=n1.getCamera()),_.isScene===!0&&_.onBeforeRender(A,_,B,Q),S=Y.get(_,y.length),S.init(B),S.state.textureUnits=O1.getTextureUnits(),y.push(S),L2.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?H2.setFromArrayCamera(B):q1.setFromProjectionMatrix(L2,w4,B.reversedDepth),v3=this.localClippingEnabled,r2=K.init(this.clippingPlanes,v3),w=o1.get(_,g.length),w.init(),g.push(w),this.info.render.frame++,n1.enabled===!0&&n1.isPresenting===!0){let _1=A.xr.getDepthSensingMesh();_1!==null&&ha(_1,B,-1/0,A.sortObjects)}ha(_,B,0,A.sortObjects),w.finish(),V!==null&&V.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(B1,H1),o4=n1.enabled===!1||n1.isPresenting===!1||n1.hasDepthSensing()===!1,o4&&C1.addToRenderList(w,_),this.info.autoReset===!0&&this.info.reset(),r2===!0&&K.beginShadows();let P=S.state.shadowsArray;if(s1.render(P,_,B),r2===!0&&K.endShadows(),(I&&E.hasRenderPass())===!1){let _1=w.opaque,h1=w.transmissive;if(S.setupLights(),B.isArrayCamera){let x1=B.cameras;if(h1.length>0)for(let T1=0,N1=x1.length;T1<N1;T1++){let c2=x1[T1];lo(_1,h1,_,c2)}o4&&C1.render(_);for(let T1=0,N1=x1.length;T1<N1;T1++){let c2=x1[T1];so(w,_,c2,c2.viewport)}}else h1.length>0&&lo(_1,h1,_,B),o4&&C1.render(_),so(w,_,B)}Q!==null&&O===0&&(O1.updateMultisampleRenderTarget(Q),O1.updateRenderTargetMipmap(Q)),I&&E.end(A),_.isScene===!0&&_.onAfterRender(A,_,B),p1.resetDefaultState(),G=-1,J=null,y.pop(),y.length>0?(S=y[y.length-1],O1.setTextureUnits(S.state.textureUnits),r2===!0&&K.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,V!==null&&V.renderEnd()};function ha(_,B,k,I){if(_.visible===!1)return;if(_.layers.test(B.layers)){if(_.isGroup)k=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(B);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let _1=B.isArrayCamera?H2:q1;if(!_.frustumCulled||_.intersectsFrustum(_1)){I&&l3.setFromMatrixPosition(_.matrixWorld).applyMatrix4(L2);let h1=e1.update(_),x1=_.material;x1.visible&&w.push(_,h1,x1,k,l3.z,null,B)}}else if(_.isMesh||_.isLine||_.isPoints){let _1=B.isArrayCamera?H2:q1;if(!_.frustumCulled||_.intersectsFrustum(_1)){let h1=e1.update(_),x1=_.material;if(I&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),l3.copy(_.boundingSphere.center)):(h1.boundingSphere===null&&h1.computeBoundingSphere(),l3.copy(h1.boundingSphere.center)),l3.applyMatrix4(_.matrixWorld).applyMatrix4(L2)),Array.isArray(x1)){let T1=h1.groups;for(let N1=0,c2=T1.length;N1<c2;N1++){let S1=T1[N1],j1=x1[S1.materialIndex];j1&&j1.visible&&w.push(_,h1,j1,k,l3.z,S1,B)}}else x1.visible&&w.push(_,h1,x1,k,l3.z,null,B)}}}let u1=_.children;for(let _1=0,h1=u1.length;_1<h1;_1++)ha(u1[_1],B,k,I)}function so(_,B,k,I){let{opaque:P,transmissive:u1,transparent:_1}=_;S.setupLightsView(k),r2===!0&&K.setGlobalState(A.clippingPlanes,k),I&&l1.viewport(d1.copy(I)),P.length>0&&S7(P,B,k),u1.length>0&&S7(u1,B,k),_1.length>0&&S7(_1,B,k),l1.buffers.depth.setTest(!0),l1.buffers.depth.setMask(!0),l1.buffers.color.setMask(!0),l1.setPolygonOffset(!1)}function lo(_,B,k,I){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[I.id]===void 0){let S1=E2.has("EXT_color_buffer_half_float")||E2.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[I.id]=new l4(1,1,{generateMipmaps:!0,type:S1?k4:Z3,minFilter:d0,samples:Math.max(4,B2.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K1.workingColorSpace})}let u1=S.state.transmissionRenderTarget[I.id],_1=I.viewport||d1;u1.setSize(_1.z*A.transmissionResolutionScale,_1.w*A.transmissionResolutionScale);let h1=A.getRenderTarget(),x1=A.getActiveCubeFace(),T1=A.getActiveMipmapLevel();A.setRenderTarget(u1),A.getClearColor(Z),i1=A.getClearAlpha(),i1<1&&A.setClearColor(16777215,.5),A.clear(),o4&&C1.render(k);let N1=A.toneMapping;A.toneMapping=h0;let c2=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),S.setupLightsView(I),r2===!0&&K.setGlobalState(A.clippingPlanes,I),S7(_,k,I),O1.updateMultisampleRenderTarget(u1),O1.updateRenderTargetMipmap(u1),E2.has("WEBGL_multisampled_render_to_texture")===!1){let S1=!1;for(let j1=0,I2=B.length;j1<I2;j1++){let C2=B[j1],{object:M2,geometry:x3,material:y1,group:w3}=C2;if(y1.side===A4&&M2.layers.test(I.layers)){let o2=y1.side;y1.side=m3,y1.needsUpdate=!0,oo(M2,k,I,x3,y1,w3),y1.side=o2,y1.needsUpdate=!0,S1=!0}}S1===!0&&(O1.updateMultisampleRenderTarget(u1),O1.updateRenderTargetMipmap(u1))}A.setRenderTarget(h1,x1,T1),A.setClearColor(Z,i1),c2!==void 0&&(I.viewport=c2),A.toneMapping=N1}function S7(_,B,k){let I=B.isScene===!0?B.overrideMaterial:null;for(let P=0,u1=_.length;P<u1;P++){let _1=_[P],{object:h1,geometry:x1,group:T1}=_1,N1=_1.material;N1.allowOverride===!0&&I!==null&&(N1=I),h1.layers.test(k.layers)&&oo(h1,B,k,x1,N1,T1)}}function oo(_,B,k,I,P,u1){V!==null&&P.isNodeMaterial&&V.setObject(_,P),_.onBeforeRender(A,B,k,I,P,u1),_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),P.onBeforeRender(A,B,k,I,_,u1),P.transparent===!0&&P.side===A4&&P.forceSinglePass===!1?(P.side=m3,P.needsUpdate=!0,A.renderBufferDirect(k,B,I,P,_,u1),P.side=u0,P.needsUpdate=!0,A.renderBufferDirect(k,B,I,P,_,u1),P.side=A4):A.renderBufferDirect(k,B,I,P,_,u1),_.onAfterRender(A,B,k,I,P,u1)}function uo(_){let B=0;for(let k of _)k.texture!==null&&B++;return B}function L8(_,B,k){B.isScene!==!0&&(B=Y3);let I=F1.get(_),P=S.state.lights,u1=S.state.shadowsArray,_1=P.state.version,h1=j.getParameters(_,P.state,u1,B,k,S.state.lightProbeGridArray),x1=j.getProgramCacheKey(h1),T1=I.programs;I.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?B.environment:null,I.fog=B.fog;let N1=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;I.envMap=b.get(_.envMap||I.environment,N1),I.envMapRotation=I.environment!==null&&_.envMap===null?B.environmentRotation:_.envMapRotation,T1===void 0&&(_.addEventListener("dispose",Z1),T1=new Map,I.programs=T1,I.programVariants=new Map);let c2=T1.get(x1);if(c2!==void 0){if(I.currentProgram===c2&&I.lightsStateVersion===_1)return fo(_,h1),c2}else h1.uniforms=j.getUniforms(_),V!==null&&_.isNodeMaterial&&V.build(_,k,h1),_.onBeforeCompile(h1,A),c2=j.acquireProgram(h1,x1),T1.set(x1,c2),I.uniforms=h1.uniforms;let S1=I.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(S1.clippingPlanes=K.uniform),fo(_,h1),I.needsLights=Qm(_),I.lightsStateVersion=_1,I.needsLights&&(S1.ambientLightColor.value=P.state.ambient,S1.sunLights.value=P.state.sun,S1.sunLightShadows.value=P.state.sunShadow,S1.directionalLights.value=P.state.directional,S1.directionalLightShadows.value=P.state.directionalShadow,S1.spotLights.value=P.state.spot,S1.spotLightShadows.value=P.state.spotShadow,S1.rectAreaLights.value=P.state.rectArea,S1.ltc_1.value=P.state.rectAreaLTC1,S1.ltc_2.value=P.state.rectAreaLTC2,S1.pointLights.value=P.state.point,S1.pointLightShadows.value=P.state.pointShadow,S1.hemisphereLights.value=P.state.hemi,S1.sunShadowMatrix.value=P.state.sunShadowMatrix,S1.sunShadowCascade.value=P.state.sunShadowCascade,S1.directionalShadowMatrix.value=P.state.directionalShadowMatrix,S1.spotLightMatrix.value=P.state.spotLightMatrix,S1.spotLightMap.value=P.state.spotLightMap,S1.pointShadowMatrix.value=P.state.pointShadowMatrix),I.numLightProbeGrids=uo(S.state.lightProbeGridArray),I.currentProgram=c2,I.uniformsList=null,c2}function Km(_,B,k,I,P){let u1=F1.get(_),_1=u1.currentProgram.id+","+I+","+P,h1=u1.programVariants.get(_1);return h1===void 0?(h1=L8(_,B,k),u1.programVariants.set(_1,h1)):(u1.currentProgram=h1,u1.uniformsList=null,u1.outputColorSpace=I,u1.toneMapping=P),h1}function ho(_){if(_.uniformsList===null){let B=_.currentProgram.getUniforms();_.uniformsList=g8.seqWithValue(B.seq,_.uniforms)}return _.uniformsList}function fo(_,B){let k=F1.get(_);k.outputColorSpace=B.outputColorSpace,k.batching=B.batching,k.batchingColor=B.batchingColor,k.instancing=B.instancing,k.instancingColor=B.instancingColor,k.instancingMorph=B.instancingMorph,k.skinning=B.skinning,k.morphTargets=B.morphTargets,k.morphNormals=B.morphNormals,k.morphColors=B.morphColors,k.morphTargetsCount=B.morphTargetsCount,k.numClippingPlanes=B.numClippingPlanes,k.numIntersection=B.numClipIntersection,k.vertexAlphas=B.vertexAlphas,k.vertexTangents=B.vertexTangents,k.toneMapping=B.toneMapping}function Jm(_,B,k,I,P){B.isScene!==!0&&(B=Y3),O1.resetTextureUnits();let u1=B.fog,_1=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?B.environment:null,h1=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:K1.workingColorSpace,x1=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,T1=b.get(I.envMap||_1,x1),N1=I.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,c2=!!k.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),S1=!!k.morphAttributes.position,j1=!!k.morphAttributes.normal,I2=!!k.morphAttributes.color,C2=h0;I.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(C2=A.toneMapping);let M2=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,x3=M2!==void 0?M2.length:0,y1=F1.get(I),w3=S.state.lights;if(r2===!0&&(v3===!0||_!==J)){let S2=_===J&&I.id===G;K.setState(I,_,S2)}let o2=!1,Xt=!1;I.version===y1.__version?y1.needsLights&&y1.lightsStateVersion!==w3.state.version||P.isBatchedMesh&&y1.batching===!1||!P.isBatchedMesh&&y1.batching===!0||P.isBatchedMesh&&y1.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&y1.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&y1.instancing===!1||!P.isInstancedMesh&&y1.instancing===!0||P.isSkinnedMesh&&y1.skinning===!1||!P.isSkinnedMesh&&y1.skinning===!0||P.isInstancedMesh&&y1.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&y1.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&y1.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&y1.instancingMorph===!1&&P.morphTexture!==null||y1.envMap!==T1||I.fog===!0&&y1.fog!==u1||y1.numClippingPlanes!==void 0&&(y1.numClippingPlanes!==K.numPlanes||y1.numIntersection!==K.numIntersection)||y1.vertexAlphas!==N1||y1.vertexTangents!==c2||y1.morphTargets!==S1||y1.morphNormals!==j1||y1.morphColors!==I2||y1.morphTargetsCount!==x3||y1.numLightProbeGrids!==uo(S.state.lightProbeGridArray)?o2=!0:(y1.outputColorSpace!==h1||y1.toneMapping!==C2)&&(Xt=!0):(o2=!0,y1.__version=I.version);let M3=y1.currentProgram;(o2===!0||Xt===!0)&&(M3=Xt===!0?Km(I,B,P,h1,C2):L8(I,B,P),V&&I.isNodeMaterial&&V.onUpdateProgram(I,M3,y1));let w7=!1,et=!1,qt=!1,s2=M3.getUniforms(),n3=y1.uniforms;if(l1.useProgram(M3.program)&&(w7=!0,et=!0,qt=!0),I.id!==G&&(G=I.id,et=!0),w7||J!==_){l1.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),s2.setValue(F,"projectionMatrix",_.projectionMatrix),s2.setValue(F,"viewMatrix",_.matrixWorldInverse);let J2=s2.map.cameraPosition;J2!==void 0&&J2.setValue(F,U3.setFromMatrixPosition(_.matrixWorld)),B2.logarithmicDepthBuffer&&s2.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&s2.setValue(F,"isOrthographic",_.isOrthographicCamera===!0),J!==_&&(J=_,et=!0,qt=!0)}if(y1.needsLights&&(w3.state.sunShadowMap.length>0&&s2.setValue(F,"sunShadowMap",w3.state.sunShadowMap,O1),w3.state.directionalShadowMap.length>0&&s2.setValue(F,"directionalShadowMap",w3.state.directionalShadowMap,O1),w3.state.spotShadowMap.length>0&&s2.setValue(F,"spotShadowMap",w3.state.spotShadowMap,O1),w3.state.pointShadowMap.length>0&&s2.setValue(F,"pointShadowMap",w3.state.pointShadowMap,O1)),P.isSkinnedMesh){s2.setOptional(F,P,"bindMatrix"),s2.setOptional(F,P,"bindMatrixInverse");let S2=P.skeleton;S2&&(S2.boneTexture===null&&S2.computeBoneTexture(),s2.setValue(F,"boneTexture",S2.boneTexture,O1))}P.isBatchedMesh&&(s2.setOptional(F,P,"batchingTexture"),s2.setValue(F,"batchingTexture",P._matricesTexture,O1),s2.setOptional(F,P,"batchingIdTexture"),s2.setValue(F,"batchingIdTexture",P._indirectTexture,O1),s2.setOptional(F,P,"batchingColorTexture"),P._colorsTexture!==null&&s2.setValue(F,"batchingColorTexture",P._colorsTexture,O1));let F4=k.morphAttributes;if((F4.position!==void 0||F4.normal!==void 0||F4.color!==void 0)&&T.update(P,k,M3),(et||y1.receiveShadow!==P.receiveShadow)&&(y1.receiveShadow=P.receiveShadow,s2.setValue(F,"receiveShadow",P.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&B.environment!==null&&(n3.envMapIntensity.value=B.environmentIntensity),n3.dfgLUT!==void 0&&(n3.dfgLUT.value=QS()),et){if(s2.setValue(F,"toneMappingExposure",A.toneMappingExposure),y1.needsLights&&jm(n3,qt),u1&&I.fog===!0&&r1.refreshFogUniforms(n3,u1),r1.refreshMaterialUniforms(n3,I,f1,b1,S.state.transmissionRenderTarget[_.id]),y1.needsLights&&y1.numLightProbeGrids>0){let S2=M,J2=0;for(let X4 of S.state.lightProbeGridArray)X4.texture!==null&&(S2.textures[J2]=X4.texture,S2.min[J2]=X4.boundingBox.min,S2.max[J2]=X4.boundingBox.max,S2.resolution[J2]=X4.resolution,S2.intensity[J2]=X4.intensity,J2++);for(let X4 in S2)S2[X4].length=J2;n3.probesSH.value=S2.textures,n3.probesMin.value=S2.min,n3.probesMax.value=S2.max,n3.probesResolution.value=S2.resolution,n3.probesIntensity.value=S2.intensity}g8.upload(F,ho(y1),n3,O1)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(g8.upload(F,ho(y1),n3,O1),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&s2.setValue(F,"center",P.center),s2.setValue(F,"modelViewMatrix",P.modelViewMatrix),s2.setValue(F,"normalMatrix",P.normalMatrix),s2.setValue(F,"modelMatrix",P.matrixWorld),I.uniformsGroups!==void 0){let S2=I.uniformsGroups;for(let J2=0,X4=S2.length;J2<X4;J2++){let go=S2[J2];g1.update(go,M3),g1.bind(go,M3)}}return M3}function jm(_,B){_.ambientLightColor.needsUpdate=B,_.sunLights.needsUpdate=B,_.sunLightShadows.needsUpdate=B,_.directionalLights.needsUpdate=B,_.directionalLightShadows.needsUpdate=B,_.pointLights.needsUpdate=B,_.pointLightShadows.needsUpdate=B,_.spotLights.needsUpdate=B,_.spotLightShadows.needsUpdate=B,_.rectAreaLights.needsUpdate=B,_.hemisphereLights.needsUpdate=B}function Qm(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(_,B,k){let I=F1.get(_);I.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),F1.get(_.texture).__webglTexture=B,F1.get(_.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:k,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,B){let k=F1.get(_);k.__webglFramebuffer=B,k.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(_,B=0,k=0){Q=_,q=B,O=k;let I=null,P=!1,u1=!1;if(_){let h1=F1.get(_);if(h1.__useDefaultFramebuffer!==void 0){l1.bindFramebuffer(F.FRAMEBUFFER,h1.__webglFramebuffer),d1.copy(_.viewport),M1.copy(_.scissor),P1=_.scissorTest,l1.viewport(d1),l1.scissor(M1),l1.setScissorTest(P1),G=-1;return}else if(h1.__webglFramebuffer===void 0)O1.setupRenderTarget(_);else if(h1.__hasExternalTextures)O1.rebindTextures(_,F1.get(_.texture).__webglTexture,F1.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let N1=_.depthTexture;if(h1.__boundDepthTexture!==N1){if(N1!==null&&F1.has(N1)&&(_.width!==N1.image.width||_.height!==N1.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");O1.setupDepthRenderbuffer(_)}}let x1=_.texture;(x1.isData3DTexture||x1.isDataArrayTexture||x1.isCompressedArrayTexture)&&(u1=!0);let T1=F1.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(T1[B])?I=T1[B][k]:I=T1[B],P=!0):_.samples>0&&O1.useMultisampledRTT(_)===!1?I=F1.get(_).__webglMultisampledFramebuffer:Array.isArray(T1)?I=T1[k]:I=T1,d1.copy(_.viewport),M1.copy(_.scissor),P1=_.scissorTest}else d1.copy(t1).multiplyScalar(f1).round(),M1.copy(L1).multiplyScalar(f1).round(),P1=e2;if(k!==0&&(I=R),l1.bindFramebuffer(F.FRAMEBUFFER,I)&&l1.drawBuffers(_,I),l1.viewport(d1),l1.scissor(M1),l1.setScissorTest(P1),P){let h1=F1.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,h1.__webglTexture,k)}else if(u1){let h1=B;for(let x1=0;x1<_.textures.length;x1++){let T1=F1.get(_.textures[x1]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+x1,T1.__webglTexture,k,h1)}}else if(_!==null&&k!==0){let h1=F1.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,h1.__webglTexture,k)}G=-1};function po(_){let B=F1.get(_);return(B.__readFormat!==_.format||B.__readType!==_.type)&&(B.__readFormat=_.format,B.__readType=_.type,B.__formatReadable=B2.textureFormatReadable(_.format),B.__typeReadable=B2.textureTypeReadable(_.type)),B}this.readRenderTargetPixels=function(_,B,k,I,P,u1,_1,h1=0){if(!(_&&_.isWebGLRenderTarget)){D1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let x1=F1.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_1!==void 0&&(x1=x1[_1]),Array.isArray(x1)&&(x1=x1[0]),x1){let T1=l1.getBoundFramebuffer(F.READ_FRAMEBUFFER);l1.bindFramebuffer(F.READ_FRAMEBUFFER,x1);try{let N1=_.textures[h1],c2=N1.format,S1=N1.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+h1);let j1=po(N1);if(j1.__formatReadable===!1){D1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(j1.__typeReadable===!1){D1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=_.width-I&&k>=0&&k<=_.height-P&&F.readPixels(B,k,I,P,a1.convert(c2),a1.convert(S1),u1)}finally{l1.bindFramebuffer(F.READ_FRAMEBUFFER,T1)}}},this.readRenderTargetPixelsAsync=async function(_,B,k,I,P,u1,_1,h1=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let x1=F1.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_1!==void 0&&(x1=x1[_1]),Array.isArray(x1)&&(x1=x1[0]),x1)if(B>=0&&B<=_.width-I&&k>=0&&k<=_.height-P){let T1=l1.getBoundFramebuffer(F.READ_FRAMEBUFFER);l1.bindFramebuffer(F.READ_FRAMEBUFFER,x1);let N1=_.textures[h1],c2=N1.format,S1=N1.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+h1);let j1=po(N1);if(j1.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(j1.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let I2=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,I2),F.bufferData(F.PIXEL_PACK_BUFFER,u1.byteLength,F.STREAM_READ),F.readPixels(B,k,I,P,a1.convert(c2),a1.convert(S1),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),l1.bindFramebuffer(F.READ_FRAMEBUFFER,T1);let C2=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Xg(F,C2,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,I2),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,u1),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(I2),F.deleteSync(C2),u1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,B=null,k=0){let I=Math.pow(2,-k),P=Math.floor(_.image.width*I),u1=Math.floor(_.image.height*I),_1=B!==null?B.x:0,h1=B!==null?B.y:0;O1.setTexture2D(_,0),l1.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,k,0,0,_1,h1,P,u1),l1.unbindTexture()},this.copyTextureToTexture=function(_,B,k=null,I=null,P=0,u1=0){let _1,h1,x1,T1,N1,c2,S1,j1,I2,C2=_.isCompressedTexture?_.mipmaps[u1]:_.image;if(k!==null)_1=k.max.x-k.min.x,h1=k.max.y-k.min.y,x1=k.isBox3?k.max.z-k.min.z:1,T1=k.min.x,N1=k.min.y,c2=k.isBox3?k.min.z:0;else{let s2=Math.pow(2,-P);_1=Math.floor(_.width*s2),h1=Math.floor(_.height*s2),_.isDataArrayTexture?x1=C2.depth:_.isData3DTexture?x1=Math.floor(C2.depth*s2):x1=1,T1=0,N1=0,c2=0}I!==null?(S1=I.x,j1=I.y,I2=I.z):(S1=0,j1=0,I2=0);let M2=a1.convert(B.format),x3=a1.convert(B.type),y1;B.isData3DTexture?(O1.setTexture3D(B,0),y1=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(O1.setTexture2DArray(B,0),y1=F.TEXTURE_2D_ARRAY):(O1.setTexture2D(B,0),y1=F.TEXTURE_2D),l1.activeTexture(F.TEXTURE0),l1.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),l1.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),l1.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let w3=l1.getParameter(F.UNPACK_ROW_LENGTH),o2=l1.getParameter(F.UNPACK_IMAGE_HEIGHT),Xt=l1.getParameter(F.UNPACK_SKIP_PIXELS),M3=l1.getParameter(F.UNPACK_SKIP_ROWS),w7=l1.getParameter(F.UNPACK_SKIP_IMAGES);l1.pixelStorei(F.UNPACK_ROW_LENGTH,C2.width),l1.pixelStorei(F.UNPACK_IMAGE_HEIGHT,C2.height),l1.pixelStorei(F.UNPACK_SKIP_PIXELS,T1),l1.pixelStorei(F.UNPACK_SKIP_ROWS,N1),l1.pixelStorei(F.UNPACK_SKIP_IMAGES,c2);let et=_.isDataArrayTexture||_.isData3DTexture,qt=B.isDataArrayTexture||B.isData3DTexture;if(_.isDepthTexture){let s2=F1.get(_),n3=F1.get(B),F4=F1.get(s2.__renderTarget),S2=F1.get(n3.__renderTarget);l1.bindFramebuffer(F.READ_FRAMEBUFFER,F4.__webglFramebuffer),l1.bindFramebuffer(F.DRAW_FRAMEBUFFER,S2.__webglFramebuffer);for(let J2=0;J2<x1;J2++)et&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F1.get(_).__webglTexture,P,c2+J2),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F1.get(B).__webglTexture,u1,I2+J2)),F.blitFramebuffer(T1,N1,T1+_1,N1+h1,S1,j1,S1+_1,j1+h1,F.DEPTH_BUFFER_BIT,F.NEAREST);l1.bindFramebuffer(F.READ_FRAMEBUFFER,null),l1.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(P!==0||_.isRenderTargetTexture||F1.has(_)){let s2=F1.get(_),n3=F1.get(B);l1.bindFramebuffer(F.READ_FRAMEBUFFER,H),l1.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let F4=0;F4<x1;F4++)et?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,s2.__webglTexture,P,c2+F4):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,s2.__webglTexture,P),qt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n3.__webglTexture,u1,I2+F4):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n3.__webglTexture,u1),P!==0?F.blitFramebuffer(T1,N1,T1+_1,N1+h1,S1,j1,S1+_1,j1+h1,F.COLOR_BUFFER_BIT,F.NEAREST):qt?F.copyTexSubImage3D(y1,u1,S1,j1,I2+F4,T1,N1,_1,h1):F.copyTexSubImage2D(y1,u1,S1,j1,T1,N1,_1,h1);l1.bindFramebuffer(F.READ_FRAMEBUFFER,null),l1.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else qt?_.isDataTexture||_.isData3DTexture?F.texSubImage3D(y1,u1,S1,j1,I2,_1,h1,x1,M2,x3,C2.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(y1,u1,S1,j1,I2,C2.width,C2.height,x1,M2,C2.data):F.texSubImage3D(y1,u1,S1,j1,I2,_1,h1,x1,M2,x3,C2):_.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,u1,S1,j1,_1,h1,M2,x3,C2.data):_.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,u1,S1,j1,C2.width,C2.height,M2,C2.data):F.texSubImage2D(F.TEXTURE_2D,u1,S1,j1,_1,h1,M2,x3,C2);l1.pixelStorei(F.UNPACK_ROW_LENGTH,w3),l1.pixelStorei(F.UNPACK_IMAGE_HEIGHT,o2),l1.pixelStorei(F.UNPACK_SKIP_PIXELS,Xt),l1.pixelStorei(F.UNPACK_SKIP_ROWS,M3),l1.pixelStorei(F.UNPACK_SKIP_IMAGES,w7),u1===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(y1),l1.unbindTexture()},this.initRenderTarget=function(_){F1.get(_).__webglFramebuffer===void 0&&O1.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?O1.setTextureCube(_,0):_.isData3DTexture?O1.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?O1.setTexture2DArray(_,0):O1.setTexture2D(_,0),l1.unbindTexture()},this.resetState=function(){q=0,O=0,Q=null,l1.reset(),p1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return w4}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=K1._getDrawingBufferColorSpace(t),e.unpackColorSpace=K1._getUnpackColorSpace()}}});function wl(c,t){if(t===el)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),c;if(t===p8||t===m7){let e=c.getIndex();if(e===null){let a=[],r=c.getAttribute("position");if(r!==void 0){for(let s=0;s<r.count;s++)a.push(s);c.setIndex(a),e=c.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),c}let n=e.count-2,i=[];if(t===p8)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),c.setIndex(i),c.clearGroups(),c}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),c}var $S,IT,Tm=Zt(()=>{C7();$S=new Float64Array(1),IT=new Int32Array($S.buffer)});function Em(c){let t=new Map,e=new Map,n=c.clone();return Bm(c,n,function(i,a){t.set(a,i),e.set(i,a)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let a=i,r=t.get(i),s=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=s.map(function(l){return e.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Bm(c,t,e){e(c,t);for(let n=0;n<c.children.length;n++)Bm(c.children[n],t.children[n],e)}var Fm=Zt(()=>{});function tw(){let c={};return{get:function(t){return c[t]},add:function(t,e){c[t]=e},remove:function(t){delete c[t]},removeAll:function(){c={}}}}function U2(c,t,e){let n=c.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}function nw(c){return c.DefaultMaterial===void 0&&(c.DefaultMaterial=new s0({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:u0})),c.DefaultMaterial}function I6(c,t,e){for(let n in e.extensions)c[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function v0(c,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(c.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function iw(c,t,e){let n=!1,i=!1,a=!1;for(let o=0,u=t.length;o<u;o++){let d=t[o];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(c);let r=[],s=[],l=[];for(let o=0,u=t.length;o<u;o++){let d=t[o];if(n){let h=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):c.attributes.position;r.push(h)}if(i){let h=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):c.attributes.normal;s.push(h)}if(a){let h=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):c.attributes.color;l.push(h)}}return Promise.all([Promise.all(r),Promise.all(s),Promise.all(l)]).then(function(o){let u=o[0],d=o[1],h=o[2];return n&&(c.morphAttributes.position=u),i&&(c.morphAttributes.normal=d),a&&(c.morphAttributes.color=h),c.morphTargetsRelative=!0,c})}function aw(c,t){if(c.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)c.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(c.morphTargetInfluences.length===e.length){c.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)c.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rw(c){let t,e=c.extensions&&c.extensions[J1.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Tl(e.attributes):t=c.indices+":"+Tl(c.attributes)+":"+c.mode,c.targets!==void 0)for(let n=0,i=c.targets.length;n<i;n++)t+=":"+Tl(c.targets[n]);return t}function Tl(c){let t="",e=Object.keys(c).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+c[e[n]]+";";return t}function to(c){switch(c){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sw(c){return c.search(/\.jpe?g($|\?)/i)>0||c.search(/^data\:image\/jpeg/)===0?"image/jpeg":c.search(/\.webp($|\?)/i)>0||c.search(/^data\:image\/webp/)===0?"image/webp":c.search(/\.ktx2($|\?)/i)>0||c.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function ow(c,t,e){let n=t.attributes,i=new y3;if(n.POSITION!==void 0){let s=e.json.accessors[n.POSITION],l=s.min,o=s.max;if(l!==void 0&&o!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(o[0],o[1],o[2])),s.normalized){let u=to(M8[s.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=t.targets;if(a!==void 0){let s=new N,l=new N;for(let o=0,u=a.length;o<u;o++){let d=a[o];if(d.POSITION!==void 0){let h=e.json.accessors[d.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){let L=to(M8[h.componentType]);l.multiplyScalar(L)}s.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(s)}c.boundingBox=i;let r=new W3;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,c.boundingSphere=r}function Um(c,t,e){let n=t.attributes,i=[];function a(r,s){return e.getDependency("accessor",r).then(function(l){c.setAttribute(s,l)})}for(let r in n){let s=$l[r]||r.toLowerCase();s in c.attributes||i.push(a(n[r],s))}if(t.indices!==void 0&&!c.index){let r=e.getDependency("accessor",t.indices).then(function(s){c.setIndex(s)});i.push(r)}return K1.workingColorSpace!==F3&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${K1.workingColorSpace}" not supported.`),v0(c,t),ow(c,t,e),Promise.all(i).then(function(){return t.targets!==void 0?iw(c,t.targets,e):c})}var ra,J1,El,Bl,Fl,Rl,Dl,Nl,Ul,Il,Pl,Ol,Hl,Vl,Gl,kl,Wl,Xl,ql,sa,Zl,Im,_7,Rm,Yl,Kl,Jl,jl,la,ew,Ql,E4,M8,Dm,Nm,bl,$l,kt,cw,Al,lw,eo,Pm=Zt(()=>{C7();Tm();Fm();ra=class extends o0{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Rl(e)}),this.register(function(e){return new Dl(e)}),this.register(function(e){return new Nl(e)}),this.register(function(e){return new Wl(e)}),this.register(function(e){return new Xl(e)}),this.register(function(e){return new ql(e)}),this.register(function(e){return new Il(e)}),this.register(function(e){return new Pl(e)}),this.register(function(e){return new Ol(e)}),this.register(function(e){return new Hl(e)}),this.register(function(e){return new Fl(e)}),this.register(function(e){return new Vl(e)}),this.register(function(e){return new Ul(e)}),this.register(function(e){return new kl(e)}),this.register(function(e){return new Gl(e)}),this.register(function(e){return new El(e)}),this.register(function(e){return new sa(e,J1.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new sa(e,J1.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Zl(e)})}load(t,e,n,i){let a=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let o=Q0.extractUrlBase(t);r=Q0.resolveURL(o,this.path)}else r=Q0.extractUrlBase(t);this.manager.itemStart(t);let s=function(o){i?i(o):console.error(o),a.manager.itemError(t),a.manager.itemEnd(t)},l=new s8(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(o){try{a.parse(o,r,function(u){e(u),a.manager.itemEnd(t)},s)}catch(u){s(u)}},n,s)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let a,r={},s={},l=new TextDecoder;if(typeof t=="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Im){try{r[J1.KHR_BINARY_GLTF]=new Yl(t)}catch(d){i&&i(d);return}a=JSON.parse(r[J1.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new eo(a,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](o);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[d.name]=d,r[d.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let d=a.extensionsUsed[u],h=a.extensionsRequired||[];switch(d){case J1.KHR_MATERIALS_UNLIT:r[d]=new Bl;break;case J1.KHR_DRACO_MESH_COMPRESSION:r[d]=new Kl(a,this.dracoLoader);break;case J1.KHR_TEXTURE_TRANSFORM:r[d]=new Jl;break;case J1.KHR_MESH_QUANTIZATION:r[d]=new jl;break;default:h.indexOf(d)>=0&&s[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}o.setExtensions(r),o.setPlugins(s),o.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,a){n.parse(t,e,i,a)})}};J1={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},El=class{constructor(t){this.parser=t,this.name=J1.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let a=e[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let a=e.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],o,u=new E1(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],F3);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":o=new F6(u),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new B6(u),o.distance=d;break;case"spot":o=new c7(u),o.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,o.angle=l.spot.outerConeAngle,o.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return o.position.set(0,0,0),v0(o,l),l.intensity!==void 0&&(o.intensity=l.intensity),o.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(o),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,a=n.json.nodes[t],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(l){return n._getNodeRef(e.cache,s,l)})}},Bl=class{constructor(){this.name=J1.KHR_MATERIALS_UNLIT}getMaterialType(){return a0}extendParams(t,e,n){let i=[];t.color=new E1(1,1,1),t.opacity=1;let a=e.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let r=a.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],F3),t.opacity=r[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",a.baseColorTexture,$2))}return Promise.all(i)}},Fl=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Rl=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new G1(a,a)}return Promise.all(i)}},Dl=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Nl=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_DISPERSION}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ul=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Il=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_SHEEN}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new E1(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],F3)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,$2)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Pl=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Ol=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_VOLUME}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return e.attenuationColor=new E1().setRGB(a[0],a[1],a[2],F3),Promise.all(i)}},Hl=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_IOR}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Vl=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_SPECULAR}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return e.specularColor=new E1().setRGB(a[0],a[1],a[2],F3),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,$2)),Promise.all(i)}},Gl=class{constructor(t){this.parser=t,this.name=J1.EXT_MATERIALS_BUMP}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},kl=class{constructor(t){this.parser=t,this.name=J1.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return U2(this.parser,t,this.name)!==null?D3:null}extendMaterialParams(t,e){let n=U2(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Wl=class{constructor(t){this.parser=t,this.name=J1.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let a=i.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,a.source,r)}},Xl=class{constructor(t){this.parser=t,this.name=J1.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,a=i.textures[t];if(!a.extensions||!a.extensions[e])return null;let r=a.extensions[e],s=i.images[r.source],l=n.textureLoader;if(s.uri){let o=n.options.manager.getHandler(s.uri);o!==null&&(l=o)}return n.loadTextureImage(t,r.source,l)}},ql=class{constructor(t){this.parser=t,this.name=J1.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,a=i.textures[t];if(!a.extensions||!a.extensions[e])return null;let r=a.extensions[e],s=i.images[r.source],l=n.textureLoader;if(s.uri){let o=n.options.manager.getHandler(s.uri);o!==null&&(l=o)}return n.loadTextureImage(t,r.source,l)}},sa=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){let l=i.byteOffset||0,o=i.byteLength||0,u=i.count,d=i.byteStride,h=new Uint8Array(s,l,o);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(u,d,h,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(u*d);return r.decodeGltfBuffer(new Uint8Array(f),u,d,h,i.mode,i.filter),f})})}else return null}},Zl=class{constructor(t){this.name=J1.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let o of i.primitives)if(o.mode!==E4.TRIANGLES&&o.mode!==E4.TRIANGLE_STRIP&&o.mode!==E4.TRIANGLE_FAN&&o.mode!==void 0)return null;let r=n.extensions[this.name].attributes,s=[],l={};for(let o in r)s.push(this.parser.getDependency("accessor",r[o]).then(u=>(l[o]=u,l[o])));return s.length<1?null:(s.push(this.parser.createNodeMesh(t)),Promise.all(s).then(o=>{let u=o.pop(),d=u.isGroup?u.children:[u],h=o[0].count,f=[];for(let m of d){let L=new W1,v=new N,p=new _3,x=new N(1,1,1),z=new b6(m.geometry,m.material,h);for(let w=0;w<h;w++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,w),l.SCALE&&x.fromBufferAttribute(l.SCALE,w),z.setMatrixAt(w,L.compose(v,p,x));let M=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];z.instanceColor=new X0(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let g=z.geometry;M=new X3,M.name=g.name;for(let y in g.attributes)M.setAttribute(y,g.attributes[y]);for(let y in g.morphAttributes)M.morphAttributes[y]=g.morphAttributes[y];g.index!==null&&M.setIndex(g.index),M.morphTargetsRelative=g.morphTargetsRelative;for(let y of g.groups)M.addGroup(y.start,y.count,y.materialIndex);g.boundingBox!==null&&(M.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(M.boundingSphere=g.boundingSphere.clone()),M.drawRange.start=g.drawRange.start,M.drawRange.count=g.drawRange.count,M.userData=Object.assign({},g.userData),z.geometry=M}let S=l[w];M.setAttribute(w,new X0(S.array,S.itemSize,S.normalized))}D2.prototype.copy.call(z,m),this.parser.assignFinalMaterial(z),f.push(z)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Im="glTF",_7=12,Rm={JSON:1313821514,BIN:5130562},Yl=class{constructor(t){this.name=J1.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,_7),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Im)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-_7,a=new DataView(t,_7),r=0;for(;r<i;){let s=a.getUint32(r,!0);r+=4;let l=a.getUint32(r,!0);if(r+=4,l===Rm.JSON){let o=new Uint8Array(t,_7+r,s);this.content=n.decode(o)}else if(l===Rm.BIN){let o=_7+r;this.body=t.slice(o,o+s)}r+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kl=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=J1.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,a=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,s={},l={},o={};for(let u in r){let d=$l[u]||u.toLowerCase();s[d]=r[u]}for(let u in t.attributes){let d=$l[u]||u.toLowerCase();if(r[u]!==void 0){let h=n.accessors[t.attributes[u]],f=M8[h.componentType];o[d]=f.name,l[d]=h.normalized===!0}}return e.getDependency("bufferView",a).then(function(u){return new Promise(function(d,h){i.decodeDracoFile(u,function(f){for(let m in f.attributes){let L=f.attributes[m],v=l[m];v!==void 0&&(L.normalized=v)}d(f)},s,o,F3,h)})})}},Jl=class{constructor(){this.name=J1.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},jl=class{constructor(){this.name=J1.KHR_MESH_QUANTIZATION}},la=class extends l0{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=t*i*3+i;for(let r=0;r!==i;r++)e[r]=n[a+r];return e}interpolate_(t,e,n,i){let a=this.resultBuffer,r=this.sampleValues,s=this.valueSize,l=s*2,o=s*3,u=i-e,d=(n-e)/u,h=d*d,f=h*d,m=t*o,L=m-o,v=-2*f+3*h,p=f-h,x=1-v,z=p-h+d;for(let M=0;M!==s;M++){let w=r[L+M+s],S=r[L+M+l]*u,g=r[m+M+s],y=r[m+M]*u;a[M]=x*w+z*S+v*g+p*y}return a}},ew=new _3,Ql=class extends la{interpolate_(t,e,n,i){let a=super.interpolate_(t,e,n,i);return ew.fromArray(a).normalize().toArray(a),a}},E4={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},M8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dm={9728:y2,9729:t3,9984:d8,9985:hi,9986:o7,9987:d0},Nm={33071:S4,33648:Ze,10497:It},bl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$l={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},kt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cw={CUBICSPLINE:void 0,LINEAR:_6,STEP:C6},Al={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};lw=new W1,eo=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new tw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let s=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(s)===!0;let l=s.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,a=s.indexOf("Firefox")>-1,r=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||a&&r<98?(this.textureLoader=new $5(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new n7(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new s8(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let s={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return I6(a,s,i),v0(s,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(s)})).then(function(){for(let l of s.scenes)l.updateMatrixWorld();t(s)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=e.length;i<a;i++){let r=e[i].joints;for(let s=0,l=r.length;s<l;s++)t[r[s]].isBone=!0}for(let i=0,a=t.length;i<a;i++){let r=t[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),a=(r,s)=>{let l=this.associations.get(r);l!=null&&this.associations.set(s,l);for(let[o,u]of r.children.entries())a(u,s.children[o])};return a(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let a=t(e[i]);a&&n.push(a)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(e)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(a,r){return n.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[J1.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(a,r){n.load(Q0.resolveURL(e.uri,i.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,a=e.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let r=bl[i.type],s=M8[i.componentType],l=i.normalized===!0,o=new s(i.count*r);return Promise.resolve(new g3(o,r,l))}let a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(r){let s=r[0],l=bl[i.type],o=M8[i.componentType],u=o.BYTES_PER_ELEMENT,d=u*l,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,L,v;if(f&&f!==d){let p=Math.floor(h/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,z=e.cache.get(x);z||(L=new o(s,p*f,i.count*f/u),z=new e8(L,f/u),e.cache.add(x,z)),v=new c8(z,l,h%f/u,m)}else s===null?L=new o(i.count*l):L=new o(s,h,i.count*l),v=new g3(L,l,m);if(i.sparse!==void 0){let p=bl.SCALAR,x=M8[i.sparse.indices.componentType],z=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new x(r[1],z,i.sparse.count*p),S=new o(r[2],M,i.sparse.count*l);s!==null&&(v=new g3(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let g=0,y=w.length;g<y;g++){let E=w[g];if(v.setX(E,S[g*l]),l>=2&&v.setY(E,S[g*l+1]),l>=3&&v.setZ(E,S[g*l+2]),l>=4&&v.setW(E,S[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=m}return v})}loadTexture(t){let e=this.json,n=this.options,a=e.textures[t].source,r=e.images[a],s=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(s=l)}return this.loadTextureImage(t,a,s)}loadTextureImage(t,e,n){let i=this,a=this.json,r=a.textures[t],s=a.images[e],l=(s.uri||s.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let o=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=r.name||s.name||"",u.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(u.name=s.uri);let h=(a.samplers||{})[r.sampler]||{};return u.magFilter=Dm[h.magFilter]||t3,u.minFilter=Dm[h.minFilter]||d0,u.wrapS=Nm[h.wrapS]||It,u.wrapT=Nm[h.wrapT]||It,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==y2&&u.minFilter!==t3,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[l]=o,o}loadImageSource(t,e){let n=this,i=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());let r=i.images[t],s=self.URL||self.webkitURL,l=r.uri||"",o=!1,u;if(e.isKTX2Loader===!0&&r.bufferView!==void 0)u=n.getDependency("bufferView",r.bufferView).then(function(h){return new Promise(function(f,m){e.parse(h,f,m)})});else{if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(h){o=!0;let f=new Blob([h],{type:r.mimeType});return l=s.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,m){let L=f;e.isImageBitmapLoader===!0&&(L=function(v){let p=new s3(v);p.needsUpdate=!0,f(p)}),e.load(Q0.resolveURL(h,a.path),L,void 0,m)})})}let d=u.then(function(h){return o===!0&&s.revokeObjectURL(l),v0(h,r),h.userData.mimeType=r.mimeType||sw(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[t]=d,d}assignTexture(t,e,n,i){let a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[J1.KHR_TEXTURE_TRANSFORM]){let s=n.extensions!==void 0?n.extensions[J1.KHR_TEXTURE_TRANSFORM]:void 0;if(s){let l=a.associations.get(r);r=a.extensions[J1.KHR_TEXTURE_TRANSFORM].extendTexture(r,s),a.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),t[e]=r,r})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,a=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){let s="PointsMaterial:"+n.uuid,l=this.cache.get(s);l||(l=new r8,R3.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(s,l)),n=l}else if(t.isLine){let s="LineBasicMaterial:"+n.uuid,l=this.cache.get(s);l||(l=new a8,R3.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(s,l)),n=l}if(i||a||r){let s="ClonedMaterial:"+n.uuid+":";i&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),r&&(s+="flat-shading:");let l=this.cache.get(s);l||(l=n.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(s,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return s0}loadMaterial(t){let e=this,n=this.json,i=this.extensions,a=n.materials[t],r,s={},l=a.extensions||{},o=[];if(l[J1.KHR_MATERIALS_UNLIT]){let d=i[J1.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),o.push(d.extendParams(s,a,e))}else{let d=a.pbrMetallicRoughness||{};if(s.color=new E1(1,1,1),s.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;s.color.setRGB(h[0],h[1],h[2],F3),s.opacity=h[3]}d.baseColorTexture!==void 0&&o.push(e.assignTexture(s,"map",d.baseColorTexture,$2)),s.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,s.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(o.push(e.assignTexture(s,"metalnessMap",d.metallicRoughnessTexture)),o.push(e.assignTexture(s,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(t)}),o.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(t,s)})))}a.doubleSided===!0&&(s.side=A4);let u=a.alphaMode||Al.OPAQUE;if(u===Al.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===Al.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==a0&&(o.push(e.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new G1(1,1),a.normalTexture.scale!==void 0)){let d=a.normalTexture.scale;s.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&r!==a0&&(o.push(e.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==a0){let d=a.emissiveFactor;s.emissive=new E1().setRGB(d[0],d[1],d[2],F3)}return a.emissiveTexture!==void 0&&r!==a0&&o.push(e.assignTexture(s,"emissiveMap",a.emissiveTexture,$2)),Promise.all(o).then(function(){let d=new r(s);return a.name&&(d.name=a.name),v0(d,a),e.associations.set(d,{materials:t}),a.extensions&&I6(i,d,a),d})}createUniqueName(t){let e=x2.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function a(s){return n[J1.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,e).then(function(l){return Um(l,s,e)})}let r=[];for(let s=0,l=t.length;s<l;s++){let o=t[s],u=rw(o),d=i[u];if(d)r.push(d.promise);else{let h;o.extensions&&o.extensions[J1.KHR_DRACO_MESH_COMPRESSION]?h=a(o):h=Um(new X3,o,e),o.mode===E4.TRIANGLE_STRIP?h=h.then(f=>wl(f,m7)):o.mode===E4.TRIANGLE_FAN&&(h=h.then(f=>wl(f,p8))),i[u]={primitive:o,promise:h},r.push(h)}}return Promise.all(r)}loadMesh(t){let e=this,n=this.json,i=this.extensions,a=n.meshes[t],r=a.primitives,s=[];for(let l=0,o=r.length;l<o;l++){let u=r[l].material===void 0?nw(this.cache):this.getDependency("material",r[l].material);s.push(u)}return s.push(e.loadGeometries(r)),Promise.all(s).then(async function(l){let o=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,m=u.length;f<m;f++){let L=u[f],v=r[f],p,x=o[f];if(v.mode===E4.TRIANGLES||v.mode===E4.TRIANGLE_STRIP||v.mode===E4.TRIANGLE_FAN||v.mode===void 0){let z=a.isSkinnedMesh===!0,M=L.hasAttribute("skinIndex")&&L.hasAttribute("skinWeight");z&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=z&&M?new V5(L,x):new N2(L,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(v.mode===E4.LINES)p=new k5(L,x);else if(v.mode===E4.LINE_STRIP)p=new A6(L,x);else if(v.mode===E4.LINE_LOOP)p=new W5(L,x);else if(v.mode===E4.POINTS)p=new X5(L,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(p.geometry.morphAttributes).length>0&&aw(p,a),p.name=e.createUniqueName(a.name||"mesh_"+t),v0(p,a),v.extensions&&I6(i,p,v),e.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return a.extensions&&I6(i,d[0],a),d[0];let h=new s4;a.extensions&&I6(i,h,a),e.associations.set(h,{meshes:t});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new p3(Qi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new j0(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),v0(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,a=e.joints.length;i<a;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let a=i.pop(),r=i,s=[],l=[];for(let o=0,u=r.length;o<u;o++){let d=r[o];if(d){s.push(d);let h=new W1;a!==null&&h.fromArray(a.array,o*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[o])}return new G5(s,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],a=i.name?i.name:"animation_"+t,r=[],s=[],l=[],o=[],u=[];for(let d=0,h=i.channels.length;d<h;d++){let f=i.channels[d],m=i.samplers[f.sampler],L=f.target,v=L.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;L.node!==void 0&&(r.push(this.getDependency("node",v)),s.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),o.push(m),u.push(L))}return Promise.all([Promise.all(r),Promise.all(s),Promise.all(l),Promise.all(o),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],m=d[2],L=d[3],v=d[4],p=[];for(let z=0,M=h.length;z<M;z++){let w=h[z],S=f[z],g=m[z],y=L[z],E=v[z];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,S,g,y,E);if(A)for(let D=0;D<A.length;D++)p.push(A[D])}let x=new T6(a,void 0,p);return v0(x,i),x})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){let r=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&r.traverse(function(s){if(s.isMesh)for(let l=0,o=i.weights.length;l<o;l++)s.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],a=n._loadNodeShallow(t),r=[],s=i.children||[];for(let o=0,u=s.length;o<u;o++)r.push(n.getDependency("node",s[o]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(r),l]).then(function(o){let u=o[0],d=o[1],h=o[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,lw)});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,m=d[0];u.pivot=new N().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=e.nodes[t],r=a.name?i.createUniqueName(a.name):"",s=[],l=i._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(t)});return l&&s.push(l),a.camera!==void 0&&s.push(i.getDependency("camera",a.camera).then(function(o){return i._getNodeRef(i.cameraCache,a.camera,o)})),i._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(t)}).forEach(function(o){s.push(o)}),this.nodeCache[t]=Promise.all(s).then(function(o){let u;if(a.isBone===!0?u=new n8:o.length>1?u=new s4:o.length===1?u=o[0]:u=new D2,u!==o[0])for(let d=0,h=o.length;d<h;d++)u.add(o[d]);if(a.name&&(u.userData.name=a.name,u.name=r),v0(u,a),a.extensions&&I6(n,u,a),a.matrix!==void 0){let d=new W1;d.fromArray(a.matrix),u.applyMatrix4(d)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,a=new s4;n.name&&(a.name=i.createUniqueName(n.name)),v0(a,n),n.extensions&&I6(e,a,n);let r=n.nodes||[],s=[];for(let l=0,o=r.length;l<o;l++)s.push(i.getDependency("node",r[l]));return Promise.all(s).then(function(l){for(let u=0,d=l.length;u<d;u++){let h=l[u];h.parent!==null?a.add(Em(h)):a.add(h)}let o=u=>{let d=new Map;for(let[h,f]of i.associations)(h instanceof R3||h instanceof s3)&&d.set(h,f);return u.traverse(h=>{let f=i.associations.get(h);f!=null&&d.set(h,f)}),d};return i.associations=o(a),a})}_createAnimationTracks(t,e,n,i,a){let r=[],s=t.name?t.name:t.uuid,l=[];function o(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}kt[a.path]===kt.weights?(o(t),t.isGroup&&t.children.forEach(o)):l.push(s);let u;switch(kt[a.path]){case kt.weights:u=Y0;break;case kt.rotation:u=K0;break;case kt.translation:case kt.scale:u=Ht;break;default:n.itemSize===1?u=Y0:u=Ht;break}let d=i.interpolation!==void 0?cw[i.interpolation]:_6,h=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let L=new u(l[f]+"."+kt[a.path],e.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(L),r.push(L)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=to(e.constructor),i=new Float32Array(e.length);for(let a=0,r=e.length;a<r;a++)i[a]=e[a]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof K0?Ql:la;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function z8(c){return new J5({color:0,emissive:16777215,emissiveIntensity:c})}var oa,Om=Zt(()=>{C7();oa=class extends S6{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ot;t.deleteAttribute("uv");let e=new s0({side:m3}),n=new s0,i=new B6(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let a=new N2(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new b6(t,n,6),s=new D2;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),r.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),r.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),r.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),r.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),r.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),r.setMatrixAt(5,s.matrix),this.add(r);let l=new N2(t,z8(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let o=new N2(t,z8(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);let u=new N2(t,z8(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new N2(t,z8(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new N2(t,z8(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new N2(t,z8(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});var Gm={};iv(Gm,{default:()=>Vm});function Hm(c){let t=new Set,e=new Set,n=new Set;c.traverse(i=>{if(i.isMesh){t.add(i.geometry);for(let a of[i.material].flat())e.add(a)}});for(let i of e){for(let a of Object.values(i))a?.isTexture&&n.add(a);i.dispose()}for(let i of n)i.dispose();for(let i of t)i.dispose()}function Vm({modelUrl:c,animation:t,revealed:e}){let n=(0,W4.useRef)(null),i=(0,W4.useRef)(null),a=(0,W4.useRef)(t),r=(0,W4.useRef)(e),[s,l]=(0,W4.useState)(null);return(0,W4.useEffect)(()=>{a.current=t,i.current?.(t)},[t]),(0,W4.useEffect)(()=>{r.current=e},[e]),(0,W4.useEffect)(()=>{let o=n.current,u;try{u=new na({alpha:!0,antialias:!0})}catch{return}let d=new S6,h=new j0(-1,1,1,-1,.1,100);h.position.set(.26,.1,8),h.lookAt(0,0,0),u.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),u.toneMapping=r7,u.toneMappingExposure=1.18,o.appendChild(u.domElement);let f=new oa,m=new m8(u),L=m.fromScene(f,.05);d.environment=L.texture,f.dispose(),m.dispose(),d.add(new t7(15004671,3625350,1.45));let v=new F6(16777215,3);v.position.set(-3,5,6),d.add(v);let p=new s4;d.add(p);let x=window.matchMedia("(prefers-reduced-motion: reduce)"),z=!1,M,w,S,g=0,y=!0,E=2,A=1.5,D=1;function V(){let q=Math.max(E,A/D);h.left=-q*D,h.right=q*D,h.top=q,h.bottom=-q,h.updateProjectionMatrix()}function R(){let{clientWidth:q,clientHeight:O}=o;!q||!O||(D=q/O,V(),u.setSize(q,O,!1),y=!0)}let H=new ResizeObserver(R);H.observe(o),R();function W(){u.setAnimationLoop(null),l(null)}return u.domElement.addEventListener("webglcontextlost",W),new ra().load(c,q=>{if(z){Hm(q.scene);return}M=q.scene;let O=new y3().setFromObject(M),Q=O.getSize(new N),G=O.getCenter(new N),J=M.getObjectByName("Head"),d1=J?new y3().setFromObject(J):O,M1=d1.getCenter(new N),P1=d1.getSize(new N),Z=[];for(let H1=J;H1&&H1!==M;H1=H1.parent)Z.push(...H1.parent.children.filter(t1=>t1!==H1));p.add(M);let i1=r.current?1:0,z1=new N;function b1(){let H1=i1*i1*(3-2*i1);z1.lerpVectors(M1,G,H1),p.position.copy(z1).negate(),E=P1.y*1.27+(Q.y*.62-P1.y*1.27)*H1,A=P1.x*.62+(Q.x*.72-P1.x*.62)*H1;for(let t1 of Z)t1.visible=H1>.18;V()}b1(),R(),w=new i7(M);let f1=new Map(q.animations.map(H1=>[H1.name,H1]));function B1(H1){let t1=f1.get(x.matches?"Idle":H1)||f1.get("Idle");if(!t1)return;let L1=w.clipAction(t1);L1!==S&&(S&&S.fadeOut(.18),L1.reset().setEffectiveWeight(1).setEffectiveTimeScale(1),t1.name==="Hello"&&(L1.setLoop(Ki,1),L1.clampWhenFinished=!0),L1.play(),S&&L1.fadeIn(.18),S=L1,y=!0)}w.addEventListener("finished",()=>B1("Idle")),i.current=B1,B1(a.current),u.render(d,h),l(c),u.setAnimationLoop(H1=>{let t1=r.current?1:0;if(x.matches&&!y&&i1===t1||g&&H1-g<30&&!y)return;let L1=g?Math.min((H1-g)/1e3,.05):0;g=H1,i1!==t1&&(i1=x.matches?t1:i1+Math.sign(t1-i1)*Math.min(L1/.38,Math.abs(t1-i1)),b1()),w.update(x.matches?0:L1),u.render(d,h),y=!1})},void 0,()=>{z||l(null)}),()=>{z=!0,i.current=null,H.disconnect(),u.setAnimationLoop(null),u.domElement.removeEventListener("webglcontextlost",W),M&&(w.stopAllAction(),w.uncacheRoot(M),Hm(M)),L.dispose(),u.dispose(),u.domElement.remove()}},[c]),(0,km.jsx)("div",{ref:n,className:"roo-avatar","data-ready":s===c})}var W4,km,Wm=Zt(()=>{W4=d4(ct(),1);C7();Pm();Om();km=d4(p6(),1)});var y7=d4(ct(),1),qm=d4(rp(),1);var f2=d4(ct(),1);var Ee=d4(ct(),1);var Qr=d4(ct(),1),$r={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},ts=Qr.default.createContext&&Qr.default.createContext($r);var jM=["attr","size","title"];function QM(c,t){if(c==null)return{};var e,n,i=$M(c,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(c);for(n=0;n<a.length;n++)e=a[n],t.indexOf(e)===-1&&{}.propertyIsEnumerable.call(c,e)&&(i[e]=c[e])}return i}function $M(c,t){if(c==null)return{};var e={};for(var n in c)if({}.hasOwnProperty.call(c,n)){if(t.indexOf(n)!==-1)continue;e[n]=c[n]}return e}function nn(){return nn=Object.assign?Object.assign.bind():function(c){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var n in e)({}).hasOwnProperty.call(e,n)&&(c[n]=e[n])}return c},nn.apply(null,arguments)}function sp(c,t){var e=Object.keys(c);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(c);t&&(n=n.filter(function(i){return Object.getOwnPropertyDescriptor(c,i).enumerable})),e.push.apply(e,n)}return e}function an(c){for(var t=1;t<arguments.length;t++){var e=arguments[t]!=null?arguments[t]:{};t%2?sp(Object(e),!0).forEach(function(n){tz(c,n,e[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(c,Object.getOwnPropertyDescriptors(e)):sp(Object(e)).forEach(function(n){Object.defineProperty(c,n,Object.getOwnPropertyDescriptor(e,n))})}return c}function tz(c,t,e){return(t=ez(t))in c?Object.defineProperty(c,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):c[t]=e,c}function ez(c){var t=cz(c,"string");return typeof t=="symbol"?t:t+""}function cz(c,t){if(typeof c!="object"||!c)return c;var e=c[Symbol.toPrimitive];if(e!==void 0){var n=e.call(c,t||"default");if(typeof n!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(c)}function lp(c){return c&&c.map((t,e)=>Ee.default.createElement(t.tag,an({key:e},t.attr),lp(t.child)))}function Bt(c){return t=>Ee.default.createElement(nz,nn({attr:an({},c.attr)},t),lp(c.child))}function nz(c){var t=e=>{var{attr:n,size:i,title:a}=c,r=QM(c,jM),s=i||e.size||"1em",l;return e.className&&(l=e.className),c.className&&(l=(l?l+" ":"")+c.className),Ee.default.createElement("svg",nn({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},e.attr,n,r,{className:l,style:an(an({color:c.color||e.color},e.style),c.style),height:s,width:s,xmlns:"http://www.w3.org/2000/svg"}),a&&Ee.default.createElement("title",null,a),c.children)};return ts!==void 0?Ee.default.createElement(ts.Consumer,null,e=>t(e)):t($r)}function op(c){return Bt({tag:"svg",attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"},child:[]}]})(c)}function up(c){return Bt({tag:"svg",attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3zM425 167l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z"},child:[]}]})(c)}function hp(c){return Bt({tag:"svg",attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"},child:[]}]})(c)}function dp(c){return Bt({tag:"svg",attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M320 0c17.7 0 32 14.3 32 32l0 64 120 0c39.8 0 72 32.2 72 72l0 272c0 39.8-32.2 72-72 72l-304 0c-39.8 0-72-32.2-72-72l0-272c0-39.8 32.2-72 72-72l120 0 0-64c0-17.7 14.3-32 32-32zM208 384c-8.8 0-16 7.2-16 16s7.2 16 16 16l32 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-32 0zm96 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l32 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-32 0zm96 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l32 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-32 0zM264 256a40 40 0 1 0 -80 0 40 40 0 1 0 80 0zm152 40a40 40 0 1 0 0-80 40 40 0 1 0 0 80zM48 224l16 0 0 192-16 0c-26.5 0-48-21.5-48-48l0-96c0-26.5 21.5-48 48-48zm544 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-16 0 0-192 16 0z"},child:[]}]})(c)}function fp(c){return Bt({tag:"svg",attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M498.1 5.6c10.1 7 15.4 19.1 13.5 31.2l-64 416c-1.5 9.7-7.4 18.2-16 23s-18.9 5.4-28 1.6L284 427.7l-68.5 74.1c-8.9 9.7-22.9 12.9-35.2 8.1S160 493.2 160 480l0-83.6c0-4 1.5-7.8 4.2-10.8L331.8 202.8c5.8-6.3 5.6-16-.4-22s-15.7-6.4-22-.7L106 360.8 17.7 316.6C7.1 311.3 .3 300.7 0 288.9s5.9-22.8 16.1-28.7l448-256c10.7-6.1 23.9-5.5 34 1.4z"},child:[]}]})(c)}function pp(c){return Bt({tag:"svg",attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M192 0C139 0 96 43 96 96l0 160c0 53 43 96 96 96s96-43 96-96l0-160c0-53-43-96-96-96zM64 216c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 89.1 66.2 162.7 152 174.4l0 33.6-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 72 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-33.6c85.8-11.7 152-85.3 152-174.4l0-40c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 70.7-57.3 128-128 128s-128-57.3-128-128l0-40z"},child:[]}]})(c)}function gp(c){return Bt({tag:"svg",attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L472.1 344.7c15.2-26 23.9-56.3 23.9-88.7l0-40c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 21.2-5.1 41.1-14.2 58.7L416 300.8 416 96c0-53-43-96-96-96s-96 43-96 96l0 54.3L38.8 5.1zM344 430.4c20.4-2.8 39.7-9.1 57.3-18.2l-43.1-33.9C346.1 382 333.3 384 320 384c-70.7 0-128-57.3-128-128l0-8.7L144.7 210c-.5 1.9-.7 3.9-.7 6l0 40c0 89.1 66.2 162.7 152 174.4l0 33.6-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 72 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-33.6z"},child:[]}]})(c)}var a2=d4(p6(),1),uw=(0,f2.lazy)(()=>Promise.resolve().then(()=>(Wm(),Gm))),Xm=["Ciao!","Cliccami","Ti aiuto io"];function co({modelUrl:c,onReply:t,name:e="Roo",greeting:n="Ciao! Come posso aiutarti?",greetingId:i,scopeLabel:a,suggestions:r=[],language:s="it-IT",voiceBaseUrl:l}){let o=(0,f2.useId)(),[u,d]=(0,f2.useState)(!1),[h,f]=(0,f2.useState)(!1),[m,L]=(0,f2.useState)(""),[v,p]=(0,f2.useState)("Idle"),[x,z]=(0,f2.useState)([]),[M,w]=(0,f2.useState)(""),[S,g]=(0,f2.useState)(!1),[y,E]=(0,f2.useState)(!1),[A,D]=(0,f2.useState)(!1),[V,R]=(0,f2.useState)(!1),[H,W]=(0,f2.useState)(""),q=(0,f2.useRef)(null),O=(0,f2.useRef)(null),Q=(0,f2.useRef)(null),G=(0,f2.useRef)(null),J=(0,f2.useRef)(null),d1=(0,f2.useRef)(!1),M1=(0,f2.useRef)(null),P1=typeof window>"u"?void 0:window.SpeechRecognition||window.webkitSpeechRecognition;(0,f2.useEffect)(()=>()=>{G.current?.abort(),M1.current?.abort(),J.current?.pause(),J.current=null},[]),(0,f2.useEffect)(()=>{Q.current&&(Q.current.scrollTop=Q.current.scrollHeight)},[u,x,S]),(0,f2.useEffect)(()=>{if(u||h)return;let t1=0,L1;function e2(){document.visibilityState==="visible"&&L(Xm[t1++%Xm.length]),L1=window.setTimeout(()=>{L(""),L1=window.setTimeout(e2,24e3)},3800)}return L1=window.setTimeout(e2,7e3),()=>window.clearTimeout(L1)},[u,h]);function Z(t1){if(!l||!t1||G.current)return;i1();let L1=new Audio(`${l}${encodeURIComponent(t1)}.wav`);J.current=L1,L1.onplaying=()=>{J.current===L1&&D(!0)},L1.onended=()=>{J.current===L1&&(J.current=null,D(!1))},L1.play().catch(()=>{J.current===L1&&(J.current=null,D(!1),W("La voce non \xE8 disponibile. Puoi continuare a leggere la chat."))})}function i1(){J.current?.pause(),J.current=null,D(!1)}function z1(){L(""),p("Hello"),d(!0),window.requestAnimationFrame(()=>O.current?.focus())}function b1(){f(!1);let t1=G.current;G.current=null,t1?.abort(),R(!1),i1(),d1.current=!1,E(!1),p("Idle"),d(!1),window.requestAnimationFrame(()=>q.current?.focus({preventScroll:!0}))}function f1(){if(y){i1(),d1.current=!1,E(!1);return}d1.current=!0,E(!0),Z(x.findLast(t1=>t1.role==="assistant")?.voiceId||i)}function B1(){if(G.current){G.current.stop();return}if(!P1){W("La dettatura non \xE8 disponibile in questo browser. Puoi scrivere qui sotto.");return}i1(),W("");let t1=new P1;G.current=t1,t1.lang=s,t1.onresult=L1=>{if(G.current!==t1)return;let e2=L1.results[L1.resultIndex]?.[0]?.transcript?.trim();e2&&(w(q1=>[q1.trim(),e2].filter(Boolean).join(" ").slice(0,500)),O.current?.focus())},t1.onerror=L1=>{G.current!==t1||L1.error==="aborted"||W(L1.error==="not-allowed"?"Consenti l\u2019accesso al microfono oppure scrivi il messaggio.":"Non ho capito. Riprova o scrivi il messaggio.")},t1.onend=()=>{G.current===t1&&(G.current=null,R(!1))};try{t1.start(),R(!0)}catch{G.current=null,W("Impossibile avviare il microfono. Puoi scrivere qui sotto.")}}async function H1(t1){let L1=t1.trim();if(!L1||M1.current)return;let e2=new AbortController;M1.current=e2;let q1={role:"user",content:L1},H2=[...x,q1];z(H2),p("Idle"),w(""),W(""),g(!0);try{let r2=await t({message:L1,messages:H2,signal:e2.signal});if(e2.signal.aborted)return;let v3=typeof r2=="string"?r2:r2?.text;if(typeof v3!="string"||!v3.trim())throw new Error("Risposta vuota");let L2=typeof r2?.href=="string"&&/^\/(?![\\/])[^\\]*$/.test(r2.href)?{href:r2.href,label:r2.label||"Apri pagina"}:null,U3=typeof r2?.voiceId=="string"?r2.voiceId:void 0;z([...H2,{role:"assistant",content:v3.trim(),link:L2,voiceId:U3}]),d1.current&&Z(U3)}catch{e2.signal.aborted||(z(x),w(r2=>r2||L1),W("Non sono riuscito a rispondere. Puoi riprovare."))}finally{e2.signal.aborted||(M1.current=null,g(!1))}}return(0,a2.jsxs)("aside",{className:"roo-widget","data-open":u,"data-revealed":u||h,"aria-label":e,onKeyDown:t1=>{u&&t1.key==="Escape"&&(t1.stopPropagation(),b1())},children:[(0,a2.jsx)("div",{className:"roo-stage","aria-hidden":"true",children:(0,a2.jsxs)("div",{className:"roo-visual",children:[(0,a2.jsx)(dp,{className:"roo-avatar-fallback"}),c&&(0,a2.jsx)(f2.Suspense,{fallback:null,children:(0,a2.jsx)(uw,{modelUrl:c,revealed:u||h,animation:A?"Speaking":V?"Listening":v},c)})]})}),(0,a2.jsx)("button",{ref:q,type:"button",className:"roo-trigger","aria-expanded":u,"aria-controls":u?o:void 0,"aria-label":u?"Chiudi chat":`Apri la chat con ${e}`,onPointerEnter:t1=>{t1.pointerType==="mouse"&&(L(""),f(!0))},onPointerLeave:()=>f(!1),onFocus:t1=>{t1.currentTarget.matches(":focus-visible")&&(L(""),f(!0))},onBlur:()=>f(!1),onClick:u?b1:z1}),!u&&!h&&m&&(0,a2.jsx)("span",{className:"roo-invitation","aria-hidden":"true",children:m}),u?(0,a2.jsxs)("section",{className:"roo-panel",id:o,"aria-labelledby":`${o}-title`,children:[(0,a2.jsxs)("header",{className:"roo-header",children:[(0,a2.jsxs)("div",{className:"roo-header-actions",children:[l&&i&&(0,a2.jsx)("button",{type:"button",className:"roo-icon-button","aria-label":"Leggi le risposte","aria-pressed":y,onClick:f1,children:y?(0,a2.jsx)(hp,{}):(0,a2.jsx)(up,{})}),(0,a2.jsx)("button",{type:"button",className:"roo-icon-button","aria-label":"Chiudi chat",onClick:b1,children:(0,a2.jsx)(op,{})})]}),(0,a2.jsx)("h2",{id:`${o}-title`,children:e}),a&&(0,a2.jsx)("p",{children:a})]}),(0,a2.jsxs)("div",{className:"roo-log",role:"log","aria-label":"Conversazione",ref:Q,children:[(0,a2.jsx)("p",{className:"roo-message",children:n}),x.map((t1,L1)=>(0,a2.jsxs)("div",{className:"roo-message","data-role":t1.role,children:[t1.content,t1.link&&(0,a2.jsx)("a",{className:"roo-message-link",href:t1.link.href,children:t1.link.label})]},L1)),S&&(0,a2.jsxs)("p",{className:"roo-message roo-message-pending",children:[e," sta rispondendo\u2026"]})]}),!x.length&&r.length>0&&(0,a2.jsx)("div",{className:"roo-suggestions",children:r.map(t1=>(0,a2.jsx)("button",{type:"button",onClick:()=>H1(t1),children:t1},t1))}),(H||V)&&(0,a2.jsx)("p",{className:"roo-notice",role:"status",children:H||"Ti ascolto\u2026"}),(0,a2.jsxs)("form",{className:"roo-form",onSubmit:t1=>{t1.preventDefault(),H1(M)},children:[(0,a2.jsx)("input",{ref:O,"aria-label":"Scrivi un messaggio",placeholder:"Scrivi un messaggio",maxLength:500,value:M,onChange:t1=>w(t1.target.value)}),(0,a2.jsx)("button",{type:"button",className:"roo-icon-button roo-microphone",onClick:B1,"aria-pressed":V,"aria-label":"Detta un messaggio",children:V?(0,a2.jsx)(gp,{}):(0,a2.jsx)(pp,{})}),(0,a2.jsx)("button",{type:"submit",className:"roo-send","aria-label":"Invia messaggio",disabled:S||!M.trim(),children:(0,a2.jsx)(fp,{})})]})]}):null]})}var no=d4(p6(),1);function hw(){let[c,t]=(0,y7.useState)(location.hash.split("?")[0]||"#/"),[e,n]=(0,y7.useState)(null);(0,y7.useEffect)(()=>{function s(){n(null),t(location.hash.split("?")[0]||"#/")}function l(o){n(o.detail)}return window.addEventListener("hashchange",s),window.addEventListener("roo-seller",l),()=>{window.removeEventListener("hashchange",s),window.removeEventListener("roo-seller",l)}},[]);let i=c==="#/vendi"?e:null,a=c==="#/vendi"?"Area venditori":c==="#/account"?"Area clienti":c==="#/shop"?"Annunci":c==="#/favorites"?"Preferiti":c.startsWith("#/product")?"Annuncio":"Davveroo Annunci";function r({message:s}){let l=s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"");return/dove sono|che pagina|quale pagina/.test(l)?{text:`Ti trovi in ${a}.`}:/chi sono|con chi parl|mia attivita/.test(l)?{text:i?`Stai usando l\u2019area venditori per ${i.name}.`:"In questa pagina ti assisto come visitatore."}:/contatt.*venditor/.test(l)?{text:"Apri l\u2019annuncio e usa il pulsante di contatto per scrivere direttamente al venditore."}:/pubblic|annunci|vend|prodott/.test(l)?{text:i?"Nella tua area puoi creare, modificare e ritirare annunci, inserire prezzo, descrizione e foto.":"Apri \xABPubblica annuncio\xBB e accedi con le credenziali della tua attivit\xE0 DavverooPay. Potrai inserire i dati dell\u2019annuncio."}:/pagament|compra|acquist|consegn|prezzo/.test(l)?{text:"Apri l\u2019annuncio e contatta il venditore. Prezzo, consegna e pagamento si concordano direttamente con lui."}:/preferit|salvat/.test(l)?{text:"Usa il cuore sugli annunci per aggiungerli ai preferiti e apri la sezione Preferiti per rivederli."}:/contatt|assisten|problem/.test(l)?{text:"Per un prodotto contatta il venditore dalla scheda. Per assistenza scrivi a info@davveroo.it."}:{text:"Posso aiutarti a cercare annunci, contattare i venditori e pubblicare prodotti."}}return(0,no.jsx)(co,{modelUrl:"/roo.glb",greeting:i?`Ciao! Come posso aiutare ${i.name}?`:"Ciao! Ti aiuto con gli annunci?",scopeLabel:a,suggestions:["Come pubblico un annuncio?","Come contatto un venditore?","Come funzionano i preferiti?"],onReply:r},`${c}:${i?.id||""}`)}var Zm=document.createElement("div");document.body.appendChild(Zm);(0,qm.createRoot)(Zm).render((0,no.jsx)(hw,{}));
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
