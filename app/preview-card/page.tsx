"use client";

import { useEffect, useState } from "react";
import { Sparkles, Star, Trophy, Award, PartyPopper, Heart, Flower, Sun, Smile, Gift, Plane, MapPin, Camera } from "lucide-react";

const decorationIcons = {
  congratulations: [Sparkles, Star, Trophy, Award, PartyPopper],
  "get-well": [Heart, Flower, Sun, Smile],
  "thank-you": [Heart, Flower, Gift, Star],
  postcard: [Plane, MapPin, Camera],
  anything: [Sparkles, Heart, Star, Smile],
};

export default function PreviewCard() {
  const [cardData, setCardData] = useState<any>(null);
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const data = sessionStorage.getItem('cardPreview');
    const imgs = sessionStorage.getItem('cardPreviewImages');
    if (data) setCardData(JSON.parse(data));
    if (imgs) setImages(JSON.parse(imgs));
  }, []);

  if (!cardData) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const themes = {
    default: "bg-gradient-to-br from-secondary/10 via-primary/10 to-accent/10",
    midnight: "bg-gradient-to-br from-slate-900/90 via-blue-900/80 to-purple-900/90",
    chromatic: "bg-gradient-to-br from-pink-400/30 via-purple-400/30 to-blue-400/30",
    rainbow: "bg-gradient-to-br from-red-300/30 via-yellow-300/30 via-green-300/30 via-blue-300/30 to-purple-300/30",
    multicolor: "bg-gradient-to-br from-orange-400/30 via-pink-400/30 to-cyan-400/30",
    trippy: "bg-gradient-to-br from-fuchsia-500/40 via-lime-400/40 to-cyan-500/40",
    sentimental: "bg-gradient-to-br from-rose-200/40 via-pink-100/40 to-amber-100/40",
    gothic: "bg-gradient-to-br from-black/80 via-red-950/70 to-purple-950/80",
    typewriter: "bg-gradient-to-br from-amber-50/60 via-yellow-50/50 to-stone-100/60",
    videogame: "bg-gradient-to-br from-cyan-400/40 via-purple-500/40 to-pink-500/40",
    funny: "bg-gradient-to-br from-yellow-300/50 via-orange-300/50 to-lime-300/50",
  };

  const themeTextColors = {
    default: "text-primary",
    midnight: "text-blue-200",
    chromatic: "text-purple-700",
    rainbow: "text-purple-600",
    multicolor: "text-pink-600",
    trippy: "text-fuchsia-700",
    sentimental: "text-rose-600",
    gothic: "text-red-200",
    typewriter: "text-stone-800",
    videogame: "text-cyan-300",
    funny: "text-orange-600",
  };

  const themeFonts = {
    default: "",
    midnight: "font-serif",
    chromatic: "font-sans",
    rainbow: "font-bold",
    multicolor: "font-semibold",
    trippy: "font-black italic",
    sentimental: "font-light italic",
    gothic: "font-serif font-bold",
    typewriter: "font-mono",
    videogame: "font-black uppercase tracking-wider",
    funny: "font-bold",
  };

  const textStyles = {
    default: "glass-dark rounded-xl p-6 shadow-inner",
    glassy: "text-foreground drop-shadow-[0_0_20px_rgba(255,107,53,0.8)] font-bold p-6",
    cursive: "font-serif italic p-6",
    explosive: "font-black uppercase tracking-wider p-6",
    excited: "font-bold p-6",
    sad: "font-light text-muted-foreground/80 p-6",
  };

  const textAlignments = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const getTextSizeStyle = (size: number) => {
    const fontSize = 12 + (size * 0.24);
    return { fontSize: `${fontSize}px` };
  };

  const getCaptionPosition = (offsetX: number) => {
    if (offsetX < -30) return 'right';
    if (offsetX > 30) return 'left';
    return 'below';
  };

  const getCaptionWidth = (offsetX: number, captionPos: string) => {
    if (captionPos === 'below') return '100%';
    const absOffset = Math.abs(offsetX);
    const widthPercent = Math.min(80, 30 + (absOffset / 4));
    return `${widthPercent}%`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/10 via-primary/10 to-accent/10 p-12">
      <div className="max-w-2xl mx-auto">
        <div className="glass rounded-2xl p-8 shadow-2xl relative overflow-visible">
          <div className={`absolute inset-0 ${themes[cardData.theme as keyof typeof themes]} -z-10 rounded-2xl`}></div>
          
          <div className="absolute inset-0 pointer-events-none opacity-20">
            {cardData.decorations?.map((dec: any, i: number) => {
              const IconComponent = decorationIcons[cardData.intent as keyof typeof decorationIcons]?.[i % decorationIcons[cardData.intent as keyof typeof decorationIcons]?.length] || Sparkles;
              return (
                <IconComponent
                  key={i}
                  size={dec.size}
                  className="absolute text-primary"
                  style={{
                    left: `${dec.x}%`,
                    top: `${dec.y}%`,
                    transform: `rotate(${dec.rotation}deg)`,
                  }}
                />
              );
            })}
          </div>

          <div className="space-y-6 relative z-10 flex flex-col items-center">
            <div className="text-center">
              <h3 className={`text-3xl font-bold ${themeTextColors[cardData.theme as keyof typeof themeTextColors]} ${themeFonts[cardData.theme as keyof typeof themeFonts]} capitalize`}>
                {cardData.cardTitle}
              </h3>
              {cardData.subtext && (
                <p className="text-sm text-muted-foreground mt-1 capitalize">
                  {cardData.subtext}
                </p>
              )}
            </div>

            {images.length > 0 && (
              <div className="space-y-8 w-full">
                {images.map((img, i) => {
                  const captionPos = getCaptionPosition(cardData.photoPositions?.[i]?.x || 0);
                  const captionWidth = getCaptionWidth(cardData.photoPositions?.[i]?.x || 0, captionPos);
                  return (
                    <div key={i} className="space-y-2">
                      <div className={captionPos === 'below' ? 'space-y-2' : 'flex items-center gap-4'}>
                        <div 
                          className="bg-white/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-md mx-auto"
                          style={{ 
                            transform: `rotate(${(i % 2 === 0 ? -3 : 3) + (cardData.photoPositions?.[i]?.rotation || 0)}deg) translateX(${cardData.photoPositions?.[i]?.x || 0}px) translateY(${cardData.photoPositions?.[i]?.y || 0}px)`, 
                            width: `${20 + (cardData.photoScale * 0.8)}%`,
                            order: captionPos === 'left' ? 1 : 0
                          }}
                        >
                          <img src={img} alt="Photo" className="w-full h-auto object-cover" />
                        </div>
                        {cardData.captions?.[i] && (
                          <div className={cardData.textStyle === 'default' ? 'glass-dark rounded-xl p-4 shadow-inner text-center' : 'text-center'} style={{ width: captionWidth }}>
                            <p className={`${cardData.textStyle === 'glassy' ? 'text-foreground drop-shadow-[0_0_20px_rgba(255,107,53,0.8)] font-bold' : cardData.textStyle === 'cursive' ? 'font-serif italic' : cardData.textStyle === 'explosive' ? 'font-black uppercase tracking-wider' : cardData.textStyle === 'excited' ? 'font-bold' : cardData.textStyle === 'sad' ? 'font-light text-muted-foreground/80' : ''} text-muted-foreground italic whitespace-pre-wrap`} style={getTextSizeStyle(cardData.textSize)}>
                              {cardData.captions[i]}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {cardData.message && (
                  <div className={`${textStyles[cardData.textStyle as keyof typeof textStyles]} relative z-10`}>
                    <p className={`${textAlignments[cardData.textAlign as keyof typeof textAlignments]} leading-relaxed whitespace-pre-wrap`} style={getTextSizeStyle(cardData.textSize)}>
                      {cardData.message}
                    </p>
                  </div>
                )}
              </div>
            )}

            {images.length === 0 && cardData.message && (
              <div className={`${textStyles[cardData.textStyle as keyof typeof textStyles]} relative z-10`}>
                <p className={`${textAlignments[cardData.textAlign as keyof typeof textAlignments]} leading-relaxed whitespace-pre-wrap`} style={getTextSizeStyle(cardData.textSize)}>
                  {cardData.message}
                </p>
              </div>
            )}

            {cardData.recipientName && (
              <div className="text-center pt-4 border-t">
                <p className="text-sm text-muted-foreground">For</p>
                <p className="text-xl font-semibold">{cardData.recipientName}</p>
              </div>
            )}

            {cardData.signoff && (
              <div className="text-center pt-4">
                <p className="text-lg font-medium italic">From, {cardData.signoff}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
