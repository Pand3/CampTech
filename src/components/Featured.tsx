// color: #294a1b {green} #f6f3e6 pale cream
import Product from './Product'


export default function Featured(){
    return(
        <section className="pt-5 pl-10 bg-[#1a1919]">
            <h1 className="font-Jersey text-3xl text-white">Featured Products</h1>
            <p className="font-sans text-white">Handpicked items from our latest collection</p>
            <div>
                <Product category='Camping Bags'/>
                <Product category='Boots' />
            </div>
        </section>
    )
}