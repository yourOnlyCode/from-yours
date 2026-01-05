"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Star, Trophy, Award, PartyPopper, Heart, Flower, Sun, Smile, Gift, Plane, MapPin, Camera, Sparkles as SparklesIcon, Eye, Crown, Save } from "lucide-react";

const decorationIcons = {
  congratulations: [Sparkles, Star, Trophy, Award, PartyPopper],
  "get-well": [Heart, Flower, Sun, Smile],
  "thank-you": [Heart, Flower, Gift, Star],
  postcard: [Plane, MapPin, Camera],
  anything: [Sparkles, Heart, Star, Smile],
};

export default function CreateCard() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    recipientName: "",
    recipientEmail: "",
    intent: "",
    template: "",
    message: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [cardTitle, setCardTitle] = useState("");
  const [textStyle, setTextStyle] = useState("default");
  const [textSize, setTextSize] = useState(50);
  const [textAlign, setTextAlign] = useState("center");
  const [decorations, setDecorations] = useState<Array<{ Icon: any; x: number; y: number; rotation: number; size: number }>>([]);
  const [layoutGenerated, setLayoutGenerated] = useState(false);
  const [photoLayout, setPhotoLayout] = useState<Array<{ file: File; position: number; skew: number; offsetX: number; offsetY: number }>>([]);
  const [captions, setCaptions] = useState<Record<number, string>>({});
  const [theme, setTheme] = useState("default");
  const [photoScale, setPhotoScale] = useState(50);
  const [isPremium, setIsPremium] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [expandedPhoto, setExpandedPhoto] = useState<number | null>(null);
  const [photoPositions, setPhotoPositions] = useState<Record<number, { x: number; y: number; rotation: number }>>({});
  const [subtext, setSubtext] = useState("");
  const [signoff, setSignoff] = useState("");
  const [customFont, setCustomFont] = useState("");
  const [videoClip, setVideoClip] = useState<File | null>(null);
  const [audioMessage, setAudioMessage] = useState<File | null>(null);
  const [selectedGif, setSelectedGif] = useState("");
  const [showEmailPopup, setShowEmailPopup] = useState(false);
  const [draftEmail, setDraftEmail] = useState("");
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const [comingSoonEmail, setComingSoonEmail] = useState("");
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  // Auto-save to localStorage
  useEffect(() => {
    const autoSave = setTimeout(() => {
      const draftData = {
        formData,
        cardTitle,
        subtext,
        signoff,
        theme,
        textStyle,
        textSize,
        textAlign,
        photoScale,
        photoPositions,
        captions,
      };
      localStorage.setItem('cardDraft', JSON.stringify(draftData));
    }, 2000);
    return () => clearTimeout(autoSave);
  }, [formData, cardTitle, subtext, signoff, theme, textStyle, textSize, textAlign, photoScale, photoPositions, captions]);

  // Load draft from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('cardDraft');
    if (saved) {
      const draft = JSON.parse(saved);
      setFormData(draft.formData || formData);
      setCardTitle(draft.cardTitle || "");
      setSubtext(draft.subtext || "");
      setSignoff(draft.signoff || "");
      setTheme(draft.theme || "default");
      setTextStyle(draft.textStyle || "default");
      setTextSize(draft.textSize || 50);
      setTextAlign(draft.textAlign || "center");
      setPhotoScale(draft.photoScale || 50);
      setPhotoPositions(draft.photoPositions || {});
      setCaptions(draft.captions || {});
    }
  }, []);

  const handlePreview = () => {
    // Store card data in sessionStorage for preview
    const previewData = {
      intent: formData.intent,
      cardTitle: cardTitle || formData.intent.replace("-", " "),
      subtext: subtext || (formData.template ? `${formData.template} Template` : ''),
      message: formData.message,
      recipientName: formData.recipientName,
      signoff,
      theme,
      textStyle,
      textSize,
      textAlign,
      decorations,
      photoScale,
      photoPositions,
      captions,
    };
    sessionStorage.setItem('cardPreview', JSON.stringify(previewData));

    // Convert files to base64 for preview
    const filePromises = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(filePromises).then((base64Files) => {
      sessionStorage.setItem('cardPreviewImages', JSON.stringify(base64Files));
      window.open('/preview-card', '_blank');
    });
  };

  useEffect(() => {
    if (formData.intent) {
      const icons = decorationIcons[formData.intent as keyof typeof decorationIcons] || [];
      const newDecorations = Array.from({ length: 12 }, () => {
        const Icon = icons[Math.floor(Math.random() * icons.length)];
        return {
          Icon,
          x: Math.random() * 100,
          y: Math.random() * 100,
          rotation: Math.random() * 360,
          size: 16 + Math.random() * 16,
        };
      });
      setDecorations(newDecorations);
    }
  }, [formData.intent, formData.template]);

  const intents = [
    { value: "anything", label: "Anything!" },
    { value: "congratulations", label: "Congratulations" },
    { value: "get-well", label: "Get Well Soon" },
    { value: "thank-you", label: "Thank You" },
    { value: "postcard", label: "Postcard" },
  ];

  const templates = {
    anything: ["Blank Canvas", "Simple", "Minimal"],
    congratulations: ["Celebration", "Achievement", "Milestone"],
    "get-well": ["Healing Vibes", "Feel Better", "Warm Wishes"],
    "thank-you": ["Grateful", "Appreciation", "Thanks"],
    postcard: ["Travel", "Adventure", "Greetings From"],
  };

  const textStyles = {
    default: "glass-dark rounded-xl p-6 shadow-inner",
    glassy: "text-foreground drop-shadow-[0_0_20px_rgba(255,107,53,0.8)] font-bold p-6",
    cursive: "font-serif italic p-6",
    explosive: "font-black uppercase tracking-wider p-6",
    excited: "font-bold p-6",
    sad: "font-light text-muted-foreground/80 p-6",
  };

  const textSizes = {
    small: "text-base",
    medium: "text-lg",
    large: "text-xl",
    xlarge: "text-2xl",
  };

  const getTextSizeStyle = (size: number) => {
    const fontSize = 12 + (size * 0.24);
    return { fontSize: `${fontSize}px` };
  };

  const textAlignments = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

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

  const photoScales = {
    small: "max-w-xs",
    medium: "max-w-sm",
    large: "max-w-md",
    xlarge: "max-w-lg",
  };

  const getPhotoScaleClass = (scale: number) => {
    const widthPercent = 20 + (scale * 0.8);
    return `w-[${widthPercent}%]`;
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

  const handleAiHelper = async (type: 'title' | 'message') => {
    if (!isPremium) {
      alert('AI Helper is a Premium feature. Upgrade to access!');
      return;
    }
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, intent: formData.intent, recipientName: formData.recipientName }),
      });
      const { text } = await res.json();
      if (type === 'title') {
        setCardTitle(text);
      } else {
        setFormData({ ...formData, message: text });
      }
    } catch (error) {
      console.error('AI Helper error:', error);
    } finally {
      setAiLoading(false);
    }
  };

  const handleGenerateLayout = () => {
    const newPositions: Record<number, { x: number; y: number; rotation: number }> = {};
    files.forEach((_, i) => {
      newPositions[i] = {
        x: Math.round((Math.random() - 0.5) * 400),
        y: Math.round((Math.random() - 0.5) * 200),
        rotation: Math.round((Math.random() - 0.5) * 90),
      };
    });
    setPhotoPositions(newPositions);
    setLayoutGenerated(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check for premium features
    const premiumThemes = ['multicolor', 'trippy', 'sentimental', 'gothic', 'typewriter', 'videogame', 'funny'];
    const usesPremiumFeatures =
      files.length > 2 ||
      premiumThemes.includes(theme) ||
      customFont ||
      videoClip ||
      audioMessage ||
      selectedGif;

    if (usesPremiumFeatures) {
      setShowPremiumModal(true);
      return;
    }

    await proceedWithSubmit();
  };

  const proceedWithSubmit = async () => {
    setShowPremiumModal(false);
    setLoading(true);

    try {
      const mediaUrls: string[] = [];
      if (files.length > 0) {
        const uploadFormData = new FormData();
        files.forEach((file) => uploadFormData.append("files", file));
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: uploadFormData,
        });
        const { urls } = await uploadRes.json();
        mediaUrls.push(...urls);
      }

      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, mediaUrls, cardTitle }),
      });

      const { cardId } = await res.json();
      router.push(`/send?cardId=${cardId}`);
    } catch (error) {
      console.error("Error creating card:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col h-screen">
      <header className="border-b border-white/20 backdrop-blur-md bg-white/40 flex-shrink-0">
        <div className="container mx-auto px-4 py-4 flex justify-center">
          <Link href="/">
            <h1 className="text-2xl font-bold text-primary cursor-pointer hover:opacity-80 transition-opacity drop-shadow-lg">From, Yours</h1>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex min-h-0">
        <aside className="w-96 border-r border-white/20 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 p-6 overflow-y-auto relative flex-shrink-0">
          <h2 className="text-2xl font-bold mb-6">Create Your Card</h2>

          <form onSubmit={handleSubmit} className="space-y-6 pb-32">
            <div className="space-y-2">
              <Label htmlFor="recipientName">Recipient Name</Label>
              <Input
                id="recipientName"
                required
                value={formData.recipientName}
                onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                placeholder="John Doe"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="recipientEmail">Recipient Email</Label>
              <Input
                id="recipientEmail"
                type="email"
                required
                value={formData.recipientEmail}
                onChange={(e) => setFormData({ ...formData, recipientEmail: e.target.value })}
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="intent">Card Type</Label>
              <Select
                value={formData.intent}
                onValueChange={(value) => setFormData({ ...formData, intent: value, template: "" })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select card type" />
                </SelectTrigger>
                <SelectContent>
                  {intents.map((intent) => (
                    <SelectItem key={intent.value} value={intent.value}>
                      {intent.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {formData.intent && (
              <div className="space-y-2">
                <Label htmlFor="cardTitle">Edit Header (Optional)</Label>
                <div className="flex gap-2">
                  <Input
                    id="cardTitle"
                    value={cardTitle}
                    onChange={(e) => setCardTitle(e.target.value)}
                    placeholder={formData.intent.replace("-", " ").split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    onClick={() => handleAiHelper('title')}
                    disabled={aiLoading}
                    variant="outline"
                    className="shrink-0 glass bg-gradient-to-br from-primary/20 to-accent/20 border-white/30 hover:from-primary/30 hover:to-accent/30 h-10 w-10 p-1.5"
                  >
                    {aiLoading ? '...' : <SparklesIcon className="h-full w-full text-primary" />}
                  </Button>
                </div>
              </div>
            )}

            {formData.intent && (
              <div className="space-y-2">
                <Label htmlFor="subtext">Edit Subtext (Optional)</Label>
                <Input
                  id="subtext"
                  value={subtext}
                  onChange={(e) => setSubtext(e.target.value)}
                  placeholder={formData.template ? `${formData.template.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} Template` : 'Template subtext'}
                  className="flex-1"
                />
              </div>
            )}

            {formData.intent && (
              <div className="space-y-2">
                <Label htmlFor="template">Template</Label>
                <Select
                  value={formData.template}
                  onValueChange={(value) => setFormData({ ...formData, template: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select template" />
                  </SelectTrigger>
                  <SelectContent>
                    {templates[formData.intent as keyof typeof templates]?.map((template) => (
                      <SelectItem key={template} value={template.toLowerCase()}>
                        {template}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="theme">Color Theme</Label>
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="midnight">Midnight</SelectItem>
                  <SelectItem value="chromatic">Chromatic</SelectItem>
                  <SelectItem value="rainbow">Rainbow</SelectItem>
                  <SelectItem value="multicolor"><span className="flex items-center gap-2">Multi-Color <Crown className="h-3 w-3 text-amber-500" /></span></SelectItem>
                  <SelectItem value="trippy"><span className="flex items-center gap-2">Trippy <Crown className="h-3 w-3 text-amber-500" /></span></SelectItem>
                  <SelectItem value="sentimental"><span className="flex items-center gap-2">Sentimental <Crown className="h-3 w-3 text-amber-500" /></span></SelectItem>
                  <SelectItem value="gothic"><span className="flex items-center gap-2">Gothic <Crown className="h-3 w-3 text-amber-500" /></span></SelectItem>
                  <SelectItem value="typewriter"><span className="flex items-center gap-2">Typewriter <Crown className="h-3 w-3 text-amber-500" /></span></SelectItem>
                  <SelectItem value="videogame"><span className="flex items-center gap-2">Candy <Crown className="h-3 w-3 text-amber-500" /></span></SelectItem>
                  <SelectItem value="funny"><span className="flex items-center gap-2">Funny <Crown className="h-3 w-3 text-amber-500" /></span></SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label>Custom Font</Label>
                <Crown className="h-3 w-3 text-amber-500" />
              </div>
              <Button
                type="button"
                onClick={() => setShowComingSoonModal(true)}
                variant="outline"
                className="w-full"
              >
                Select Font
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label>Video Clip (30s max)</Label>
                <Crown className="h-3 w-3 text-amber-500" />
              </div>
              <Button
                type="button"
                onClick={() => setShowComingSoonModal(true)}
                variant="outline"
                className="w-full"
              >
                Add Video
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label>Audio Message</Label>
                <Crown className="h-3 w-3 text-amber-500" />
              </div>
              <Button
                type="button"
                onClick={() => setShowComingSoonModal(true)}
                variant="outline"
                className="w-full"
              >
                Add Audio
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label>GIF Library</Label>
                <Crown className="h-3 w-3 text-amber-500" />
              </div>
              <Button
                type="button"
                onClick={() => setShowComingSoonModal(true)}
                variant="outline"
                className="w-full"
              >
                Browse GIFs
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="media">Add Photos (Optional)</Label>
              <input
                id="media"
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => {
                  setFiles([...files, ...Array.from(e.target.files || [])]);
                  e.target.value = '';
                }}
                className="hidden"
              />
              <Button
                type="button"
                onClick={() => document.getElementById('media')?.click()}
                variant="outline"
                className="w-full"
              >
                Add Photo(s)
              </Button>
              {files.length > 0 && (
                <div className="mt-4 space-y-3">
                  <p className="text-sm font-medium">Uploaded Photos ({files.length})</p>
                  <div className="space-y-3">
                    {files.map((file, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-16 bg-white/50 backdrop-blur-sm rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                            <img
                              src={URL.createObjectURL(file)}
                              alt={`Thumbnail ${i + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => setExpandedPhoto(expandedPhoto === i ? null : i)}
                            className="flex-1 text-xs text-left text-primary hover:text-primary/80 font-medium"
                          >
                            {expandedPhoto === i ? '− Options' : '+ Options'}
                          </button>
                        </div>
                        {expandedPhoto === i && (
                          <div className="space-y-3 p-3 glass rounded-lg">
                            <div>
                              <Label className="text-xs">Caption</Label>
                              <Textarea
                                placeholder="Enter caption"
                                value={captions[i] || ''}
                                onChange={(e) => setCaptions(prev => ({ ...prev, [i]: e.target.value }))}
                                className="text-xs mt-1 resize-none"
                                rows={2}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs">X Position</Label>
                              <input
                                type="range"
                                min="-200"
                                max="200"
                                value={photoPositions[i]?.x || 0}
                                onChange={(e) => setPhotoPositions(prev => ({ ...prev, [i]: { ...prev[i], x: Number(e.target.value), y: prev[i]?.y || 0, rotation: prev[i]?.rotation || 0 } }))}
                                className="w-full h-1.5 bg-white/30 rounded-lg appearance-none cursor-pointer accent-primary"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs">Y Position</Label>
                              <input
                                type="range"
                                min="-100"
                                max="100"
                                value={photoPositions[i]?.y || 0}
                                onChange={(e) => setPhotoPositions(prev => ({ ...prev, [i]: { x: prev[i]?.x || 0, y: Number(e.target.value), rotation: prev[i]?.rotation || 0 } }))}
                                className="w-full h-1.5 bg-white/30 rounded-lg appearance-none cursor-pointer accent-primary"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs">Rotation</Label>
                              <input
                                type="range"
                                min="-45"
                                max="45"
                                value={photoPositions[i]?.rotation || 0}
                                onChange={(e) => setPhotoPositions(prev => ({ ...prev, [i]: { x: prev[i]?.x || 0, y: prev[i]?.y || 0, rotation: Number(e.target.value) } }))}
                                className="w-full h-1.5 bg-white/30 rounded-lg appearance-none cursor-pointer accent-primary"
                              />
                            </div>
                            <Button
                              type="button"
                              onClick={() => {
                                const newFiles = files.filter((_, idx) => idx !== i);
                                setFiles(newFiles);
                                const newCaptions = { ...captions };
                                delete newCaptions[i];
                                setCaptions(newCaptions);
                                const newPositions = { ...photoPositions };
                                delete newPositions[i];
                                setPhotoPositions(newPositions);
                                setExpandedPhoto(null);
                              }}
                              size="sm"
                              className="w-full glass bg-gradient-to-br from-red-500/60 to-red-600/60 hover:from-red-600/70 hover:to-red-700/70 text-white border-red-400/30"
                            >
                              Remove Photo
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <Button type="button" onClick={handleGenerateLayout} className="w-full" variant="outline">
                    Generate Layout
                  </Button>
                  <div className="space-y-2">
                    <Label htmlFor="photoScale">Photo Scale</Label>
                    <input
                      id="photoScale"
                      type="range"
                      min="0"
                      max="100"
                      value={photoScale}
                      onChange={(e) => setPhotoScale(Number(e.target.value))}
                      className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Personal Message (Optional)</Label>
              <div className="flex gap-2 items-start">
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Add your personal touch..."
                  rows={5}
                  className="flex-1 resize-none"
                />
                <Button
                  type="button"
                  onClick={() => handleAiHelper('message')}
                  disabled={aiLoading}
                  variant="outline"
                  className="shrink-0 glass bg-gradient-to-br from-primary/20 to-accent/20 border-white/30 hover:from-primary/30 hover:to-accent/30 h-10 w-10 p-1.5"
                >
                  {aiLoading ? '...' : <SparklesIcon className="h-full w-full text-primary" />}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="textStyle">Text Style</Label>
              <Select value={textStyle} onValueChange={setTextStyle}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="glassy">Glassy / Glowing</SelectItem>
                  <SelectItem value="cursive">Cursive</SelectItem>
                  <SelectItem value="explosive">Explosive</SelectItem>
                  <SelectItem value="excited">Excited</SelectItem>
                  <SelectItem value="sad">Sad</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="textSize">Text Size</Label>
              <input
                id="textSize"
                type="range"
                min="0"
                max="100"
                value={textSize}
                onChange={(e) => setTextSize(Number(e.target.value))}
                className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="textAlign">Text Alignment</Label>
              <Select value={textAlign} onValueChange={setTextAlign}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signoff">From, (Optional)</Label>
              <Input
                id="signoff"
                value={signoff}
                onChange={(e) => setSignoff(e.target.value)}
                placeholder="Your name"
              />
            </div>

          </form>

          <div className="fixed bottom-0 left-0 w-96 p-6 bg-gradient-to-t from-white/90 via-white/80 to-transparent backdrop-blur-sm border-t border-white/20 space-y-2">
            <Button
              type="button"
              onClick={() => setShowEmailPopup(true)}
              variant="outline"
              size="lg"
              className="w-full"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button type="submit" size="lg" className="w-full" disabled={loading} onClick={handleSubmit}>
              {loading ? "Creating..." : "Continue"}
            </Button>
          </div>
        </aside>

        {showPremiumModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="glass rounded-2xl p-6 max-w-md w-full space-y-4 animate-scale-in">
              <h3 className="text-xl font-bold">Premium Features Detected</h3>
              <p className="text-sm text-muted-foreground">This card uses premium features. A one-time fee of $1.99 will be added at checkout.</p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowPremiumModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={proceedWithSubmit}
                  className="flex-1"
                >
                  Continue
                </Button>
              </div>
            </div>
          </div>
        )}

        {showComingSoonModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="glass rounded-2xl p-6 max-w-md w-full space-y-4 animate-scale-in">
              <h3 className="text-xl font-bold">Coming Soon!</h3>
              <p className="text-sm text-muted-foreground">This feature is under development. Sign up to get notified when it's ready!</p>
              <Input
                type="email"
                placeholder="your@email.com"
                value={comingSoonEmail}
                onChange={(e) => setComingSoonEmail(e.target.value)}
              />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowComingSoonModal(false);
                    setComingSoonEmail("");
                  }}
                  className="flex-1"
                >
                  Close
                </Button>
                <Button
                  onClick={async () => {
                    try {
                      await fetch('/api/waitlist', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email: comingSoonEmail }),
                      });
                      alert('Thanks! We\'ll notify you when this feature is ready.');
                      setShowComingSoonModal(false);
                      setComingSoonEmail("");
                    } catch (error) {
                      alert('Failed to sign up');
                    }
                  }}
                  className="flex-1"
                  disabled={!comingSoonEmail}
                >
                  Notify Me
                </Button>
              </div>
            </div>
          </div>
        )}

        {showEmailPopup && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="glass rounded-2xl p-6 max-w-md w-full space-y-4 animate-scale-in">
              <h3 className="text-xl font-bold">Save Draft to Account</h3>
              <p className="text-sm text-muted-foreground">Enter your email to save this draft to your account</p>
              <Input
                type="email"
                placeholder="your@email.com"
                value={draftEmail}
                onChange={(e) => setDraftEmail(e.target.value)}
              />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowEmailPopup(false);
                    setDraftEmail("");
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={async () => {
                    try {
                      await fetch('/api/drafts', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          email: draftEmail,
                          formData,
                          cardTitle,
                          subtext,
                          signoff,
                          theme,
                          textStyle,
                          textSize,
                          textAlign,
                          photoScale,
                          photoPositions,
                          captions,
                        }),
                      });
                      alert('Draft saved to your account!');
                      setShowEmailPopup(false);
                      setDraftEmail("");
                    } catch (error) {
                      alert('Failed to save draft');
                    }
                  }}
                  className="flex-1"
                  disabled={!draftEmail}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        )}

        <section className="flex-1 p-12 overflow-y-auto bg-gradient-to-br from-secondary/10 via-primary/10 to-accent/10 relative">
          {formData.intent && (
            <Button
              type="button"
              onClick={handlePreview}
              variant="outline"
              size="sm"
              className="fixed top-20 right-4 z-20 glass bg-white/60 hover:bg-white/80"
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
          )}
          <div className="max-w-2xl w-full mx-auto">
            {!formData.intent ? (
              <div className="text-center text-muted-foreground">
                <p className="text-lg">Start creating your card to see a preview</p>
              </div>
            ) : (
              <div id="card-preview" className="glass rounded-2xl p-8 shadow-2xl relative overflow-visible">
                {/* Theme Background */}
                <div className={`absolute inset-0 ${themes[theme as keyof typeof themes]} -z-10 rounded-2xl`}></div>

                {/* Decorative Icons */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                  {decorations.map((dec, i) => (
                    <dec.Icon
                      key={i}
                      size={dec.size}
                      className="absolute text-primary"
                      style={{
                        left: `${dec.x}%`,
                        top: `${dec.y}%`,
                        transform: `rotate(${dec.rotation}deg)`,
                      }}
                    />
                  ))}
                </div>

                <div className="space-y-6 relative z-10 flex flex-col items-center">
                  <div className="text-center">
                    {editingTitle ? (
                      <input
                        type="text"
                        value={cardTitle}
                        onChange={(e) => setCardTitle(e.target.value)}
                        onBlur={() => setEditingTitle(false)}
                        autoFocus
                        className="text-3xl font-bold text-primary capitalize bg-white/80 px-4 py-2 rounded text-center w-full"
                        placeholder={formData.intent.replace("-", " ")}
                      />
                    ) : (
                      <h3
                        className={`text-3xl font-bold ${themeTextColors[theme as keyof typeof themeTextColors]} ${themeFonts[theme as keyof typeof themeFonts]} capitalize cursor-pointer hover:bg-white/20 px-4 py-2 rounded transition-colors`}
                        onDoubleClick={() => setEditingTitle(true)}
                      >
                        {cardTitle || formData.intent.replace("-", " ")}
                      </h3>
                    )}
                    {formData.template && (
                      <p className="text-sm text-muted-foreground mt-1 capitalize">
                        {subtext || `${formData.template} Template`}
                      </p>
                    )}
                  </div>

                  {layoutGenerated && photoLayout.length > 0 ? (
                    <div className="space-y-6 w-full">
                      {photoLayout.map((item, i) => {
                        const captionPos = getCaptionPosition(item.offsetX + (photoPositions[item.position]?.x || 0));
                        const captionWidth = getCaptionWidth(item.offsetX + (photoPositions[item.position]?.x || 0), captionPos);
                        return (
                          <div key={i}>
                            {i % 2 === 0 && formData.message && (
                              <div className={`${textStyles[textStyle as keyof typeof textStyles]} mb-4 relative z-10`}>
                                <p className={`${textAlignments[textAlign as keyof typeof textAlignments]} leading-relaxed whitespace-pre-wrap`} style={getTextSizeStyle(textSize)}>
                                  {formData.message.split('\n')[Math.floor(i / 2)] || ''}
                                </p>
                              </div>
                            )}
                            <div className={captionPos === 'below' ? 'space-y-2' : 'flex items-center gap-4'}>
                              <div
                                className="bg-white/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-md mx-auto"
                                style={{
                                  transform: `rotate(${item.skew + (photoPositions[item.position]?.rotation || 0)}deg) translateX(${item.offsetX + (photoPositions[item.position]?.x || 0)}px) translateY(${item.offsetY + (photoPositions[item.position]?.y || 0)}px)`,
                                  width: `${20 + (photoScale * 0.8)}%`,
                                  order: captionPos === 'left' ? 1 : 0
                                }}
                              >
                                <img
                                  src={URL.createObjectURL(item.file)}
                                  alt="Photo"
                                  className="w-full h-auto object-cover"
                                />
                              </div>
                              {captions[item.position] && (
                                <div className={textStyle === 'default' ? 'glass-dark rounded-xl p-4 shadow-inner text-center' : 'text-center'} style={{ width: captionWidth }}>
                                  <p className={`${textStyle === 'glassy' ? 'text-foreground drop-shadow-[0_0_20px_rgba(255,107,53,0.8)] font-bold' : textStyle === 'cursive' ? 'font-serif italic' : textStyle === 'explosive' ? 'font-black uppercase tracking-wider' : textStyle === 'excited' ? 'font-bold' : textStyle === 'sad' ? 'font-light text-muted-foreground/80' : ''} text-muted-foreground italic whitespace-pre-wrap`} style={getTextSizeStyle(textSize)}>
                                    {captions[item.position]}
                                  </p>
                                </div>
                              )}
                            </div>
                            {i % 2 === 1 && formData.message && (
                              <div className={`${textStyles[textStyle as keyof typeof textStyles]} mt-4 relative z-10`}>
                                <p className={`${textAlignments[textAlign as keyof typeof textAlignments]} leading-relaxed whitespace-pre-wrap`} style={getTextSizeStyle(textSize)}>
                                  {formData.message.split('\n')[Math.floor(i / 2)] || ''}
                                </p>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  ) : files.length > 0 ? (
                    <div className="space-y-8 w-full">
                      {files.map((file, i) => {
                        const captionPos = getCaptionPosition(photoPositions[i]?.x || 0);
                        const captionWidth = getCaptionWidth(photoPositions[i]?.x || 0, captionPos);
                        return (
                          <div key={i} className="space-y-2">
                            <div className={captionPos === 'below' ? 'space-y-2' : 'flex items-center gap-4'}>
                              <div
                                className="bg-white/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-md mx-auto"
                                style={{
                                  transform: `rotate(${(i % 2 === 0 ? -3 : 3) + (photoPositions[i]?.rotation || 0)}deg) translateX(${photoPositions[i]?.x || 0}px) translateY(${photoPositions[i]?.y || 0}px)`,
                                  width: `${20 + (photoScale * 0.8)}%`,
                                  order: captionPos === 'left' ? 1 : 0
                                }}
                              >
                                <img
                                  src={URL.createObjectURL(file)}
                                  alt="Photo"
                                  className="w-full h-auto object-cover"
                                />
                              </div>
                              {captions[i] && (
                                <div className={textStyle === 'default' ? 'glass-dark rounded-xl p-4 shadow-inner text-center' : 'text-center'} style={{ width: captionWidth }}>
                                  <p className={`${textStyle === 'glassy' ? 'text-foreground drop-shadow-[0_0_20px_rgba(255,107,53,0.8)] font-bold' : textStyle === 'cursive' ? 'font-serif italic' : textStyle === 'explosive' ? 'font-black uppercase tracking-wider' : textStyle === 'excited' ? 'font-bold' : textStyle === 'sad' ? 'font-light text-muted-foreground/80' : ''} text-muted-foreground italic whitespace-pre-wrap`} style={getTextSizeStyle(textSize)}>
                                    {captions[i]}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        )
                      })}
                      {formData.message && (
                        <div className={`${textStyles[textStyle as keyof typeof textStyles]} relative z-10`}>
                          <p className={`${textAlignments[textAlign as keyof typeof textAlignments]} leading-relaxed whitespace-pre-wrap`} style={getTextSizeStyle(textSize)}>
                            {formData.message}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : null}

                  {!layoutGenerated && !files.length && formData.message && (
                    <div className={`${textStyles[textStyle as keyof typeof textStyles]} relative z-10`}>
                      <p className={`${textAlignments[textAlign as keyof typeof textAlignments]} leading-relaxed whitespace-pre-wrap`} style={getTextSizeStyle(textSize)}>
                        {formData.message}
                      </p>
                    </div>
                  )}

                  {formData.recipientName && (
                    <div className="text-center pt-4 border-t">
                      <p className="text-sm text-muted-foreground">For</p>
                      <p className="text-xl font-semibold">{formData.recipientName}</p>
                    </div>
                  )}

                  {signoff && (
                    <div className="text-center pt-4">
                      <p className="text-lg font-medium italic">From, {signoff}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
