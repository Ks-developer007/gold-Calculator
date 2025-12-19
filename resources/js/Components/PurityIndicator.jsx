import React from "react";

export function PurityIndicator({ purity }) {
    const purityPercentage = (purity / 24) * 100;

    const purityColors = {
        10: "bg-amber-200", 
        14: "bg-amber-300", 
        18: "bg-amber-400", 
        22: "bg-amber-500", 
        24: "bg-amber-600", 
    };

    const getColor = (karat) => {
        if (karat >= 22) return purityColors[24];
        if (karat >= 18) return purityColors[22];
        if (karat >= 14) return purityColors[18];
        if (karat >= 10) return purityColors[14];
        return "bg-gray-300"; 
    };
    const getKaratDescription=(karat) =>{
        if (karat >= 22) return "Fine Gold";
        if (karat >= 18) return "Premium Jewelry";
        if (karat >= 14) return "Standard Jewelry";
        if (karat >= 10) return "Budget Jewelry";
        return "Low Purity";
    }

    const markers = [10, 14, 18, 22, 24];

    return (
        <div className="mt-4">
            <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                    Current: {purity}K ({purityPercentage.toFixed(2)}% pure)
                </span>
                <span className="text-sm font-medium text-amber-600">
                    {getKaratDescription(purity)}
                </span>
            </div>

            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className={`h-full ${getColor(
                        purity
                    )} transition-all duration-300 ease-in-out`}
                    style={{ width: `${purityPercentage}%` }}
                ></div>
            </div>

            <div className="relative h-5 mt-1">
                {markers.map((karat) => (
                    <div
                        key={karat}
                        className="absolute transform -translate-x-1/2"
                        style={{ left: `${(karat / 24) * 100}%` }}
                    >
                        <div
                            className={`w-1 h-1 rounded-full mx-auto ${
                                purity >= karat ? "bg-amber-500" : "bg-gray-300"
                            }`}
                        ></div>
                        <span
                            className={`text-xs ${
                                purity >= karat
                                    ? "text-amber-800"
                                    : "text-gray-500"
                            }`}
                        >
                            {karat}K
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}


