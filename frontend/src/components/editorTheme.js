import { EditorView } from '@codemirror/view'

export const editorTheme = EditorView.theme({

    "&": {
        height: "100%",
        backgroundColor: "var(--secondary-color)",
        color: "var(--primary-color)",
        fontSize: ".8rem"
    },
    ".cm-scroller": {
        backgroundColor: "var(--secondary-color)"
    },

    ".cm-content": {
        fontFamily: "Consolas, monospace",
        padding: "10px 0",
        color: "white"
    },

    ".cm-gutters": {
        color: "var(--tertiary-color)",
        backgroundColor: "var(--secondary-color)",
        paddingLeft: "3rem",
        borderRight: "1px solid var(--border-color)"
    },

    ".cm-line": {
        textIndent: "12px"
    },

    ".cm-activeLine": {
        backgroundColor: "rgba(70, 66, 56, 0.4)"
    },
    ".cm-activeLineGutter": {
        backgroundColor: "#464238",
        color: "var(--tertiary-color)"
    },

    ".cm-cursor": {
        borderLeftColor: "#f5e0dc"
    },

    ".cm-selectionLayer": {
        zIndex: "0 !important"
    },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, & ::selection": {
        backgroundColor: "rgba(61, 122, 235, 0.4) !important"
    },
    ".cm-selectionBackground": {
        backgroundColor: "rgba(125, 165, 238, 0.3) !important"
    },

    ".cm-selectionMatch": {
        backgroundColor: "rgba(255, 255, 255, 0.12)"
    }

}, { dark: true })
