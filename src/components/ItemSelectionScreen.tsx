import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Flat, Item } from '../App';

interface ItemSelectionScreenProps {
  flat: Flat | null;
  onContinue: (items: Item[]) => void;
  onBack: () => void;
}

const defaultItems = [
  { name: 'Refrigerator', baseMonthly: 25 },
  { name: 'TV', baseMonthly: 20 },
  { name: 'Sofa', baseMonthly: 15 },
  { name: 'Beds', baseMonthly: 12 },
  { name: 'AC', baseMonthly: 22 },
  { name: 'Washing Machine', baseMonthly: 18 },
  { name: 'Large Electronics', baseMonthly: 20 },
  { name: 'Other Items', baseMonthly: 10 },
];

export default function ItemSelectionScreen({ flat, onContinue, onBack }: ItemSelectionScreenProps) {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    if (flat && flat.items.length > 0) {
      setItems(flat.items);
    } else {
      setItems(
        defaultItems.map((item, index) => ({
          id: index.toString(),
          name: item.name,
          selected: false,
          value: 0,
          condition: '',
          monthlyFee: item.baseMonthly,
        }))
      );
    }
  }, [flat]);

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const updateValue = (id: string, value: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const baseMonthly = defaultItems.find(d => d.name === item.name)?.baseMonthly || 10;
        const calculatedFee = Math.max(baseMonthly, Math.ceil(value * 0.015));
        return { ...item, value, monthlyFee: calculatedFee };
      }
      return item;
    }));
  };

  const updateCondition = (id: string, condition: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, condition } : item
    ));
  };

  const selectedItems = items.filter(item => item.selected);
  const totalMonthly = selectedItems.reduce((sum, item) => sum + item.monthlyFee, 0);
  const canContinue = selectedItems.length > 0 && 
    selectedItems.every(item => item.value > 0 && item.condition.trim());

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      <div className="bg-white px-6 py-6 border-b border-slate-200 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="text-slate-600">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">Select Items</h1>
            <p className="text-sm text-slate-600">{flat?.name}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-slate-700">
            Select items you want to protect. Add their current value and condition.
          </p>
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            className={`bg-white rounded-2xl border-2 transition-all ${
              item.selected ? 'border-blue-600' : 'border-slate-200'
            }`}
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full px-4 py-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center ${
                  item.selected ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
                }`}>
                  {item.selected && (
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                      <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <span className="font-semibold text-slate-900">{item.name}</span>
              </div>
              <span className="text-sm text-blue-600 font-medium">₹{item.monthlyFee}/mo</span>
            </button>

            {item.selected && (
              <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">
                    Item Value (₹)
                  </label>
                  <input
                    type="number"
                    value={item.value || ''}
                    onChange={(e) => updateValue(item.id, parseInt(e.target.value) || 0)}
                    placeholder="e.g., 25000"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">
                    Current Condition
                  </label>
                  <input
                    type="text"
                    value={item.condition}
                    onChange={(e) => updateCondition(item.id, e.target.value)}
                    placeholder="e.g., Excellent, minor scratches on door"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-slate-600">Monthly Fee</p>
            <p className="text-2xl font-bold text-slate-900">₹{totalMonthly}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-600">Items Selected</p>
            <p className="text-2xl font-bold text-blue-600">{selectedItems.length}</p>
          </div>
        </div>
        <button
          onClick={() => onContinue(items)}
          disabled={!canContinue}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 disabled:opacity-50 disabled:shadow-none active:scale-95 transition-transform"
        >
          Continue to Affidavit
        </button>
      </div>
    </div>
  );
}
