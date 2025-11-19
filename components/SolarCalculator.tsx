import React, { useState } from 'react';
import { Calculator, Info, Sun, TreeDeciduous, Cloud, Droplets, IndianRupee, CheckCircle2 } from 'lucide-react';

const SolarCalculator: React.FC = () => {
  const [area, setArea] = useState<string>('1000');
  const [electricityRate, setElectricityRate] = useState<string>('10');
  const [showResults, setShowResults] = useState(false);

  // Constants from requirements
  const SQFT_PER_KW = 100;
  const PANEL_WATT = 320;
  const AVG_SUN_HOURS = 4;
  const DAYS_PER_MONTH = 30;
  const WATER_SAVED_PER_UNIT = 32; 
  const CO2_KG_PER_KWH = 0.82;

  const calculateResults = () => {
    const areaNum = parseFloat(area) || 0;
    const rateNum = parseFloat(electricityRate) || 10;
    
    // Formulas
    const kwRequired = areaNum / SQFT_PER_KW;
    const totalWatts = kwRequired * 1000;
    const panelCount = Math.ceil(totalWatts / PANEL_WATT);
    
    const unitsPerMonth = kwRequired * AVG_SUN_HOURS * DAYS_PER_MONTH;
    const unitsPerYear = unitsPerMonth * 12;
    
    // Financials
    const monthlySavings = unitsPerMonth * rateNum;
    const yearlySavings = unitsPerYear * rateNum;
    const lifetimeSavings = yearlySavings * 25; // 25 years panel life

    // Subsidy Estimator (PM Surya Ghar - Approximate)
    let estimatedSubsidy = 0;
    if (kwRequired <= 1) estimatedSubsidy = 30000;
    else if (kwRequired <= 2) estimatedSubsidy = 60000;
    else if (kwRequired >= 3) estimatedSubsidy = 78000;
    // For values between, it's complex, but simplified tiered logic:
    else if (kwRequired > 1 && kwRequired < 2) estimatedSubsidy = 30000 + ((kwRequired - 1) * 30000);
    else if (kwRequired > 2 && kwRequired < 3) estimatedSubsidy = 60000 + ((kwRequired - 2) * 18000);


    const treesSaved = Math.max(1, Math.round(unitsPerMonth / 100));
    const co2Saved = (unitsPerMonth * CO2_KG_PER_KWH) / 1000; 
    const waterSaved = unitsPerMonth * WATER_SAVED_PER_UNIT;

    return {
      kwRequired,
      panelCount,
      unitsPerMonth,
      treesSaved,
      co2Saved,
      waterSaved,
      monthlySavings,
      lifetimeSavings,
      estimatedSubsidy
    };
  };

  const results = calculateResults();

  const handleCalculate = () => {
    if (!area) return;
    setShowResults(true);
    // Scroll to results
    setTimeout(() => {
      document.getElementById('calc-results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-brand-blue p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Calculator className="w-8 h-8 text-brand-accent" />
          <h3 className="text-2xl font-bold">Solar Savings Calculator</h3>
        </div>
        <p className="text-blue-100">See how much you can save with PM Surya Ghar Yojana</p>
      </div>

      <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-4 space-y-6 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 pr-0 lg:pr-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rooftop Area (Sq. Ft.)
            </label>
            <input
              type="number"
              value={area}
              onChange={(e) => { setArea(e.target.value); setShowResults(false); }}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all text-lg"
              placeholder="e.g., 1000"
              min="100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Electricity Rate (₹/Unit)
            </label>
            <input
              type="number"
              value={electricityRate}
              onChange={(e) => { setElectricityRate(e.target.value); setShowResults(false); }}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all text-lg"
              placeholder="e.g., 10"
            />
          </div>

          <button 
            onClick={handleCalculate}
            className="w-full bg-brand-accent hover:bg-yellow-600 text-white font-bold py-3 rounded-lg shadow-md transition-all transform hover:-translate-y-0.5 active:scale-95"
          >
            Calculate Savings
          </button>

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm mt-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
              <Info className="w-4 h-4 text-brand-accent" />
              Assumptions
            </h4>
            <ul className="space-y-2 text-gray-600">
              <li className="flex justify-between">
                <span>Space Req:</span>
                <span className="font-mono">100 sq.ft/kW</span>
              </li>
              <li className="flex justify-between">
                <span>Sun Hours:</span>
                <span className="font-mono">4 hrs/day</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-8 flex flex-col justify-center" id="calc-results">
          {!showResults ? (
             <div className="text-center py-12 text-gray-400">
                <Sun className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p className="text-lg">Enter your details and click Calculate to see your savings report.</p>
             </div>
          ) : (
          <div className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Highlight Card */}
                <div className="bg-gradient-to-br from-brand-blue to-blue-800 p-5 rounded-xl text-white shadow-lg md:col-span-2">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-blue-200 text-sm font-medium mb-1">Estimated Lifetime Savings (25 Yrs)</p>
                            <h4 className="text-4xl font-bold">₹ {results.lifetimeSavings.toLocaleString()}</h4>
                        </div>
                        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                            <IndianRupee className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/20 flex gap-4">
                         <div>
                            <p className="text-blue-200 text-xs">Monthly Savings</p>
                            <p className="font-bold">₹ {results.monthlySavings.toLocaleString()}</p>
                         </div>
                         <div>
                            <p className="text-brand-accent text-xs font-bold">Govt. Subsidy Benefit*</p>
                            <p className="font-bold text-brand-accent">Up to ₹ {results.estimatedSubsidy.toLocaleString()}</p>
                         </div>
                    </div>
                </div>

                <div className="bg-brand-light p-5 rounded-xl border border-blue-100">
                    <div className="flex items-center gap-3 mb-1">
                        <Sun className="w-5 h-5 text-brand-accent" />
                        <span className="text-sm font-semibold text-brand-blue">System Size</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                        {results.kwRequired.toFixed(2)} kW
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{results.panelCount} Panels needed</div>
                </div>

                <div className="bg-brand-light p-5 rounded-xl border border-blue-100">
                    <div className="flex items-center gap-3 mb-1">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-semibold text-brand-blue">Monthly Generation</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                        {results.unitsPerMonth.toFixed(0)} Units
                    </div>
                    <div className="text-xs text-gray-500 mt-1">100% Bill Reduction Potential</div>
                </div>
            </div>

            <h4 className="mb-4 text-sm font-bold text-gray-500 uppercase tracking-wider">Environmental Impact</h4>
            
            <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-green-50 border border-green-100">
                <TreeDeciduous className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="font-bold text-lg text-gray-900">{results.treesSaved}</div>
                <div className="text-[10px] text-gray-600">Trees Saved</div>
                </div>
                
                <div className="text-center p-4 rounded-lg bg-gray-50 border border-gray-200">
                <Cloud className="w-6 h-6 text-gray-500 mx-auto mb-2" />
                <div className="font-bold text-lg text-gray-900">{results.co2Saved.toFixed(1)}</div>
                <div className="text-[10px] text-gray-600">Tons CO2</div>
                </div>

                <div className="text-center p-4 rounded-lg bg-blue-50 border border-blue-100">
                <Droplets className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <div className="font-bold text-lg text-gray-900">{results.waterSaved < 1000 ? results.waterSaved : (results.waterSaved/1000).toFixed(1) + 'k'}</div>
                <div className="text-[10px] text-gray-600">Liters Water</div>
                </div>
            </div>
            <p className="text-[10px] text-gray-400 mt-4 text-center">*Subsidy amounts are estimates based on PM Surya Ghar scheme. Actuals may vary.</p>
          </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SolarCalculator;