import { useState } from "react";
import { MapPin } from "lucide-react";
import Navigation from "@/components/Navigation";
import CampusMap from "@/components/CampusMap";
import SearchBar from "@/components/SearchBar";
import type { Location } from "@/data/locations";

const Index = () => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <Navigation />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-6">
          {/* Search Section */}
          <div className="w-full">
            <SearchBar
              onSelectLocation={setSelectedLocation}
              selectedLocation={selectedLocation}
            />
          </div>

          {/* Map Section */}
          <div className="w-full" style={{ height: "calc(100vh - 240px)" }}>
            <CampusMap selectedLocation={selectedLocation} />
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-card rounded-xl p-4 shadow-elevation border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Locations</p>
                  <p className="text-2xl font-bold text-foreground">20</p>
                </div>
              </div>
            </div>
            
            <div className="bg-card rounded-xl p-4 shadow-elevation border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Live Tracking</p>
                  <p className="text-2xl font-bold text-foreground">Active</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-4 shadow-elevation border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Navigation</p>
                  <p className="text-2xl font-bold text-foreground">Ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
