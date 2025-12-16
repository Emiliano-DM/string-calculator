export class StringCalculator{
    add(input:string){
        if(input.length === 0) return 0
        const operands = input.split(',')
        return operands.reduce((total,s)=> total + Number.parseInt(s),0)
        if (input.includes(',')){
            const firstNumber = input.split(',')[0]
            const secondNumber = input.split(',')[1]
            return Number(firstNumber) + Number(secondNumber)
        }
        return Number(input)
    }
}