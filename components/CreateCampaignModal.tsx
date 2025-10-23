import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { UserCircleIcon, XIcon } from '../constants';

interface CreateInitiativeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateInitiativeModal: React.FC<CreateInitiativeModalProps> = ({ isOpen, onClose }) => {
  const { currentUser } = useAuth();
  const { addInitiative } = useData();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  if (!isOpen || !currentUser) return null;

  const handlePost = () => {
    if (!title.trim() || !content.trim()) {
      alert("Please provide a title and content for your initiative.");
      return;
    }

    addInitiative({
      ngoId: currentUser.id,
      title,
      content,
    }, currentUser);

    // Reset state and close modal
    setTitle('');
    setContent('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-brown-dark">Create an Initiative</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-brown-light/20">
            <XIcon className="w-6 h-6 text-brown-dark" />
          </button>
        </div>
        
        <div className="p-4 overflow-y-auto">
          <div className="flex items-center space-x-3">
            <UserCircleIcon className="w-12 h-12 text-brown-light" />
            <div>
              <p className="font-bold text-brown-dark">{currentUser.name}</p>
              <p className="text-sm text-brown-dark/70">{currentUser.role}</p>
            </div>
          </div>
            
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Initiative Title (e.g., River Cleanup Drive)"
            className="w-full mt-4 p-2 text-lg font-semibold border rounded-md focus:ring-blue-dark focus:border-blue-dark"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`Describe your initiative goals and how schools can participate...`}
            className="w-full h-32 mt-4 p-2 border rounded-md focus:ring-0 resize-none"
          />
        </div>

        <div className="p-4 border-t">
          <button
            onClick={handlePost}
            disabled={!content.trim() || !title.trim()}
            className="w-full bg-gradient-blue text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:from-brown-light disabled:to-brown-dark disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none"
          >
            Publish Initiative
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateInitiativeModal;