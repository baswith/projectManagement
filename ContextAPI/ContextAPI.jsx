import React, { createContext, useState } from 'react'


export const AddResponseContext=createContext()
export const editResponseContext=createContext()

function ContextAPI({children}) {

    const[addResponse,setAddResponse]=useState({})
    const[editResponse,setEditResponse]=useState({})


  return (
    <>

    <AddResponseContext.Provider value={{addResponse,setAddResponse}}  >
        <editResponseContext.Provider value={{editResponse,setEditResponse}}>
            {children}

        </editResponseContext.Provider>
        
    </AddResponseContext.Provider>


    
    
    
    </>
  )
}

export default ContextAPI