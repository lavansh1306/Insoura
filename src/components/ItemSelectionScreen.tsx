import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Flat, Item } from '../App';
import ItemDetailsScreen from './ItemDetailsScreen';

interface ItemSelectionScreenProps {
  flat: Flat | null;
  onContinue: (items: Item[]) => void;
  onBack: () => void;
}

const defaultItems = [
  { name: 'Refrigerator', baseMonthly: 25 },
  { name: 'TV', baseMonthly: 20 },
  { name: 'Sofa', baseMonthly: 15 },
  { name: 'Bed', baseMonthly: 12 },
  { name: 'Fans', baseMonthly: 6 },
  { name: 'AC', baseMonthly: 22 },
  { name: 'Geyser', baseMonthly: 8 },
  { name: 'Washing Machine', baseMonthly: 18 },
  { name: 'Stove', baseMonthly: 5 },
  { name: 'Large Electronics', baseMonthly: 20 },
  { name: 'Other Items', baseMonthly: 10 },
];

export default function ItemSelectionScreen({
  flat,
  onContinue,
  onBack,
}: ItemSelectionScreenProps) {
  const [items, setItems] = useState<Item[]>([]);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  useEffect(() => {
    if (flat && flat.items && flat.items.length > 0) {
      setItems(flat.items);
    } else {
      setItems(
        defaultItems.map((item, index) => ({
          id: index.toString(),
          name: item.name,
          selected: false,
          value: 0,
          quantity: 1,
          condition: '',
          monthlyFee: item.baseMonthly,
        }))
      );
    }
  }, [flat]);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, selected: !it.selected } : it
      )
    );
  };

  const updateValue = (id: string, value: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const baseMonthly =
            defaultItems.find((d) => d.name === item.name)?.baseMonthly || 10;
          const qty = item.quantity || 1;
          const calculatedFee = Math.max(
            baseMonthly,
            Math.ceil(value * qty * 0.015)
          );
          return { ...item, value, monthlyFee: calculatedFee };
        }
        return item;
      })
    );
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const baseMonthly =
            defaultItems.find((d) => d.name === item.name)?.baseMonthly || 10;
          const val = item.value || 0;
          const calculatedFee = Math.max(
            baseMonthly,
            Math.ceil(val * quantity * 0.015)
          );
          return { ...item, quantity, monthlyFee: calculatedFee };
        }
        return item;
      })
    );
  };

  const updateName = (id: string, name: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, name } : item))
    );
  };

  const openAssessment = (item: Item) => {
    setEditingItem({ ...item });
  };

  const handleSaveAssessment = (updated: Item) => {
    setItems((curr) =>
      curr.map((it) => {
        if (it.id === updated.id) {
          const val = updated.value || it.value || 0;
          const qty = updated.quantity || it.quantity || 1;
          const baseMonthly =
            defaultItems.find((d) => d.name === it.name)?.baseMonthly || 10;
          const calculatedFee = Math.max(
            baseMonthly,
            Math.ceil(val * qty * 0.015)
          );
          return {
            ...it,
            ...updated,
            value: val,
            quantity: qty,
            monthlyFee: calculatedFee,
          };
        }
        return it;
      })
    );
    setEditingItem(null);
  };

  const addCustomItem = () => {
    const newItem: Item = {
      id: Date.now().toString(),
      name: '',
      selected: true,
      value: 0,
      quantity: 1,
      isCustom: true,
      condition: '',
      monthlyFee: 10,
    };
    setItems((prev) => [...prev, newItem]);
  };

  const selectedItems = items.filter((i) => i.selected);
  const totalMonthly = selectedItems.reduce((s, it) => s + it.monthlyFee, 0);
  const canContinue =
    selectedItems.length > 0 &&
    selectedItems.every(
      (it) =>
        (it.value || 0) > 0 &&
        (it.quantity || 0) > 0 &&
        (it.condition || '').trim() &&
        (!it.isCustom || (it.name || '').trim())
    );

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      <div className="bg-white px-6 py-6 border-b border-slate-200 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={onBack}
            className="text-slate-600"
            type="button"
          >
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
            Select items you want to protect. Add their current value and
            condition.
          </p>
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            className={`bg-white rounded-2xl border-2 ${
              item.selected ? 'border-blue-600' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between px-4 py-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex items-center gap-3"
                >
                  <div
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center ${
                      item.selected
                        ? 'bg-blue-600 border-blue-600'
                        : 'border-slate-300'
                    }`}
                  >
                    {item.selected && (
                      <svg
                        width="14"
                        height="10"
                        viewBox="0 0 14 10"
                        fill="none"
                      >
                        <path
                          d="M1 5L5 9L13 1"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                  <div className="ml-2 font-semibold text-slate-900">
                    {item.isCustom ? item.name || 'Custom Item' : item.name}
                  </div>
                </button>
              </div>
              <div className="text-sm text-blue-600 font-medium">
                ₹{item.monthlyFee}/mo
              </div>
            </div>

            {item.selected && (
              <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-4">
                {item.isCustom && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-2">
                      Item Name
                    </label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateName(item.id, e.target.value)}
                      placeholder="e.g., Dining Table"
                      className="w-full px-4 py-2 bg-slate-50 border rounded-lg"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">
                    Item Value (₹)
                  </label>
                  <input
                    type="number"
                    value={item.value || ''}
                    onChange={(e) =>
                      updateValue(item.id, parseInt(e.target.value || '0'))
                    }
                    placeholder="e.g., 25000"
                    className="w-full px-4 py-2 bg-slate-50 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={item.quantity || 1}
                    onChange={(e) =>
                      updateQuantity(item.id, parseInt(e.target.value || '1'))
                    }
                    className="w-32 px-4 py-2 bg-slate-50 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-2">
                    Current Condition
                  </label>
                  <div className="flex gap-3 items-center">
                    <input
                      type="text"
                      value={item.condition}
                      readOnly
                      placeholder="Assess condition using the assessment tool"
                      className="flex-1 px-4 py-2 bg-slate-50 border rounded-lg"
                    />
                    <button
                      type="button"
                      onMouseDown={(e) => e.stopPropagation()}
                      onTouchStart={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        openAssessment(item);
                      }}
                      className="px-3 py-2 bg-blue-600 text-white rounded-lg whitespace-nowrap"
                    >
                      Assess
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        <div className="px-6">
          <button
            type="button"
            onClick={addCustomItem}
            className="w-full mt-2 mb-6 bg-white border border-dashed border-slate-300 rounded-xl py-3"
          >
            + Add custom item
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-slate-600">Monthly Fee</p>
            <p className="text-2xl font-bold text-slate-900">₹{totalMonthly}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-600">Items Selected</p>
            <p className="text-2xl font-bold text-blue-600">
              {selectedItems.length}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onContinue(items)}
          disabled={!canContinue}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg disabled:opacity-50"
        >
          Continue to Affidavit
        </button>
      </div>

      {editingItem && (
        <ItemDetailsScreen
          item={editingItem}
          onSave={handleSaveAssessment}
          onCancel={() => setEditingItem(null)}
        />
      )}
    </div>
  );
}
