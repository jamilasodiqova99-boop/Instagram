import React, { useState } from 'react';
import { X, Image as ImageIcon, MapPin, Smile, Globe, ChevronDown, Check } from 'lucide-react';
import { User, Post } from '../types';

interface CreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  onPostCreate: (newPost: Omit<Post, 'id' | 'user' | 'likesCount' | 'comments' | 'createdAt' | 'likesList'> & { location?: string }) => void;
}

export default function CreateModal({
  isOpen,
  onClose,
  currentUser,
  onPostCreate,
}: CreateModalProps) {
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [selectedPresetUrl, setSelectedPresetUrl] = useState('');
  const [activeStep, setActiveStep] = useState<'upload' | 'write'>('upload');

  // Multi-preset high quality Unsplash options so users don't break validation
  const imagePresets = [
    {
      name: 'Modern Art Space',
      url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1085',
    },
    {
      name: 'Cyber Tokyo Street',
      url: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&q=80&w=1085',
    },
    {
      name: 'Sourdough & Coffee',
      url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1085',
    },
    {
      name: 'Warm Creative Workspace',
      url: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1085',
    },
    {
      name: 'Tropical Coastal Sunset',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1085',
    },
    {
      name: 'Concrete Structural Symmetries',
      url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1085',
    },
  ];

  const targetImageUrl = customUrl.trim() !== '' ? customUrl : selectedPresetUrl;

  const handleNextStep = () => {
    if (!targetImageUrl) {
      alert('Please select a photo preset or input a custom image URL first!');
      return;
    }
    setActiveStep('write');
  };

  const handleShare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetImageUrl) return;

    onPostCreate({
      imageUrl: targetImageUrl,
      caption: caption,
      location: location.trim() !== '' ? location : undefined,
    });

    // Reset state
    setCaption('');
    setLocation('');
    setCustomUrl('');
    setSelectedPresetUrl('');
    setActiveStep('upload');
    onClose();
  };

  const selectPreset = (url: string) => {
    setSelectedPresetUrl(url);
    setCustomUrl(''); // override custom
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto select-none">
      {/* Back click overlay */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Main Container */}
      <div className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl w-full max-w-[840px] shadow-2xl z-20 flex flex-col overflow-hidden max-h-[92vh] md:max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 p-3.5 px-5">
          {activeStep === 'write' ? (
            <button 
              onClick={() => setActiveStep('upload')} 
              className="text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-250"
              id="create-modal-back-btn"
            >
              Back
            </button>
          ) : (
            <div className="w-8" />
          )}
          
          <h3 className="font-semibold text-sm text-zinc-950 dark:text-zinc-50">Create new post</h3>
          
          {activeStep === 'upload' ? (
            <button 
              onClick={handleNextStep}
              className="text-xs font-semibold text-sky-500 hover:text-sky-700"
              id="create-modal-next-btn"
            >
              Next
            </button>
          ) : (
            <button 
              onClick={handleShare}
              className="text-xs font-semibold text-sky-500 hover:text-sky-700"
              id="create-modal-share-btn"
            >
              Share
            </button>
          )}

          <button 
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-650 absolute right-4 top-3.5"
            id="create-modal-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Double-Panel Workspace */}
        {activeStep === 'upload' ? (
          // Step 1: Upload media & presets
          <div className="flex-1 md:grid md:grid-cols-5 min-h-[400px] overflow-y-auto max-h-[70vh]">
            
            {/* Aspect Preview Left */}
            <div className="md:col-span-3 bg-zinc-50 dark:bg-zinc-950 p-6 flex flex-col items-center justify-center border-r border-zinc-100 dark:border-zinc-800 self-stretch min-h-[250px]">
              {targetImageUrl ? (
                <div className="w-full h-full max-w-[320px] aspect-square overflow-hidden rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-800 relative">
                  <img 
                    src={targetImageUrl} 
                    alt="Upload Preview" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/60 text-white rounded text-[10px] px-2 py-0.5">
                    Aspect 1:1 Square
                  </div>
                </div>
              ) : (
                <div className="text-center flex flex-col items-center gap-3">
                  <div className="p-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 rounded-full">
                    <ImageIcon className="w-10 h-10 stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Add photos and videos here</h4>
                    <p className="text-xs text-zinc-400 mt-1 max-w-[200px]">Select a curated premium stock mock photo preset or input a custom image URL.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Selector Presets / Input Right */}
            <div className="md:col-span-2 p-5 flex flex-col gap-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">Custom Image URL</h4>
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={customUrl}
                    onChange={(e) => {
                      setCustomUrl(e.target.value);
                      setSelectedPresetUrl(''); // override preset
                    }}
                    className="flex-1 bg-zinc-50 dark:bg-zinc-800 py-2 px-3 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs text-zinc-950 dark:text-zinc-50 focus:ring-1 focus:ring-sky-500 outline-none"
                    id="create-custom-url-input"
                  />
                </div>
              </div>

              <div className="flex-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">Curated Presets</h4>
                <div className="grid grid-cols-2 gap-2 max-h-[220px] md:max-h-60 overflow-y-auto pr-1">
                  {imagePresets.map((preset) => {
                    const isSelected = selectedPresetUrl === preset.url;
                    return (
                      <button
                        key={preset.name}
                        onClick={() => selectPreset(preset.url)}
                        className={`group relative rounded-lg overflow-hidden h-[74px] border-2 text-left transition ${
                          isSelected 
                            ? 'border-sky-500 shadow-md scale-[0.98]' 
                            : 'border-transparent opacity-80 hover:opacity-100'
                        }`}
                        title={preset.name}
                      >
                        <img 
                          src={preset.url} 
                          alt={preset.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/40 p-2 flex items-end justify-between">
                          <span className="text-[9px] text-white font-medium line-clamp-1">{preset.name}</span>
                          {isSelected && (
                            <span className="p-0.5 bg-sky-500 rounded-full text-white">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Step 2: Set descriptions & location details
          <div className="flex-1 md:grid md:grid-cols-5 min-h-[400px] overflow-y-auto max-h-[70vh]">
            
            {/* Static Image preview panel */}
            <div className="md:col-span-3 bg-zinc-50 dark:bg-zinc-950 p-6 flex items-center justify-center border-r border-zinc-100 dark:border-zinc-800">
              <div className="w-full max-w-[280px] aspect-square rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 shadow-lg">
                <img 
                  src={targetImageUrl} 
                  alt="Review Visual" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Inputs Panel */}
            <div className="md:col-span-2 p-5 flex flex-col justify-between max-h-screen">
              <div className="flex flex-col gap-5">
                {/* User avatar segment */}
                <div className="flex items-center gap-3">
                  <img 
                    src={currentUser.avatarUrl} 
                    alt={currentUser.username} 
                    className="w-8 h-8 rounded-full object-cover border border-zinc-200 dark:border-zinc-800"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">
                    {currentUser.username}
                  </span>
                </div>

                {/* Caption input */}
                <div>
                  <textarea
                    placeholder="Write a caption... (e.g. #creative #summer)"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    rows={4}
                    maxLength={2200}
                    className="w-full bg-zinc-50 dark:bg-zinc-800 p-3 rounded-lg border-0 text-xs text-zinc-900 dark:text-zinc-50 outline-none resize-none focus:ring-1 focus:ring-sky-500"
                    id="create-caption-textarea"
                    autoFocus
                  />
                  <div className="flex justify-end text-[10px] text-zinc-400 mt-1">
                    {caption.length} / 2,200 characters
                  </div>
                </div>

                {/* Location Input box */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Add location (e.g., Mission District, SF)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-800 py-2 pl-9 pr-4 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs text-zinc-950 dark:text-zinc-50 focus:ring-1 focus:ring-sky-500 outline-none"
                    id="create-location-input"
                  />
                  <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                </div>
              </div>

              {/* Extra details indicator */}
              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col gap-2">
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> Shared publicly</span>
                  <ChevronDown className="w-3 h-3" />
                </div>
                <div className="text-[10px] text-zinc-400">
                  Your post will be posted immediately to your feed. You can edit or delete this post from your profile page anytime.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
