const request = require('supertest');
const app = require('./app.js');

test("check hello API",async ()=>{
    const response = await request(app).get("/hello");

    expect(response.statusCode).toBe(200);

    expect(response.body.message).toBe("hi guys!!!");

});

test("check finish API",async ()=>{
    const response = await request(app).get("/finish");

    expect(response.statusCode).toBe(200);

    expect(response.body.message).toBe("Finished");
});
