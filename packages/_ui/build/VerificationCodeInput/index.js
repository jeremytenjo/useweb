'use client'
var q=Object.create;var C=Object.defineProperty;var W=Object.getOwnPropertyDescriptor;var B=Object.getOwnPropertyNames;var K=Object.getPrototypeOf,H=Object.prototype.hasOwnProperty;var _=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var L=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of B(e))!H.call(t,i)&&i!==r&&C(t,i,{get:()=>e[i],enumerable:!(n=W(e,i))||n.enumerable});return t};var G=(t,e,r)=>(r=t!=null?q(K(t)):{},L(e||!t||!t.__esModule?C(r,"default",{value:t,enumerable:!0}):r,t));var R=_((ae,x)=>{"use strict";var Y="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";x.exports=Y});var I=_((se,T)=>{"use strict";var U=R();function O(){}function E(){}E.resetWarningCache=O;T.exports=function(){function t(n,i,a,s,o,l){if(l!==U){var u=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw u.name="Invariant Violation",u}}t.isRequired=t;function e(){return t}var r={array:t,bigint:t,bool:t,func:t,number:t,object:t,string:t,symbol:t,any:t,arrayOf:e,element:t,elementType:t,instanceOf:e,node:t,objectOf:e,oneOf:e,oneOfType:e,shape:e,exact:e,checkPropTypes:E,resetWarningCache:O};return r.PropTypes=r,r}});var w=_((ue,k)=>{k.exports=I()();var le,ce});import ne from"@useweb/ui/Box";var c=G(w());import p,{Component as z}from"react";function M(t,e){e===void 0&&(e={});var r=e.insertAt;if(!(!t||typeof document>"u")){var n=document.head||document.getElementsByTagName("head")[0],i=document.createElement("style");i.type="text/css",r==="top"&&n.firstChild?n.insertBefore(i,n.firstChild):n.appendChild(i),i.styleSheet?i.styleSheet.cssText=t:i.appendChild(document.createTextNode(t))}}var Q=`/* add css styles here (optional) */

.styles_react-code-input-container__tpiKG {
  position: relative;
}

.styles_react-code-input__CRulA > input {
  border: solid 1px #a8adb7;
  border-right: none;
  font-family: 'Lato';
  font-size: 20px;
  color: #525461;
  text-align: center;
  box-sizing: border-box;
  border-radius: 0;
  -webkit-appearance: initial;
}

.styles_react-code-input__CRulA > input:last-child {
  border-right: solid 1px #a8adb7;
  border-top-right-radius: 6px;
  border-bottom-right-radius: 6px;
}

.styles_react-code-input__CRulA > input:first-child {
  border-top-left-radius: 6px;
  border-bottom-left-radius: 6px;
}

.styles_react-code-input__CRulA > input:focus {
  outline: none;
  border: 1px solid #006fff;
  caret-color: #006fff;
}

.styles_react-code-input__CRulA > input:focus + input {
  border-left: none;
}

.styles_loading__Z65VQ {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  text-align: center;
}

.styles_blur__19vMK {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #fff;
  opacity: 0.5;
  filter: blur(0.5px);
  transition: opacity 0.3s;
}

.styles_title__1cca0 {
  margin: 0;
  height: 20px;
  padding-bottom: 10px;
}

.styles_spin__6y_8G {
  display: inline-block;
  animation: styles_loadingCircle__293ky 1s infinite linear;
}

@keyframes styles_loadingCircle__293ky {
  100% {
    transform: rotate(360deg);
  }
}
`,d={"react-code-input-container":"styles_react-code-input-container__tpiKG","react-code-input":"styles_react-code-input__CRulA",loading:"styles_loading__Z65VQ",blur:"styles_blur__19vMK",title:"styles_title__1cca0",spin:"styles_spin__6y_8G",loadingCircle:"styles_loadingCircle__293ky"};M(Q);var Z=function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")},J=function(){function t(e,r){for(var n=0;n<r.length;n++){var i=r[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,i.key,i)}}return function(e,r,n){return r&&t(e.prototype,r),n&&t(e,n),e}}(),X=function(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)},$=function(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e&&(typeof e=="object"||typeof e=="function")?e:t},ee=function(t){if(Array.isArray(t)){for(var e=0,r=Array(t.length);e<t.length;e++)r[e]=t[e];return r}else return Array.from(t)},h={backspace:8,left:37,up:38,right:39,down:40},b=function(t){X(e,t);function e(r){Z(this,e);var n=$(this,(e.__proto__||Object.getPrototypeOf(e)).call(this,r));te.call(n);var i=r.fields,a=r.values,s=void 0,o=0;if(a&&a.length){s=[];for(var l=0;l<i;l++)s.push(a[l]||"");o=a.length>=i?0:a.length}else s=Array(i).fill("");n.state={values:s,autoFocusIndex:o},n.iRefs=[];for(var u=0;u<i;u++)n.iRefs.push(p.createRef());return n.id=+new Date,n}return J(e,[{key:"render",value:function(){var n=this,i=this.state,a=i.values,s=i.autoFocusIndex,o=this.props,l=o.loading,u=o.title,y=o.fieldHeight,v=o.fieldWidth,g=o.fields,A=o.autoFocus,S=o.className,m=o.type,F={width:v,height:y},D={width:g*v},V={lineHeight:y+"px"};return p.createElement("div",{className:d["react-code-input-container"]+" "+S,style:D},u&&p.createElement("p",{className:d.title},u),p.createElement("div",{className:d["react-code-input"]},a.map(function(j,f){return p.createElement("input",{type:m==="number"?"tel":m,pattern:m==="number"?"[0-9]*":null,autoFocus:A&&f===s,style:F,key:n.id+"-"+f,"data-id":f,value:j,id:n.props.id?n.props.id+"-"+f:null,ref:n.iRefs[f],onChange:n.onChange,onKeyDown:n.onKeyDown,onFocus:n.onFocus,disabled:n.props.disabled,required:n.props.required,placeholder:n.props.placeholder[f]})})),l&&p.createElement("div",{className:d.loading,style:V},p.createElement("div",{className:d.blur}),p.createElement("svg",{className:d.spin,viewBox:"0 0 1024 1024","data-icon":"loading",width:"1em",height:"1em",fill:"currentColor","aria-hidden":"true"},p.createElement("path",{fill:"#006fff",d:"M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 0 0-94.3-139.9 437.71 437.71 0 0 0-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 874 150c47 47 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z"}))))}}]),e}(z);b.propTypes={type:c.default.oneOf(["text","number"]),onChange:c.default.func,onComplete:c.default.func,fields:c.default.number,loading:c.default.bool,title:c.default.string,fieldWidth:c.default.number,id:c.default.string,fieldHeight:c.default.number,autoFocus:c.default.bool,className:c.default.string,values:c.default.arrayOf(c.default.string),disabled:c.default.bool,required:c.default.bool,placeholder:c.default.arrayOf(c.default.string)};b.defaultProps={type:"number",fields:6,fieldWidth:58,fieldHeight:54,autoFocus:!0,disabled:!1,required:!1,placeholder:[]};var te=function(){var e=this;this.__clearvalues__=function(){var r=e.props.fields;e.setState({values:Array(r).fill("")}),e.iRefs[0].current.focus()},this.triggerChange=function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:e.state.values,n=e.props,i=n.onChange,a=n.onComplete,s=n.fields,o=r.join("");i&&i(o),a&&o.length>=s&&a(o)},this.onChange=function(r){var n=parseInt(r.target.dataset.id);if(e.props.type==="number"&&(r.target.value=r.target.value.replace(/[^\d]/gi,"")),!(r.target.value===""||e.props.type==="number"&&!r.target.validity.valid)){var i=e.props.fields,a=void 0,s=r.target.value,o=e.state.values;if(o=Object.assign([],o),s.length>1){var l=s.length+n-1;l>=i&&(l=i-1),a=e.iRefs[l];var u=s.split("");u.forEach(function(y,v){var g=n+v;g<i&&(o[g]=y)}),e.setState({values:o})}else a=e.iRefs[n+1],o[n]=s,e.setState({values:o});a&&(a.current.focus(),a.current.select()),e.triggerChange(o)}},this.onKeyDown=function(r){var n=parseInt(r.target.dataset.id),i=n-1,a=n+1,s=e.iRefs[i],o=e.iRefs[a];switch(r.keyCode){case h.backspace:r.preventDefault();var l=[].concat(ee(e.state.values));e.state.values[n]?(l[n]="",e.setState({values:l}),e.triggerChange(l)):s&&(l[i]="",s.current.focus(),e.setState({values:l}),e.triggerChange(l));break;case h.left:r.preventDefault(),s&&s.current.focus();break;case h.right:r.preventDefault(),o&&o.current.focus();break;case h.up:case h.down:r.preventDefault();break;default:break}},this.onFocus=function(r){r.target.select(r)}},P=b;import{useComponentUiTheme as re}from"@useweb/ui-theme";import{jsx as N}from"react/jsx-runtime";function ie(t){let{props:e,themeStyleOverrides:r}=re({defaultProps:t,componentName:"VerificationCodeInput"}),{sx:n,...i}=e;return N(ne,{"data-id":"VerificationCodeInput",sx:{...r,...n||{}},children:N(P,{...i,className:"VerificationCodeInput_lib"})})}export{ie as default};
