'use client';

import { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState('5');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideos, setGeneratedVideos] = useState<Array<{id: string, prompt: string, url: string, thumbnail: string}>>([]);

  const exampleVideos = [
    {
      id: '1',
      prompt: 'A serene mountain landscape at sunset with golden light reflecting off a crystal clear lake',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop'
    },
    {
      id: '2',
      prompt: 'A futuristic city with flying cars and neon lights at night',
      thumbnail: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=450&fit=crop',
      url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=450&fit=crop'
    },
    {
      id: '3',
      prompt: 'An underwater scene with colorful coral reefs and tropical fish swimming',
      thumbnail: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop',
      url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop'
    },
    {
      id: '4',
      prompt: 'A cozy coffee shop interior with warm lighting and people working on laptops',
      thumbnail: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&h=450&fit=crop',
      url: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&h=450&fit=crop'
    },
    {
      id: '5',
      prompt: 'A time-lapse of clouds moving over a vast desert landscape',
      thumbnail: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&h=450&fit=crop',
      url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&h=450&fit=crop'
    },
    {
      id: '6',
      prompt: 'A magical forest with glowing mushrooms and fireflies at twilight',
      thumbnail: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800&h=450&fit=crop',
      url: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800&h=450&fit=crop'
    }
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const randomThumbnail = exampleVideos[Math.floor(Math.random() * exampleVideos.length)].thumbnail;
    
    const newVideo = {
      id: Date.now().toString(),
      prompt: prompt,
      url: randomThumbnail,
      thumbnail: randomThumbnail
    };
    
    setGeneratedVideos([newVideo, ...generatedVideos]);
    setIsGenerating(false);
    setPrompt('');
  };

  const examplePrompts = [
    'A drone shot of waves crashing against rugged cliffs',
    'A time-lapse of a flower blooming in spring',
    'A cinematic shot of a train passing through snowy mountains',
    'An aerial view of a winding river through autumn forest'
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Sora 2
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-400 sm:text-xl">
            Create stunning videos from text. Free, unlimited, no watermarks.
          </p>
        </header>

        <div className="mx-auto mb-16 max-w-4xl">
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-2xl">
            <div className="mb-4">
              <label htmlFor="prompt" className="mb-2 block text-sm font-medium text-gray-300">
                Describe your video
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A serene mountain landscape at sunset..."
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
            </div>

            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="duration" className="mb-2 block text-sm font-medium text-gray-300">
                  Duration
                </label>
                <select
                  id="duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="5">5 seconds</option>
                  <option value="10">10 seconds</option>
                  <option value="20">20 seconds</option>
                  <option value="60">60 seconds</option>
                </select>
              </div>

              <div>
                <label htmlFor="aspect" className="mb-2 block text-sm font-medium text-gray-300">
                  Aspect Ratio
                </label>
                <select
                  id="aspect"
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="16:9">16:9 (Landscape)</option>
                  <option value="9:16">9:16 (Portrait)</option>
                  <option value="1:1">1:1 (Square)</option>
                  <option value="21:9">21:9 (Cinematic)</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center">
                  <svg className="mr-2 h-5 w-5 animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Generating...
                </span>
              ) : (
                'Generate Video'
              )}
            </button>

            <div className="mt-4">
              <p className="mb-2 text-sm text-gray-400">Try these prompts:</p>
              <div className="flex flex-wrap gap-2">
                {examplePrompts.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setPrompt(example)}
                    className="rounded-full border border-gray-700 bg-gray-800 px-3 py-1 text-xs text-gray-300 transition-colors hover:border-gray-600 hover:bg-gray-750"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {generatedVideos.length > 0 && (
          <div className="mb-16">
            <h2 className="mb-6 text-3xl font-bold">Your Generated Videos</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {generatedVideos.map((video) => (
                <div key={video.id} className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900 transition-transform hover:scale-105">
                  <div className="relative aspect-video">
                    <img
                      src={video.thumbnail}
                      alt={video.prompt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 transition-opacity hover:opacity-100">
                      <button className="rounded-full bg-white p-4 text-black shadow-lg">
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="line-clamp-2 text-sm text-gray-300">{video.prompt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mb-16">
          <h2 className="mb-6 text-3xl font-bold">Example Videos</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {exampleVideos.map((video) => (
              <div key={video.id} className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900 transition-transform hover:scale-105">
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.prompt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 transition-opacity hover:opacity-100">
                    <button className="rounded-full bg-white p-4 text-black shadow-lg">
                      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <p className="line-clamp-2 text-sm text-gray-300">{video.prompt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold">Features</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <div className="mb-3 flex justify-center">
                <svg className="h-12 w-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Lightning Fast</h3>
              <p className="text-sm text-gray-400">Generate videos in seconds with our optimized AI</p>
            </div>
            <div>
              <div className="mb-3 flex justify-center">
                <svg className="h-12 w-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">100% Free</h3>
              <p className="text-sm text-gray-400">Unlimited generations with no hidden costs</p>
            </div>
            <div>
              <div className="mb-3 flex justify-center">
                <svg className="h-12 w-12 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">No Watermarks</h3>
              <p className="text-sm text-gray-400">Clean videos ready to use anywhere</p>
            </div>
          </div>
        </div>

        <footer className="mt-16 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>Sora 2 - Free AI Video Generation</p>
        </footer>
      </div>
    </div>
  );
}
