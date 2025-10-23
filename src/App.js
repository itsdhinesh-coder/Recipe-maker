import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import AddRecipe from './AddRecipe';
import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import Nav from './Nav';

function App() {
  let [recipe,setRecipe]=useState(JSON.parse(localStorage.getItem("recipe"))||[])
  function handleDelete(id){
    let deleteItem = recipe.filter((i)=>(i.id !== id))
    setRecipe(deleteItem)
    localStorage.setItem("recipe",JSON.stringify(deleteItem))
  }
  let[searchRecipe,setSearchRecipe]=useState("")
  let [newRecipe,setNewRecipe]=useState()
    function addItem(title){
        let id = recipe.length?recipe[recipe.length-1].id+1:1
        let newItem = {id,title,description:""}
        let listItem = [...recipe,newItem]
        setRecipe(listItem)
        localStorage.setItem("recipe",JSON.stringify(listItem))
    }
    function handleAdd(e){
        e.preventDefault()
        if(newRecipe)addItem(newRecipe)
        setNewRecipe("")

    }
  return (
    <div className="App">
      <Nav />
      <Routes>
        <Route 
          path="/" 
          element={<Home 
            recipe={recipe.filter((i)=>((i.title || "").toLowerCase()).includes(searchRecipe.toLowerCase()))}
            searchRecipe={searchRecipe}
            setSearchRecipe={setSearchRecipe}
            setRecipe={setRecipe}
          />} 
        />
        <Route 
          path="/addrecipe"
          element={<AddRecipe
            recipe={recipe}
            setRecipe={setRecipe}
            handleDelete={handleDelete}
            handleAdd={handleAdd}
            newRecipe={newRecipe}
            setNewRecipe={setNewRecipe}
          />}
        />
      </Routes> 
    </div>
  );
}

export default App;
