export class StringCalculator{
    add(input:string){
        if(input.length === 0) return 0
        let delimiters = ','
        if(input.startsWith('//')) {
            delimiters = this.extractCustomDelimiters(input)
            input = this.removeCustomDelimiterHeader(input)
        }
        const delimitersRegExp = this.createDelimiterRegex(delimiters)
        const parsedNumbers = this.parseNumbersFromList(input, delimitersRegExp)
        this.throwIfAnyNegativeNumber(parsedNumbers)
        const smallParsedNumbers = parsedNumbers.filter(n => n<= 1000)
        return this.sumTotal(smallParsedNumbers)
    }

    private createDelimiterRegex(delimiters: string) {
        const delimitersRegExp = delimiters.split('').map(c=> `\\${c}`).join('|') + '|\n'
        return new RegExp(delimitersRegExp)
    }

    private sumTotal(smallParsedNumbers: number[]) {
        return smallParsedNumbers.reduce((total, n) => total + n, 0)
    }

    private parseNumbersFromList(input: string, delimitersRegExp: RegExp) {
        return input.split(delimitersRegExp).map(s => Number.parseInt(s))
    }

    private throwIfAnyNegativeNumber(parsedNumbers: number[]) {
        const negativeNumbers = parsedNumbers.filter(n => n < 0)
        if (negativeNumbers.length > 0) {
            const formattedNegativeNumbers = negativeNumbers.join(',')
            throw `negatives not allowed ${formattedNegativeNumbers}`
        }
    }

    private removeCustomDelimiterHeader(input: string): string {
        return input.slice(input.indexOf('\n') + 1)
    }

    private extractCustomDelimiters(input: string): string {
        const rawCustomDelimiters = input.split('\n')[0].slice(2)
        const customDelimiters = rawCustomDelimiters.split(/\[|\]/).filter(s=> s).join('')
        return customDelimiters
    }
}