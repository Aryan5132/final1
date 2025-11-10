import { useState } from "react";
import Navigation from "@/components/Navigation";
import { campusLocations } from "@/data/locations";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Search } from "lucide-react";

const Locations = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLocations = campusLocations.filter((location) =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      academic: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
      hostel: "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20",
      food: "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20",
      facility: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
      entrance: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
      sports: "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20",
    };
    return colors[category] || "bg-gray-500/10 text-gray-500 hover:bg-gray-500/20";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-6">Campus Locations</h1>
          
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLocations.map((location) => (
              <div
                key={location.id}
                className="bg-card rounded-xl p-6 shadow-elevation border border-border/50 hover:shadow-strong transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {location.name}
                    </h3>
                    <Badge className={getCategoryColor(location.category)}>
                      {location.category}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-2">
                      Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredLocations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No locations found matching your search.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Locations;
