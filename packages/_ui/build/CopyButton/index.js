'use client'
import t from"@useweb/ui/Box";import{jsx as n}from"react/jsx-runtime";function i(o){return n(t,{"data-id":"CopyButton",onClick:async()=>{await navigator.clipboard.writeText(o.text),o.onCopy&&o.onCopy()},sx:{...o.sx||{}},children:o.children})}function r(){let o=!1;return typeof navigator<"u"&&(o=!!navigator.clipboard),o}export{i as default,r as isClipboardApiAvailableInThisDevice};
