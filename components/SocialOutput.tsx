import React, { useState } from 'react';
import { SocialContent } from '../types';
import { Copy, Check, Instagram, Facebook, Video, Type, Youtube } from 'lucide-react';

interface SocialOutputProps {
  content: SocialContent;
}

export const SocialOutput: React.FC<SocialOutputProps> = ({ content }) => {
  const [activeTab, setActiveTab] = useState<'instagram' | 'facebook' | 'tiktok' | 'youtube'>('instagram');
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const FormattedText = ({ text }: { text: string }) => (
    <div className="text-sm text-slate-700 whitespace-pre-wrap leading-loose">
      {text.split('\n').map((str, i, arr) => (
        <React.Fragment key={i}>
          {str}
          {i < arr.length - 1 && <br />}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-6">
      {/* Header Strategy Note */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-indigo-900 mb-1 flex items-center gap-2">
          💡 AI Strategy Note
        </h3>
        <p className="text-xs text-indigo-700 leading-relaxed">{content.strategyNote}</p>
      </div>

      {/* Video Overlay Section - Always Visible */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-2 mb-3">
          <Type size={16} className="text-slate-500" />
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Video Overlays</h3>
        </div>
        <div className="flex flex-wrap gap-3 items-start">
          {/* Brand - Black Badge */}
          <button 
            onClick={() => handleCopy(content.videoOverlay.brand, 'overlay_brand')}
            className="group relative px-4 py-2 bg-black text-white text-sm font-bold rounded shadow-sm hover:scale-105 transition-transform"
          >
            {content.videoOverlay.brand}
            {copied === 'overlay_brand' && <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded">Copied!</span>}
          </button>
          
          {/* Headline - Purple Badge (Sentences allowed) */}
          <button 
             onClick={() => handleCopy(content.videoOverlay.headline, 'overlay_headline')}
             className="group relative px-4 py-2 bg-[#aa00cc] text-white text-sm font-bold rounded shadow-sm hover:scale-105 transition-transform"
          >
            {content.videoOverlay.headline}
            {copied === 'overlay_headline' && <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded">Copied!</span>}
          </button>
          
          {/* Subtext - Pink/Purple Badge */}
          <button 
             onClick={() => handleCopy(content.videoOverlay.subtext, 'overlay_subtext')}
             className="group relative px-4 py-2 bg-[#aa00cc] text-white text-sm font-bold rounded shadow-sm hover:scale-105 transition-transform"
          >
            {content.videoOverlay.subtext}
            {copied === 'overlay_subtext' && <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded">Copied!</span>}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 overflow-x-auto">
        <button
          onClick={() => setActiveTab('instagram')}
          className={`flex-1 min-w-[80px] py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors
            ${activeTab === 'instagram' ? 'text-pink-600 border-b-2 border-pink-600 bg-pink-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Instagram size={16} /> <span className="hidden sm:inline">Instagram</span>
        </button>
        <button
          onClick={() => setActiveTab('facebook')}
          className={`flex-1 min-w-[80px] py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors
            ${activeTab === 'facebook' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Facebook size={16} /> <span className="hidden sm:inline">Facebook</span>
        </button>
        <button
          onClick={() => setActiveTab('tiktok')}
          className={`flex-1 min-w-[80px] py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors
            ${activeTab === 'tiktok' ? 'text-black border-b-2 border-black bg-gray-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Video size={16} /> <span className="hidden sm:inline">TikTok</span>
        </button>
        <button
          onClick={() => setActiveTab('youtube')}
          className={`flex-1 min-w-[80px] py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors
            ${activeTab === 'youtube' ? 'text-red-600 border-b-2 border-red-600 bg-red-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Youtube size={16} /> <span className="hidden sm:inline">YouTube</span>
        </button>
      </div>

      {/* Content Body */}
      <div className="p-4 sm:p-6 min-h-[300px]">
        {activeTab === 'instagram' && (
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Caption</label>
                <button onClick={() => handleCopy(content.instagram.caption, 'insta-cap')} className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700">
                  {copied === 'insta-cap' ? <Check size={14} /> : <Copy size={14} />} {copied === 'insta-cap' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <FormattedText text={content.instagram.caption} />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Hashtags</label>
                <button onClick={() => handleCopy(content.instagram.hashtags.join(' '), 'insta-hash')} className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700">
                  {copied === 'insta-hash' ? <Check size={14} /> : <Copy size={14} />} {copied === 'insta-hash' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg text-sm text-blue-600 font-medium leading-relaxed border border-slate-100">
                {content.instagram.hashtags.join(' ')}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'facebook' && (
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Post Copy</label>
                <button onClick={() => handleCopy(content.facebook.post, 'fb-post')} className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700">
                  {copied === 'fb-post' ? <Check size={14} /> : <Copy size={14} />} {copied === 'fb-post' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <FormattedText text={content.facebook.post} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'youtube' && (
          <div className="space-y-6">
            <div>
               <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Video Title</label>
                <button onClick={() => handleCopy(content.youtube.title, 'yt-title')} className="text-xs flex items-center gap-1 text-red-600 hover:text-red-700">
                  {copied === 'yt-title' ? <Check size={14} /> : <Copy size={14} />} {copied === 'yt-title' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="p-4 bg-red-50 rounded-lg text-sm text-slate-900 font-bold border border-red-100">
                {content.youtube.title}
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Video Description</label>
                <button onClick={() => handleCopy(content.youtube.description, 'yt-desc')} className="text-xs flex items-center gap-1 text-red-600 hover:text-red-700">
                  {copied === 'yt-desc' ? <Check size={14} /> : <Copy size={14} />} {copied === 'yt-desc' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <FormattedText text={content.youtube.description} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tiktok' && (
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Caption</label>
                <button onClick={() => handleCopy(content.tiktok.caption, 'tt-cap')} className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700">
                  {copied === 'tt-cap' ? <Check size={14} /> : <Copy size={14} />} {copied === 'tt-cap' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <FormattedText text={content.tiktok.caption} />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Tags</label>
                <button onClick={() => handleCopy(content.tiktok.tags.join(' '), 'tt-tags')} className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700">
                  {copied === 'tt-tags' ? <Check size={14} /> : <Copy size={14} />} {copied === 'tt-tags' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg text-sm text-slate-600 font-mono border border-slate-100">
                {content.tiktok.tags.join(' ')}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};