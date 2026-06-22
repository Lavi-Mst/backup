import { useNavigate } from "react-router-dom";

interface WhatCanDoItem {
    heading: string;
    subHeading: string;
}
interface NoDataProps {
    logo: string;
    name: string;
    para: string;
    onClick: string;
    whatCanYouDo?: WhatCanDoItem[]
}

const NoData = ({
    logo,
    name,
    para,
    onClick,
    whatCanYouDo,
}: NoDataProps) => {

    const navigate = useNavigate();
    return (
        <div className="w-full">
            <div className="flex flex-col xl:flex-row gap-4 mt-10">

                <div className="w-full h-[65vh] bg-[#EEF5F1] rounded-2xl p-6 flex flex-col items-center justify-center text-center ">
                    <img
                        src={logo}
                        alt="No data"
                        className="w-40 mb-4"
                    />

                    <h2 className="text-xl font-semibold mb-2">
                        No {name} Found!
                    </h2>

                    <p className="text-sm text-gray-500 max-w-xs mb-5">
                        {para}
                    </p>

                    <button onClick={() => navigate(onClick)} className="px-6 py-2.5 bg-emerald-600 text-white rounded-full text-sm font-medium">
                        Add {name}
                    </button>
                </div>
                {whatCanYouDo && (<div className="xl:w-1/2 flex flex-col gap-4">

                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                                ✓
                            </div>
                            <h2 className="text-xl font-semibold">
                                What you can do
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                            {whatCanYouDo?.map((item) => (
                                <div
                                    key={item.heading}
                                    className="border border-emerald-200 rounded-2xl p-4 bg-white"
                                >
                                    <h3 className="font-medium text-sm mb-1">
                                        {item.heading}
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        {item.subHeading}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>



                </div>

                )

                }

            </div>
        </div>
    );
};

export default NoData;