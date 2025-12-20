
import { StringCalculator } from "./string-calculator";


describe('string-calculator',()=>{
    describe('add', ()=>{
        test('given empty string should return 0',()=>{
            //Arrange
            const input = "";
            const expected = 0 
            const sut = createSut();
            //Act
            const actual = sut.add(input)
            //Arrange
            expect(actual).toBe(expected)
        })

        describe('single input number ', ()=>{
            test.each([
                {input:"5", expected:5},
                {input:"58", expected:58},
                {input:"72123", expected:0},
            ])('given $input should return $expected',({input, expected})=>{
                //Arrange
                const sut = createSut();
                //Act
                const actual = sut.add(input)
                //Arrange
                expect(actual).toBe(expected)
            })
        })

        describe('two input numbers ', ()=>{
            describe('numbers less than 1000',()=>{
                test.each([
                    {input:"5,5", expected:10},
                    {input:"58,62", expected:120},
                    {input:"72,123", expected:195},
                    {input:"72\n123", expected:195},
                ])('given $input should return $expected',({input, expected})=>{
                    //Arrange
                    const sut = createSut();
                    //Act
                    const actual = sut.add(input)
                    //Arrange
                    expect(actual).toBe(expected)
                })
            })
            describe('numbers more than 1000',()=>{
                test.each([
                    {input:"5,5002", expected:5},
                    // {input:"58,62", expected:120},
                    // {input:"72,123", expected:195},
                    // {input:"72\n123", expected:195},
                ])('given $input should return $expected',({input, expected})=>{
                    //Arrange
                    const sut = createSut();
                    //Act
                    const actual = sut.add(input)
                    //Arrange
                    expect(actual).toBe(expected)
                })
            })
        })

        describe('many input numbers', ()=>{
            test.each([
                {input:"5,5,10,82,2,182", expected:286},
                {input:"58,62,11101,32", expected:152},
                {input:"7,2,1,2,3", expected:15},
                {input:"7\n2\n1\n2\n3", expected:15},
                {input:"7\n2,1,2\n3", expected:15},
            ])('given $input should return $expected',({input, expected})=>{
                //Arrange
                const sut = createSut();
                //Act
                const actual = sut.add(input)
                //Arrange
                expect(actual).toBe(expected)

            })
        })

        describe('custom delimiters',()=>{
            describe('1 character length', ()=>{
                test.each([
                    {input:"//;\n1;2", expected:3},
                    {input:"//;\n58;62;11101;32", expected:152},
                    {input:"//+\n7+2+1+2\n3", expected:15},
                ])('given $input should return $expected',({input, expected})=>{
                    //Arrange
                    const sut = createSut();
                    //Act
                    const actual = sut.add(input)
                    //Arrange
                    expect(actual).toBe(expected)

                })
            })

            describe('any character length',()=>{
                test.each([
                    {input:"//[;+]\n1;+2;+1", expected:4},
                    {input:"//[;+=]\n58;+=62;+=11101;+=32", expected:152},
                    {input:"//[+-?]\n7+-?2+-?1+-?2\n3", expected:15},
                    {input:"//[***]\n1***2***3", expected:6},
                ])('given $input should return $expected',({input, expected})=>{
                    //Arrange
                    const sut = createSut();
                    //Act
                    const actual = sut.add(input)
                    //Arrange
                    expect(actual).toBe(expected)

                })
            })

            describe('more than one delimiter', ()=>{
                test.each([
                    {input:"//[*][%]\n1*2%3", expected:6},
                    {input:"//[;+=][9][1lñ]\n58;+=629111011lñ32", expected:152},
                    {input:"//[***][\"\"\"]\n1***2\"\"\"3", expected:6},
                ])('given $input should return $expected',({input, expected})=>{
                    //Arrange
                    const sut = createSut();
                    //Act
                    const actual = sut.add(input)
                    //Arrange
                    expect(actual).toBe(expected)

                })     
            })
        })

        describe('negative numbers',()=>{
            test.each([
                {input:"-5", expected: "negatives not allowed -5"},
                {input:"58,-4", expected: "negatives not allowed -4"},
                {input:"//+\n7+2+1+2\n-3", expected: "negatives not allowed -3"},
            ])('given $input should throw error',({input, expected})=>{
                //Arrange
                const sut = createSut();
                //Act
                const actual = ()=> sut.add(input)
                //Arrange
                expect(actual).toThrow(expected)
            })
        })


        test('learning test', ()=>{
           expect("[*][%]".split(/\[|\]/).filter(s=> s)).toStrictEqual(['*','%'])
        })


    })

    function createSut() {
        return new StringCalculator();
    }
})