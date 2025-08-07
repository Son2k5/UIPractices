import React from "react";
type Prob = {
    header: string;
    name: string;
    des: string;
    money: string;
}
const probs: Prob[] = [
    { header: "ICE", name: "Ice Mobile 10GB", des: "Up to 100Mbit/s", money: "299,-" },
    { header: "Telia", name: "Ice Mobile 15GB", des: "Up to 150Mbit/s", money: "953,-" },
    { header: "Vietel", name: "Ice Mobile 20GB", des: "Up to 200Mbit/s", money: "1000,-" }
];

const SubscriptionCards: React.FC = () => {
    return (
        <div className="relative w-full h-full min-h-screen bg-[#F1F1F6] flex justify-center items-center overflow-hidden">
            <div className="w-[1308px] h-[839px] rounded-[23px] bg-[#F4F5FA] shadow-[0px_47px_57px_-26px_rgba(83,83,144,0.14)] border-[2px] border-[gray]">
                {/* Header */}
                <div className="relative justify-center mt-[82px] ml-auto mr-auto  flex flex-col items-center gap-14">
                    <div className="flex flex-col items-center gap-6">
                        <div className="text-[32px] font-merriweather mt-[20px] ml-[364px] mr-[364px] font-black text-[#171435] text-center">
                            Get the most out of your mobile with the right subscription
                        </div>
                        <div className="text-[18px] font-poppins mt-[5px] ml-[298px] mr-[298px] font-normal text-[#171435] text-center">
                            All devices come with free delivery or pickup as standard. See information on available shopping options for your location.
                        </div>

                    </div>
                </div>

                {/* Main */}
                <div className=" container mx-auto grid grid-cols-3 gap-6 w-fit mt-[40px] ">

                    {
                        probs.map((prob, index) => (
                            <div key={index} className="flex flex-col w-[285px] p-[40px] rounded-[14px] bg-white  justify-center text-center hover:shadow-lg active:scale-95 active:border-[#9333EA]">
                                <h3 className="text-[24px] font-merriweather font-bold mb-2">{prob.header}</h3>
                                <div className="text-lg font-semibold mb-1">{prob.name}</div>
                                <div className="text-gray-600 mb-4">{prob.des}</div>
                                <div className="text-[#9333EA] text-xl font-bold">{prob.money} $/Month</div>
                                <button
                                    type="button"
                                    className="px-6 py-4 bg-[#F4F5FA] shadow-[0_4px_0_#E7E7FB] rounded-full border  justify-center border-[#F0F0F6] flex items-center gap-2 transition duration-200 mt-10 hover:bg-[#e9eaf3] active:scale-95 cursor-pointer"
                                >
                                    <span className="text-[#171435] text-[16px] font-normal font-poppins">
                                        Add subscription
                                    </span>
                                </button>

                            </div>
                        ))
                    }

                </div>
                <div className="flex justify-center ">
                    <button
                        type="button"
                        onClick={() => console.log("Xem tất cả gói đăng ký")}
                        className="px-6 py-4 bg-[#171435] rounded-full flex items-center  justify-center mt-[30px] gap-2 transition duration-200 hover:bg-[#2c295c] active:scale-95 cursor-pointer"
                    >
                        <span className="text-white text-[16px] font-normal  text-center justify-center font-poppins">
                            See all subscriptions
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SubscriptionCards;
