import React from "react";

const UserCard: React.FC = () => {
    return (
        <div className=" flex w-[36rem] bg-gray-200 rounded-lg p-12  gap-[16px]" >
            <img
                src="https://placehold.co/114x114"
                alt="Profile"
                className="w-[114px] h-[114px] rounded-full border-[11px] border-[#E6EFFA]"
            />
            <div className="pt-6 flex flex-col ">
                <div className="text-[#1C2B62] text-[26px]  font-bold font-sans">
                    David Grant
                </div>
                <div className="text-[#1C2B62] font-poppins text-[16px] font-normal mt-[5px]">
                    3D Artist
                </div>
                <div className=" flex flex-col gap-4 mt-[28px]">
                    <div className="inline-flex items-center gap-1 mb-[16px]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                        </svg>
                        <div className="text-[#1C2B62] font-poppins text-[16px] font-normal ">4.7 Rating</div>
                    </div>
                    <div className="inline-flex items-center gap-1 mb-[16px]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                        </svg>
                        <div className="text-[#1C2B62] font-poppins text-[16px] font-normal ">4,447 Reviews</div>

                    </div>
                    <div className="inline-flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                        </svg>

                        <div className="text-[#1C2B62] font-poppins text-[16px] font-normal ">478 Students</div>
                    </div>
                </div>
                <div className="text-[18px] text-[#1C2B62] font-normal font-poppins mt-[28px]">
                    David Grant has been making video games for a living for more than 14 years
                    as a Designer, Producer, Creative Director, and Executive Producer, creating
                    games for console, mobile, PC and Facebook.
                </div>
                <div className="inline-flex items-start  p-[10px]  rounded border-[2px] border-[#C4CADF] mt-[28px]">
                    <div className="text-[#1C2B62] text-[16px] font-[Poppins]">Show more</div>
                </div>
            </div>
        </div>
    );
}
export default UserCard