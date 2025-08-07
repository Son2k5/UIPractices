import React from "react";

type Department = {
    title: string;
    openPositions: number;
    gradient: string;
};

const departments: Department[] = [
    {
        title: "Design",
        openPositions: 4,
        gradient: "from-[#BBCBFB] to-[#F1D4FF]",
    },
    {
        title: "Engineering",
        openPositions: 8,
        gradient: "from-[#FBBBDA] to-[#FFD4D4]",
    },
    {
        title: "Operations",
        openPositions: 2,
        gradient: "from-[#D1F4F9] to-[#C4F6CD]",
    },
    {
        title: "People",
        openPositions: 6,
        gradient: "from-[#FFE59F] to-[#FFD1BA]",
    },
    {
        title: "Sales",
        openPositions: 7,
        gradient: "from-[#D2C2FF] to-[#FFC6C2]",
    },
    {
        title: "University",
        openPositions: 8,
        gradient: "from-[#C2FFDA] to-[#B2D9FF]",
    },
];

const JobCard: React.FC = () => {
    return (
        <div className="bg-gray-200 flex flex-col w-full max-w-[1600px] mx-auto min-h-screen py-[100px] px-8">
            <h2 className="text-center font-merriweather text-[32px] text-[#1E2246]">
                Open Positions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                {departments.map((dept, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center bg-white rounded-[16px] px-10 py-12 gap-8 text-center"
                    >
                        {/* Icon with gradient background */}
                        <div
                            className={`p-4 rounded-[14px] bg-gradient-to-br ${dept.gradient} flex items-center justify-center`}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-6 h-6 text-[#1E2246]"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                                />
                            </svg>
                        </div>

                        {/* Department Title */}
                        <h3 className="text-[20px] font-medium text-[#1E2246] font-poppins">
                            {dept.title}
                        </h3>

                        {/* Open Position Info */}
                        <div className="px-4 py-2 border-[2px] border-[#C4CADF] rounded">
                            <span className="text-[#1C2B62] text-[16px] font-poppins">
                                {dept.openPositions} Open Position
                                {dept.openPositions > 1 ? "s" : ""}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <p className="text-center opacity-70 text-[#1E2246] text-base font-medium mt-10 font-poppins">
                We are proud to be an equal opportunity employer that values diversity.
                We do not discriminate on the basis of race, religion, color, national
                origin, gender, sexual orientation, age, marital status, veteran status,
                or disability status.
            </p>
        </div>
    );
};

export default JobCard;
