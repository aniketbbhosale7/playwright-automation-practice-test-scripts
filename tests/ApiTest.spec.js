import { test , expect } from '@playwright/test';

var userid;

test ('Get User', async ({request}) => {

   const response=await request.get('https://reqres.in/api/users/2');
   console.log(await response.json());
   expect (response.status()).toBe(200);

})

test ('Create User', async ({request}) => {

    const response= await request.post('https://reqres.in/api/users',
        {
                   Data: {"name": "Sachin","job": "Engineer"},
                   headers: { "Accept": "application/json", "x-api-key": "reqres-free-v1"}
        });

     console.log(await response.json());
     expect(response.status()).toBe(201);
     var res= await response.json();
     userid=res.id;

})

test ('Update User', async ({request}) => {

    const response= await request.put('https://reqres.in/api/users/'+userid,
        {
                   Data: {"name": "Sachin","job": "QA Engineer"},
                   headers: { "Accept": "application/json", "x-api-key": "reqres-free-v1"}
        });

     console.log(await response.json());
     expect(response.status()).toBe(200);
})