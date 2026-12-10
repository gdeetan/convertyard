import type React from 'react'
import type { AnalyzeResult } from './converters/exif-viewer.types'

export type ToolCategory = 'images' | 'pdf' | 'video-audio' | 'dev' | 'web' | 'ai' | 'image-editing' | 'image-to-text'

export interface FAQItem {
  q: string
  a: string
}

// ── Option types ────────────────────────────────────────────────────────────

interface BaseOption {
  name: string
  label: string
  hint?: string
  dependsOn?: { name: string; value: string }
}

export interface SliderOption extends BaseOption {
  type: 'slider'
  min: number
  max: number
  step?: number
  default: number
}

export interface ToggleOption extends BaseOption {
  type: 'toggle'
  default: boolean
}

export interface DropdownOption extends BaseOption {
  type: 'dropdown'
  choices: Array<{ value: string; label: string }>
  default: string
}

export interface RadioOption extends BaseOption {
  type: 'radio'
  choices: Array<{ value: string; label: string }>
  default: string
  conditionalHints?: Record<string, string>
  // Return the set of choice values that should render disabled given the
  // current files + options. Used to gray out iOS-unsafe resolutions when a
  // large source is present.
  disabledChoicesFn?: (files: File[], options: Record<string, unknown>) => string[]
}

export interface NumberOption extends BaseOption {
  type: 'number'
  min?: number
  max?: number
  step?: number
  default: number
}

export interface ColorPickerOption extends BaseOption {
  type: 'color-picker'
  default: string
}

export interface ImageUploadOption extends BaseOption {
  type: 'image-upload'
  default: null
}

export interface NumberWithChipsOption extends BaseOption {
  type: 'number-with-chips'
  unitChoices?: string[]   // e.g. ['KB', 'MB'] — shows a unit selector
  chips?: Array<{ label: string; valueKB: number }>  // valueKB always in KB; UI converts to display unit
  min?: number
  max?: number
  step?: number
  default: number
  defaultUnit?: string
}

export interface NumberWithPresetsOption extends BaseOption {
  type: 'number-with-presets'
  presets: number[]
  unit?: string
  min?: number
  max?: number
  step?: number
  default: number
}

export interface TextInputOption extends BaseOption {
  type: 'text'
  placeholder?: string
  default: string
}

export interface TimeOption extends BaseOption {
  type: 'time'
  default: string // "hh:mm:ss"
}

export interface SectionHeaderOption {
  type: 'section-header'
  label: string
}

export interface PositionDiagramOption {
  type: 'position-diagram'
  name: string
  label: string
}

export type ToolOption =
  | SliderOption
  | ToggleOption
  | DropdownOption
  | RadioOption
  | NumberOption
  | ColorPickerOption
  | ImageUploadOption
  | NumberWithChipsOption
  | NumberWithPresetsOption
  | TextInputOption
  | TimeOption
  | SectionHeaderOption
  | PositionDiagramOption

export type ToolOptions = Record<string, unknown>

export interface CompressionMeta {
  originalBytes: number
  targetBytes: number
  achievedBytes: number
  reachedTarget: boolean
  isUnchanged: boolean      // input.size <= targetBytes; returned as-is
  iterationsUsed: number    // 0–6
  appliedSettings: string   // human description for UI
  message?: string
}

// ── OCR metadata ────────────────────────────────────────────��────────────────

export interface OcrWordMeta {
  text: string
  corrected?: string       // present only if the corrector changed it
  confidence: number       // 0–100 engine confidence; -1 if unavailable (TrOCR)
  bbox?: { x0: number; y0: number; x1: number; y1: number }
  lineIndex?: number       // Tesseract line index for reliable row grouping in table mode
}

export interface OcrResultMeta {
  kind: 'ocr'
  words: OcrWordMeta[]
  lines: string[]          // final line strings after correction
  sourceIndex: number      // index into input files array
}

// ── Conversion result ────────────────────────────────────────────────────────

// Each index in the result array corresponds to the same index in the input
// files array. An Error value means that file failed; File means success.
// { file, meta } variant carries compression metadata for target-size mode.
// { file, ocrMeta } variant carries OCR word/line metadata for review panel.
export type ConversionResult =
  | File
  | Error
  | { file: File; meta: CompressionMeta }
  | { file: File; ocrMeta: OcrResultMeta }
  | { file: File; notice: string }

// ── Tool config ──────────────────────────────────────────────────────────────

export interface ToolConfig {
  slug: string
  title: string
  subtitle: string
  subtitlePosition?: 'top' | 'below-drop'  // where to render subtitle in the shell (default 'top')
  bestFor?: string       // one sentence: when to reach for this tool
  // Per-tool action verb. Defaults to { verb: 'Convert', gerund: 'Converting' }.
  actionLabel?: { verb: string; gerund: string }
  // Optional hard cap on how many files the tool accepts in one session.
  // Extra files are dropped and the user is warned. Undefined = no cap.
  maxFiles?: number
  category: ToolCategory
  accepts: string[]       // MIME types, e.g. ['image/jpeg']
  acceptsExt: string[]    // display extensions, e.g. ['.jpg', '.jpeg']
  outputExt: string       // e.g. '.webp'
  resultMode?: 'per-file' | 'combined-output'
  convertFn: (
    files: File[],
    options: ToolOptions,
    onProgress?: (fileIndex: number, pct: number) => void,
    onResult?: (fileIndex: number, result: ConversionResult) => void
  ) => Promise<ConversionResult[]>
  options?: ToolOption[]
  limitationNote?: {
    summary: string
    body: string
  }
  // Per-tool override for the shared "How it works" steps. Numbering is
  // computed automatically. Leave undefined to use the shell defaults.
  howItWorks?: Array<{ label: string; desc: React.ReactNode }>
  // Where the "How it works" block renders. Default renders after belowToolCard.
  // Set to 'below-drop' to place it immediately after the tool card, before belowToolCard.
  howItWorksPosition?: 'default' | 'below-drop'
  warningFn?: (files: File[]) => string | null
  // Warning that depends on both files AND currently-selected options.
  // Recomputed on every option change and rendered above the Compress button.
  optionsWarningFn?: (files: File[], options: ToolOptions) => string | null
  // Async warning surfaced above the Compress button. Runs once per file
  // set — use for probes that need to read the media (bitrate, codec).
  asyncWarningFn?: (files: File[]) => Promise<React.ReactNode | null>
  // Fired whenever the option set changes, including the initial defaults.
  // Use to start a download that should overlap with the user picking files.
  onOptionsChange?: (options: ToolOptions) => void
  // Options that should be forced based on the current file set. Return the
  // subset of options to override (e.g. {resolution: '720p'} when a large
  // iOS file was dropped). ToolShell applies these via handleOptionChange.
  derivedOptionsFn?: (files: File[], options: ToolOptions) => Partial<ToolOptions>
  previewPanel?: React.ComponentType<{
    files: File[]
    results: (File | null)[]
    options: ToolOptions
    onResultEdit?: (index: number, newFile: File) => void
    onOptionChange?: (name: string, value: unknown) => void
  }>
  interactivePanel?: React.ComponentType<{
    files: File[]
    options: ToolOptions
    onChange: (name: string, value: unknown) => void
    onReorder?: (from: number, to: number) => void
    onRemove?: (index: number) => void
    onRotate?: (index: number) => void
    onReplaceFiles?: (files: File[]) => void
    rotations?: number[]
  }>
  reviewPanel?: React.ComponentType<{
    files: File[]
    results: ConversionResult[]
    onResultEdit: (index: number, newFile: File) => void
    options?: ToolOptions
  }>
  advancedOptions?: ToolOption[]
  advancedDisabledFn?: (options: ToolOptions) => boolean // when true, Advanced settings panel is collapsed and non-interactive
  presetBar?: React.ComponentType<{ onApply: (values: ToolOptions) => void; currentValues?: ToolOptions }> // hardcoded quick-start presets (renders below OptionsPanel)
  enablePresets?: true // user-saved presets via localStorage (renders above OptionsPanel); safe to combine with presetBar
  faq: FAQItem[]
  relatedTools: string[]    // tool slugs, 3-5
  relatedArticles: string[] // article slugs, 2-3
  meta: {
    title: string
    description: string   // 140-155 chars
    ogImage?: string
  }
  explainer?: React.ComponentType
}

// ── Internal tool-shell state ─────────────────────────────────────────────────

export type FileStatus = 'pending' | 'processing' | 'done' | 'error'

export interface FileEntry {
  id: string
  file: File
  status: FileStatus
  progress: number  // 0-100
  rotation?: number
  result?: File
  resultMeta?: CompressionMeta
  ocrMeta?: OcrResultMeta
  notice?: string
  error?: string
}

export type ToolPhase = 'idle' | 'converting' | 'done'

// ── Size-target landing page config ──────────────────────────────────────────

export interface SizeTargetConfig {
  parentTool: 'compress-pdf' | 'compress-image' | 'compress-video' | 'compress-mp3'
  targetBytes: number
  targetLabel: string
  slug: string
  h1: string
  subhead: string
  intro: string | string[]
  useCases: { label?: string; description: string }[]
  specificFaq: FAQItem[]
  relatedSizes: string[]
  relatedVerticals: string[]
}

// ── Vertical hub page config ──────────────────────────────────────────────────

export interface VerticalHubConfig {
  slug: string
  name: string
  fullName: string
  country: string
  category: 'exam' | 'visa' | 'court' | 'job' | 'platform'
  h1: string
  subhead: string
  intro: string
  toolPresets: {
    toolSlug: string
    toolHref?: string
    label: string
    targetBytes?: number
    targetDimensions?: { width: number; height: number }
    outputFormat?: string
    notes?: string
  }[]
  officialSpecs: {
    documentType: string
    size: string
    dimensions: string
    format: string
    notes?: string
  }[]
  commonMistakes: string[]
  specificFaq: FAQItem[]
  relatedVerticals: string[]
  lastUpdated: string
}

// ── Viewer-mode tool config (read-only tools) ────────────────────────────────

export interface ViewerExportAction<T = AnalyzeResult> {
  id: string
  label: string
  /** Returns a Blob to trigger a download. */
  build: (results: T[]) => Promise<{ blob: Blob; filename: string }>
}

export interface ViewerToolConfig<T = AnalyzeResult> {
  mode: 'viewer'
  slug: string
  title: string
  subtitle: string
  bestFor?: string
  category: ToolCategory
  accepts: string[]
  acceptsExt: string[]
  analyzeFn: (
    files: File[],
    onProgress?: (fileIndex: number, pct: number) => void,
    onResult?: (fileIndex: number, result: T) => void,
  ) => Promise<T[]>
  renderResults: React.ComponentType<{
    files: File[]
    results: T[]
    exportActions: ViewerExportAction<T>[]
    onReset?: () => void
  }>
  extraInput?: React.ComponentType<{
    onFiles: (files: File[]) => void
    disabled: boolean
  }>
  exportActions?: ViewerExportAction<T>[]
  faq: FAQItem[]
  relatedTools: string[]
  relatedArticles: string[]
  meta: { title: string; description: string; ogImage?: string }
  explainer?: React.ComponentType
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyToolConfig = ToolConfig | ViewerToolConfig<any>

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isViewerConfig(c: AnyToolConfig): c is ViewerToolConfig<any> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (c as ViewerToolConfig<any>).mode === 'viewer'
}
