import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Sprout, Sun, Leaf, Lightbulb, TrendingUp, Globe } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-earth">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="relative inline-block">
            <div className="absolute inset-0 gradient-sunrise rounded-full blur-3xl opacity-20"></div>
            <div className="relative bg-card p-8 rounded-full shadow-smooth inline-block">
              <Sprout className="w-24 h-24 text-primary" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-primary">
              AgroLight Control System
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Smart IoT-enabled multi-spectral lighting for indoor agriculture. 
              Optimize plant growth with precision control.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="h-14 px-8 text-lg"
              onClick={() => navigate("/auth")}
            >
              Get Started
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="h-14 px-8 text-lg"
              onClick={() => navigate("/dashboard")}
            >
              View Demo
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          <FeatureCard
            icon={Sun}
            title="Multi-Spectrum Control"
            description="Adjust Blue, Red, Green, Far-Red, and UV channels individually for optimal plant growth."
            color="text-secondary"
          />
          <FeatureCard
            icon={Lightbulb}
            title="Smart Presets"
            description="Pre-configured lighting recipes for different crops and growth stages."
            color="text-spectrum-blue"
          />
          <FeatureCard
            icon={TrendingUp}
            title="Real-time Monitoring"
            description="Track environmental sensors and visualize plant response to light changes."
            color="text-status-good"
          />
          <FeatureCard
            icon={Leaf}
            title="Crop-Specific Profiles"
            description="Optimized settings for tomatoes, lettuce, wheat, spinach, and more."
            color="text-primary"
          />
          <FeatureCard
            icon={Globe}
            title="Multi-Language Support"
            description="Available in English, Tamil, Hindi, and Malayalam for farmer accessibility."
            color="text-accent"
          />
          <FeatureCard
            icon={Sprout}
            title="Growth Simulation"
            description="Visualize 24-hour growth cycles and predict plant development."
            color="text-spectrum-green"
          />
        </div>
      </div>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

const FeatureCard = ({ icon: Icon, title, description, color }: FeatureCardProps) => {
  return (
    <div className="gradient-card rounded-xl p-6 border border-border/50 shadow-smooth transition-smooth hover:shadow-lg hover:-translate-y-1">
      <div className={`${color} mb-4`}>
        <Icon className="w-12 h-12" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

export default Index;
