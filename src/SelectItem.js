import React, { useState } from 'react'

const SelectItem = ({selectItem,setSelectItem}) => {
    let [desc,setDesc]=useState("")
    function addDesc(id,desc){
        let newDesc= selectItem.map((i)=>(i.id==id)?{...i,description:desc}:i)
        setSelectItem(newDesc)
    }
    function handleChange(e,id){
        e.preventDefault()
        addDesc(id,desc)
        setDesc("")
        setLogin(!login)
    }
    let [login,setLogin]=useState(false)
        
  return (
    <div>
        {login || <div>
            {selectItem.map((i)=>(
                <div key={i.id} className='sel-cont'>
                    <form onSubmit={(e)=>handleChange(e,i.id)} className='sel-bar'>
                        <h3>{i.title}</h3>
                        <label>Add Description:</label>
                        <input 
                            type="text"
                            value={desc}
                            onChange={(e)=>setDesc(e.target.value)} 
                            style={{margin:"1rem",borderRadius:"5px",height:"30px",width:"200px"}}
                        />
                        <button role='submit'>
                            submit
                        </button>
                    </form>
                </div>
            ))}
        </div>}
        {login && <div className='order-cont'>
            <div className='order'>
                <h3>Order Placed</h3>
                <div>
                    {selectItem.map((i)=>(
                        <p key={i.id}><b>{i.title}</b> with <b>Description:</b> {i.description}, is started 'preparing'</p>
                    ))}
                </div>
            </div>    
        </div>}
    </div>
  )
}

export default SelectItem