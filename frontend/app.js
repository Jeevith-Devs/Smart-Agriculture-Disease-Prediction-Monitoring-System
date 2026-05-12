const { useState, useEffect, useRef } = React;

const API_BASE = ""; // since we are serving from the same host/port

// UI Components
const Card = ({ children, className = "" }) => (
    <div className={`glass-panel rounded-2xl p-6 ${className}`}>
        {children}
    </div>
);

const Button = ({ children, onClick, type = "button", variant = "primary", className = "", disabled = false }) => {
    const baseStyle = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2";
    const variants = {
        primary: "bg-farmGreen-600 hover:bg-farmGreen-700 text-white shadow-lg hover:shadow-xl disabled:bg-gray-400",
        outline: "border-2 border-farmGreen-600 text-farmGreen-800 hover:bg-farmGreen-50 disabled:border-gray-400 disabled:text-gray-400",
        white: "bg-white text-farmGreen-900 hover:bg-gray-50 shadow-lg hover:shadow-xl disabled:bg-gray-200",
        ghost: "bg-transparent text-gray-600 hover:text-farmGreen-700 hover:bg-farmGreen-50 shadow-none"
    };
    
    return (
        <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`} disabled={disabled}>
            {children}
        </button>
    );
};

const Input = ({ label, name, type = "number", value, onChange, placeholder, required = true }) => (
    <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <input 
            type={type} 
            name={name} 
            value={value} 
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            step="any"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-farmGreen-500 focus:border-farmGreen-500 outline-none transition-all bg-white/50"
        />
    </div>
);

// Main Application
const App = () => {
    const [view, setView] = useState("home");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Re-initialize lucide icons when view changes
    useEffect(() => {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }, [view]);

    const navigate = (newView) => {
        setView(newView);
        setIsMenuOpen(false);
        window.scrollTo(0, 0);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("home")}>
                            <i data-lucide="leaf" className="text-farmGreen-600 w-8 h-8"></i>
                            <span className="font-bold text-2xl text-farmGreen-900 tracking-tight">FarmBrain<span className="text-farmGreen-500">AI</span></span>
                        </div>
                        
                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            <button onClick={() => navigate("home")} className={`font-medium transition-colors ${view === 'home' ? 'text-farmGreen-600' : 'text-gray-600 hover:text-farmGreen-600'}`}>Home</button>
                            <div className="relative group">
                                <button className="font-medium text-gray-600 hover:text-farmGreen-600 flex items-center gap-1">
                                    AI Services <i data-lucide="chevron-down" className="w-4 h-4"></i>
                                </button>
                                <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                                    <button onClick={() => navigate("crop")} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-farmGreen-50 hover:text-farmGreen-700 flex items-center gap-2">
                                        <i data-lucide="sprout" className="w-4 h-4"></i> Crop Recommendation
                                    </button>
                                    <button onClick={() => navigate("yield")} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-farmGreen-50 hover:text-farmGreen-700 flex items-center gap-2">
                                        <i data-lucide="bar-chart-3" className="w-4 h-4"></i> Yield Prediction
                                    </button>
                                    <button onClick={() => navigate("disease")} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-farmGreen-50 hover:text-farmGreen-700 flex items-center gap-2">
                                        <i data-lucide="bug" className="w-4 h-4"></i> Disease Detection
                                    </button>
                                    <button onClick={() => navigate("fertilizer")} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-farmGreen-50 hover:text-farmGreen-700 flex items-center gap-2">
                                        <i data-lucide="flask-conical" className="w-4 h-4"></i> Fertilizer Guide
                                    </button>
                                    <button onClick={() => navigate("weather")} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-farmGreen-50 hover:text-farmGreen-700 flex items-center gap-2">
                                        <i data-lucide="cloud-sun" className="w-4 h-4"></i> Weather Forecast
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-grow">
                {view === "home" && <HomeView navigate={navigate} />}
                {view === "crop" && <CropView navigate={navigate} />}
                {view === "yield" && <YieldView navigate={navigate} />}
                {view === "disease" && <DiseaseView navigate={navigate} />}
                {view === "fertilizer" && <FertilizerView navigate={navigate} />}
                {view === "weather" && <WeatherView navigate={navigate} />}
            </main>

            <footer className="bg-farmGreen-900 text-white py-12 mt-12">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <i data-lucide="leaf" className="w-6 h-6 text-farmGreen-400"></i>
                        <span className="font-bold text-xl">FarmBrainAI</span>
                    </div>
                    <p className="text-farmGreen-100/60 mb-6">Empowering farmers with intelligent, data-driven agriculture.</p>
                    <div className="border-t border-farmGreen-800 pt-8 text-sm text-farmGreen-100/40">
                        &copy; 2026 FarmBrainAI. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

const HomeView = ({ navigate }) => (
    <div className="fade-in">
        {/* Hero Section */}
        <div className="hero-gradient text-white py-24 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CgkJPGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiLz4KCTwvc3ZnPg==')]"></div>
            <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-semibold mb-6">
                    Next-Gen AgriTech
                </span>
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">Farm Smarter with <span className="text-green-200">AI</span></h1>
                <p className="text-xl md:text-2xl text-green-50 mb-10 max-w-3xl mx-auto leading-relaxed">
                    Harness the power of machine learning to optimize yields, detect diseases instantly, and make data-driven decisions for your farm.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button onClick={() => navigate("crop")} variant="white" className="text-xl px-10 py-4 rounded-xl border-2 border-white">
                        Get Started <i data-lucide="arrow-right" className="w-6 h-6"></i>
                    </Button>
                </div>
            </div>
        </div>

        {/* Stats */}
        <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-wrap justify-around items-center divide-x divide-gray-100 border border-gray-50">
                <div className="px-8 text-center">
                    <h3 className="text-4xl font-bold text-farmGreen-600 mb-1">95%</h3>
                    <p className="text-gray-500 font-medium">Prediction Accuracy</p>
                </div>
                <div className="px-8 text-center">
                    <h3 className="text-4xl font-bold text-farmGreen-600 mb-1">5+</h3>
                    <p className="text-gray-500 font-medium">AI Models Active</p>
                </div>
                <div className="px-8 text-center">
                    <h3 className="text-4xl font-bold text-farmGreen-600 mb-1">Real-time</h3>
                    <p className="text-gray-500 font-medium">Data Processing</p>
                </div>
            </div>
        </div>

        {/* Modules Grid */}
        <div className="max-w-7xl mx-auto px-4 py-24">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Intelligent Services</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to modernize your agricultural workflow in one platform.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ServiceCard icon="sprout" title="Crop Recommendation" desc="Find the perfect crop for your specific soil and environmental conditions." onClick={() => navigate("crop")} />
                <ServiceCard icon="bar-chart-3" title="Yield Prediction" desc="Estimate your harvest yields using advanced regression models." onClick={() => navigate("yield")} />
                <ServiceCard icon="bug" title="Disease Detection" desc="Upload leaf images for instant disease diagnosis and treatment plans." onClick={() => navigate("disease")} />
                <ServiceCard icon="flask-conical" title="Fertilizer Guide" desc="Optimize nutrient distribution with tailored fertilizer recommendations." onClick={() => navigate("fertilizer")} />
                <ServiceCard icon="cloud-sun" title="Weather Forecast" desc="Access hyper-local, real-time weather data for better planning." onClick={() => navigate("weather")} />
            </div>
        </div>
    </div>
);

const ServiceCard = ({ icon, title, desc, onClick }) => (
    <Card className="hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-transparent hover:border-farmGreen-200 group">
        <div onClick={onClick} className="h-full flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-farmGreen-100 text-farmGreen-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-farmGreen-600 group-hover:text-white transition-all duration-300">
                <i data-lucide={icon} className="w-7 h-7"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
            <p className="text-gray-600 flex-grow mb-6 leading-relaxed">{desc}</p>
            <div className="text-farmGreen-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
                Try Now <i data-lucide="arrow-right" className="w-4 h-4"></i>
            </div>
        </div>
    </Card>
);

// Abstract Form Component to reuse logic
const BaseServiceView = ({ navigate, title, icon, desc, inputs, endpoint, renderResult, method="POST", isFormData=false }) => {
    const [formData, setFormData] = useState({});
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'number' && name !== 'crop' && name !== 'city' ? parseFloat(value) : value }));
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            let body, headers = {};
            let url = `${API_BASE}${endpoint}`;

            if (isFormData) {
                body = new FormData();
                body.append("file", file);
            } else if (method === "GET") {
                const params = new URLSearchParams(formData).toString();
                url = `${url}?${params}`;
                body = null;
            } else {
                // Ensure numbers are properly parsed
                const parsedData = {};
                for (const key in formData) {
                    parsedData[key] = isNaN(formData[key]) || formData[key] === '' ? formData[key] : Number(formData[key]);
                }
                body = JSON.stringify(parsedData);
                headers = { "Content-Type": "application/json" };
            }

            const res = await fetch(url, { method, headers, body });
            const data = await res.json();
            
            if (data.error) throw new Error(data.error);
            setResult(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 fade-in">
            <button onClick={() => navigate("home")} className="mb-6 flex items-center gap-2 text-gray-500 hover:text-farmGreen-600 transition-colors font-medium hover:-translate-x-1 duration-200">
                <i data-lucide="arrow-left" className="w-5 h-5"></i> Back to Services
            </button>
            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-farmGreen-100 rounded-xl text-farmGreen-600 shadow-sm">
                    <i data-lucide={icon} className="w-8 h-8"></i>
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
                    <p className="text-gray-600 mt-1">{desc}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {inputs.map((inp, idx) => (
                            inp.type === "file" ? (
                                <div key={idx} className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-gray-700">{inp.label}</label>
                                    <input type="file" accept="image/*" onChange={handleFileChange} required className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-farmGreen-50 file:text-farmGreen-700 hover:file:bg-farmGreen-100 transition-all"/>
                                </div>
                            ) : (
                                <Input key={idx} {...inp} onChange={(e) => setFormData(prev => ({ ...prev, [inp.name]: e.target.value }))} value={formData[inp.name] || ""} />
                            )
                        ))}
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? <span className="flex items-center gap-2"><i data-lucide="loader-2" className="animate-spin w-5 h-5"></i> Processing...</span> : "Analyze Data"}
                        </Button>
                    </form>
                </Card>
                
                <div>
                    {error && (
                        <Card className="bg-red-50 border-red-200">
                            <div className="flex items-center gap-3 text-red-600">
                                <i data-lucide="alert-circle" className="w-6 h-6"></i>
                                <span className="font-semibold">{error}</span>
                            </div>
                        </Card>
                    )}
                    
                    {result && !error && (
                        <div className="fade-in">
                            {renderResult(result)}
                        </div>
                    )}

                    {!result && !error && !loading && (
                        <div className="h-full border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-12 text-center text-gray-400 min-h-[300px]">
                            <i data-lucide="bar-chart" className="w-16 h-16 mb-4 opacity-50"></i>
                            <p>Fill out the form and submit to see AI predictions here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Specialized Views
const CropView = ({ navigate }) => (
    <BaseServiceView 
        navigate={navigate}
        title="Crop Recommendation" 
        icon="sprout"
        desc="Machine learning model predicting the most suitable crop based on soil and environmental features."
        endpoint="/api/predict/crop"
        inputs={[
            { name: "N", label: "Nitrogen (N)", placeholder: "e.g., 90" },
            { name: "P", label: "Phosphorus (P)", placeholder: "e.g., 42" },
            { name: "K", label: "Potassium (K)", placeholder: "e.g., 43" },
            { name: "temperature", label: "Temperature (°C)", placeholder: "e.g., 20.8" },
            { name: "humidity", label: "Humidity (%)", placeholder: "e.g., 82" },
            { name: "ph", label: "pH Level", placeholder: "e.g., 6.5" },
            { name: "rainfall", label: "Rainfall (mm)", placeholder: "e.g., 200" },
        ]}
        renderResult={(res) => (
            <Card className="bg-gradient-to-br from-farmGreen-50 to-white border border-farmGreen-100 shadow-xl relative overflow-hidden">
                <div className="absolute -right-10 -top-10 opacity-5">
                    <i data-lucide="sprout" className="w-64 h-64"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-500 mb-2 uppercase tracking-wider">Top Recommendation</h3>
                <div className="text-5xl font-extrabold text-farmGreen-700 capitalize mb-6">{res.recommended_crop}</div>
                
                <div className="bg-white rounded-xl p-4 border border-gray-100 flex items-center justify-between">
                    <span className="font-medium text-gray-600">AI Confidence Score</span>
                    <span className="text-2xl font-bold text-farmGreen-600">{res.confidence}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
                    <div className="bg-farmGreen-500 h-2.5 rounded-full transition-all duration-1000" style={{width: `${res.confidence}%`}}></div>
                </div>
            </Card>
        )}
    />
);

const YieldView = ({ navigate }) => (
    <BaseServiceView 
        navigate={navigate}
        title="Yield Prediction" 
        icon="bar-chart-3"
        desc="Estimate crop yields per hectare based on farm size, climate, and fertilizer usage."
        endpoint="/api/predict/yield"
        inputs={[
            { name: "crop", label: "Crop Type", type: "text", placeholder: "e.g., Wheat" },
            { name: "area", label: "Area (Hectares)", placeholder: "e.g., 5.5" },
            { name: "rainfall", label: "Rainfall (mm)", placeholder: "e.g., 150" },
            { name: "temperature", label: "Temperature (°C)", placeholder: "e.g., 25" },
            { name: "fertilizer", label: "Fertilizer (kg)", placeholder: "e.g., 100" },
        ]}
        renderResult={(res) => (
            <div className="space-y-6">
                <Card className="bg-white border border-farmGreen-100 shadow-lg text-center py-10">
                    <h3 className="text-lg font-medium text-gray-500 mb-2">Expected Total Yield</h3>
                    <div className="text-5xl font-extrabold text-farmGreen-700 mb-2">{res.expected_yield_tons} <span className="text-2xl text-farmGreen-500 font-medium">Tons</span></div>
                    <div className="text-gray-500 font-medium bg-farmGreen-50 inline-block px-4 py-1 rounded-full mt-2">
                        {res.yield_per_hectare} Tons / Hectare
                    </div>
                </Card>
            </div>
        )}
    />
);

const DiseaseView = ({ navigate }) => (
    <BaseServiceView 
        navigate={navigate}
        title="Disease Detection" 
        icon="bug"
        desc="Upload an image of a plant leaf to instantly identify diseases using deep learning."
        endpoint="/api/predict/disease"
        isFormData={true}
        inputs={[
            { name: "file", label: "Upload Leaf Image", type: "file" }
        ]}
        renderResult={(res) => (
            <Card className="bg-white border border-red-100 shadow-xl overflow-hidden">
                <div className={`p-6 ${res.disease === 'Healthy' ? 'bg-green-500' : 'bg-red-500'} text-white -mx-6 -mt-6 mb-6 flex justify-between items-center`}>
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                        <i data-lucide={res.disease === 'Healthy' ? 'check-circle' : 'alert-triangle'} className="w-6 h-6"></i>
                        {res.disease}
                    </h3>
                    <span className="bg-white/20 px-3 py-1 rounded-full font-semibold text-sm">{res.confidence}% Match</span>
                </div>
                
                <h4 className="font-bold text-gray-900 mb-2 text-lg">Action Plan</h4>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg leading-relaxed border border-gray-100">
                    {res.prevention}
                </p>
            </Card>
        )}
    />
);

const FertilizerView = ({ navigate }) => (
    <BaseServiceView 
        navigate={navigate}
        title="Fertilizer Guide" 
        icon="flask-conical"
        desc="Get smart fertilizer recommendations tailored to your soil's nutrient levels."
        endpoint="/api/predict/fertilizer"
        inputs={[
            { name: "crop", label: "Crop Type", type: "text", placeholder: "e.g., Rice" },
            { name: "N", label: "Nitrogen (N)", placeholder: "e.g., 30" },
            { name: "P", label: "Phosphorus (P)", placeholder: "e.g., 40" },
            { name: "K", label: "Potassium (K)", placeholder: "e.g., 20" },
        ]}
        renderResult={(res) => (
            <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 shadow-lg">
                <div className="flex items-start gap-4">
                    <div className="p-4 bg-white rounded-xl shadow-sm">
                        <i data-lucide="package" className="w-10 h-10 text-blue-500"></i>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-blue-500 uppercase tracking-wide mb-1">Recommendation</h3>
                        <div className="text-2xl font-bold text-gray-900 mb-1">{res.fertilizer}</div>
                        <div className="text-lg text-gray-600 bg-white inline-block px-3 py-1 rounded-lg border border-gray-200 mt-2 font-medium">
                            Apply: <span className="text-blue-600">{res.quantity}</span>
                        </div>
                    </div>
                </div>
            </Card>
        )}
    />
);

const WeatherView = ({ navigate }) => (
    <BaseServiceView 
        navigate={navigate}
        title="Weather Forecast" 
        icon="cloud-sun"
        desc="Real-time agrometeorological data to plan your farming operations."
        endpoint="/api/weather"
        method="GET"
        inputs={[
            { name: "city", label: "City Name", type: "text", placeholder: "e.g., New Delhi" }
        ]}
        renderResult={(res) => {
            const getIcon = (cond) => {
                if (cond === 'Sunny') return 'sun';
                if (cond === 'Rainy') return 'cloud-rain';
                if (cond === 'Cloudy' || cond === 'Partly Cloudy') return 'cloud';
                return 'cloud-sun';
            };
            
            return (
                <div className="grid grid-cols-2 gap-4">
                    <Card className="col-span-2 bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-xl">
                        <div className="flex justify-between items-center">
                            <div>
                                <div className="text-blue-100 text-lg font-medium mb-1">{res.city}</div>
                                <div className="text-6xl font-light mb-2">{res.temperature}&deg;C</div>
                                <div className="text-2xl font-medium">{res.condition}</div>
                            </div>
                            <i data-lucide={getIcon(res.condition)} className="w-32 h-32 opacity-80 drop-shadow-lg"></i>
                        </div>
                    </Card>
                    <Card className="bg-white border border-gray-100 flex flex-col items-center justify-center py-6">
                        <i data-lucide="droplets" className="w-8 h-8 text-blue-400 mb-2"></i>
                        <div className="text-2xl font-bold text-gray-800">{res.humidity}%</div>
                        <div className="text-sm text-gray-500">Humidity</div>
                    </Card>
                    <Card className="bg-white border border-gray-100 flex flex-col items-center justify-center py-6">
                        <i data-lucide="cloud-rain" className="w-8 h-8 text-indigo-400 mb-2"></i>
                        <div className="text-2xl font-bold text-gray-800">{res.rainfall_probability}%</div>
                        <div className="text-sm text-gray-500">Precipitation Prob.</div>
                    </Card>
                </div>
            );
        }}
    />
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
