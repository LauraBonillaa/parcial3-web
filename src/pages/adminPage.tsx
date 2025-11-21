import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { addProduct } from "../redux/slices/productsSlice"

const AdminPage = () =>{

    const dispatch = useDispatch()
    const navigate = useNavigate()

const [title, setTitle] = useState("")
const [price, setPrice] = useState(0)
const [category, setCategory] = useState("")
const [description, setDescription] = useState("")
const [img, setImage] = useState("")

const handleAddingProduct = () => {

    const newProduct ={
        id: Date.now(),
        title: title,
        price: price,
        category: category,
        description: description,
        image: img
    }

    dispatch(addProduct(newProduct))
    navigate("/store")
}

return <>
      <input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
      <input placeholder="Price" type="number" value={price} onChange={(e)=>setPrice(Number(e.target.value))}/>
      <input placeholder="Category" value={category} onChange={(e)=>setCategory(e.target.value)}/>
      <input placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)}/>
      <input placeholder="Image" value={img} onChange={(e)=>setImage(e.target.value)}/>
      <button onClick={handleAddingProduct}>Save</button>
      <button>Cancel</button>
</>
}

export default AdminPage