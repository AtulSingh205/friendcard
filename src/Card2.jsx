import React, { useState } from 'react'

const Card2 = ({ data }) => {
    const [a, seta] = useState(true)
    return (
        <div>
            <div className='bg-neutral-700 h-screen w-screen flex justify-center items-center gap-4'>
                {data.map((item, index) => {
                    return <div className='bg-neutral-200 h-86 w-68 rounded-2xl flex flex-col justify-center items-center  '>
                        <img className='bg-amber-500 h-33 w-33 rounded-full'  src={item.img}></img>
                        <h1 className='mb-15 mt-4'>{item.name}</h1>
                        <button onClick={() => { seta(!a) }} className={` p-2 rounded-3xl w-34 ${a ? "bg-blue-600" : "bg-green-600"} `} >{a ? "Follow" : "Following"}</button>
                    </div>

                })}
            </div>
        </div>
    )
}

export default Card2
