import React from 'react'


async function getSsg() {
    const req =await fetch("https://6904a5b16b8dabde49648a15.mockapi.io/users",{
    cache:"force-cache"
    })
    return  req.json()

}
export default async function StaticSideGeneration() {
 const dat=await getSsg()
    return (
    <div>
      {dat.map((data)=>(
        <p>{data.name}</p>
      ))}
    </div>
  )
}
