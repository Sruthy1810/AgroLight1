import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sprout } from "lucide-react";

interface PlantPreviewProps {
  spectrum: {
    blue: number;
    red: number;
    green: number;
    farRed: number;
    uv: number;
  };
  crop: string;
}

const PlantPreview = ({ spectrum, crop }: PlantPreviewProps) => {
  const getPlantHealth = () => {
    const total = spectrum.blue + spectrum.red + spectrum.green + spectrum.farRed + spectrum.uv;
    const avg = total / 5;
    if (avg > 70) return { status: "Excellent", color: "text-status-good" };
    if (avg > 50) return { status: "Good", color: "text-status-warning" };
    return { status: "Needs Adjustment", color: "text-status-alert" };
  };

  const health = getPlantHealth();

  // Simulate plant size based on spectrum
  const plantSize = Math.min(200, 80 + (spectrum.blue + spectrum.red) / 2);
  const leafColor = `rgb(${100 - spectrum.blue / 2}, ${150 + spectrum.green}, ${80 - spectrum.uv})`;

  return (
    <Card className="shadow-smooth gradient-card border-border/50">
      <CardHeader>
        <CardTitle>Live Plant Response</CardTitle>
        <CardDescription>Simulated growth for {crop}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Growth Status</span>
            <Badge variant="outline" className={health.color}>
              {health.status}
            </Badge>
          </div>

          <div 
            className="relative bg-gradient-to-b from-muted/30 to-muted/50 rounded-lg p-8 flex items-center justify-center overflow-hidden"
            style={{ minHeight: "300px" }}
          >
            {/* Simulated light effect */}
            <div 
              className="absolute top-0 left-0 right-0 h-20 blur-2xl transition-all duration-700"
              style={{
                background: `linear-gradient(180deg, 
                  rgba(${spectrum.blue * 2.55}, ${spectrum.blue * 1.5}, 255, ${spectrum.blue / 200}),
                  rgba(255, ${spectrum.red * 1.5}, ${spectrum.red * 2.55}, ${spectrum.red / 200}),
                  transparent
                )`,
              }}
            ></div>

            {/* Animated plant */}
            <div 
              className="relative transition-all duration-700 ease-in-out"
              style={{ 
                transform: `scale(${plantSize / 150}) translateY(-10px)`,
              }}
            >
              <Sprout 
                className="w-32 h-32 transition-all duration-700"
                style={{ 
                  color: leafColor,
                  filter: `drop-shadow(0 0 ${spectrum.uv / 5}px rgba(148, 0, 211, 0.3))`
                }}
              />
            </div>

            {/* Growth indicators */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="text-center">
                  <div className="font-semibold">Height</div>
                  <div className="text-muted-foreground">{Math.round(plantSize)}%</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">Leaves</div>
                  <div className="text-muted-foreground">{Math.round(spectrum.green / 10)}</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">Color</div>
                  <div className="text-muted-foreground">{Math.round((spectrum.blue + spectrum.uv) / 2)}%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 p-3 bg-muted/30 rounded">
              <div className="w-3 h-3 rounded-full bg-spectrum-blue"></div>
              <span>Vegetative: {spectrum.blue}%</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-muted/30 rounded">
              <div className="w-3 h-3 rounded-full bg-spectrum-red"></div>
              <span>Flowering: {spectrum.red}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlantPreview;
