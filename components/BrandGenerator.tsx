
import React, { useState, useCallback, FC } from 'react';
import { BrandIdentity, ColorInfo, FontPairing } from '../types';
import { generateBrandIdentity, generateImage } from '../services/geminiService';
import { SparklesIcon } from './icons';

// --- Sub-components defined outside the main component ---

const LoadingSkeleton: FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`bg-gray-700/50 animate-pulse rounded-lg ${className}`}></div>
);

interface LogoDisplayProps {
  src: string | null;
  title: string;
  isLoading: boolean;
}
const LogoDisplay: FC<LogoDisplayProps> = ({ src, title, isLoading }) => (
  <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center justify-center aspect-square">
    <h3 className="text-sm font-medium text-gray-400 mb-3">{title}</h3>
    {isLoading ? (
      <LoadingSkeleton className="w-40 h-40 rounded-full" />
    ) : src ? (
      <img src={src} alt={title} className="w-40 h-40 object-contain rounded-full bg-white/10 p-2" />
    ) : (
      <div className="w-40 h-40 rounded-full bg-gray-700/50 flex items-center justify-center">
        <span className="text-gray-500 text-xs">Logo</span>
      </div>
    )}
  </div>
);

interface ColorPaletteProps {
  palette: ColorInfo[] | null;
  isLoading: boolean;
}
const ColorPalette: FC<ColorPaletteProps> = ({ palette, isLoading }) => (
  <div className="bg-gray-800 p-6 rounded-lg">
    <h3 className="text-lg font-semibold mb-4 text-white">Color Palette</h3>
    {isLoading ? (
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <LoadingSkeleton key={i} className="h-28" />
        ))}
      </div>
    ) : palette ? (
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {palette.map((color) => (
          <div key={color.hex} className="flex flex-col">
            <div className="w-full h-16 rounded-md mb-2" style={{ backgroundColor: color.hex }}></div>
            <p className="font-mono text-xs text-indigo-300">{color.hex}</p>
            <p className="text-xs text-gray-400 truncate" title={color.usage}>{color.usage}</p>
          </div>
        ))}
      </div>
    ) : (
      <p className="text-gray-500">Your color palette will appear here.</p>
    )}
  </div>
);

interface FontPairingsProps {
  fonts: FontPairing | null;
  isLoading: boolean;
}
const FontPairings: FC<FontPairingsProps> = ({ fonts, isLoading }) => {
  if (fonts) {
    const headerStyle = {
      fontFamily: `'${fonts.headerFont.name}', sans-serif`,
      fontWeight: fonts.headerFont.weight,
    };
    const bodyStyle = {
      fontFamily: `'${fonts.bodyFont.name}', sans-serif`,
      fontWeight: fonts.bodyFont.weight,
    };

    return (
      <div className="bg-gray-800 p-6 rounded-lg">
        <style>
          {`@import url('${fonts.headerFont.googleFontUrl}');`}
          {`@import url('${fonts.bodyFont.googleFontUrl}');`}
        </style>
        <h3 className="text-lg font-semibold mb-4 text-white">Typography</h3>
        {isLoading && !fonts ? (
          <LoadingSkeleton className="h-32" />
        ) : (
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-400 mb-1">Header Font: {fonts.headerFont.name}</p>
              <h4 style={headerStyle} className="text-3xl text-white truncate">Aa - The quick brown fox</h4>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Body Font: {fonts.bodyFont.name}</p>
              <p style={bodyStyle} className="text-gray-300">
                The quick brown fox jumps over the lazy dog. A versatile and readable typeface for all your brand's content needs.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }
  
  return (
    <div className="bg-gray-800 p-6 rounded-lg">
       <h3 className="text-lg font-semibold mb-4 text-white">Typography</h3>
        {isLoading ? (
            <LoadingSkeleton className="h-32" />
        ) : <p className="text-gray-500">Your font pairings will appear here.</p>}
    </div>
  );
};


// --- Main Component ---
const BrandGenerator: React.FC = () => {
  const [mission, setMission] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [brandData, setBrandData] = useState<BrandIdentity | null>(null);
  const [primaryLogo, setPrimaryLogo] = useState<string | null>(null);
  const [secondaryLogo, setSecondaryLogo] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!mission.trim()) {
      setError('Please enter your company mission.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setBrandData(null);
    setPrimaryLogo(null);
    setSecondaryLogo(null);

    try {
      const identity = await generateBrandIdentity(mission);
      setBrandData(identity);
      
      // Concurrently fetch images
      const [primaryImg, secondaryImg] = await Promise.all([
        generateImage(identity.logoPromptPrimary),
        generateImage(identity.logoPromptSecondary)
      ]);
      
      setPrimaryLogo(primaryImg);
      setSecondaryLogo(secondaryImg);

    } catch (err) {
      setError('An error occurred while generating the brand bible. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [mission]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Generate Your Brand Bible</h2>
        <p className="mt-4 text-lg leading-8 text-gray-300">
          Describe your company's mission and we'll craft a unique brand identity for you.
        </p>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <div className="flex flex-col md:flex-row gap-4">
          <textarea
            value={mission}
            onChange={(e) => setMission(e.target.value)}
            placeholder="e.g., To empower small businesses with accessible and powerful e-commerce tools."
            className="w-full flex-grow bg-gray-900 border border-gray-700 rounded-md p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 resize-none"
            rows={3}
            disabled={isLoading}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed disabled:text-gray-400 transition-colors duration-200"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              <>
                <SparklesIcon className="w-5 h-5" />
                Generate Brand
              </>
            )}
          </button>
        </div>
        {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <LogoDisplay src={primaryLogo} title="Primary Logo" isLoading={isLoading && brandData !== null} />
          <LogoDisplay src={secondaryLogo} title="Secondary Mark" isLoading={isLoading && brandData !== null} />
        </div>
        <div className="lg:col-span-2 space-y-8">
          <ColorPalette palette={brandData?.colorPalette ?? null} isLoading={isLoading} />
          <FontPairings fonts={brandData?.fontPairings ?? null} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default BrandGenerator;
