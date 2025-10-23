import React, { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { XIcon } from '../constants';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: { title: string; description: string } | null;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose, initialData }) => {
  const { addEcoTask } = useData();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [points, setPoints] = useState(10);
  const [requiredLevel, setRequiredLevel] = useState(1);
  const [badgeAwarded, setBadgeAwarded] = useState('');
  const [impactType, setImpactType] = useState<'trees' | 'waste' | 'water' | 'energy' | 'community' | ''>('');
  const [impactValue, setImpactValue] = useState(0);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
    }
  }, [initialData]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPoints(10);
    setRequiredLevel(1);
    setBadgeAwarded('');
    setImpactType('');
    setImpactValue(0);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEcoTask({
      title,
      description,
      points,
      requiredLevel,
      badgeAwarded: badgeAwarded || undefined,
      impactType: impactType || undefined,
      impactValue: impactValue || undefined,
      type: 'upload', // Only 'upload' type is supported through this form for now
    });
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-brown-dark">Create New Eco-Task</h2>
          <button onClick={handleClose} className="p-2 rounded-full hover:bg-brown-light/20">
            <XIcon className="w-6 h-6 text-brown-dark" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
            <div>
                <label className="font-semibold">Task Title</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="w-full mt-1 p-2 border rounded-md" />
            </div>
            <div>
                <label className="font-semibold">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} required rows={3} className="w-full mt-1 p-2 border rounded-md" />
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                    <label className="font-semibold">Points Awarded</label>
                    <input type="number" value={points} onChange={e => setPoints(Number(e.target.value))} required min="0" className="w-full mt-1 p-2 border rounded-md" />
                </div>
                 <div>
                    <label className="font-semibold">Required Level</label>
                    <input type="number" value={requiredLevel} onChange={e => setRequiredLevel(Number(e.target.value))} required min="1" className="w-full mt-1 p-2 border rounded-md" />
                </div>
             </div>
              <div>
                <label className="font-semibold">Badge Awarded (Optional)</label>
                <input type="text" value={badgeAwarded} onChange={e => setBadgeAwarded(e.target.value)} placeholder="e.g., Beach Cleaner" className="w-full mt-1 p-2 border rounded-md" />
            </div>
            <div className="p-3 bg-brown-light/20 rounded-lg border">
                 <p className="font-semibold mb-2">Impact Tracking (Optional)</p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium">Impact Type</label>
                        <select value={impactType} onChange={e => setImpactType(e.target.value as any)} className="w-full mt-1 p-2 border rounded-md bg-white">
                            <option value="">None</option>
                            <option value="trees">Trees Planted</option>
                            <option value="waste">Waste Recycled (kg)</option>
                            <option value="water">Water Saved (liters)</option>
                            <option value="energy">Energy Conserved (kWh)</option>
                            <option value="community">Community Action</option>
                        </select>
                    </div>
                     <div>
                        <label className="text-sm font-medium">Impact Value</label>
                        <input type="number" value={impactValue} onChange={e => setImpactValue(Number(e.target.value))} min="0" className="w-full mt-1 p-2 border rounded-md" />
                    </div>
                 </div>
            </div>

            <div className="pt-4 border-t mt-4">
                <button type="submit" className="w-full bg-gradient-blue text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
                    Save Task
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;