import React, { useState } from 'react';
import { ArrowLeft, Plus, X } from 'lucide-react';
import { Flat } from '../App';

interface AddFlatScreenProps {
  onSubmit: (flat: Omit<Flat, 'id' | 'createdDate'>) => void;
  onBack: () => void;
}

export default function AddFlatScreen({ onSubmit, onBack }: AddFlatScreenProps) {
  const [flatName, setFlatName] = useState('');
  const [address, setAddress] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [studentNames, setStudentNames] = useState<string[]>(['']);

  const addStudentField = () => {
    setStudentNames([...studentNames, '']);
  };

  const removeStudentField = (index: number) => {
    setStudentNames(studentNames.filter((_, i) => i !== index));
  };

  const updateStudentName = (index: number, value: string) => {
    const updated = [...studentNames];
    updated[index] = value;
    setStudentNames(updated);
  };

  const handleSubmit = () => {
    const filteredStudents = studentNames.filter(name => name.trim());
    if (flatName.trim() && address.trim() && ownerName.trim() && filteredStudents.length > 0) {
      onSubmit({
        name: flatName,
        address,
        ownerName,
        studentNames: filteredStudents,
        items: [],
        subscriptionActive: false,
      });
    }
  };

  const isValid = flatName.trim() && address.trim() && ownerName.trim() && 
    studentNames.some(name => name.trim());

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white px-6 py-6 border-b border-slate-200">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="text-slate-600">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-slate-900">Add New Flat</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Flat Name / Number
          </label>
          <input
            type="text"
            value={flatName}
            onChange={(e) => setFlatName(e.target.value)}
            placeholder="e.g., 3B, Ground Floor"
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Full Address
          </label>
          <select
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="">Select society</option>
            <option value="Abode Valley">Abode Valley</option>
            <option value="Estancia">Estancia</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Owner Name
          </label>
          <input
            type="text"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder="e.g., Rajesh Kumar"
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-slate-700">
              Student Names
            </label>
            <button
              onClick={addStudentField}
              className="text-blue-600 text-sm font-medium flex items-center gap-1"
            >
              <Plus size={16} />
              Add
            </button>
          </div>
          <div className="space-y-3">
            {studentNames.map((name, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => updateStudentName(index, e.target.value)}
                  placeholder={`Student ${index + 1}`}
                  className="flex-1 px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600"
                />
                {studentNames.length > 1 && (
                  <button
                    onClick={() => removeStudentField(index)}
                    className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-600"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-4">
        <button
          onClick={handleSubmit}
          disabled={!isValid}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 disabled:opacity-50 disabled:shadow-none active:scale-95 transition-transform"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}
