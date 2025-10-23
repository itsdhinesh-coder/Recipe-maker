import React, { use, useState } from 'react'

const AddRecipe = ({recipe,setRecipe,handleDelete,handleAdd,newRecipe,setNewRecipe}) => {
    
  return (
    <div className='hand-cont'>
        <div className="add-cont">
            <form onSubmit={handleAdd} className='add-bar'>
                <input 
                    type="text"
                    placeholder='Add Recipe'
                    value={newRecipe}
                    onChange={(e)=>setNewRecipe(e.target.value)}
                    className='add-box' 
                />
                <button
                    role='submit'
                    className='add-btn'
                >
                    Add
                </button>
            </form>
        </div>
        <div className="rec-cont">
            <ol>
                {recipe.map((i)=>(
                    <li className='list' key={i.id}>
                        <label><b>{i.title}</b></label>
                        <button 
                            onClick={()=>handleDelete(i.id)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ol>
        </div>
    </div>
  )
}

export default AddRecipe