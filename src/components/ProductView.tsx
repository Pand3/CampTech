import productData from "../products.json";
import {useParams} from "react-router-dom";
import Navigation from "./landingComp/Navigation.tsx";
export default function ProductView(){
    const {id} = useParams();
    const product = productData.find(p => p.id === Number(id));
    if (!product) return <p>Product Not Found</p>;
    return(
        <>
        <Navigation />
        <div className="pt-10 bg-linear-to-b from-[#1a1919] to-[#121212] text-white h-screen">
            <div className="flex gap-10">
                <div className="flex flex-col ml-10">
                    <h1 className="text-3xl w-100">{product.name}</h1>
                    <img src={product.image} alt={product.name} className="w-100 h-100 object-cover"/>
                </div>
                <section className="text-center">
                    <p className="text-2xl">£{product.price}</p>
                    <h2>Description</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dapibus ac nisi sit amet hendrerit. Proin quis lorem nec diam tempor suscipit sed non tortor. Donec rhoncus quam sed congue facilisis. Aliquam volutpat vitae orci sit amet condimentum. Nullam non iaculis eros, vitae condimentum nunc. Maecenas mollis magna et tellus pharetra, et semper felis pulvinar. Duis dictum eros sit amet venenatis pharetra. Sed ac semper lacus. Vestibulum scelerisque, elit eu lacinia lobortis, augue leo interdum est, porttitor suscipit felis dui quis elit. Aliquam pulvinar condimentum nisi, nec commodo nisi volutpat eget.</p>
                </section>
            </div>
        </div>
        </>
    )
}