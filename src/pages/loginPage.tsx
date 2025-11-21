import { useDispatch} from "react-redux";
import { useNavigate } from "react-router-dom";

import { adminButton, customerButton } from "../redux/slices/authSlice";

const LoginPage = () =>{

const dispatch = useDispatch()
const navigate = useNavigate()

const handleadminbutton = () =>{
    dispatch(adminButton())
    navigate("/store")
}

const handlecustomerbutton = () =>{
    dispatch(customerButton())
    navigate("/store")
}
return <>
<input placeholder="Name"/>
<p>Escoge tu rol:</p>
<button onClick={handleadminbutton}>Admin</button>
<button onClick={handlecustomerbutton}>Costumer</button>
</>
}

export default LoginPage