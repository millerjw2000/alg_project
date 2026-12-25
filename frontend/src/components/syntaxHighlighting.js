import { HighlightStyle } from '@codemirror/language'
import { tags } from '@lezer/highlight'

export const syntaxHighlightingStyle = HighlightStyle.define([
    { tag: tags.keyword, color: '#C586C0' },
    { tag: tags.variableName, color: '#9CDCFE' },
    { tag: tags.number, color: '#B5CEA8' },
    { tag: tags.string, color: '#CE9178' },
    { tag: tags.operator, color: '#D4D4D4' },
    { tag: tags.punctuation, color: '#D4D4D4' },
    { tag: tags.atom, color: '#DCDCAA' },
    
])