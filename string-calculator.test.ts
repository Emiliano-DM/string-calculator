// 1. Create a simple String calculator with the signature: function add(input: string): number
// 1.1. The method can take 0, 1 or 2 numbers, and will return their sum (for an empty string it
// will return 0) for example “” or “1” or “1,2”
// 1.2. Start with the simplest test case of an empty string, then move to one and two numbers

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
                {input:"72123", expected:72123},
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
            test.each([
                {input:"5,5", expected:10},
                {input:"58,62", expected:120},
                {input:"72,123", expected:195},
            ])('given $input should return $expected',({input, expected})=>{
                //Arrange
                const sut = createSut();
                //Act
                const actual = sut.add(input)
                //Arrange
                expect(actual).toBe(expected)
            })
        })

        describe('many input numbers', ()=>{
            test.each([
                {input:"5,5,10,82,2,182", expected:286},
                {input:"58,62,11101,32", expected:11253},
                {input:"7,2,1,2,3", expected:15},
            ])('given $input should return $expected',({input, expected})=>{
                //Arrange
                const sut = createSut();
                //Act
                const actual = sut.add(input)
                //Arrange
                expect(actual).toBe(expected)

            })
        })

        test('learning test', ()=>{

        })


    })

    function createSut() {
        return new StringCalculator();
    }
})