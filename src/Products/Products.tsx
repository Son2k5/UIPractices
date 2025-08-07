import React from "react";
const Product: React.FC = () => {
    return (
        <div className="w-[887px] h-[661px] rounded-[15px] bg-white shadow-[0_24px_28px_9px_rgba(179,193,217,0.33)] p-[82px] inline-flex items-start">
            <div className="w-[249px] h-[223px] bg-gray-200 rounded-[10px] flex items-center justify-center text-gray-500 text-sm border border-dashed border-gray-400">
                No image
            </div>
            <div className="flex flex-col ml-[32px]">
                <div className="font-poppins text-[24px] font-semibold text-[#191847] pr-[36px] pt-[10px]">Razer Kraken Kitty Edt Gaming Headset Quartz</div>
                <div className="flex flex-col mt-[32px]">
                    <div className="font-sans text-[18px] font-normal line-through text-[#191847]">1,599</div>
                    <div className="font-sans font-bold text-[48px] text-[#191847]">799,-</div>
                    <div className="font-poppins font-normal text-[14px] opacity-75 text-[#191847]">The offer is valid until April 3 or as long as stock lasts!</div>
                </div>
                <button className="w-[445   px]  px-4 py-4 bg-[#4788E9]  rounded-lg text-white text-lg font-poppins mt-[32px] hover:scale-105 hover:bg-gray-300 hover:text-black">
                    Add to cart
                </button>

                <div className="flex items-center gap-2 mt-[32px]">
                    <span className="w-[13px] h-[13px] bg-[#00D98B] rounded-full inline-block"></span>
                    <span className="text-sm font-poppins text-black">
                        50+ pcs. in stock.
                    </span>
                </div>

                <div className="w-[442px] flex gap-4 mt-[32px]">
                    <button className="flex-1 flex items-center gap-2 p-4 rounded-lg border-2 border-[#C9C9DA]">

                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>

                        <span className="text-[#191847] text-lg font-poppins">
                            Add to cart
                        </span>
                    </button>
                    <button className="flex-1 flex items-center gap-2 p-4 rounded-lg border-2 border-[#C9C9DA]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>

                        <span className="text-[#191847] text-lg font-poppins">
                            Add to wishlist
                        </span>
                    </button>
                </div>
            </div>

        </div>
    );
}
export default Product