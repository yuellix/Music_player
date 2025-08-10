import React, { useState, useRef, useEffect } from 'react';
import bg from './assets/bg.gif';
import howlImg from './assets/howl.jpg';
import kiroroImg from './assets/kiroro.jpg';
import spiritedImg from './assets/spirited.jpg';
import howlAudio from './assets/music/howl.mp3';
import itsumoAudio from './assets/music/itsumo.mp3';
import kiroroAudio from './assets/music/kiroro.mp3';



const MusicPlayer = () => {

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentSong, setCurrentSong] = useState(0);
  const audioRef = useRef(null);

 const playlist = [
  {
    title: "Howl's Moving Castle Ost",
    artist: "Joe Hisaishi",
    src: howlAudio,
    cover: howlImg,
  },
  {
    title: "Itsumo Nandodemo",
    artist: "Youmi Kimura",
    src: itsumoAudio,
    cover: spiritedImg,
  },
  {
    title: "Kiroro",
    artist: "みさき",
    src: kiroroAudio,
    cover: kiroroImg,
  },
];

  // Toggle play/pause functionality
  const togglePlay = () => {
  const audio = audioRef.current;
  if (isPlaying) {
    audio.pause();
  } else {
    audio.play().catch(() => {
      console.log('No audio file loaded - this is just a demo');
    });
  }
  setIsPlaying(!isPlaying);
};


  // Skip to previous song
  const previousSong = () => {
    setCurrentSong(prev => prev === 0 ? playlist.length - 1 : prev - 1);
    setCurrentTime(0);
  };

  // Skip to next song
  const nextSong = () => {
    setCurrentSong(prev => (prev + 1) % playlist.length);
    setCurrentTime(0);
  };

  // Handle progress bar changes
  const handleProgressChange = (e) => {
    const newTime = (e.target.value / 100) * duration;
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };


useEffect(() => {
  const audio = audioRef.current;
  if (audio) {
    audio.src = playlist[currentSong].src;
    audio.load();
    if (isPlaying) {
      audio.play().catch(() => {
        console.log('Audio autoplay failed');
      });
    }
  }
}, [currentSong]);

  
  // useEffect runs side effects (like setting up event listeners)
  useEffect(() => {
    const audio = audioRef.current;
    
    // Event listeners for audio events
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => {
      setIsPlaying(false);
      nextSong();
    };

    if (audio) {
      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('loadedmetadata', handleLoadedMetadata);
      audio.addEventListener('ended', handleEnded);
    }

    // Cleanup function - removes event listeners when component unmounts
    return () => {
      if (audio) {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('ended', handleEnded);
      }
    };
  }, [currentSong]);

  // Format time in MM:SS format
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const currentTrack = playlist[currentSong];
  const progress = duration ? (currentTime / duration) * 100 : 0;

 return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundImage: `url(${bg})`,
      backgroundSize: 'cover',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      boxSizing: 'border-box',
      margin: 0
    }}>
      <div style={{
        background: 'linear-gradient(180deg, #fce7f3 0%, #fbcfe8 100%)',
        borderRadius: '16px',
        padding: '24px',
        width: '100%',
        maxWidth: '320px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px',
          position: 'relative'
        }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{
              width: '12px',
              height: '12px',
              backgroundColor: '#ef4444',
              borderRadius: '50%'
            }}></div>
            <div style={{
              width: '12px',
              height: '12px',
              backgroundColor: '#eab308',
              borderRadius: '50%'
            }}></div>
            <div style={{
              width: '12px',
              height: '12px',
              backgroundColor: '#22c55e',
              borderRadius: '50%'
            }}></div>
          </div>
          <h1 style={{
            color: '#374151',
            fontWeight: '500',
            fontSize: '14px',
            margin: 0,
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)'
          }}>Music Player</h1>
          <div style={{ width: '52px' }}></div>
        </div>

        {/* Song Info */}
        <div style={{
          textAlign: 'center',
          marginBottom: '24px',
          marginTop: '16px'
        }}>
          <h2 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#9d174d',
            marginBottom: '4px',
            margin: '0 0 4px 0'
          }}>
            {currentTrack.title}
          </h2>
          <p style={{
            color: '#be185d',
            fontSize: '14px',
            margin: 0
          }}>{currentTrack.artist}</p>
        </div>

        {/* Album Cover */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '24px'
        }}>
          <div style={{
            width: '128px',
            height: '128px',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            border: '3px solid #f9a8d4'
          }}>
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>
        </div>

        {/* Enhanced Progress Bar */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ position: 'relative', marginBottom: '12px' }}>
            {/* Custom Progress Track */}
            <div style={{
              width: '100%',
              height: '8px',
              background: 'linear-gradient(to right, #fbcfe8, #f9a8d4)',
              borderRadius: '4px',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Animated Background Pattern */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  opacity: 0.2,
                  background: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.3) 10px, rgba(255,255,255,0.3) 20px)',
                  animation: isPlaying ? 'shimmer 3s linear infinite' : 'none'
                }}
              ></div>
              
              {/* Progress Fill */}
              <div 
                style={{ 
                  height: '100%',
                  background: 'linear-gradient(to right, #ec4899, #e11d48, #dc2626)',
                  borderRadius: '4px',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease-out',
                  boxShadow: '0 2px 8px rgba(236, 72, 153, 0.4)',
                  width: `${progress}%`
                }}
              >
                {/* Glowing Effect */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent)',
                  animation: 'pulse 2s ease-in-out infinite'
                }}></div>
                
                {/* Moving Highlight */}
                {isPlaying && (
                  <div 
                    style={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: '24px',
                      height: '100%',
                      background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.5))',
                      animation: 'slideAcross 2s ease-in-out infinite'
                    }}
                  ></div>
                )}
              </div>
              
              {/* Progress Thumb */}
              <div 
                style={{ 
                  position: 'absolute',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  left: `calc(${progress}% - 8px)`,
                  width: '16px',
                  height: '16px',
                  backgroundColor: 'white',
                  borderRadius: '50%',
                  boxShadow: isPlaying ? '0 0 12px rgba(236, 72, 153, 0.6)' : '0 2px 4px rgba(0,0,0,0.2)',
                  border: '2px solid #ec4899',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f9a8d4, #ec4899)'
                }}></div>
              </div>
            </div>
            
            {/* Hidden Range Input for Interaction */}
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleProgressChange}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0,
                cursor: 'pointer'
              }}
            />
          </div>
          
          {/* Time Display with Enhanced Styling */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: '#ec4899',
                borderRadius: '50%',
                animation: isPlaying ? 'pulse 1s ease-in-out infinite' : 'none',
                opacity: isPlaying ? 1 : 0.3
              }}></div>
              <span style={{
                fontSize: '12px',
                fontWeight: '500',
                color: '#be185d',
                backgroundColor: '#fce7f3',
                padding: '4px 8px',
                borderRadius: '12px'
              }}>
                {formatTime(currentTime)}
              </span>
            </div>
            
            <div style={{
              fontSize: '12px',
              color: '#be185d',
              fontWeight: '300'
            }}>
              {Math.round(progress)}%
            </div>
            
            <span style={{
              fontSize: '12px',
              fontWeight: '500',
              color: '#be185d',
              backgroundColor: '#fce7f3',
              padding: '4px 8px',
              borderRadius: '12px'
            }}>
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Control Buttons */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          marginBottom: '16px'
        }}>
          <button 
            onClick={previousSong}
            style={{
              background: 'none',
              border: 'none',
              color: '#9d174d',
              cursor: 'pointer',
              padding: '8px',
              transition: 'color 0.2s ease'
            }}
          >
            <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
            </svg>
          </button>
          
          <button 
            onClick={togglePlay}
            style={{
              backgroundColor: '#dc2626',
              color: 'white',
              borderRadius: '50%',
              padding: '16px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.2s ease'
            }}
          >
            {isPlaying ? (
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
          
          <button 
            onClick={nextSong}
            style={{
              background: 'none',
              border: 'none',
              color: '#9d174d',
              cursor: 'pointer',
              padding: '8px',
              transition: 'color 0.2s ease'
            }}
          >
            <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
            </svg>
          </button>
        </div>

        {/* Playlist indicator - Fixed smaller dots */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '4px'
        }}>
          {playlist.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSong(index)}
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: index === currentSong ? '#dc2626' : '#f9a8d4',
                transition: 'background-color 0.2s ease',
                padding: '0',
                minWidth: '6px',
                minHeight: '6px'
              }}
            />
          ))}
        </div>

        {/* Audio element - now properly configured */}
        <audio 
          ref={audioRef}
          preload="metadata"
          crossOrigin="anonymous"
        />
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes slideAcross {
          0% { opacity: 0; transform: translateX(-100%); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateX(100%); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 5px rgba(236, 72, 153, 0.3); }
          50% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.8), 0 0 30px rgba(236, 72, 153, 0.4); }
        }

        button:hover {
          transform: scale(1.05);
        }

        button:active {
          transform: scale(0.95);
        }
      `}</style>
    </div>
  );
};
export default MusicPlayer;