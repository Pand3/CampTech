
// style={{backgroundImage: `url(${hero_img})`}}
// #ccdbcb

export default function Hero(){
    return(
        <div className="">
            <div className="relative z-10">
                <h1 className="font-[Jersey] mb-20 text-4xl text-center text-white">Discover Curated Excellence</h1>
                <p className="font-mono text-center text-[#d1d1cc]">Explore our handpicked collection of premium products <br /> designed for those who appreciate quality and craftsmanship.</p>
                <span className="flex mt-10 gap-5 font-sans font-bold items-center w-auto">
                    <button className="text-white border inline-flex items-center justify-center w-full px-4 py-2 rounded-2xl hover:bg-[#f6f3e6] hover:text-black transition duration-300">Shop Collection</button>
                    <button className="bg-[#f6f3e6] inline-flex items-center justify-center w-full px-4 py-2 rounded-2xl hover:bg-[#d1cfc5] transition duration-300">Learn More</button>
                </span>
            </div>
        </div>
    )
}