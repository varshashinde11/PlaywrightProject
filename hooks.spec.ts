//Hooks-It is a special type of function which perform certain logic,setup/teardown 
// before and after excution of the test case

import {test} from '@playwright/test'

test.beforeAll(async()=>{
    console.log("before all")
});

test.beforeEach(async()=>{
    console.log("before each")
});
 
test.afterAll(async()=>{
    console.log("after all")
});

test("test1",async()=>{
    console.log("test")
})