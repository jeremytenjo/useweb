import s, { createContext as v, useContext as O, useMemo as S } from 'react'
import M from '@mui/material/CssBaseline'
import { ThemeProvider as U } from '@mui/material/styles'
import { createTheme as l } from '@mui/material/styles'
function m(e) {
  const o = x({ themeComponents: e.components })
  return (e.components = o), l(e)
}
const x = ({ themeComponents: e = {} }) => {
    const o = {}
    for (const [t, p] of Object.entries(e)) {
      const n = r({ name: t })
      o[n] = p
    }
    return o
  },
  r = ({ name: e }) => (f.includes(e) ? `Mui${e}` : e),
  f = [
    'CssBaseline',
    'Button',
    'Dialog',
    'Box',
    'IconButton',
    'Alert',
    'LinearProgress',
    'Modal',
    'MenuItem',
    'Select',
    'TextField',
    'InputFile',
  ]
const d = v({ theme: {} }),
  A = ({ children: e, theme: o }) =>
    s.createElement(
      d.Provider,
      { value: { theme: o } },
      s.createElement(U, { theme: o }, s.createElement(M, null), e),
    ),
  y = () => O(d),
  E = y,
  I = m,
  L = (e) => {
    const o = y()
    return S(() => N({ uiTheme: o, ...e }), [e.componentName, e.defaultProps])
  }
function N(e) {
  let n, i, a, c, P, h, u, C, T
  const o =
    ((P =
      (c =
        (a =
          (i = (n = e.uiTheme) == null ? void 0 : n.theme) == null
            ? void 0
            : i.components) == null
          ? void 0
          : a[r({ name: e.componentName })]) == null
        ? void 0
        : c.styleOverrides) == null
      ? void 0
      : P.root) || {}
  return {
    props: {
      ...(((T =
        (C =
          (u = (h = e.uiTheme) == null ? void 0 : h.theme) == null
            ? void 0
            : u.components) == null
          ? void 0
          : C[r({ name: e.componentName })]) == null
        ? void 0
        : T.defaultProps) || {}),
      ...(e.defaultProps || {}),
    },
    themeStyleOverrides: o,
  }
}
export {
  d as ThemeContext,
  A as ThemeProvider,
  I as createTheme,
  E as default,
  L as useComponentUiTheme,
}
