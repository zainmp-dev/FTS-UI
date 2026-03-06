import { useState } from "react";

type Bar = {
    label: string;
    value: number;
};

const initialData: Bar[] = [
    { label: "2014-1", value: 194 },
    { label: "2014-2", value: 15 },
    { label: " ", value: 0 },
    { label: "  ", value: 0 },
    { label: "   ", value: 0 },
    { label: "    ", value: 0 },
    { label: "2014-7", value: 25 },
    { label: "2014-8", value: 1 },
    { label: "2014-9", value: 19 },
    { label: "2014-10", value: 8 },
    { label: "2013-11", value: 41 },
    { label: "2013-12", value: 333 },
];

export default function FileCountBySourceChart() {
    const [data] = useState(initialData);

    const maxValue = 350; // matches screenshot Y-axis

    return (
        <div className="p-2 border border-[#ccc] bg-white">

            {/* Header */}
            <div className="flex justify-between items-baseline mb-1">
                <h2 className="text-[#3288b8] text-[16px] font-bold">
                    File Count By Source
                </h2>

                <div className="flex gap-1 text-[#3288b8] text-[10px]">
                    <span className="underline cursor-pointer">D</span>
                    <span className="underline cursor-pointer">Y</span>
                    <span className="underline cursor-pointer">M</span>
                </div>
            </div>

            <div className="flex gap-2 items-start">

                {/* Y Axis */}
                <div className="grid grid-rows-7 h-[200px] w-10 text-right pr-1 text-gray-500 text-[10px]">
                    {[350, 300, 250, 200, 150, 100, 50].map((num) => (
                        <div key={num} className="flex items-center justify-end">
                            {num}
                        </div>
                    ))}
                </div>

                {/* Chart */}
                <div className="relative flex-1">

                    {/* Grid */}
                    <div className="grid grid-cols-12 grid-rows-7 h-[200px] border border-[#bbb]">
                        {Array.from({ length: 84 }).map((_, i) => (
                            <div key={i} className="border border-[#eee]"></div>
                        ))}
                    </div>

                    {/* Bars */}
                    <div className="absolute inset-0 grid grid-cols-12 grid-rows-7">

                        {data.map((bar, idx) => (
                            <div
                                key={idx}
                                className="flex flex-col items-center justify-end"
                                style={{ gridColumn: idx + 1, gridRow: "1 / span 7" }}
                            >
                                {bar.value > 0 ? (
                                    <div
                                        className="w-[4px] bg-[#a0c4db] relative"
                                        style={{
                                            height: `${(bar.value / maxValue) * 100}%`,
                                            filter: "drop-shadow(2px 2px 2px rgba(0,0,0,0.3))",
                                        }}
                                    >
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] text-gray-800 font-bold">
                                            {bar.value}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-end justify-center h-full text-gray-600 text-[9px] font-bold pb-1">
                                        0
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Legend */}
                <div className="border border-[#ccc] bg-white self-start  p-0.5 shadow-sm flex items-center justify-center">
                    <div className="w-[10px] h-[10px] bg-[#a0c4db] p-2" />
                </div>

            </div>

            {/* X Axis */}
            <div className="grid grid-cols-12 ml-10 mt-1 text-gray-500 text-[9px]">
                {data.map((bar, i) => (
                    <div key={i} className="text-center">
                        {bar.label}
                    </div>
                ))}
            </div>

        </div>
    );
}