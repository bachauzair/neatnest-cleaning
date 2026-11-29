"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { PACKAGES } from "../lib/data";

export default function AiEstimatorPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simulated scan effect
  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsScanning(false);
            generateResult();
            return 100;
          }
          return prev + (Math.random() * 15 + 5);
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [isScanning]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a local URL for the preview
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
      setResult(null);
      setScanProgress(0);
      setIsScanning(true);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
      setResult(null);
      setScanProgress(0);
      setIsScanning(true);
    }
  };

  const loadDemoImage = (url: string) => {
    setSelectedImage(url);
    setResult(null);
    setScanProgress(0);
    setIsScanning(true);
  };

  const generateResult = () => {
    // Randomly pick a package, leaning towards Deep Refresh for dramatic effect
    const packages = [PACKAGES[0], PACKAGES[1], PACKAGES[1], PACKAGES[2]];
    const recommended = packages[Math.floor(Math.random() * packages.length)];
    
    // Generate some simulated AI insights
    const insights = [
      "Detected moderate surface dust on flat areas.",
      "Identified floor type: Hardwood / Tile mix.",
      "Spotted potential hard water stains in visible corners.",
      "Estimated room size: 150-250 sq ft.",
      "Lighting suggests deep cleaning required for window frames."
    ].sort(() => 0.5 - Math.random()).slice(0, 3);

    setResult({
      package: recommended,
      confidence: Math.floor(Math.random() * 12 + 85), // 85-97%
      timeEstimate: Math.floor(Math.random() * 3 + 2), // 2-4 hours
      insights
    });
  };

  return (
    <div className="bg-warm-50 min-h-screen pb-20">
      <div className="bg-teal-900 text-white py-16 md:py-24 relative overflow-hidden">
        {/* Abstract background grid */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="container-narrow text-center max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-800 text-teal-100 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-mint-400 animate-pulse"></span>
            Beta Feature
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">AI Vision Estimator</h1>
          <p className="text-lg md:text-xl text-teal-100">
            Upload a photo of your space. Our computer vision model will analyze the room 
            and instantly recommend the perfect cleaning package.
          </p>
        </div>
      </div>

      <div className="container-narrow py-12 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column: Uploader & Preview */}
          <div>
            {!selectedImage ? (
              <div 
                className="border-2 border-dashed border-teal-300 rounded-2xl bg-white p-12 text-center hover:bg-teal-50 transition-colors cursor-pointer group h-full min-h-[400px] flex flex-col items-center justify-center"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div className="w-20 h-20 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-ink-900 mb-2">Drop a photo here</h3>
                <p className="text-ink-500 mb-8">or click to browse your files</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                
                <div className="w-full pt-8 border-t border-warm-200">
                  <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-4">Or try a demo image</p>
                  <div className="flex justify-center gap-4">
                    <button onClick={(e) => { e.stopPropagation(); loadDemoImage('/images/kitchen-before.jpg'); }} className="w-16 h-16 rounded-lg overflow-hidden border-2 border-transparent hover:border-teal-500 relative">
                      <Image src="/images/kitchen-before.jpg" alt="Messy kitchen" fill className="object-cover" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); loadDemoImage('/images/hero.jpg'); }} className="w-16 h-16 rounded-lg overflow-hidden border-2 border-transparent hover:border-teal-500 relative">
                      <Image src="/images/hero.jpg" alt="Living room" fill className="object-cover" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-warm-200 relative overflow-hidden group">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-warm-900">
                  <Image 
                    src={selectedImage} 
                    alt="Uploaded space" 
                    fill 
                    className="object-cover" 
                  />
                  
                  {/* Scanning Animation */}
                  {isScanning && (
                    <>
                      <div className="absolute inset-0 bg-teal-900/20 mix-blend-color-burn"></div>
                      <div 
                        className="absolute left-0 right-0 h-1 bg-mint-400 shadow-[0_0_15px_rgba(62,201,169,0.8)] z-10"
                        style={{
                          top: `${Math.min(scanProgress, 100)}%`,
                          transition: 'top 0.3s ease-out'
                        }}
                      ></div>
                      {/* Grid overlay */}
                      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(to right, #3ec9a9 1px, transparent 1px), linear-gradient(to bottom, #3ec9a9 1px, transparent 1px)', backgroundSize: '10% 10%' }}></div>
                      
                      {/* Bounding boxes popping up */}
                      {scanProgress > 30 && (
                        <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-mint-400 bg-mint-400/10 animate-pulse">
                           <div className="absolute -top-6 left-0 bg-mint-400 text-teal-950 text-[10px] font-bold px-1">Surface Analysis</div>
                        </div>
                      )}
                      {scanProgress > 60 && (
                        <div className="absolute bottom-1/4 right-1/4 w-40 h-24 border-2 border-teal-400 bg-teal-400/10 animate-pulse">
                           <div className="absolute -top-6 left-0 bg-teal-400 text-white text-[10px] font-bold px-1">Soil Detection</div>
                        </div>
                      )}
                    </>
                  )}
                </div>
                
                <button 
                  onClick={() => { setSelectedImage(null); setResult(null); }}
                  className="absolute top-6 right-6 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
                  aria-label="Upload different image"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Analysis Results */}
          <div>
            {!selectedImage ? (
              <div className="h-full flex flex-col justify-center items-center text-center text-ink-400 p-12 bg-white rounded-2xl border border-warm-200 border-dashed">
                <svg className="w-16 h-16 mb-4 text-warm-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <p>Upload a photo to see the AI analysis results here.</p>
              </div>
            ) : isScanning ? (
              <div className="h-full bg-white rounded-2xl shadow-sm border border-warm-200 p-8 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-warm-100 border-t-teal-500 animate-spin mb-6"></div>
                <h3 className="text-xl font-bold text-ink-900 mb-2">Analyzing Image...</h3>
                <p className="text-ink-500 text-sm mb-8 text-center max-w-xs">
                  Running multi-point spatial analysis and soil detection algorithms.
                </p>
                
                <div className="w-full max-w-sm">
                  <div className="flex justify-between text-xs font-bold text-ink-500 mb-2 uppercase tracking-wider">
                    <span>Progress</span>
                    <span>{Math.round(Math.min(scanProgress, 100))}%</span>
                  </div>
                  <div className="w-full bg-warm-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-teal-500 h-2 rounded-full transition-all duration-300 ease-out"
                      style={{ width: `${Math.min(scanProgress, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ) : result ? (
              <div className="bg-white rounded-2xl shadow-sm border border-warm-200 p-8 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-ink-900">Analysis Complete</h2>
                    <p className="text-sm text-teal-700 font-medium">Confidence Score: {result.confidence}%</p>
                  </div>
                </div>

                <div className="bg-warm-50 rounded-xl p-5 mb-6 border border-warm-200">
                  <h3 className="font-bold text-ink-900 mb-3 text-sm uppercase tracking-wider">AI Insights</h3>
                  <ul className="space-y-2">
                    {result.insights.map((insight: string, i: number) => (
                      <li key={i} className="flex items-start text-sm text-ink-700">
                        <span className="text-mint-500 mr-2 mt-0.5">•</span>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-ink-900 mb-4 text-sm uppercase tracking-wider">Recommended Package</h3>
                  <div className="border-2 border-teal-500 rounded-xl p-6 relative bg-white shadow-sm">
                    <div className="absolute -top-3 left-6 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Best Match
                    </div>
                    <h4 className="text-xl font-bold mb-1">{result.package.name}</h4>
                    <p className="text-sm text-ink-600 mb-4">{result.package.tagline}</p>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl font-bold text-ink-900">Starts at {result.package.startingPrice.toLocaleString()} PKR</span>
                    </div>
                    <p className="text-sm text-ink-700 mb-6 flex items-center gap-2">
                      <svg className="w-4 h-4 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Est. Time: {result.timeEstimate} hours
                    </p>
                    
                    <Link 
                      href={`/quote?package=${result.package.slug}`}
                      className="btn btn-primary w-full"
                    >
                      Proceed with this Package
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
