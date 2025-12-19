import { CurrencyInput } from "@/Components/CurrencyInput";
import { NumberInput } from "@/Components/NumberInput";
import { PurityIndicator } from "@/Components/PurityIndicator";
import Results from "@/Components/Results";
import { SelectInput } from "@/Components/SelectInput";
import AppLayout from "@/Layouts/AppLayout";
import { Head } from "@inertiajs/react";
import { Info } from "lucide-react";
import React, { useEffect, useState } from "react";

export default function GoldCalulator() {
    // State for calculator inputs
    const [purity, setPurity] = useState(24);
    const [goldRate, setGoldRate] = useState(9250);
    const [calculationType, setCalculationType] = useState("solid");
    const [weight, setWeight] = useState(10);
    const [makingCharges, setMakingCharges] = useState(1500);
    const [taxRate, setTaxRate] = useState(5);
    // Plating specific inputs
    const [surfaceArea, setSurfaceArea] = useState(100);
    const [platingThickness, setPlatingThickness] = useState(2.5);
    const [baseMaterialCost, setBaseMaterialCost] = useState(2000);
// calclate values
    const [weightUnit, setWeightUnit] = useState('g');
    const [purityPercentage, setPurityPercentage] = useState(100);
    const [baseValue, setBaseValue] = useState(0);
    const [platingCost, setPlatingCost] = useState(0);
    const [makingChargeAmount, setMakingChargeAmount] = useState(0);
      const [taxAmount, setTaxAmount] = useState(0);
      const [totalValue, setTotalValue] = useState(0);

    
    useEffect(() => {
        const newPurityPercentage = (purity / 24) * 100;
        setPurityPercentage(newPurityPercentage);

        if (calculationType === "solid") {
            // Calculate base value for solid gold
            const newBaseValue = (goldRate * newPurityPercentage) / 100;
            setBaseValue(newBaseValue);

            // Calculate making charges
            const newMakingChargeAmount = (newBaseValue * makingCharges) / 100;
            setMakingChargeAmount(newMakingChargeAmount);

            // Calculate tax
            const valueBeforeTax = newBaseValue + newMakingChargeAmount;
            const newTaxAmount = (valueBeforeTax * taxRate) / 100;
            setTaxAmount(newTaxAmount);

            // Calculate total
            setTotalValue(valueBeforeTax + newTaxAmount);
        } else {
            // Calculate plating cost
            // Gold density is approximately 19.32 g/cm³
            const goldDensity = 19.32; // g/cm³
            const volumeInCubicCm = surfaceArea * (platingThickness / 10000); // Convert microns to cm
            const goldWeightInGrams = volumeInCubicCm * goldDensity;
            const newPlatingCost =
                (goldWeightInGrams * goldRate * newPurityPercentage) / 100;
            setPlatingCost(newPlatingCost);

            // Base value is the base material cost
            setBaseValue(baseMaterialCost);

            // Calculate making charges
            const totalBaseValue = baseMaterialCost + newPlatingCost;
            const newMakingChargeAmount =
                (totalBaseValue * makingCharges) / 100;
            setMakingChargeAmount(newMakingChargeAmount);

            // Calculate tax
            const valueBeforeTax = totalBaseValue + newMakingChargeAmount;
            const newTaxAmount = (valueBeforeTax * taxRate) / 100;
            setTaxAmount(newTaxAmount);

            // Calculate total
            setTotalValue(valueBeforeTax + newTaxAmount);
        }
    }, [
        weight,
        purity,
        goldRate,
        makingCharges,
        taxRate,
        weightUnit,
        calculationType,
        platingThickness,
        surfaceArea,
        baseMaterialCost,
    ]);

    return (
        <AppLayout>
            <Head title="Gold Calulator" />
            <div className=" ">
                <div className="space-y-6">
                    <div className="flex gap-4 p-2 bg-amber-50 rounded-lg">
                        <button
                            className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                                calculationType === "solid"
                                    ? "bg-amber-600 text-white"
                                    : "bg-transparent text-amber-900 hover:bg-amber-100"
                            }`}
                            onClick={() => setCalculationType("solid")}
                        >
                            Solid Gold
                        </button>
                        <button
                            className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                                calculationType === "plated"
                                    ? "bg-amber-600 text-white"
                                    : "bg-transparent text-amber-900 hover:bg-amber-100"
                            }`}
                            onClick={() => setCalculationType("plated")}
                        >
                            Gold Plated
                        </button>
                    </div>
                    {calculationType === "solid" ? (
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <NumberInput
                                    label="Weight"
                                    value={weight}
                                    onChange={setWeight}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <NumberInput
                                label="Surface Area (cm²)"
                                value={surfaceArea}
                                onChange={setSurfaceArea}
                            />
                            <NumberInput
                                label="Plating Thickness (microns)"
                                value={platingThickness}
                                onChange={setPlatingThickness}
                            />
                            <CurrencyInput
                                label="Base Material Cost"
                                value={baseMaterialCost}
                                onChange={setBaseMaterialCost}
                                min={0}
                            />
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Gold Purity (Karat)
                        </label>
                        <div className="mb-1">
                            <input
                                type="range"
                                min={1}
                                max={24}
                                step={0.5}
                                value={purity}
                                onChange={(e) =>
                                    setPurity(parseFloat(e.target.value))
                                }
                                className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                            />
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>1K</span>
                            <span>24K</span>
                        </div>
                        <PurityIndicator purity={purity} />
                    </div>
                    <CurrencyInput
                        label="Gold Rate (per gram)"
                        value={goldRate}
                        onChange={setGoldRate}
                        min={1}
                    />
                    <div className="pt-4">
                        <h2 className="text-xl font-bold text-amber-900">
                            Additional Charges
                        </h2>
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Making Charges (%)
                            </label>
                            <div className="relative group">
                                <Info className="h-4 w-4 text-gray-400" />
                                <div className="absolute left-full ml-2 top-0 w-48 bg-gray-800 text-white text-xs rounded p-2 hidden group-hover:block z-10">
                                    Labor fees charged by jeweler for crafting
                                    the jewelry
                                </div>
                            </div>
                        </div>
                        <input
                            type="number"
                            value={makingCharges}
                            onChange={(e) =>
                                setMakingCharges(parseFloat(e.target.value))
                            }
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200 focus:ring-opacity-50"
                        />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <label className="block text-sm font-medium text-gray-700">
                                Tax Rate (%)
                            </label>
                            <div className="relative group">
                                <Info className="h-4 w-4 text-gray-400" />
                                <div className="absolute left-full ml-2 top-0 w-48 bg-gray-800 text-white text-xs rounded p-2 hidden group-hover:block z-10">
                                    Local taxes applicable on jewelry purchase
                                </div>
                            </div>
                        </div>
                        <input
                            type="number"
                            value={taxRate}
                            onChange={(e) =>
                                setTaxRate(parseFloat(e.target.value))
                            }
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring focus:ring-amber-200 focus:ring-opacity-50"
                        />
                    </div>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg">
                    <Results
                        calculationType={calculationType}
                        weight={weight}
                        weightUnit={weightUnit}
                        purity={purity}
                        purityPercentage={purityPercentage}
                        goldRate={goldRate}
                        baseValue={baseValue}
                        platingCost={platingCost}
                        makingCharges={makingCharges}
                        makingChargeAmount={makingChargeAmount}
                        taxRate={taxRate}
                        taxAmount={taxAmount}
                        totalValue={totalValue}
                        surfaceArea={surfaceArea}
                        platingThickness={platingThickness}
                    />
                </div>
            </div>
        </AppLayout>
    );
}
