import React from "react";
import FormatChange from "../Utils/FormatChanges";

const formatValue = (value, code) => {
    const [first, rest] = value.split(" ");

    let colorClass = "text-white";

    if (code === "R") colorClass = "text-red-500";
    if (code === "G") colorClass = "text-green-500";
    if (code === "W") colorClass = "text-gray-300";

    return (
        <span>
            <span className="text-white">{first}</span>
            <span className={colorClass}>{rest}</span>
        </span>
    );
};

const Cards = ({ colorCode }) => {
    const r = {
        time: "15:00:00",
        pair: "EUR/GBP",
        change: "+30 (+23.2%)",
        value: "147 8.256369",
        low: "L:235698",
        high: "H:25.3659",
    };

    return (
        <div className="w-full bg-black text-white ">

            <div className="px-4 py-4 flex items-center justify-around gap-4">

                {/* Flags */}
                <div className="relative w-10 h-10">
                    <img
                        src="https://flagcdn.com/us.svg"
                        className="w-6 h-6 rounded-full absolute left-0 top-0 border border-white bg-white"
                        alt="USA"
                    />
                    <img
                        src="https://flagcdn.com/de.svg"
                        className="w-6 h-6 rounded-full absolute left-3 top-2 z-10 border border-white bg-white"
                        alt="Germany"
                    />
                </div>

                {/* Pair Info */}
                <div className="flex flex-col min-w-0">
                    <div className="text-[10px] text-gray-400">{r.time}</div>
                    <div className="text-xs font-medium">{r.pair}</div>
                    <div className="text-[8px]">
                        <FormatChange change={r.change} />
                        
                    </div>
                </div>

                {/* Left Value */}
                <div className="flex flex-col">
                    <span className="text-sm font-semibold">
                        {formatValue(r.value, colorCode[0])}
                    </span>
                    <span className="text-[10px] text-gray-400">{r.low}</span>
                </div>

                {/* Right Value (you can use colorCode[1] if needed) */}
                <div className="flex flex-col">
                    <span className="text-sm font-semibold">
                        {formatValue(r.value, colorCode[1])}
                    </span>
                    <span className="text-[10px] text-gray-400">{r.high}</span>
                </div>

            </div>

        </div>
    );
};

export default Cards;
