const { describe } = require("mocha");
const assert = require("assert");
const { expect } = require("chai");

let token;
const idUser = Math.floor(Math.random()*1000);
const idName = `Username${(idUser)}`; 
const idAge = Math.floor(Math.random()*100);

describe("Valid Test", function () {
  it("Valid Login", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/login",
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          username: "belajarbareng",
          password: "belajarbareng",
        }),
      }
    );

    expect(response.status).to.equal(200);

    const data = await response.json();
    expect(data.message).to.eql("Login successful");
    //console.log(data.message);

    token = data.token;

  });

  it("Get User", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/users",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${(token)}`,
        },
      }
    );

    expect(response.status).to.equal(200);

    const data = await response.json();
    //console.log(data.users.at(-1));
  });

  it("Valid Add user", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${(token)}`,
        },
        method: "POST",
        body: JSON.stringify({
          username:idName,
          age:idAge
        }),
      }
    );

    expect(response.status).to.equal(201);

    const data = await response.json();
    expect(data.message).to.eql(`User successfully added, Hi ${(idName)}!`);
    //console.log(data.message);
  })
});

describe("Invalid Test", function () {
  it("Already Exist Username", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${(token)}`,
        },
        method: "POST",
        body: JSON.stringify({
          username:idName,
          age:idAge
        }),
      }
    );

    const data = await response.json();
    expect(data.message).to.eql(`Username \"${(idName)}\" already exists!`);
    //console.log(data.message);

    assert.strictEqual(response.status, 400);
    
  })
});