export class StringCalculator{
    add(input:string){
        if(input.length === 0) return 0
        let delimiters = ','
        let inputNumbers = input
        if(input.slice(0,2) === '//') {
            delimiters = input.charAt(2)
            inputNumbers = input.slice(input.indexOf('\n')+1)
        }
        const delimitersRegExp = new RegExp(`[${delimiters}\n]`)
        const calculationOperands = inputNumbers.split(delimitersRegExp)
        return calculationOperands.reduce((total,s)=> {
            let singleNumber = Number.parseInt(s)
            if (singleNumber < 0) throw Error(`negatives not allowed ${s}`)
            if (singleNumber > 1000) return total
            return total + singleNumber
        },0)
    }
}