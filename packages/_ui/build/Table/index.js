'use client'
import p from"@useweb/ui/Box";import{useComponentUiTheme as t}from"@useweb/ui-theme";import{jsx as i}from"react/jsx-runtime";function a(e){let{props:o,themeStyleOverrides:r}=t({defaultProps:e,componentName:"Table"});return i(p,{"data-id":o["data-id"]||"Table",sx:{border:"1px solid",borderRadius:"6px",display:"grid",...r??{},...o.sx??{}},children:o.children})}export{a as default};
