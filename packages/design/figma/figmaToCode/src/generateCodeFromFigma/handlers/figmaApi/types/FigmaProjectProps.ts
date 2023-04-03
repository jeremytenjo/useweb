/* eslint-disable @typescript-eslint/no-unused-vars */
import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'

export default interface FigmaProjectProps {
  figmaNode: FigmaNodeProps
  figmaProjectName: string
  figmaProjectData: FigmaProjectData
}

interface FigmaProjectData {
  document: Document
  components: Components
  componentSets: ComponentSets
  schemaVersion: number
  styles: Styles6
  name: string
  lastModified: string
  thumbnailUrl: string
  version: string
  role: string
  editorType: string
  linkAccess: string
}

interface Styles6 {
  '203:232': _203232
  '208:81': _203232
  '192:202': _203232
  '192:330': _203232
  '192:331': _203232
  '1:26': _203232
  '1:24': _203232
  '192:333': _203232
  '1:43': _203232
  '160:46': _203232
  '160:45': _203232
  '1:19': _203232
  '1:21': _203232
  '184:80': _203232
  '184:81': _203232
  '184:83': _203232
  '184:82': _203232
  '1:20': _203232
  '184:44': _203232
  '208:82': _203232
  '192:334': _203232
  '192:337': _203232
  '402:353': _203232
  '399:5707': _203232
  '399:5708': _203232
  '399:118': _203232
  '399:97': _203232
  '399:94': _203232
  '399:1233': _203232
  '399:1235': _203232
  '399:5704': _203232
  '399:2882': _203232
  '399:5705': _203232
  '399:5706': _203232
  '399:5709': _203232
  '399:5723': _203232
  '399:5710': _203232
  '399:2881': _203232
  '408:336': _203232
  '408:337': _203232
  '408:338': _203232
  '408:335': _203232
}

interface _203232 {
  key: string
  name: string
  styleType: string
  remote: boolean
  description: string
}

interface ComponentSets {
  '1:27': _127
  '192:203': _127
  '399:2741': _127
  '399:2838': _127
  '408:339': _127
}

interface _127 {
  key: string
  name: string
  description: string
}

interface Components {
  '1:34': _134
  '192:200': _192200
  '1:28': _134
  '184:38': _192200
  '192:204': _134
  '399:2722': _192200
  '399:2731': _192200
  '399:2742': _134
  '399:2736': _192200
  '399:2822': _134
  '399:2860': _134
  '399:2839': _134
  '399:2889': _192200
  '399:5724': _192200
  '408:340': _134
  '408:343': _134
  '408:346': _134
  '408:349': _134
  '408:352': _134
  '408:355': _134
  '408:358': _134
  '408:361': _134
  '408:364': _134
  '408:367': _134
}

interface _192200 {
  key: string
  name: string
  description: string
  documentationLinks: any[]
}

interface _134 {
  key: string
  name: string
  description: string
  componentSetId: string
  documentationLinks: any[]
}

interface Document {
  id: string
  name: string
  type: string
  scrollBehavior: string
  children: FigmaNodeProps[]
}

interface PrototypeDevice {
  type: string
  rotation: string
}

interface Child8 {
  id: string
  name: string
  type: string
  scrollBehavior: string
  blendMode: string
  children: Child7[]
  absoluteBoundingBox: AbsoluteBoundingBox
  absoluteRenderBounds: AbsoluteBoundingBox
  constraints: Constraints
  clipsContent: boolean
  background: (Background | Fill2)[]
  fills: (Background | Fill2)[]
  strokes: Fill2[]
  strokeWeight: number
  strokeAlign: string
  backgroundColor: Color
  layoutMode?: string
  itemSpacing?: number
  effects: Effect2[]
  layoutGrids?: LayoutGrid[]
  counterAxisAlignItems?: string
  exportSettings?: ExportSetting[]
  styles?: Styles5
  cornerRadius?: number
  paddingLeft?: number
  paddingRight?: number
  paddingTop?: number
  paddingBottom?: number
}

interface Styles5 {
  fills?: string
  effect?: string
}

interface LayoutGrid {
  pattern: string
  sectionSize: number
  visible: boolean
  color: Color
  alignment: string
  gutterSize: number
  offset: number
  count: number
}

interface Effect2 {
  type: string
  visible: boolean
  color: Color
  blendMode: string
  offset: GradientHandlePosition
  radius: number
  showShadowBehindNode: boolean
}

interface Child7 {
  id: string
  name: string
  type: string
  scrollBehavior: string
  blendMode: string
  children?: Child6[]
  absoluteBoundingBox: AbsoluteBoundingBox
  absoluteRenderBounds: AbsoluteBoundingBox
  constraints: Constraints
  layoutAlign?: string
  layoutGrow?: number
  clipsContent?: boolean
  background?: any[]
  fills: (Fill3 | Fills2 | Fills2 | Fill2 | Fill2 | Fill2 | Fill2)[]
  strokes: Stroke[][]
  cornerRadius?: number
  strokeWeight: number
  strokeAlign: string
  backgroundColor?: Color
  layoutMode?: string
  itemSpacing?: number
  primaryAxisSizingMode?: string
  paddingLeft?: number
  paddingRight?: number
  exportSettings?: ExportSetting[]
  effects: Effect[][]
  styles?: Styles4
  counterAxisSizingMode?: string
  counterAxisAlignItems?: string
  primaryAxisAlignItems?: string
  paddingTop?: number
  paddingBottom?: number
  componentId?: string
  characters?: string
  style?: Style
  layoutVersion?: number
  characterStyleOverrides?: any[]
  styleOverrideTable?: any
  lineTypes?: string[]
  lineIndentations?: number[]
}

interface Styles4 {
  fills: string
  strokes?: string
  effect?: string
}

interface Effect {
  type: string
  visible: boolean
  radius: number
  color?: Color
  blendMode?: string
  offset?: GradientHandlePosition
  showShadowBehindNode?: boolean
}

interface ExportSetting {
  suffix: string
  format: string
  constraint: Constraint
}

interface Constraint {
  type: string
  value: number
}

interface Stroke {
  blendMode: string
  type: string
  gradientHandlePositions?: GradientHandlePosition[]
  gradientStops?: GradientStop[]
  color?: Color
}

interface Fills2 {
  blendMode: string
  type: string
  gradientHandlePositions: GradientHandlePosition[]
  gradientStops: GradientStop[]
}

interface GradientStop {
  color: Color
  position: number
}

interface GradientHandlePosition {
  x: number
  y: number
}

interface Fill3 {
  opacity: number
  blendMode: string
  type: string
  color: Color
}

interface Child6 {
  id: string
  name: string
  type: string
  scrollBehavior: string
  blendMode: string
  children: Child5[]
  absoluteBoundingBox: AbsoluteBoundingBox
  absoluteRenderBounds: AbsoluteBoundingBox
  constraints: Constraints
  layoutAlign: string
  layoutGrow: number
  clipsContent: boolean
  background: Fill2[]
  fills: Fill2[]
  strokes: any[]
  strokeWeight: number
  strokeAlign: string
  backgroundColor: Color
  layoutMode: string
  counterAxisSizingMode?: string
  itemSpacing: number
  effects: any[]
  cornerRadius?: number
  styles?: Styles3
  primaryAxisSizingMode?: string
  counterAxisAlignItems?: string
  primaryAxisAlignItems?: string
  paddingLeft?: number
  paddingRight?: number
  paddingTop?: number
  paddingBottom?: number
}

interface Styles3 {
  fills: string
}

interface Child5 {
  id: string
  name: string
  type: string
  scrollBehavior: string
  blendMode: string
  children?: Child4[]
  absoluteBoundingBox: AbsoluteBoundingBox
  absoluteRenderBounds: AbsoluteBoundingBox
  constraints: Constraints
  layoutAlign: string
  layoutGrow: number
  clipsContent?: boolean
  background?: Fill2[]
  fills: (Fill2 | Fill2)[]
  strokes: Fill2[][]
  strokeWeight: number
  strokeAlign: string
  backgroundColor?: Color
  layoutMode?: string
  itemSpacing?: number
  primaryAxisSizingMode?: string
  counterAxisAlignItems?: string
  primaryAxisAlignItems?: string
  paddingLeft?: number
  paddingRight?: number
  effects: any[]
  cornerRadius?: number
  styles?: Styles
  paddingTop?: number
  paddingBottom?: number
  characters?: string
  style?: Style2
  layoutVersion?: number
  characterStyleOverrides?: any[]
  styleOverrideTable?: any
  lineTypes?: string[]
  lineIndentations?: number[]
}

interface Style2 {
  fontFamily: string
  fontPostScriptName: string
  fontWeight: number
  textCase: string
  textAutoResize: string
  fontSize: number
  textAlignHorizontal: string
  textAlignVertical: string
  letterSpacing: number
  lineHeightPx: number
  lineHeightPercent: number
  lineHeightPercentFontSize: number
  lineHeightUnit: string
}

interface Child4 {
  id: string
  name: string
  type: string
  scrollBehavior: string
  blendMode: string
  absoluteBoundingBox: AbsoluteBoundingBox
  absoluteRenderBounds: AbsoluteBoundingBox
  constraints: Constraints
  layoutAlign: string
  layoutGrow: number
  fills: Fill[]
  strokes: any[]
  strokeWeight: number
  strokeAlign: string
  styles?: Styles
  effects: any[]
  characters?: string
  style?: Style
  layoutVersion?: number
  characterStyleOverrides?: any[]
  styleOverrideTable?: any
  lineTypes?: string[]
  lineIndentations?: number[]
  children?: Child3[]
  clipsContent?: boolean
  background?: Background[]
  backgroundColor?: Color
}

interface Background {
  blendMode: string
  visible: boolean
  type: string
  color: Color
}

interface Child3 {
  id: string
  name: string
  type: string
  scrollBehavior: string
  blendMode: string
  children: Child2[]
  absoluteBoundingBox: AbsoluteBoundingBox
  absoluteRenderBounds: AbsoluteBoundingBox
  constraints: Constraints
  clipsContent: boolean
  background: any[]
  fills: any[]
  strokes: any[]
  strokeWeight: number
  strokeAlign: string
  backgroundColor: Color
  effects: any[]
}

interface Child2 {
  id: string
  name: string
  type: string
  scrollBehavior: string
  blendMode: string
  children: Child[]
  absoluteBoundingBox: AbsoluteBoundingBox
  absoluteRenderBounds: AbsoluteBoundingBox
  constraints: Constraints
  clipsContent: boolean
  background: any[]
  fills: any[]
  strokes: any[]
  strokeWeight: number
  strokeAlign: string
  backgroundColor: Color
  effects: any[]
}

interface Child {
  id: string
  name: string
  type: string
  scrollBehavior: string
  blendMode: string
  absoluteBoundingBox: AbsoluteBoundingBox
  absoluteRenderBounds: AbsoluteRenderBounds
  constraints: Constraints
  fills: Fill2[][]
  strokes: (Fill2 | Fill2)[]
  strokeWeight: number
  strokeAlign: string
  styles?: Styles2
  effects: any[]
  opacity?: number
  fillOverrideTable?: FillOverrideTable
  strokeCap?: string
  strokeJoin?: string
}

interface FillOverrideTable {
  '1'?: any
}

interface Styles2 {
  stroke: string
}

interface Fill2 {
  blendMode: string
  type: string
  color: Color
}

interface AbsoluteRenderBounds {
  x?: number
  y?: number
  width?: number
  height?: number
}

interface Style {
  fontFamily: string
  fontPostScriptName: string
  fontWeight: number
  textAutoResize: string
  fontSize: number
  textAlignHorizontal: string
  textAlignVertical: string
  letterSpacing: number
  lineHeightPx: number
  lineHeightPercent: number
  lineHeightPercentFontSize: number
  lineHeightUnit: string
}

interface Styles {
  fill: string
  text: string
}

interface Fill {
  blendMode: string
  visible?: boolean
  type: string
  color: Color
}

interface Color {
  r: number
  g: number
  b: number
  a: number
}

interface Constraints {
  vertical: string
  horizontal: string
}

interface AbsoluteBoundingBox {
  x: number
  y: number
  width: number
  height: number
}
