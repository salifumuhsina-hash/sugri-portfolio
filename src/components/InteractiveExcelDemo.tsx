import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Plus, 
  Trash2, 
  RefreshCw, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle,
  BarChart3,
  Download
} from 'lucide-react';

interface RowItem {
  id: number;
  itemCode: string;
  name: string;
  costPrice: number;
  sellingPrice: number;
  quantity: number;
  minStock: number;
}

export const InteractiveExcelDemo: React.FC = () => {
  const initialRows: RowItem[] = [
    { id: 1, itemCode: 'TM-001', name: 'Savanna Shea Butter (500g Jar)', costPrice: 25.00, sellingPrice: 45.00, quantity: 18, minStock: 10 },
    { id: 2, itemCode: 'TM-002', name: 'Tamale Northern Smock (Handwoven)', costPrice: 180.00, sellingPrice: 320.00, quantity: 4, minStock: 5 },
    { id: 3, itemCode: 'TM-003', name: 'Savanna Honey Pure (1 Litre)', costPrice: 35.00, sellingPrice: 65.00, quantity: 24, minStock: 8 },
    { id: 4, itemCode: 'TM-004', name: 'Moringa Herbal Extract Powder', costPrice: 15.00, sellingPrice: 30.00, quantity: 3, minStock: 6 },
    { id: 5, itemCode: 'TM-005', name: 'Alhassan Organic Rice (5kg Bag)', costPrice: 45.00, sellingPrice: 70.00, quantity: 12, minStock: 10 },
  ];

  const [rows, setRows] = useState<RowItem[]>(initialRows);
  const [taxRate, setTaxRate] = useState<number>(0.05); // 5% VAT / levy
  const [activeTab, setActiveTab] = useState<'sheet' | 'chart' | 'formulas'>('sheet');

  const updateRow = (id: number, field: keyof RowItem, value: any) => {
    setRows(rows.map(row => {
      if (row.id === id) {
        return { ...row, [field]: value };
      }
      return row;
    }));
  };

  const addRow = () => {
    const nextId = rows.length > 0 ? Math.max(...rows.map(r => r.id)) + 1 : 1;
    const itemCode = `TM-00${nextId}`;
    setRows([
      ...rows,
      {
        id: nextId,
        itemCode,
        name: 'New Store Product',
        costPrice: 20.00,
        sellingPrice: 35.00,
        quantity: 10,
        minStock: 5
      }
    ]);
  };

  const removeRow = (id: number) => {
    if (rows.length <= 1) return;
    setRows(rows.filter(r => r.id !== id));
  };

  const resetData = () => {
    setRows(initialRows);
  };

  // Calculations
  const totalCost = rows.reduce((sum, r) => sum + (r.costPrice * r.quantity), 0);
  const totalRevenue = rows.reduce((sum, r) => sum + (r.sellingPrice * r.quantity), 0);
  const grossProfit = totalRevenue - totalCost;
  const estimatedTax = totalRevenue * taxRate;
  const netProfit = grossProfit - estimatedTax;
  const overallMargin = totalRevenue > 0 ? ((grossProfit / totalRevenue) * 100) : 0;
  const lowStockCount = rows.filter(r => r.quantity <= r.minStock).length;

  return (
    <section id="excel-demo" className="py-20 bg-stone-900/60 border-t border-stone-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>LIVE INTERACTIVE SPREADSHEET DEMO</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Test Real-Time Formulas & Calculation Logic
          </h2>
          <p className="text-stone-300 text-sm sm:text-base">
            Try editing the quantities and prices below. See how automated formulas, autofill IDs, margin percentages, and low-stock triggers calculate instantly—built custom for shops and enterprises.
          </p>
        </div>

        {/* Excel Simulator Container */}
        <div className="rounded-3xl bg-stone-950 border border-stone-800 shadow-2xl overflow-hidden">
          
          {/* Spreadsheet App Top Toolbar */}
          <div className="bg-stone-900 px-6 py-4 border-b border-stone-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                  Tamale_Retail_Sales_Inventory_Workbook.xlsx
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono">
                    Auto-Calculated
                  </span>
                </h3>
                <p className="text-xs text-stone-400">Designed by Salifu Umar Muhsina Sugri</p>
              </div>
            </div>

            {/* View Switchers & Controls */}
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg bg-stone-950 p-1 border border-stone-800 text-xs">
                <button
                  onClick={() => setActiveTab('sheet')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                    activeTab === 'sheet'
                      ? 'bg-emerald-500 text-stone-950 font-bold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Sheet Grid
                </button>
                <button
                  onClick={() => setActiveTab('chart')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                    activeTab === 'chart'
                      ? 'bg-emerald-500 text-stone-950 font-bold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Chartboard
                </button>
                <button
                  onClick={() => setActiveTab('formulas')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                    activeTab === 'formulas'
                      ? 'bg-emerald-500 text-stone-950 font-bold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Formula Logic
                </button>
              </div>

              <button
                onClick={resetData}
                className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white border border-stone-700 transition-colors"
                title="Reset to default values"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-stone-900/40 border-b border-stone-800/80">
            <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
              <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">Total Stock Value</p>
              <p className="font-display font-extrabold text-xl sm:text-2xl text-white mt-1">
                GH₵ {totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-[10px] text-stone-500 mt-0.5">Formula: =SUM(F2:F{rows.length + 1})</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
              <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">Gross Profit</p>
              <p className="font-display font-extrabold text-xl sm:text-2xl text-emerald-400 mt-1">
                GH₵ {grossProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-[10px] text-emerald-500/80 mt-0.5">{overallMargin.toFixed(1)}% Avg Profit Margin</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
              <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">Estimated Net Profit</p>
              <p className="font-display font-extrabold text-xl sm:text-2xl text-amber-400 mt-1">
                GH₵ {netProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-[10px] text-stone-500 mt-0.5">After {(taxRate * 100).toFixed(0)}% Business Tax</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
              <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">Inventory Health</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`font-display font-extrabold text-xl sm:text-2xl ${lowStockCount > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {lowStockCount > 0 ? `${lowStockCount} Low Stock` : 'Stock OK'}
                </span>
              </div>
              <p className="text-[10px] text-stone-500 mt-0.5">Auto-flags items below minimum</p>
            </div>
          </div>

          {/* Tab 1: Sheet Grid View */}
          {activeTab === 'sheet' && (
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-stone-900 text-stone-300 border-b border-stone-800 font-semibold">
                      <th className="py-3 px-3 text-stone-400"># (Autofill)</th>
                      <th className="py-3 px-3">Item Code</th>
                      <th className="py-3 px-4 min-w-[220px]">Product / Service Name</th>
                      <th className="py-3 px-3">Cost Price (GH₵)</th>
                      <th className="py-3 px-3">Selling Price (GH₵)</th>
                      <th className="py-3 px-3">Qty</th>
                      <th className="py-3 px-3">Subtotal (GH₵)</th>
                      <th className="py-3 px-3">Margin %</th>
                      <th className="py-3 px-3">Stock Alert</th>
                      <th className="py-3 px-2 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/80 font-mono">
                    {rows.map((row, idx) => {
                      const subtotal = row.sellingPrice * row.quantity;
                      const marginPct = row.sellingPrice > 0 
                        ? (((row.sellingPrice - row.costPrice) / row.sellingPrice) * 100)
                        : 0;
                      const isLowStock = row.quantity <= row.minStock;

                      return (
                        <tr key={row.id} className="hover:bg-stone-900/50 transition-colors">
                          {/* Auto row number */}
                          <td className="py-2.5 px-3 text-stone-500">{idx + 1}</td>
                          
                          {/* Item code */}
                          <td className="py-2.5 px-3 text-stone-400">{row.itemCode}</td>
                          
                          {/* Product name */}
                          <td className="py-2.5 px-4 font-sans font-medium text-stone-200">
                            <input
                              type="text"
                              value={row.name}
                              onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                              className="w-full bg-stone-900 border border-transparent hover:border-stone-700 focus:border-emerald-500 rounded px-2 py-1 text-xs text-stone-100 focus:outline-none transition-colors"
                            />
                          </td>

                          {/* Cost Price */}
                          <td className="py-2.5 px-3">
                            <input
                              type="number"
                              min="1"
                              step="1"
                              value={row.costPrice}
                              onChange={(e) => updateRow(row.id, 'costPrice', Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-20 bg-stone-900 border border-stone-800 hover:border-stone-700 focus:border-emerald-500 rounded px-2 py-1 text-xs text-stone-200 focus:outline-none"
                            />
                          </td>

                          {/* Selling Price */}
                          <td className="py-2.5 px-3">
                            <input
                              type="number"
                              min="1"
                              step="1"
                              value={row.sellingPrice}
                              onChange={(e) => updateRow(row.id, 'sellingPrice', Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-20 bg-stone-900 border border-stone-800 hover:border-stone-700 focus:border-emerald-500 rounded px-2 py-1 text-xs text-emerald-400 font-semibold focus:outline-none"
                            />
                          </td>

                          {/* Quantity */}
                          <td className="py-2.5 px-3">
                            <input
                              type="number"
                              min="0"
                              value={row.quantity}
                              onChange={(e) => updateRow(row.id, 'quantity', Math.max(0, parseInt(e.target.value) || 0))}
                              className="w-16 bg-stone-900 border border-stone-800 hover:border-stone-700 focus:border-emerald-500 rounded px-2 py-1 text-xs text-amber-300 font-bold focus:outline-none text-center"
                            />
                          </td>

                          {/* Auto Calculated Subtotal */}
                          <td className="py-2.5 px-3 font-semibold text-white">
                            GH₵ {subtotal.toFixed(2)}
                          </td>

                          {/* Calculated Margin */}
                          <td className="py-2.5 px-3">
                            <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                              marginPct >= 40 
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                                : marginPct >= 20 
                                ? 'bg-amber-950 text-amber-400 border border-amber-800'
                                : 'bg-rose-950 text-rose-400 border border-rose-800'
                            }`}>
                              {marginPct.toFixed(1)}%
                            </span>
                          </td>

                          {/* Stock Status Alert */}
                          <td className="py-2.5 px-3 font-sans">
                            {isLowStock ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 px-2 py-0.5 rounded bg-rose-950/60 border border-rose-800">
                                <AlertCircle className="w-3 h-3" />
                                Reorder ({row.quantity}/{row.minStock})
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/40">
                                <CheckCircle2 className="w-3 h-3" />
                                Optimal
                              </span>
                            )}
                          </td>

                          {/* Delete Button */}
                          <td className="py-2.5 px-2 text-right">
                            <button
                              onClick={() => removeRow(row.id)}
                              disabled={rows.length <= 1}
                              className="p-1.5 text-stone-500 hover:text-rose-400 transition-colors disabled:opacity-30 disabled:hover:text-stone-500"
                              title="Delete Row"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Add Row Action */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-800">
                <button
                  id="excel-add-product-btn"
                  onClick={addRow}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-850 text-emerald-400 text-xs font-bold border border-stone-800 hover:border-emerald-500/40 transition-all shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product Row</span>
                </button>

                <div className="flex items-center gap-3 text-xs text-stone-400">
                  <span>Custom Tax Rate:</span>
                  <select
                    value={taxRate}
                    onChange={(e) => setTaxRate(parseFloat(e.target.value))}
                    className="bg-stone-900 border border-stone-800 rounded-lg px-2.5 py-1 text-stone-200 focus:outline-none"
                  >
                    <option value="0.00">0% (Tax Exempt)</option>
                    <option value="0.05">5% (SME Flat Rate)</option>
                    <option value="0.125">12.5% (Standard VAT)</option>
                    <option value="0.15">15% (Full Commercial)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Visual Chartboard */}
          {activeTab === 'chart' && (
            <div className="p-6 space-y-6">
              <div>
                <h4 className="font-display font-bold text-base text-white mb-2">
                  Revenue Contribution by Product (Chartboard)
                </h4>
                <p className="text-xs text-stone-400">
                  Visual representation of stock value across inventory lines.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {rows.map((row) => {
                  const revenue = row.sellingPrice * row.quantity;
                  const pct = totalRevenue > 0 ? (revenue / totalRevenue) * 100 : 0;
                  return (
                    <div key={row.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-stone-200">{row.name} ({row.itemCode})</span>
                        <span className="font-mono text-emerald-400">GH₵ {revenue.toFixed(2)} ({pct.toFixed(1)}%)</span>
                      </div>
                      <div className="w-full bg-stone-900 rounded-full h-3 overflow-hidden border border-stone-800">
                        <div
                          className="bg-gradient-to-r from-emerald-500 to-amber-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(4, pct)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 3: Formula Explanation */}
          {activeTab === 'formulas' && (
            <div className="p-6 space-y-4">
              <h4 className="font-display font-bold text-base text-white">
                How These Excel Formulas Are Engineered for Your Business:
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-1.5">
                  <p className="text-emerald-400 font-bold">1. Auto-Calculated Subtotal</p>
                  <p className="text-stone-300 font-sans text-xs">Formula: <code className="text-amber-300 bg-stone-950 px-1.5 py-0.5 rounded">=E2*F2</code></p>
                  <p className="text-stone-400 font-sans text-[11px]">Multiplies current selling price with inventory on hand.</p>
                </div>

                <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-1.5">
                  <p className="text-emerald-400 font-bold">2. Profit Margin Percentage</p>
                  <p className="text-stone-300 font-sans text-xs">Formula: <code className="text-amber-300 bg-stone-950 px-1.5 py-0.5 rounded">=((E2-D2)/E2)*100</code></p>
                  <p className="text-stone-400 font-sans text-[11px]">Identifies high-profit versus low-margin stock lines.</p>
                </div>

                <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-1.5">
                  <p className="text-emerald-400 font-bold">3. Reorder Trigger Rule</p>
                  <p className="text-stone-300 font-sans text-xs">Formula: <code className="text-amber-300 bg-stone-950 px-1.5 py-0.5 rounded">=IF(F2&lt;=G2, "REORDER", "OK")</code></p>
                  <p className="text-stone-400 font-sans text-[11px]">Prevents stockouts before hot-selling items run out.</p>
                </div>

                <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-1.5">
                  <p className="text-emerald-400 font-bold">4. Master Total Auto-Sum</p>
                  <p className="text-stone-300 font-sans text-xs">Formula: <code className="text-amber-300 bg-stone-950 px-1.5 py-0.5 rounded">=SUM(G2:G100)</code></p>
                  <p className="text-stone-400 font-sans text-[11px]">Automatically updates total revenue when any row is modified.</p>
                </div>
              </div>
            </div>
          )}

          {/* Footer Call-to-action */}
          <div className="bg-stone-900/80 px-6 py-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-stone-400">
              Need a custom automated Excel sheet tailored for your shop, clinic, school, or NGO?
            </span>
            <a
              id="excel-demo-hire-btn"
              href="#contact"
              className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold transition-colors shadow-sm"
            >
              Order Custom Excel Ledger (From GH₵ 150)
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
