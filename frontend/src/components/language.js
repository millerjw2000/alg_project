import { HighlightStyle, StreamLanguage } from '@codemirror/language'

const keywords = ['IF', 'THEN', 'ELSE', 'END']
const functions = ['AVG', 'MIN', 'MAX', 'MED', 'ABS', 'ROUND', 'POW', 'SQRT', 'CEIL', 'FLOOR', 'PRINT']

const languageParser = {
    token(stream) {
        if (stream.eatSpace()) return null

        if (stream.match(/"[^"]*"?/)) {
            return 'string'
        }

        if (stream.match(/\d+(\.\d+)?/)) {
            return 'number'
        }

        if (stream.match(/[A-Za-z_][A-Za-z0-9_]*/)) {
            const word = stream.current().toUpperCase()

            if (keywords.includes(word)) {
                return 'keyword'
            }

            if (functions.includes(word)) {
                return 'atom'
            }

            return 'variableName'
        }

        if (stream.match(/>=|<=|==|!=|[<>]/)) {
            return 'operator'
        }

        if (stream.match(/[+\-*/=]/)) {
            return 'operator'
        }

        if (stream.match(/[();,]/)) {
            return 'punctuation'
        }

        stream.next()
        return null
    }
}

export const customLanguage = StreamLanguage.define(languageParser)
