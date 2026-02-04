import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Item } from '../App';

interface ItemDetailsScreenProps {
  item: Item;
  onSave: (updated: Item) => void;
  onCancel: () => void;
}

export default function ItemDetailsScreen({ item, onSave, onCancel }: ItemDetailsScreenProps) {
  const [photos, setPhotos] = useState<string[]>(item.photos || []);
  const [age, setAge] = useState<number>(0);
  const [working, setWorking] = useState<boolean>(true);
  const [cosmetic, setCosmetic] = useState<'none'|'minor'|'major'>('none');
  const [accessories, setAccessories] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>(item.condition || '');

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const readers: Promise<string>[] = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      readers.push(new Promise<string>((res) => {
        const reader = new FileReader();
        reader.onload = () => res(String(reader.result || ''));
        reader.readAsDataURL(f);
      }));
    }
    Promise.all(readers).then((r: string[]) => setPhotos([...photos, ...r]));
  };

  const estimateValue = () => {
    // Basic heuristic: start from provided item.value or 10000 fallback
    let base = item.value > 0 ? item.value : 10000;
    // age reduces value 5% per year up to 70%
    base = Math.round(base * Math.max(0.3, 1 - age * 0.05));
    // working or not
    if (!working) base = Math.round(base * 0.2);
    // cosmetic damage
    if (cosmetic === 'minor') base = Math.round(base * 0.9);
    if (cosmetic === 'major') base = Math.round(base * 0.6);
    // accessories add small bump
    if (accessories) base = Math.round(base * 1.05);
    return base;
  };

  const handleSave = () => {
    const estimated = estimateValue();
    const updated: Item = {
      ...item,
      value: estimated,
      condition: notes || `${working ? 'Working' : 'Not working'}; ${cosmetic} cosmetic; age ${age}yrs` ,
      photos,
    };
    onSave(updated);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-auto">
      <div className="bg-white px-6 py-4 border-b border-slate-200 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button onClick={onCancel} className="text-slate-600">
            <X size={24} />
          </button>
          <h1 className="text-lg font-bold">Assess {item.name || 'Item'}</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">Upload Pictures</label>
          <input type="file" accept="image/*" multiple onChange={(e) => handleFiles(e)} />
          <div className="flex gap-2 flex-wrap mt-2">
            {photos.map((p: string, i: number) => (
              <img key={i} src={p} className="w-28 h-20 object-cover rounded-lg border" alt={`photo-${i}`} />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Approx Age (years)</label>
          <input type="number" min={0} value={age} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAge(parseInt(e.target.value || '0'))}
            className="w-32 px-3 py-2 bg-slate-50 border rounded-lg" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Working Condition</label>
          <div className="flex gap-3 mt-2">
            <button onClick={() => setWorking(true)} className={`px-3 py-2 rounded-lg ${working ? 'bg-blue-600 text-white' : 'bg-slate-50'}`}>Working</button>
            <button onClick={() => setWorking(false)} className={`px-3 py-2 rounded-lg ${!working ? 'bg-blue-600 text-white' : 'bg-slate-50'}`}>Not working</button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Cosmetic Damage</label>
          <div className="flex gap-3 mt-2">
            <button onClick={() => setCosmetic('none')} className={`px-3 py-2 rounded-lg ${cosmetic === 'none' ? 'bg-blue-600 text-white' : 'bg-slate-50'}`}>None</button>
            <button onClick={() => setCosmetic('minor')} className={`px-3 py-2 rounded-lg ${cosmetic === 'minor' ? 'bg-blue-600 text-white' : 'bg-slate-50'}`}>Minor</button>
            <button onClick={() => setCosmetic('major')} className={`px-3 py-2 rounded-lg ${cosmetic === 'major' ? 'bg-blue-600 text-white' : 'bg-slate-50'}`}>Major</button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Accessories Present?</label>
          <div className="flex gap-3 mt-2">
            <button onClick={() => setAccessories(true)} className={`px-3 py-2 rounded-lg ${accessories ? 'bg-blue-600 text-white' : 'bg-slate-50'}`}>Yes</button>
            <button onClick={() => setAccessories(false)} className={`px-3 py-2 rounded-lg ${!accessories ? 'bg-blue-600 text-white' : 'bg-slate-50'}`}>No</button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Notes / Condition Summary</label>
          <textarea value={notes} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)} rows={3}
            className="w-full px-4 py-2 bg-slate-50 border rounded-lg" placeholder="Additional details..." />
        </div>

        <div>
          <p className="text-sm text-slate-600">Estimated value based on answers:</p>
          <p className="text-2xl font-bold">₹{estimateValue()}</p>
        </div>

        <div className="pt-4">
          <button onClick={handleSave} className="w-full bg-blue-600 text-white py-3 rounded-lg">Save Assessment</button>
        </div>
      </div>
    </div>
  );
}
