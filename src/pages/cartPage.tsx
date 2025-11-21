import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useNavigate } from "react-router-dom";
import { deleteCart } from "../redux/slices/cartSlice";


const CartPage = () =>{
const dispatch = useDispatch()
    const navigate = useNavigate()
    const cartSlice = useSelector((state: RootState) => state.cartSlice.cart);

const handleNavigate = () =>{
    navigate("/store")
}

console.log(cartSlice)
return <>
<h1>Estos son los productos de tu carrito</h1>
<button onClick={handleNavigate}>Volver al catalogo</button>
{cartSlice.map((product) => (
        <div key={product.id}>
        <img src={product.image}/>
          <h3>{product.title}</h3>
          <h3>{product.description}</h3>
          <h3>{product.category}</h3>
          <h3>{product.price}</h3>
          <button onClick={()=>dispatch(deleteCart(product.id))}>Eliminar</button>
          <button>Ver detalle</button>
        </div>
      ))}
<p>Total:</p>

</>

}

export default CartPage