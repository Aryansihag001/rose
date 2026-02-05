import { useState, useEffect } from 'react';

function App() {
  const [stage, setStage] = useState<'question1' | 'question2' | 'success'>('question1');
  const [noCount1, setNoCount1] = useState(0);
  const [noCount2, setNoCount2] = useState(0);
  const [yesScale, setYesScale] = useState(1);

  useEffect(() => {
    const createPetal = () => {
      const petal = document.createElement('div');
      petal.className = 'petal';

      const startX = Math.random() * window.innerWidth;
      const size = Math.random() * 15 + 15;
      const duration = Math.random() * 5 + 8;
      const delay = Math.random() * 2;

      petal.style.left = `${startX}px`;
      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.animationDuration = `${duration}s`;
      petal.style.animationDelay = `${delay}s`;

      document.body.appendChild(petal);

      setTimeout(() => {
        petal.remove();
      }, (duration + delay) * 1000);
    };

    const interval = setInterval(createPetal, 300);

    for (let i = 0; i < 10; i++) {
      setTimeout(createPetal, i * 200);
    }

    return () => clearInterval(interval);
  }, []);

  const handleNo1 = () => {
    setNoCount1(prev => prev + 1);
    setYesScale(prev => prev + 0.3);
  };

  const handleYes1 = () => {
    setStage('question2');
    setYesScale(1);
  };

  const handleNo2 = () => {
    setNoCount2(prev => prev + 1);
    setYesScale(prev => prev + 0.3);
  };

  const handleYes2 = () => {
    setStage('success');
    createConfetti();
  };

  const createConfetti = () => {
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💞'];
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const heart = document.createElement('div');
        heart.className = 'confetti-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 0.5}s`;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3500);
      }, i * 100);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ffd1dc 0%, #ffb6c1 25%, #ff69b4 50%, #ff1493 75%, #c71585 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="glassmorphism fade-in" style={{
        maxWidth: '600px',
        width: '100%',
        padding: 'clamp(1.5rem, 5vw, 3rem)',
        position: 'relative',
        zIndex: 10
      }}>
        {stage === 'question1' && (
          <div className="scale-up" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', marginBottom: '1rem' }} className="bounce">
              🐻❓🐼
            </div>
            <img
              src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
              alt="Cute love animation"
              className="gif-container"
              style={{
                maxWidth: '100%',
                height: '200px',
                objectFit: 'cover',
                marginBottom: '1.5rem'
              }}
            />
            <h1 style={{
              fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
              fontWeight: 'bold',
              color: '#fff',
              marginBottom: '2rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }} className="pulse">
              {noCount1 === 0
                ? "Do you love me? 🌹"
                : "Don't you see this option? 😏🐻"}
            </h1>
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexDirection: window.innerWidth < 480 ? 'column' : 'row',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <button
                onClick={handleYes1}
                className="button button-yes slide-in-left"
                style={{
                  transform: `scale(${yesScale})`,
                  padding: `${0.5 + yesScale * 0.5}rem ${1 + yesScale * 0.5}rem`
                }}
              >
                Yes! 💖
              </button>
              {noCount1 < 3 && (
                <button
                  onClick={handleNo1}
                  className="button button-no slide-in-right wiggle"
                >
                  No 😒
                </button>
              )}
            </div>
          </div>
        )}

        {stage === 'question2' && (
          <div className="scale-up" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(2rem, 8vw, 3.5rem)', marginBottom: '1rem' }} className="heart-beat">
              🥰
            </div>
            <h1 style={{
              fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
              fontWeight: 'bold',
              color: '#fff',
              marginBottom: '1rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }} className="bounce">
              Yayy! Happy! 🥰
            </h1>
            <img
              src="https://media.giphy.com/media/l0HlTy9x8FZo0XO1i/giphy.gif"
              alt="Love celebration"
              className="gif-container"
              style={{
                maxWidth: '100%',
                height: 'auto',
                marginBottom: '1.5rem'
              }}
            />
            <img
              src="https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif"
              alt="Flowers animation"
              className="gif-container"
              style={{
                maxWidth: '100%',
                height: '150px',
                objectFit: 'cover',
                marginBottom: '1.5rem'
              }}
            />
            <h2 style={{
              fontSize: 'clamp(1.25rem, 4vw, 2rem)',
              color: '#fff',
              marginBottom: '2rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }} className="glow">
              {noCount2 === 0
                ? "Do you accept my lifetime love subscription? 💕"
                : "Don't you see the big YES? Come onnn! 🥺🐼"}
            </h2>
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexDirection: window.innerWidth < 480 ? 'column' : 'row',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <button
                onClick={handleYes2}
                className="button button-yes slide-in-left glow"
                style={{
                  transform: `scale(${yesScale})`,
                  padding: `${0.5 + yesScale * 0.5}rem ${1 + yesScale * 0.5}rem`
                }}
              >
                Yes! 💖
              </button>
              {noCount2 < 3 && (
                <button
                  onClick={handleNo2}
                  className="button button-no slide-in-right wiggle"
                >
                  No 😒
                </button>
              )}
            </div>
          </div>
        )}

        {stage === 'success' && (
          <div className="scale-up" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', marginBottom: '1rem' }} className="spin">
              🎉💞🎉
            </div>
            <img
              src="https://media.giphy.com/media/H4z3weUcsdqLK/giphy.gif"
              alt="Celebration animation"
              className="gif-container"
              style={{
                maxWidth: '100%',
                height: '220px',
                objectFit: 'cover',
                marginBottom: '1.5rem'
              }}
            />
            <h1 style={{
              fontSize: 'clamp(1.75rem, 5vw, 3rem)',
              fontWeight: 'bold',
              color: '#fff',
              marginBottom: '1.5rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }} className="bounce">
              You have successfully purchased the lifetime love subscription!
            </h1>
            <img
              src="https://media.giphy.com/media/xTiTnSUJPCjrFWyTo0/giphy.gif"
              alt="Fireworks animation"
              className="gif-container"
              style={{
                maxWidth: '100%',
                height: '150px',
                objectFit: 'cover',
                marginBottom: '1.5rem'
              }}
            />
            <p style={{
              fontSize: 'clamp(1.1rem, 3.5vw, 1.5rem)',
              color: '#fff',
              marginBottom: '1.5rem',
              lineHeight: '1.6',
              textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
            }} className="pulse">
              No refunds, no cancellations — only endless cuddles with your Bubu! 🐻🐼
            </p>
            <div style={{
              marginTop: '2rem',
              padding: '1.5rem',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '15px',
              border: '2px solid rgba(255, 255, 255, 0.4)'
            }} className="glow">
              <p style={{
                fontSize: 'clamp(1.25rem, 4vw, 1.75rem)',
                color: '#fff',
                fontWeight: 'bold',
                marginBottom: '0.5rem',
                textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
              }}>
                Happy Rose Day, my love! 🌹
              </p>
              <p style={{
                fontSize: 'clamp(1rem, 3vw, 1.25rem)',
                color: '#fff',
                textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
              }}>
                Forever yours, Aryan ❤️
              </p>
              <p style={{
                fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
                color: '#fff',
                marginTop: '0.5rem',
                textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
              }}>
                07 February 2026
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
