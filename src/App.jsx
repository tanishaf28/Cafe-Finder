import React, { useState, useEffect, useRef } from 'react';
import { Coffee, Heart, MapPin, Star, X, RefreshCw, BookOpen, Sparkles } from 'lucide-react';

// Confetti component
const Confetti = ({ x, y, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const dots = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (360 / 12) * i,
    color: ['#cb9380', '#b87565', '#c2b199', '#9aa892'][i % 4],
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {dots.map((dot) => {
        const rad = (dot.angle * Math.PI) / 180;
        return (
          <div
            key={dot.id}
            className="confetti-dot"
            style={{
              left: x,
              top: y,
              backgroundColor: dot.color,
              animationDelay: `${dot.id * 0.05}s`,
              '--tx': `${Math.cos(rad) * 100}px`,
              '--ty': `${Math.sin(rad) * 100}px`,
            }}
          />
        );
      })}
    </div>
  );
};

// Loading Cup Component
const LoadingCup = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12">
      <div className="relative w-24 h-32 mb-6">
        {/* Cup outline */}
        <div className="absolute inset-0 border-4 border-terracotta-400 rounded-b-3xl rounded-t-lg">
          {/* Handle */}
          <div className="absolute -right-6 top-6 w-8 h-12 border-4 border-terracotta-400 rounded-r-full border-l-0" />
        </div>
        {/* Filling liquid */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-terracotta-400 to-terracotta-300 rounded-b-3xl animate-fill-cup" />
        {/* Steam */}
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
          <div className="w-1 h-8 bg-sage-300 rounded-full opacity-50 animate-float" />
          <div className="w-1 h-6 bg-sage-300 rounded-full opacity-30 animate-float ml-3 -mt-4" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>
      <p className="text-terracotta-500 font-body text-lg">Finding cozy spots...</p>
    </div>
  );
};

// Heart Explosion Component
const HeartExplosion = ({ x, y, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const beans = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    angle: (360 / 8) * i,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {beans.map((bean) => {
        const rad = (bean.angle * Math.PI) / 180;
        return (
          <div
            key={bean.id}
            className="absolute text-2xl"
            style={{
              left: x,
              top: y,
              animation: 'confetti 1s ease-out forwards',
              animationDelay: `${bean.id * 0.05}s`,
              transform: `translate(-50%, -50%)`,
            }}
          >
            🫘
          </div>
        );
      })}
    </div>
  );
};

// Vibe Check Tag Component
const VibeTag = ({ text, delay = 0 }) => {
  return (
    <div
      className="inline-flex items-center gap-1 bg-sage-100/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-label uppercase tracking-wide text-sage-600 shadow-sm animate-float"
      style={{ animationDelay: `${delay}s` }}
    >
      <Sparkles className="w-3 h-3" />
      {text}
    </div>
  );
};

// Rating Tooltip Component
const RatingTooltip = ({ rating, reviewCount, show }) => {
  return (
    <div
      className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 transition-all duration-200 ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <div className="bg-oat-500 text-white px-3 py-1.5 rounded-lg text-sm whitespace-nowrap shadow-lg">
        {reviewCount} reviews
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-px">
          <div className="border-4 border-transparent border-t-oat-500" />
        </div>
      </div>
    </div>
  );
};

export default function SundayMorningMatchaCafeFinder() {
  const [cafes, setCafes] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [savedCafes, setSavedCafes] = useState([]);
  const [showSaved, setShowSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSetup, setShowSetup] = useState(true);
  const [dragStart, setDragStart] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [confetti, setConfetti] = useState([]);
  const [heartExplosions, setHeartExplosions] = useState([]);
  const [vibrating, setVibrating] = useState(false);
  const [showRatingTooltip, setShowRatingTooltip] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('savedCafes');
    if (saved) setSavedCafes(JSON.parse(saved));
  }, []);

  // Parallax effect
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20;
    const y = (clientY / innerHeight - 0.5) * 20;
    setMousePosition({ x, y });
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const fetchCafes = async (lat, lng) => {
    setLoading(true);
    try {
      // Enhanced mock data with vibe tags
      const mockCafes = [
        {
          name: "Flour & Bloom",
          place_id: "1",
          rating: 4.8,
          reviewCount: 234,
          photo: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop",
          vicinity: "123 Maple Street, Downtown",
          vibes: ["good lighting", "cozy nooks", "plant paradise"]
        },
        {
          name: "The Gentle Brew",
          place_id: "2",
          rating: 4.9,
          reviewCount: 456,
          photo: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=400&fit=crop",
          vicinity: "456 Oak Avenue, Arts District",
          vibes: ["aesthetic", "quiet vibes", "matcha menu"]
        },
        {
          name: "Latte & Linen",
          place_id: "3",
          rating: 4.7,
          reviewCount: 189,
          photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop",
          vicinity: "789 Pine Road, Waterfront",
          vibes: ["window seats", "book nook", "slow mornings"]
        },
        {
          name: "Sunday Rituals",
          place_id: "4",
          rating: 4.6,
          reviewCount: 312,
          photo: "https://images.unsplash.com/photo-1501492673258-ecc87a72db14?w=600&h=400&fit=crop",
          vicinity: "321 Birch Lane, Old Town",
          vibes: ["vintage charm", "baked goods", "warm tones"]
        },
        {
          name: "Milk & Honey Corner",
          place_id: "5",
          rating: 4.8,
          reviewCount: 278,
          photo: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&h=400&fit=crop",
          vicinity: "567 Cedar Street, Garden District",
          vibes: ["natural light", "pottery mugs", "homey"]
        },
        {
          name: "The Roasted Note",
          place_id: "6",
          rating: 4.9,
          reviewCount: 401,
          photo: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=400&fit=crop",
          vicinity: "890 Willow Ave, Riverside",
          vibes: ["minimalist", "pour over bar", "zen energy"]
        }
      ];
      
      setCafes(mockCafes);
      setCurrentIndex(0);
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchCafes(pos.coords.latitude, pos.coords.longitude),
        () => fetchCafes(0, 0)
      );
    } else {
      fetchCafes(0, 0);
    }
  };

  const triggerVibration = () => {
    setVibrating(true);
    setTimeout(() => setVibrating(false), 300);
  };

  const handleSwipe = (direction) => {
    const current = cafes[currentIndex];
    if (direction === 'right' && current) {
      const newSaved = [...savedCafes, current];
      setSavedCafes(newSaved);
      localStorage.setItem('savedCafes', JSON.stringify(newSaved));
      
      // Trigger confetti and heart explosion
      const rect = cardRef.current?.getBoundingClientRect();
      if (rect) {
        setConfetti([...confetti, { id: Date.now(), x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }]);
        setHeartExplosions([...heartExplosions, { id: Date.now(), x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }]);
      }
      triggerVibration();
    }
    setCurrentIndex(prev => prev + 1);
    setDragOffset({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleDragMove = (e) => {
    if (!dragStart) return;
    setDragOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    if (Math.abs(dragOffset.x) > 100) {
      handleSwipe(dragOffset.x > 0 ? 'right' : 'left');
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
    setDragStart(null);
  };

  if (showSetup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-oat-100 via-sage-50 to-terracotta-50 p-8 flex items-center justify-center paper-texture">
        <div className="grain-overlay" />
        <div
          className="bg-white rounded-3xl shadow-polaroid p-12 max-w-lg w-full border border-oat-200 relative overflow-hidden parallax-effect"
          style={{
            transform: `perspective(1000px) rotateY(${mousePosition.x * 0.02}deg) rotateX(${-mousePosition.y * 0.02}deg)`,
          }}
        >
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <Coffee className="w-20 h-20 mx-auto text-terracotta-400 mb-4 animate-float" />
              <div className="absolute -top-1 -right-1 text-2xl animate-pulse">☀️</div>
            </div>
            <h1 className="text-5xl font-headline font-bold text-terracotta-500 mb-3" style={{ fontFamily: 'Pacifico, cursive' }}>
              Sunday Morning Matcha
            </h1>
            <p className="text-sage-600 font-body text-lg">Find your cozy corner ☕</p>
          </div>
          
          <div className="space-y-6">
            <button
              onClick={() => {
                setShowSetup(false);
                getLocation();
              }}
              className="w-full bg-gradient-to-r from-terracotta-400 to-sage-400 text-white font-body font-bold py-4 px-8 rounded-2xl hover:shadow-polaroid-hover transition-all transform hover:scale-105 shadow-polaroid"
            >
              Start Browsing ✨
            </button>
            
            <p className="text-xs font-label uppercase tracking-wider text-oat-500 text-center">
              Swipe right on cafés that match your vibe
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentCafe = cafes[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-oat-100 via-sage-50 to-terracotta-50 p-6 paper-texture">
      <div className="grain-overlay" />
      
      {/* Confetti effects */}
      {confetti.map((c) => (
        <Confetti
          key={c.id}
          x={c.x}
          y={c.y}
          onComplete={() => setConfetti(confetti.filter(item => item.id !== c.id))}
        />
      ))}
      
      {/* Heart explosions */}
      {heartExplosions.map((h) => (
        <HeartExplosion
          key={h.id}
          x={h.x}
          y={h.y}
          onComplete={() => setHeartExplosions(heartExplosions.filter(item => item.id !== h.id))}
        />
      ))}

      {/* Header */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-polaroid p-5 flex items-center justify-between border border-oat-200">
          <div className="flex items-center gap-3">
            <Coffee className="w-8 h-8 text-terracotta-400" />
            <div>
              <h1 className="text-2xl font-headline font-bold text-terracotta-500" style={{ fontFamily: 'Pacifico, cursive' }}>
                Sunday Morning
              </h1>
              <p className="text-xs font-label uppercase tracking-wider text-sage-500">Cafe Finder</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowSaved(!showSaved)}
              className={`p-3 rounded-2xl transition-all transform hover:scale-110 ${
                showSaved 
                  ? 'bg-terracotta-400 shadow-polaroid' 
                  : 'bg-oat-200 hover:bg-oat-300'
              }`}
            >
              <BookOpen className={`w-6 h-6 ${showSaved ? 'text-white' : 'text-terracotta-500'}`} />
            </button>
            <button
              onClick={() => {
                setCurrentIndex(0);
                getLocation();
              }}
              className="bg-sage-200 p-3 rounded-2xl hover:bg-sage-300 transition-all transform hover:scale-110"
            >
              <RefreshCw className="w-6 h-6 text-sage-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto">
        {showSaved ? (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-headline font-bold text-terracotta-500 mb-2" style={{ fontFamily: 'Pacifico, cursive' }}>
                Your Recipe Book
              </h2>
              <p className="text-sage-600 font-body">Saved spots for cozy moments</p>
            </div>
            
            {savedCafes.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-16 text-center border border-oat-200 shadow-polaroid">
                <BookOpen className="w-16 h-16 mx-auto text-oat-400 mb-4" />
                <p className="text-sage-600 font-body text-lg">No saved cafés yet</p>
                <p className="text-sm font-label uppercase tracking-wide text-oat-500 mt-2">
                  Swipe right on your favorites
                </p>
              </div>
            ) : (
              <div className="recipe-book-grid">
                {savedCafes.map((cafe, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-3xl overflow-hidden shadow-polaroid hover:shadow-polaroid-hover transition-all duration-300 transform hover:-translate-y-2 border border-oat-200 parallax-effect"
                    style={{
                      transform: `perspective(1000px) rotateY(${mousePosition.x * 0.005}deg) rotateX(${-mousePosition.y * 0.005}deg)`,
                    }}
                  >
                    <div className="relative">
                      <img
                        src={cafe.photo}
                        alt={cafe.name}
                        className="w-full h-56 object-cover"
                      />
                      <div className="absolute top-3 right-3">
                        <Heart className="w-6 h-6 text-terracotta-400 fill-terracotta-400" />
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-2xl font-headline font-bold text-gray-800 mb-3">
                        {cafe.name}
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <Star className="w-5 h-5 text-terracotta-400 fill-terracotta-400" />
                        <span className="font-body font-semibold text-gray-700">{cafe.rating}</span>
                      </div>
                      <div className="flex items-start gap-2 text-sage-600 text-sm font-body mb-3">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{cafe.vicinity}</span>
                      </div>
                      {cafe.vibes && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {cafe.vibes.slice(0, 2).map((vibe, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-label uppercase tracking-wide bg-sage-100 text-sage-600 px-2 py-1 rounded-full"
                            >
                              {vibe}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : loading ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-oat-200 shadow-polaroid">
            <LoadingCup />
          </div>
        ) : currentCafe ? (
          <div className="relative">
            {/* Card Stack */}
            <div className="relative h-[600px]">
              {cafes.slice(currentIndex, currentIndex + 3).map((cafe, i) => (
                <div
                  key={cafe.place_id}
                  ref={i === 0 ? cardRef : null}
                  className={`absolute w-full transition-all duration-300 ${vibrating && i === 0 ? 'animate-vibrate' : ''}`}
                  style={{
                    top: `${i * 12}px`,
                    left: `${i * 8}px`,
                    right: `${i * 8}px`,
                    zIndex: 10 - i,
                    transform: i === 0 
                      ? `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${dragOffset.x * 0.05}deg)` 
                      : 'none',
                    opacity: 1 - (i * 0.15),
                    filter: i > 0 ? 'brightness(0.95)' : 'none',
                  }}
                  onMouseDown={i === 0 ? handleMouseDown : undefined}
                  onMouseMove={i === 0 ? handleDragMove : undefined}
                  onMouseUp={i === 0 ? handleMouseUp : undefined}
                  onMouseLeave={i === 0 ? handleMouseUp : undefined}
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-polaroid border-8 border-white cursor-grab active:cursor-grabbing">
                    <div className="relative">
                      <img
                        src={cafe.photo}
                        alt={cafe.name}
                        className="w-full h-80 object-cover"
                      />
                      
                      {/* Swipe indicators */}
                      {i === 0 && dragOffset.x > 50 && (
                        <div className="absolute inset-0 bg-sage-500/20 backdrop-blur-sm flex items-center justify-center">
                          <div className="bg-white rounded-full p-6 shadow-2xl">
                            <Heart className="w-20 h-20 text-terracotta-400 fill-terracotta-400 animate-pulse" />
                          </div>
                        </div>
                      )}
                      {i === 0 && dragOffset.x < -50 && (
                        <div className="absolute inset-0 bg-oat-500/20 backdrop-blur-sm flex items-center justify-center">
                          <div className="bg-white rounded-full p-6 shadow-2xl">
                            <X className="w-20 h-20 text-oat-500 animate-pulse" />
                          </div>
                        </div>
                      )}
                      
                      {/* Vibe tags overlay */}
                      {i === 0 && cafe.vibes && (
                        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                          {cafe.vibes.slice(0, 2).map((vibe, idx) => (
                            <VibeTag key={idx} text={vibe} delay={idx * 0.2} />
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="p-8 bg-gradient-to-b from-white to-oat-50/50">
                      <h2 className="text-4xl font-headline font-bold text-gray-800 mb-4">
                        {cafe.name}
                      </h2>
                      
                      <div className="relative inline-block mb-4">
                        <div
                          className="flex items-center gap-2 cursor-help"
                          onMouseEnter={() => setShowRatingTooltip(true)}
                          onMouseLeave={() => setShowRatingTooltip(false)}
                        >
                          <Star className="w-7 h-7 text-terracotta-400 fill-terracotta-400" />
                          <span className="text-2xl font-body font-semibold text-gray-700">
                            {cafe.rating}
                          </span>
                        </div>
                        <RatingTooltip
                          rating={cafe.rating}
                          reviewCount={cafe.reviewCount}
                          show={showRatingTooltip}
                        />
                      </div>
                      
                      <div className="flex items-start gap-3 text-sage-600 mb-6">
                        <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                        <span className="font-body text-lg">{cafe.vicinity}</span>
                      </div>
                      
                      {i === 0 && (
                        <div className="text-center pt-4 border-t border-oat-200">
                          <p className="text-sm font-label uppercase tracking-wider text-oat-500 animate-pulse">
                            ← Swipe to decide →
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-8 mt-8">
              <button
                onClick={() => handleSwipe('left')}
                className="bg-white p-5 rounded-full shadow-polaroid hover:shadow-polaroid-hover transition-all transform hover:scale-110 border-4 border-oat-300 hover:border-oat-400 active:scale-95"
              >
                <X className="w-10 h-10 text-oat-500" />
              </button>
              <button
                onClick={() => handleSwipe('right')}
                className="bg-white p-5 rounded-full shadow-polaroid hover:shadow-polaroid-hover transition-all transform hover:scale-110 border-4 border-terracotta-300 hover:border-terracotta-400 active:scale-95"
              >
                <Heart className="w-10 h-10 text-terracotta-400" />
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-16 text-center border border-oat-200 shadow-polaroid">
            <Coffee className="w-20 h-20 mx-auto text-oat-400 mb-6" />
            <h3 className="text-3xl font-headline font-bold text-terracotta-500 mb-4" style={{ fontFamily: 'Pacifico, cursive' }}>
              All caught up!
            </h3>
            <p className="text-sage-600 font-body text-lg mb-6">
              No more cafés nearby
            </p>
            <button
              onClick={getLocation}
              className="bg-gradient-to-r from-terracotta-400 to-sage-400 text-white font-body font-bold py-3 px-8 rounded-2xl hover:shadow-polaroid-hover transition-all transform hover:scale-105 shadow-polaroid"
            >
              Refresh ✨
            </button>
          </div>
        )}
      </div>

      {/* Decorative floating elements */}
      <div
        className="fixed bottom-8 right-8 text-6xl opacity-20 pointer-events-none animate-float"
        style={{ animationDelay: '0.5s' }}
      >
        ☕
      </div>
      <div
        className="fixed top-24 left-8 text-4xl opacity-20 pointer-events-none animate-float"
        style={{ animationDelay: '1s' }}
      >
        ☀️
      </div>
      <div
        className="fixed top-1/3 right-12 text-3xl opacity-15 pointer-events-none animate-float"
        style={{ animationDelay: '1.5s' }}
      >
        🍃
      </div>
    </div>
  );
}
