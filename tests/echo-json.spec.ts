import { request } from 'node:http'
import { test, expect } from 'playwright/test'

test('POST /echo-json returns the same JSON', async({request}) => {
    const res = await request.post('http://127.0.0.1:3000/echo-json',{
        data: {name:'Hiro', age:30 }
    })

    // await expect(res).toBeOK()
    // await expect(res).(200)
    expect(res.ok()).toBeTruthy()
    expect(res.status()).toBe(200)

    

    const json = await res.json()
    expect(json).toEqual({name: 'Hiro', age: 30})

})