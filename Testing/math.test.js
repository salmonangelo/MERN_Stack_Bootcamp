const { add,mul,div,sub }= require('./math.js');


test("checking addition function" ,()=>{
    expect(add(8,10)).toBe(18);
})

test("checking multiplication function" ,()=>{
    expect(mul(9,2)).toBe(18);
})

test("checking subtraction function" ,()=>{
    expect(sub(20,2)).toBe(18);
})

test("checking division function" ,()=>{
    expect(div(36,2)).toBe(18);
})