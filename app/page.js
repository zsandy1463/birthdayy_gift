export default function BirthdayGiftWebsite() { return ( <div className="min-h-screen bg-black text-pink-400 overflow-hidden relative flex items-center justify-center p-6"> {/* Background Animation */} <div className="absolute inset-0 opacity-30"> {[...Array(120)].map((_, i) => ( <div key={i} className="absolute text-pink-500 text-xs animate-pulse" style={{ left: ${Math.random() * 100}%, top: ${Math.random() * 100}%, animationDelay: ${Math.random() * 3}s, }} > {Math.random() > 0.5 ? '1' : '0'} </div> ))} </div>

{/* Main Card */}
  <div className="relative z-10 bg-black/70 border border-pink-500 rounded-3xl shadow-2xl shadow-pink-500/20 max-w-md w-full p-8 backdrop-blur-md text-center">
    <div className="animate-bounce text-6xl mb-4">🎀</div>

    <h1 className="text-5xl font-extrabold tracking-widest mb-4 animate-pulse">
      BIRTHDAY
    </h1>

    <p className="text-pink-200 text-lg mb-6">
      Happy Birthday Sayang 💖
    </p>

    <div className="bg-pink-500/10 border border-pink-500 rounded-2xl p-4 mb-6">
      <p className="text-sm text-pink-100 leading-relaxed">
        Semoga semua hal baik datang ke hidup kamu.
        Tetap jadi orang manis yang selalu bikin hari-hari lebih indah ✨
      </p>
    </div>

    <img
      src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop"
      alt="birthday"
      className="w-full h-56 object-cover rounded-2xl border border-pink-500 mb-6"
    />

    <button
      onClick={() => alert('I Love You 💗')}
      className="bg-pink-500 hover:bg-pink-400 transition-all duration-300 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg shadow-pink-500/40"
    >
      Open Gift 🎁
    </button>

    <p className="mt-6 text-xs text-pink-300 opacity-70">
      made with love 💕
    </p>
  </div>

  {/* Floating Hearts */}
  {[...Array(15)].map((_, i) => (
    <div
      key={i}
      className="absolute text-pink-500 animate-pulse"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        fontSize: `${Math.random() * 20 + 10}px`,
      }}
    >
      ❤
    </div>
  ))}
</div>

); }Create app/page.js
