import { DollarSign, LayersIcon, Percent, Scale } from "lucide-react";
import React from "react";

export default function Results({
    calculationType,
    weight,
    weightUnit,
    purity,
    purityPercentage,
    goldRate,
    baseValue,
    platingCost,
    makingCharges,
    makingChargeAmount,
    taxRate,
    taxAmount,
    totalValue,
    surfaceArea,
    platingThickness,
}) {
    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-amber-900">
                Calculation Results
            </h2>
            <div className="space-y-4">
                {calculationType === "solid" ? (
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <Scale className="h-5 w-5 text-amber-600" />
                                <span className="text-gray-600">Weight</span>
                            </div>
                            <div className="font-medium">
                                {weight} {weightUnit}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white rounded-lg p-4 shadow-sm space-y-2">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <LayersIcon className="h-5 w-5 text-amber-600" />
                                <span className="text-gray-600">
                                    Surface Area
                                </span>
                            </div>
                            <div className="font-medium">{surfaceArea} cm²</div>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <LayersIcon className="h-5 w-5 text-amber-600" />
                                <span className="text-gray-600">
                                    Plating Thickness
                                </span>
                            </div>
                            <div className="font-medium">
                                {platingThickness} microns
                            </div>
                        </div>
                    </div>
                )}
                <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Percent className="h-5 w-5 text-amber-600" />
                            <span className="text-gray-600">Purity</span>
                        </div>
                        <div className="font-medium">
                            {purity}K ({purityPercentage.toFixed(2)}%)
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-amber-200 pt-4">
                <div className="grid gap-3">
                    {calculationType === "plated" && (
                        <>
                            <div className="flex justify-between py-1">
                                <span className="text-gray-600">
                                    Base Material Cost(Tung,lead etc)
                                </span>
                                <span>&#8377; {baseValue.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between py-1">
                                <span className="text-gray-600">
                                    Gold Plating Cost
                                </span>
                                <span>&#8377; {platingCost.toFixed(2)}</span>
                            </div>
                        </>
                    )}
                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">
                            {calculationType === "solid"
                                ? "Gold Value"
                                : "Material Cost (Base + Plating)"}
                        </span>
                        <span>
                            &#8377;{" "}
                            {(calculationType === "solid"
                                ? baseValue
                                : baseValue + platingCost
                            ).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">
                            Making Charges ({makingCharges}%)
                        </span>
                        <span>&#8377; {makingChargeAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between py-1 border-t border-amber-200 pt-3">
                        <span className="text-gray-600">
                            Total Value Before Tax
                        </span>
                        <span>
                            &#8377;{" "}
                            {(calculationType === "solid"
                                ? baseValue + makingChargeAmount
                                : baseValue + platingCost + makingChargeAmount
                            ).toFixed(2)}
                        </span>
                    </div>

                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">Tax ({taxRate}%)</span>
                        <span>&#8377; {taxAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between py-3 border-t border-amber-300 mt-2">
                        <span className="font-semibold text-lg text-amber-900">
                            Total Value
                        </span>
                        <div className="flex items-center gap-2">
                            <span className="text-black text-sm font-semibold">
                                &#8377;
                            </span>
                            <span className="font-bold text-xl text-amber-900">
                                {totalValue.toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800 mt-6">
                    <h3 className="font-semibold mb-2">
                        How this is calculated:
                    </h3>
                    <ul className="list-disc list-inside space-y-1">
                        {calculationType === "solid" ? (
                            <>
                                <li>
                                    Base value = Weight × Gold Rate × (Purity /
                                    100)
                                </li>
                                <li>
                                    Making charges = Base value × (Making Charge
                                    % / 100)
                                </li>
                                <li>
                                    Tax = (Base value + Making charges) × (Tax %
                                    / 100)
                                </li>
                                <li>
                                    Total = Base value + Making charges + Tax
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    Plating cost = Surface Area × Thickness ×
                                    Density × Gold Rate × (Purity / 100)
                                </li>
                                <li>
                                    Making charges = (Base Material + Plating) ×
                                    (Making Charge % / 100)
                                </li>
                                <li>
                                    Tax = (Base Material + Plating + Making
                                    charges) × (Tax % / 100)
                                </li>
                                <li>
                                    Total = Base Material + Plating + Making
                                    charges + Tax
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
}
