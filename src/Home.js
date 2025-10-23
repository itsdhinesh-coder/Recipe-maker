import React, { useState } from 'react'
import SelectItem from './SelectItem'

const Home = ({recipe,searchRecipe,setSearchRecipe,setRecipe}) => {
    let[login,setLogin]=useState(false)
    let[selectItem,setSelectItem]=useState([])
    function handleSelect(id){
        let selectRecipe = recipe.filter((i)=>(i.id ==id))
        setSelectItem(selectRecipe)
        setLogin(!login)
    }
  return (
    
    <div>
        {login || <div>
            <div className='ser-bar'>
                <input 
                    type="text"
                    value={searchRecipe}
                    onChange={(e)=>setSearchRecipe(e.target.value)} 
                    style={{borderRadius:"20px",margin:"2rem",padding:"1rem",width:"50vw", boxShadow:"2px 2px 10px steelblue",border:"0px solid steelblue"}}
                />
            </div>
            <div>
                {recipe.map((i)=>(
                    <div className='menu-bar'>
                        <button 
                            onClick={()=>handleSelect(i.id)}
                            className='menu'
                        >
                            {i.title}
                        </button>
                    </div>
                ))}
            </div>
        </div>}
        {login && <SelectItem
            selectItem={selectItem}
            setSelectItem={setSelectItem}
        />}
    </div>
  )
}

export default Home