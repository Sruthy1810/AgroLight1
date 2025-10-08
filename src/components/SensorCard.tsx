import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface SensorCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  unit: string;
  status: "good" | "warning" | "alert";
  iconColor?: string;
}

const SensorCard = ({ icon: Icon, label, value, unit, status, iconColor = "text-primary" }: SensorCardProps) => {
  const statusColors = {
    good: "bg-status-good/10 text-status-good border-status-good/20",
    warning: "bg-status-warning/10 text-status-warning border-status-warning/20",
    alert: "bg-status-alert/10 text-status-alert border-status-alert/20",
  };

  const statusLabels = {
    good: "Optimal",
    warning: "Check",
    alert: "Alert",
  };

  return (
    <Card className="shadow-smooth gradient-card border-border/50 transition-smooth hover:shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 bg-muted/50 rounded-lg ${iconColor}`}>
            <Icon className="w-6 h-6" />
          </div>
          <Badge variant="outline" className={statusColors[status]}>
            {statusLabels[status]}
          </Badge>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-3xl font-bold text-foreground">
            {value}
            <span className="text-lg text-muted-foreground ml-1">{unit}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default SensorCard;
