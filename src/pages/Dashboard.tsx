import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { 
  Sprout, 
  Sun, 
  Thermometer, 
  Droplets, 
  Wind,
  Lightbulb,
  Settings,
  TrendingUp,
  LogOut,
  Menu
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import SensorCard from "@/components/SensorCard";
import SpectrumControl from "@/components/SpectrumControl";
import PlantPreview from "@/components/PlantPreview";
import PresetSelector from "@/components/PresetSelector";

const Dashboard = () => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("en");
  const [crop, setCrop] = useState("tomato");
  const [systemOn, setSystemOn] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Spectrum values (0-100%)
  const [spectrum, setSpectrum] = useState({
    blue: 65,
    red: 70,
    green: 40,
    farRed: 20,
    uv: 10,
  });

  const translations = {
    en: {
      dashboard: "Dashboard",
      lighting: "Lighting Control",
      sensors: "Environmental Sensors",
      presets: "Crop Presets",
      analytics: "Analytics",
      settings: "Settings",
      logout: "Logout",
      systemStatus: "System Status",
      on: "ON",
      off: "OFF",
      applyPreset: "Apply Preset",
      simulate: "Simulate 24h",
      totalPAR: "Total PAR",
      crop: "Crop",
    },
    ta: {
      dashboard: "டாஷ்போர்டு",
      lighting: "விளக்கு கட்டுப்பாடு",
      sensors: "சுற்றுச்சூழல் சென்சார்கள்",
      presets: "பயிர் அமைப்புகள்",
      analytics: "பகுப்பாய்வு",
      settings: "அமைப்புகள்",
      logout: "வெளியேறு",
      systemStatus: "கணினி நிலை",
      on: "இயக்கத்தில்",
      off: "நிறுத்தம்",
      applyPreset: "அமைப்பைப் பயன்படுத்து",
      simulate: "24 மணிநேர உருவகப்படுத்துதல்",
      totalPAR: "மொத்த PAR",
      crop: "பயிர்",
    },
    hi: {
      dashboard: "डैशबोर्ड",
      lighting: "लाइटिंग नियंत्रण",
      sensors: "पर्यावरण सेंसर",
      presets: "फसल प्रीसेट",
      analytics: "विश्लेषण",
      settings: "सेटिंग्स",
      logout: "लॉग आउट",
      systemStatus: "सिस्टम स्थिति",
      on: "चालू",
      off: "बंद",
      applyPreset: "प्रीसेट लागू करें",
      simulate: "24 घंटे अनुकरण",
      totalPAR: "कुल PAR",
      crop: "फसल",
    },
    ml: {
      dashboard: "ഡാഷ്ബോർഡ്",
      lighting: "ലൈറ്റിംഗ് നിയന്ത്രണം",
      sensors: "പരിസ്ഥിതി സെൻസറുകൾ",
      presets: "വിള പ്രീസെറ്റുകൾ",
      analytics: "അനലിറ്റിക്സ്",
      settings: "ക്രമീകരണങ്ങൾ",
      logout: "ലോഗ് ഔട്ട്",
      systemStatus: "സിസ്റ്റം സ്റ്റാറ്റസ്",
      on: "ഓൺ",
      off: "ഓഫ്",
      applyPreset: "പ്രീസെറ്റ് പ്രയോഗിക്കുക",
      simulate: "24 മണിക്കൂർ സിമുലേറ്റ്",
      totalPAR: "മൊത്തം PAR",
      crop: "വിള",
    },
  };

  const t = translations[language as keyof typeof translations];

  const calculatePAR = () => {
    const total = (spectrum.blue + spectrum.red + spectrum.green + spectrum.farRed + spectrum.uv) / 5;
    return Math.round(total * 10); // Simulated µmol/m²/s
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/auth");
  };

  return (
    <div className="min-h-screen gradient-earth">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50 shadow-smooth">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Sprout className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary">AgroLight</h1>
                <p className="text-sm text-muted-foreground">IoT Lighting Control</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Select value={crop} onValueChange={setCrop}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tomato">🍅 Tomato</SelectItem>
                  <SelectItem value="lettuce">🥬 Lettuce</SelectItem>
                  <SelectItem value="wheat">🌾 Wheat</SelectItem>
                  <SelectItem value="spinach">🌱 Spinach</SelectItem>
                  <SelectItem value="cucumber">🥒 Cucumber</SelectItem>
                </SelectContent>
              </Select>

              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">🌍 English</SelectItem>
                  <SelectItem value="ta">தமிழ்</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="ml">മലയാളം</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="icon" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>

            <Button 
              variant="outline" 
              size="icon" 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 space-y-3 pb-4 border-t border-border/50 pt-4">
              <Select value={crop} onValueChange={setCrop}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tomato">🍅 Tomato</SelectItem>
                  <SelectItem value="lettuce">🥬 Lettuce</SelectItem>
                  <SelectItem value="wheat">🌾 Wheat</SelectItem>
                  <SelectItem value="spinach">🌱 Spinach</SelectItem>
                  <SelectItem value="cucumber">🥒 Cucumber</SelectItem>
                </SelectContent>
              </Select>

              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">🌍 English</SelectItem>
                  <SelectItem value="ta">தமிழ்</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="ml">മലയാളം</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="w-full" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                {t.logout}
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Quick Control Panel */}
        <Card className="shadow-smooth gradient-card border-border/50">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle className="text-2xl">{t.systemStatus}</CardTitle>
                <CardDescription>Master controls for lighting system</CardDescription>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">{systemOn ? t.on : t.off}</span>
                <Switch
                  checked={systemOn}
                  onCheckedChange={(checked) => {
                    setSystemOn(checked);
                    toast.success(checked ? "System turned ON" : "System turned OFF");
                  }}
                  className="data-[state=checked]:bg-status-good"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">{t.totalPAR}</p>
                  <p className="text-2xl font-bold text-primary">{calculatePAR()}</p>
                  <p className="text-xs text-muted-foreground">µmol/m²/s</p>
                </div>
                <Sun className="w-10 h-10 text-secondary" />
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Active Lights</p>
                  <p className="text-2xl font-bold text-primary">5/5</p>
                  <p className="text-xs text-muted-foreground">channels</p>
                </div>
                <Lightbulb className="w-10 h-10 text-spectrum-blue" />
              </div>

              <Button 
                variant="outline" 
                size="lg" 
                className="h-full min-h-[100px]"
                onClick={() => toast.info("Preset selector opened")}
              >
                <div className="text-center">
                  <Settings className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm">{t.applyPreset}</span>
                </div>
              </Button>

              <Button 
                variant="outline" 
                size="lg"
                className="h-full min-h-[100px]"
                onClick={() => toast.info("Starting 24h simulation")}
              >
                <div className="text-center">
                  <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm">{t.simulate}</span>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column - Sensors */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xl font-semibold">{t.sensors}</h2>
            <SensorCard
              icon={Sun}
              label="Light Intensity"
              value={850}
              unit="lux"
              status="good"
              iconColor="text-secondary"
            />
            <SensorCard
              icon={Thermometer}
              label="Temperature"
              value={24}
              unit="°C"
              status="good"
              iconColor="text-status-alert"
            />
            <SensorCard
              icon={Droplets}
              label="Soil Moisture"
              value={68}
              unit="%"
              status="warning"
              iconColor="text-spectrum-blue"
            />
            <SensorCard
              icon={Wind}
              label="CO₂ Level"
              value={420}
              unit="ppm"
              status="good"
              iconColor="text-status-good"
            />
          </div>

          {/* Middle column - Plant Preview */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold mb-4">Plant Response</h2>
            <PlantPreview spectrum={spectrum} crop={crop} />
          </div>

          {/* Right column - Spectrum Control */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold mb-4">{t.lighting}</h2>
            <SpectrumControl 
              spectrum={spectrum} 
              setSpectrum={setSpectrum}
              language={language}
            />
          </div>
        </div>

        {/* Presets Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">{t.presets}</h2>
          <PresetSelector 
            onSelectPreset={(preset) => {
              setSpectrum(preset);
              toast.success(`Applied ${preset.name} preset`);
            }}
            language={language}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
