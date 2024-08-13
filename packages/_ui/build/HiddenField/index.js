'use client'
import{useEffect as a}from"react";import{useFormContext as o}from"react-hook-form";function t(e){let{setValue:m}=o();return a(()=>{m(e.name,e.value,{shouldValidate:!0})},[e.value]),null}export{t as default};
