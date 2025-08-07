import React from "react";
import * as Icons from "@heroicons/react/24/outline";

type CategoryItem = {
    label: string;
    icon: keyof typeof Icons;
    bg: string;
};

const categories: CategoryItem[] = [
    { label: "Furniture", icon: "CubeIcon", bg: "bg-red-100" },
    { label: "Property", icon: "HomeIcon", bg: "bg-purple-100" },
    { label: "Job", icon: "BuildingOffice2Icon", bg: "bg-blue-100" },
    { label: "Travel", icon: "PaperAirplaneIcon", bg: "bg-teal-100" },
    { label: "Rocket", icon: "RocketLaunchIcon", bg: "bg-green-100" },
    { label: "MC", icon: "TruckIcon", bg: "bg-white border" },
    { label: "Economy", icon: "WalletIcon", bg: "bg-yellow-100" },
    { label: "Holiday", icon: "CubeIcon", bg: "bg-orange-100" },
];
const SearchCard: React.FC = () => {
    return (
        <div className="  w-[640px] h-[464px] bg-white rounded-[24px] shadow-[0_14px_52px_-20px_#8675B4] p-8">
            <div className="flex justify-between m-[16px]  ">
                <div className="relative w-[384px]">
                    <input type="search" placeholder="Search" className="w-full p-[16px]  border border-gray-300  shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                    <button
                        type="submit"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5 "
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                            />
                        </svg>
                    </button>
                </div>
                <div className="inline-flex gap-[10px] items-center p-[16px] round-[14px] bg-[#281A51]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
                    </svg>
                    <div className="font-poppins text-[16px] font-normal text-white ">Use Map</div>

                </div>
            </div>

            <div className=" grid grid-cols-4 grid-rows-2 gap-x-[6px] gap-y-4 ml-4 mt-7 ">
                {
                    categories.map((categorie, index) => {
                        const IconComponent = Icons[categorie.icon];
                        return (
                            <div key={index} className={`flex flex-col p-[24px] text-[#281A51] ${categorie.bg} w-[112px] items-center rounded-[8px] shadow-xs`} >
                                <IconComponent className="w-[32px] h-[32px]">{categorie.label}</IconComponent>
                                <div className="font-poppins text-[16px] font-normal text-[#281A51]">{categorie.label}</div>
                            </div>
                        );
                    })
                }
            </div>

        </div>
    );
}
export default SearchCard;