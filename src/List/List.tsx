import React, { useState } from "react";

type Prop = {
    name: string;
    domain: string;
    logo: string;
    count: number;
}
const accounts: Prop[] = [
    { name: "Dropbox", domain: "dropbox.com", logo: "https://placehold.co/41x38", count: 24 },
    { name: "Pinterest", domain: "pinterest.com", logo: "https://placehold.co/38x38", count: 3 },
    { name: "Microsoft", domain: "microsoft.com", logo: "https://placehold.co/38x38", count: 19 },
]

const List: React.FC = () => {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    return (
        <div className="relative w-full min-h-screen bg-[#EBEBFF] py-20 px-10">
            <div className="relative mx-auto bg-white rounded-[36px] shadow-[0px_54px_90px_-40px_rgba(250,131,131,0.25)] w-[1103px] min-h-[765px] px-[120px] pt-[126px] pb-10">
                {/* Top bar */}
                <div className="flex justify-between items-center">
                    {/* Search */}
                    <div className="relative w-[250px]">
                        <input
                            type="search"
                            placeholder="Search"
                            className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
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
                                className="w-5 h-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Icon + Avatar */}
                    <div className="flex items-center gap-[25px]">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-8 h-8 text-gray-700"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                            />
                        </svg>
                        <div className="w-[60px] h-[60px] rounded-full bg-[#B2C0FD] flex items-center justify-center text-white text-[30px] font-poppins font-medium">
                            IG
                        </div>
                    </div>
                </div>

                {/* Title */}
                <h2 className="mt-[60px] font-merriweather text-[32px] font-bold text-[#0E0D46]">
                    Accounts
                </h2>

                {/* Nội dung khác */}
                <div className="flex flex-col mt-[40px] gap-6">
                    {accounts.map((account, index) => {
                        const isSelected = selectedIndex === index;
                        return (
                            <div
                                key={index}
                                className={`cursor-pointer w-[857px] h-[112px] transition-all duration-200 rounded-[24px] flex items-center px-6 py-4 relative border 
                                ${isSelected ? "bg-[#FAF2FE] border-[#C084FC]" : "bg-white border-transparent"}
                                hover:bg-[#F3F4FF] hover:border-[#A5B4FC] active:bg-[#E9D5FF] active:border-[#9333EA]`}
                            >
                                <div className={`w-[72px] h-[72px] rounded-full flex items-center justify-center border transition duration-200
                                                    ${isSelected ? "bg-white border-[#C084FC]" : "bg-white border-[#E0E7FF]"}
                                                    hover:border-[#A5B4FC] active:border-[#9333EA]`}>
                                    <img src={account.logo} alt={account.name} className="w-[38px] h-[38px]" />
                                </div>

                                <div className="ml-6">
                                    <div className="text-[24px] font-merriweather font-bold text-[#0E0D46]">{account.name}</div>
                                    <div className="text-[16px] font-merriweather opacity-75 font-medium text-[#0E0D46]">{account.domain}</div>
                                </div>

                                <div className="text-[16px]  ml-auto mr-16 font-poppins font-medium text-[#0E0D46]">
                                    {account.count} accounts
                                </div>
                                <div className="w-[40px] h-[40px] bg-white rounded-full flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 gap-[4px]">
                                    {[0, 1, 2].map((dot) => (
                                        <div
                                            key={dot}
                                            className={`w-[5px] h-[5px] rounded-full transition-colors duration-200 
                                                        ${isSelected ? "bg-[#C084FC]" : "bg-[#0E0D46]"}
                                                        group-hover:bg-[#6366F1] group-active:bg-[#9333EA]`}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
export default List;
