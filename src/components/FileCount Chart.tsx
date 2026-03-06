import { useState } from "react";

// Define bar data with label and colour matching the reference picture
type Bar = {
    label: string;
    color: string;
};

const initialBars: Bar[] = [
    { label: "102", color: "#8b8d00" }, // Olive green
    { label: "014", color: "#748a52" }, // Muted sage
    { label: "010", color: "#4d8d72" }, // Teal/Green
    { label: "004", color: "#ccbd8a" }, // Tan/Beige
    { label: "003", color: "#ea9d2a" }, // Orange/Gold
    { label: "002", color: "#5bbbe7" }, // Sky blue
    { label: "102", color: "#8b8d00" }, // 7th bar (2014-7) is also olive green
];

export default function FileCountChart() {
    // State for dynamic bar colour changes
    const [bars, setBars] = useState<Bar[]>(initialBars);

    // Data values for each of the seven columns
    const data = [7, 0, 0, 1, 0, 0, 3];

    const handleColorChange = (index: number, newColor: string) => {
        const updated = [...bars];
        updated[index] = { ...updated[index], color: newColor };
        setBars(updated);
    };

    return (
        <div className="p-2 border border-[#ccc] bg-white">
            {/* Header Row */}
            <div className="flex justify-between items-baseline mb-1">
                <h2 className="text-[#3288b8] text-[15px] font-bold">File Count</h2>
                <div className="flex gap-1 text-[#3288b8] text-[10px]">
                    <span className="cursor-pointer underline">D</span>
                    <span className="cursor-pointer underline">Y</span>
                    <span className="cursor-pointer underline">M</span>
                </div>
            </div>

            <div className="flex gap-2 items-start">
                <div className="flex-1">
                    <div className="flex">
                        {/* Y‑Axis */}
                        <div className="grid grid-rows-7 h-[200px] w-8 text-right pr-1 text-gray-500 text-[10px]">
                            {[7, 6, 5, 4, 3, 2, 1].map((num) => (
                                <div key={num} className="flex items-center justify-end">
                                    {num}
                                </div>
                            ))}
                        </div>

                        {/* Chart Grid + Bars */}
                        <div className="relative flex-1">
                            <div className="grid grid-cols-7 grid-rows-7 h-[200px] border border-[#bbb]">
                                {Array.from({ length: 49 }).map((_, i) => (
                                    <div key={i} className="border border-[#eee]"></div>
                                ))}
                            </div>

                            {/* Bars Overlay */}
                            <div className="absolute inset-0 grid grid-cols-7 grid-rows-7">
                                {data.map((value, idx) => (
                                    <div
                                        key={idx}
                                        className="flex flex-col items-center justify-end"
                                        style={{ gridColumn: idx + 1, gridRow: "1 / span 7" }}
                                    >
                                        {value > 0 ? (
                                            <div
                                                className="w-10 flex items-end justify-center pb-2 relative"
                                                style={{
                                                    backgroundColor: bars[idx].color,
                                                    height: `${(value / 7) * 100}%`,
                                                    filter: "drop-shadow(2px 2px 2px rgba(0,0,0,0.3))"
                                                }}
                                            >
                                                <div className="absolute top-0 transform -translate-y-full text-[9px] text-gray-800 font-bold mb-0.5">
                                                    {value}
                                                </div>
                                                <div className="text-[9px] text-gray-800 font-bold">0</div>
                                            </div>
                                        ) : (
                                            <div className="flex items-end justify-center h-full text-gray-600 text-[9px] font-bold pb-2">
                                                0
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* X‑Axis Labels */}
                    <div className="grid grid-cols-7 ml-8 mt-1 text-gray-500 text-[9px] w-full">
                        <div className="text-center">2014-1</div>
                        <div></div>
                        <div></div>
                        <div className="text-center">2017-4</div>
                        <div></div>
                        <div></div>
                        <div className="text-center">2014-7</div>
                    </div>
                </div>

                {/* Legend / Selector Panel */}
                <div className="w-[52px] border border-[#ccc] bg-white self-start mt-8 py-1.5 px-1 flex flex-col gap-1.5 shadow-sm">
                    {bars.slice(0, 6).map((bar, idx) => (
                        <div key={idx} className="flex items-center gap-1 cursor-pointer hover:bg-gray-50 p-0.5"
                            onClick={() => document.getElementById(`color-pick-${idx}`)?.click()}>
                            <div className="w-[12px] h-[12px] border border-[#bbb] bg-white p-[1px] flex items-center justify-center shrink-0">
                                <div className="w-full h-full" style={{ backgroundColor: bar.color }} />
                            </div>
                            <span className="text-[#333] text-[9px] font-medium leading-none">{bar.label}</span>
                            <input
                                id={`color-pick-${idx}`}
                                type="color"
                                value={bar.color === "transparent" ? "#ffffff" : bar.color}
                                onChange={(e) => handleColorChange(idx, e.target.value)}
                                className="hidden"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}