'use client'
import{useFormContext as e}from"@useweb/ui/Form";import r from"@useweb/ui/Button";import{jsx as u}from"react/jsx-runtime";function n(t){let o=e();return u(r,{name:t.label,onClick:()=>{o.handleSubmit(m=>{t.onSubmit({formValues:m,formContext:o})})()},...t.buttonProps,children:t.children||t.label})}export{n as default};
