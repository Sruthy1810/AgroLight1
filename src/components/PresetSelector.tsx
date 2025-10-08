import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sprout, Leaf, Flower2, Wheat } from "lucide-react";

interface PresetSelectorProps {
  onSelectPreset: (preset: any) => void;
  language: string;
}

const PresetSelector = ({ onSelectPreset, language }: PresetSelectorProps) => {
  const presets = [
    {
      name: "Seedling",
      icon: Sprout,
      description: "High blue for compact growth",
      spectrum: { blue: 80, red: 40, green: 30, farRed: 10, uv: 5 },
      color: "text-spectrum-blue",
    },
    {
      name: "Vegetative",
      icon: Leaf,
      description: "Balanced for leafy growth",
      spectrum: { blue: 70, red: 50, green: 60, farRed: 15, uv: 8 },
      color: "text-spectrum-green",
    },
    {
      name: "Flowering",
      icon: Flower2,
      description: "High red for blooms",
      spectrum: { blue: 40, red: 85, green: 35, farRed: 30, uv: 12 },
      color: "text-spectrum-red",
    },
    {
      name: "Harvest",
      icon: Wheat,
      description: "Enhanced color & flavor",
      spectrum: { blue: 50, red: 70, green: 40, farRed: 25, uv: 18 },
      color: "text-secondary",
    },
  ];

  const translations = {
    en: { apply: "Apply", customSave: "Save Custom" },
    ta: { apply: "பயன்படுத்து", customSave: "தனிப்பயன் சேமி" },
    hi: { apply: "लागू करें", customSave: "कस्टम सहेजें" },
    ml: { apply: "പ്രയോഗിക്കുക", customSave: "കസ്റ്റം സംരക്ഷിക്കുക" },
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {presets.map((preset) => {
        const Icon = preset.icon;
        return (
          <Card 
            key={preset.name} 
            className="shadow-smooth gradient-card border-border/50 transition-smooth hover:shadow-lg hover:-translate-y-1 cursor-pointer"
            onClick={() => onSelectPreset(preset.spectrum)}
          >
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className={`p-4 bg-muted/50 rounded-full ${preset.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{preset.name}</h3>
                  <p className="text-sm text-muted-foreground">{preset.description}</p>
                </div>
                <div className="flex flex-wrap gap-1 justify-center">
                  <Badge variant="secondary" className="text-xs">
                    B: {preset.spectrum.blue}%
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    R: {preset.spectrum.red}%
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    G: {preset.spectrum.green}%
                  </Badge>
                </div>
                <Button 
                  className="w-full" 
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPreset(preset.spectrum);
                  }}
                >
                  {t.apply}
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default PresetSelector;
