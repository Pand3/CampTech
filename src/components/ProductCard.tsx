import { FaShoppingBasket } from "react-icons/fa";
import {useNavigate} from "react-router-dom";
interface ProductCardProps{
    id: number;
    image: string;
    name: string;
    price: number;
}

export default function ProductCard({id, image, name, price}: ProductCardProps){
    const navigate = useNavigate();
    return(
        <div onClick={() => navigate(`/product/${id}`)} className="bg-[#202020] w-[30vh] h-100 rounded-2xl flex justify-center flex-col text-center p-3 transition-transform duration-300 hover:translate-y-2 hover:cursor-pointer">
            <div className="w-64 h-64 overflow-hidden">
                <img src={image} alt={name} className="rounded-2xl w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="text-center">
                <h1 className="text-lg font-semibold text-[#dad9d9]">{name}</h1>
                <div className="flex justify-center gap-4 mt-2">
                    <button className="flex justify-center gap-3 bg-[#396b25] text-lg text-[#dad9d9] font-sans p-1 rounded transition duration-300 hover:cursor-pointer hover:rounded-none hover:bg-[#498a30]">
                        £{price}<FaShoppingBasket className="relative top-1"/>
                    </button>
                </div>
            </div>
        </div>
    )
}