import React from 'react'


async function getisr() {
    const req =await fetch("https://6904a5b16b8dabde49648a15.mockapi.io/users",{
next:{
    revalidate:10
}
    })
    return  req.json()

}
export default async function Incremental() {
 const dat=await getisr()
    return (
    <div>
      {dat.map((data)=>(
        <p>{data.name}</p>
      ))}
    </div>
  )
}
