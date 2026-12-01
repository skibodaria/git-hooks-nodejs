const mult = require('../src/mult')

it('should return correct multiplication', () => {
    const result = mult(5, 10)
    expect(result).toBe(50)
})