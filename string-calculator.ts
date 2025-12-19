export class StringCalculator{
    add(input:string){
        if(input.length === 0) return 0
        let delimiters = ','
        if(input.startsWith('//')) {
            delimiters = this.extractCustomDelimiter(input)
            input = this.removeCustomDelimiterHeader(input)
        }
        const delimitersRegExp = new RegExp(`[${delimiters}\n]`)
        const parsedNumbers = input.split(delimitersRegExp).map(s=> Number.parseInt(s))
        const negativeNumbers = parsedNumbers.filter(n=> n<0)
        if (negativeNumbers.length > 0) {
            const formattedNegativeNumbers = negativeNumbers.join(',')
            throw `negatives not allowed ${formattedNegativeNumbers}`
        }
        const smallParsedNumbers = parsedNumbers.filter(n => n<= 1000)
        return smallParsedNumbers.reduce((total,n)=> total + n,0)
    }

    private removeCustomDelimiterHeader(input: string): string {
        return input.slice(input.indexOf('\n') + 1)
    }

    private extractCustomDelimiter(input: string): string {
        return input.charAt(2)
    }
}