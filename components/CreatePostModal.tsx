import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData, Initiative } from '../contexts/DataContext';
import { UserCircleIcon, XIcon, ImageIcon, VideoIcon } from '../constants';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  postType: 'TeacherUpdate' | 'NGO' | 'Student';
  taggedInitiative?: Initiative | null;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose, postType, taggedInitiative }) => {
  const { currentUser } = useAuth();
  const { addPost } = useData();
  const [content, setContent] = useState('');
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | undefined>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (taggedInitiative) {
        setContent(`Update on: ${taggedInitiative.title}\n\n`);
    } else {
        setContent('');
    }
  }, [taggedInitiative, isOpen]);

  useEffect(() => {
    if (mediaFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMediaPreview(reader.result as string);
      };
      reader.readAsDataURL(mediaFile);
    } else {
      setMediaPreview(null);
    }
  }, [mediaFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaFile(file);
      setMediaType(file.type.startsWith('image') ? 'image' : 'video');
    }
  };

  const handlePost = () => {
    if (!content.trim() && !mediaFile) {
      alert("Please add some content or media to your post.");
      return;
    }
    if (!currentUser) return;

    addPost({
      userId: currentUser.id,
      userName: currentUser.name,
      authorRole: currentUser.role,
      content,
      mediaUrl: mediaPreview || undefined,
      mediaType,
      taggedInitiativeId: taggedInitiative?.id
    });

    // Reset state and close modal
    setContent('');
    setMediaFile(null);
    setMediaPreview(null);
    setMediaType(undefined);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-brown-dark">Create a Post</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-brown-light/20">
            <XIcon className="w-6 h-6 text-brown-dark/80" />
          </button>
        </div>
        
        <div className="p-4 overflow-y-auto">
          <div className="flex items-center space-x-3">
            <UserCircleIcon className="w-12 h-12 text-brown-light" />
            <div>
              <p className="font-bold text-brown-dark">{currentUser?.name}</p>
              <p className="text-sm text-brown-dark/70">{currentUser?.school || currentUser?.role}</p>
            </div>
          </div>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`Share an update...`}
            className="w-full h-24 mt-4 p-2 border-none focus:ring-0 resize-none text-lg"
          />

          {mediaPreview && (
            <div className="mt-4 relative">
              {mediaType === 'image' ? (
                <img src={mediaPreview} alt="Preview" className="w-full rounded-lg max-h-72 object-contain" />
              ) : (
                <video src={mediaPreview} controls className="w-full rounded-lg max-h-72" />
              )}
              <button onClick={() => setMediaFile(null)} className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1.5 hover:bg-opacity-75">
                <XIcon className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="p-4 border-t">
             <div className="flex items-center space-x-4 border rounded-lg p-3 justify-between">
                <p className="font-semibold text-brown-dark/80">Add to your post:</p>
                <div className="flex items-center space-x-3">
                    <button onClick={() => fileInputRef.current?.click()} className="p-2 rounded-full hover:bg-green-light/20">
                        <ImageIcon className="w-7 h-7 text-green-dark" />
                    </button>
                    <button onClick={() => fileInputRef.current?.click()} className="p-2 rounded-full hover:bg-green-light/20">
                        <VideoIcon className="w-7 h-7 text-green-light" />
                    </button>
                </div>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,video/*" className="hidden" />
        </div>

        <div className="p-4">
          <button
            onClick={handlePost}
            disabled={!content.trim() && !mediaFile}
            className="w-full bg-gradient-blue text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:from-brown-light disabled:to-brown-dark disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;