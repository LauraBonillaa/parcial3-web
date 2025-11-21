import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useEffect } from "react";
import { setProducts, deleteProducts } from "../redux/slices/productsSlice";
import { useNavigate } from "react-router-dom";
import { addCart } from "../redux/slices/cartSlice";
import type { Product } from "../types/productTypes";

const CataloguePage = () =>{
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const productSlice = useSelector((state: RootState) => state.productSlice.products);

   useEffect(()=>{

    if(productSlice.length > 0 ) return;

    const getProducts = async () => {
        try{
            const datos = await fetch ("https://fakestoreapi.com/products?limit=20").then ((res)=>res.json())
            dispatch(setProducts(datos))
        } catch (error){
            console.log("error mostrando data", error)
        }
    }

    getProducts()

    },[dispatch, productSlice.length])

    const handleNavigatetoAdmin = () =>{
    navigate("/admin/create")
    }

     const handleNavigatetoCart = () =>{
    navigate("/cart")
    }

    const handleAddtoCart = (product:Product) =>{
        dispatch(addCart(product))
    }


return <>
<h1>This are the products</h1>
<button onClick={handleNavigatetoAdmin}>Create</button>
<button onClick={handleNavigatetoCart}>Cart</button>
 {productSlice.map((product) => (
        <div key={product.id}>
        <img src={product.image}/>
          <h3>{product.title}</h3>
          <h3>{product.description}</h3>
          <h3>{product.category}</h3>
          <h3>{product.price}</h3>
          <button onClick={()=>dispatch(deleteProducts(product.id))}>Eliminar</button>
          <button>Ver detalle</button>
          <button onClick={()=>handleAddtoCart(product)}>Agregar al carrito de compras</button>
        </div>
      ))}
</>
}

export default CataloguePage