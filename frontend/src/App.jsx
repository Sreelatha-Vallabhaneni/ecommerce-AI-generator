import { useState } from 'react';

function App() {
  const [productName, setProductName] = useState('');
  const [keywords, setKeywords] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  // quick prompts loading function
  const loadQuickPrompt = (name, keys) => {
    setProductName(name);
    setKeywords(keys);
  };

  const generateDescription = async (e) => {
    e.preventDefault();
    if (!productName || !keywords) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);
    setDescription('');

    try {
      // Sending request to our Node.js backend server
      const response = await fetch('http://localhost:5000/api/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productName, keywords }),
      });

      const data = await response.json();
      if (data.description) {
        setDescription(data.description);
      } else {
        alert(data.error || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Could not connect to the backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-2xl w-full border border-slate-100">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight sm:text-4xl">
            🛍️ AI Product Description Generator
          </h1>
          <p className="mt-2 text-sm text-slate-500 font-medium">
            Built with React, Tailwind CSS, Node.js & OpenAI/OpenRouter SDK
          </p>
        </div>

        {/* Quick Demo Shortcuts */}
        <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200/60">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
            ⚡ Quick Demo Prompts:
          </span>
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => loadQuickPrompt("Smart Running Shoes", "lightweight, breathable, mesh, responsive cushioning")}
              className="text-xs bg-white hover:bg-indigo-50 border border-slate-200 text-indigo-600 font-medium px-3 py-1.5 rounded-lg transition"
            >
              🏃‍♂️ Sports Shoes
            </button>
            <button 
              onClick={() => loadQuickPrompt("Organic Green Tea", "detox, 100% natural, rich in antioxidants, jasmine aroma")}
              className="text-xs bg-white hover:bg-indigo-50 border border-slate-200 text-indigo-600 font-medium px-3 py-1.5 rounded-lg transition"
            >
              🍵 Green Tea
            </button>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={generateDescription} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Product Name</label>
            <input 
              type="text" 
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g., Wireless Over-Ear Headphones"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Keywords (Comma separated)</label>
            <input 
              type="text" 
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g., noise-canceling, 40h battery, plush earcups"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating Content...
              </>
            ) : "Generate AI Description ✨"}
          </button>
        </form>

        {/* Result Area */}
        {description && (
          <div className="mt-8 p-6 bg-emerald-50/60 rounded-xl border border-emerald-100 animate-fadeIn">
            <h3 className="text-lg font-bold text-emerald-800 mb-3 flex items-center gap-2">
              ✨ Generated Copy:
            </h3>
            <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line bg-white p-4 rounded-lg border border-emerald-100/50 shadow-sm">
              {description}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
