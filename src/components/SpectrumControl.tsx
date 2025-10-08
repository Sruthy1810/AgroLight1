import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SpectrumControlProps {
  spectrum: {
    blue: number;
    red: number;
    green: number;
    farRed: number;
    uv: number;
  };
  setSpectrum: (spectrum: any) => void;
  language: string;
}

const SpectrumControl = ({ spectrum, setSpectrum, language }: SpectrumControlProps) => {
  const tooltips = {
    en: {
      blue: "Encourages leafy growth and compact stems. Use more for seedlings and vegetative stage.",
      red: "Encourages flowering & fruiting. Increase during bloom/harvest stage.",
      green: "Helps light reach lower leaves — supports overall balance.",
      farRed: "Triggers shade/extension responses; used carefully for flowering control.",
      uv: "Increases color & defense compounds — use sparingly to avoid stress.",
    },
    ta: {
      blue: "இலை வளர்ச்சி மற்றும் கச்சிதமான தண்டுகளை ஊக்குவிக்கிறது.",
      red: "பூக்கும் மற்றும் பழம் தருதலை ஊக்குவிக்கிறது.",
      green: "கீழ் இலைகளுக்கு ஒளி சென்றடைய உதவுகிறது.",
      farRed: "நிழல் பதில்களைத் தூண்டுகிறது; பூக்கும் கட்டுப்பாட்டிற்கு பயன்படுத்தப்படுகிறது.",
      uv: "நிறம் மற்றும் பாதுகாப்பு சேர்மங்களை அதிகரிக்கிறது.",
    },
    hi: {
      blue: "पत्तेदार वृद्धि और सघन तने को बढ़ावा देता है।",
      red: "फूल और फलने को बढ़ावा देता है।",
      green: "निचली पत्तियों तक प्रकाश पहुंचने में मदद करता है।",
      farRed: "छाया प्रतिक्रियाओं को ट्रिगर करता है; फूलने के नियंत्रण के लिए उपयोग किया जाता है।",
      uv: "रंग और रक्षा यौगिकों को बढ़ाता है।",
    },
    ml: {
      blue: "ഇലകളുടെ വളർച്ചയും കോംപാക്ട് തണ്ടുകളും പ്രോത്സാഹിപ്പിക്കുന്നു.",
      red: "പൂവിടുന്നതും ഫലം കായ്ക്കുന്നതും പ്രോത്സാഹിപ്പിക്കുന്നു.",
      green: "താഴത്തെ ഇലകളിലേക്ക് വെളിച്ചം എത്താൻ സഹായിക്കുന്നു.",
      farRed: "നിഴൽ പ്രതികരണങ്ങൾ ട്രിഗർ ചെയ്യുന്നു; പൂവിടൽ നിയന്ത്രണത്തിനായി ഉപയോഗിക്കുന്നു.",
      uv: "നിറവും പ്രതിരോധ സംയുക്തങ്ങളും വർദ്ധിപ്പിക്കുന്നു.",
    },
  };

  const t = tooltips[language as keyof typeof tooltips] || tooltips.en;

  const spectrumChannels = [
    { key: "blue", label: "Blue", color: "bg-spectrum-blue", tooltip: t.blue },
    { key: "red", label: "Red", color: "bg-spectrum-red", tooltip: t.red },
    { key: "green", label: "Green", color: "bg-spectrum-green", tooltip: t.green },
    { key: "farRed", label: "Far-Red", color: "bg-spectrum-far-red", tooltip: t.farRed },
    { key: "uv", label: "UV", color: "bg-spectrum-uv", tooltip: t.uv },
  ];

  return (
    <Card className="shadow-smooth gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Multi-Spectrum Control</CardTitle>
        <CardDescription>Adjust individual light channels (0-100%)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <TooltipProvider>
          {spectrumChannels.map(({ key, label, color, tooltip }) => (
            <div key={key} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full ${color}`}></div>
                  <span className="font-medium">{label}</span>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="text-muted-foreground hover:text-foreground transition-colors">
                        <Info className="w-4 h-4" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p className="text-sm">{tooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Badge variant="secondary" className="font-mono">
                  {spectrum[key as keyof typeof spectrum]}%
                </Badge>
              </div>
              <Slider
                value={[spectrum[key as keyof typeof spectrum]]}
                onValueChange={([value]) => setSpectrum({ ...spectrum, [key]: value })}
                max={100}
                step={1}
                className="cursor-pointer"
              />
            </div>
          ))}
        </TooltipProvider>
      </CardContent>
    </Card>
  );
};

export default SpectrumControl;
