import React from "react";
type Props = {
    title: string;
    count: string;
    mainImage: string;
    images: string[];
}
const CollectionCard: React.FC<Props> = ({ title, count, mainImage, images }) => {
    return (
        <div className="flex flex-col w-[389px] h-[441px] p-[24px] bg-white shadow-md rounded-[32px]">
            <img src={mainImage} alt="title" className="w-[389px] h-[268px] rounded-[24px]" />
            <div className="p-4 space-y-3">
                <div className="flex gap-1 justify-center">
                    {images.map((img, idx) => (
                        <img
                            key={idx}
                            src={img}
                            alt={`img-${idx}`}
                            className="w-[119px] h-[97px] object-cover rounded-[8px]"
                        />
                    ))}
                </div>
                <div className="flex justify-between items-center">
                    <div className="text-[24px] font-medium font-poppins text-[#171435]">{title}</div>
                    <div className="inline-flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>
                        <span className="text-[16px] font-poppins font-normal text-gray-500">{count}</span>

                    </div>

                </div>
            </div>
        </div>
    );
}
export default CollectionCard