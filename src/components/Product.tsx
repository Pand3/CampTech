import ProductCard from "./ProductCard";
import { useState, useEffect, useRef } from "react";
import { HiArrowRight } from "react-icons/hi";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import productData from "../products.json";

interface ProductsProps {
  category: string;
}

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;

}

export default function Product({ category }: ProductsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const slide = (dir: number) => {
    scrollRef.current?.scrollBy({
      left: dir * 260, // card width + gap
      behavior: "smooth",
    });
  };
  const [products] = useState<ProductCardProps[]>(productData)
  const [showArrows, setShowArrows] = useState(false);

  const checkOverflow = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowArrows(el.scrollWidth > el.clientWidth);
  };

  useEffect(() => {
    checkOverflow();

    // re-check on resize
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, []);

    useEffect(() => {
    checkOverflow();
    }, [products]);

  return (
    <div className="mt-[5vh]">
      <h1 className="text-3xl font-sans text-white mb-8 lg:ml-20">{category}</h1>

      <div className="relative">
        {/* Left arrow */}
        {showArrows && (
          <button
            onClick={() => slide(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 p-2 rounded-full text-white"
          >
            <HiChevronLeft size={24} />
          </button>
        )}

        {/* Scroll container */}
        <div
          ref={scrollRef}
          className="flex gap-16 overflow-x-auto scroll-smooth no-scrollbar lg:ml-20 py-4" 
        >
          {products.map((p) => (
            <div key={p.id} className="shrink-0 w-60">
              <ProductCard key={p.id} {...p} />
            </div>
          ))}
        </div>

        {/* Right arrow */}
        {showArrows && (
          <button
            onClick={() => slide(1)}
            className="lg:ml-20 absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 p-2 rounded-full text-white"
          >
            <HiChevronRight size={24} />
          </button>
        )}

        <button className="lg:ml-20 text-white font-sans p-3 mt-2 group border-0 rounded hover:bg-[#396b25] transition duration-300 flex items-center w-30 justify-center hover:text-white">
          View All{" "}
          <HiArrowRight className="w-6 relative transition-transform duration-300 group-hover:left-2 text-white" />
        </button>
      </div>
    </div>
  );
}
{
  /* // <div className="flex gap-10 md:gap-5">
            //     {products.map(p => (
            //         <ProductCard key={p.id} {...p} />
            //     ))}
            // </div> */
}
