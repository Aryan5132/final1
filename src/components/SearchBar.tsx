import { useState, useMemo } from "react";
import { Search, X, MapPin } from "lucide-react";
import { campusLocations, type Location } from "@/data/locations";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface SearchBarProps {
  onSelectLocation: (location: Location) => void;
  selectedLocation: Location | null;
}

const SearchBar = ({ onSelectLocation, selectedLocation }: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const filteredLocations = useMemo(() => {
    if (!query.trim()) return [];
    const searchTerm = query.toLowerCase();
    return campusLocations.filter((location) =>
      location.name.toLowerCase().includes(searchTerm)
    );
  }, [query]);

  const handleSelect = (location: Location) => {
    onSelectLocation(location);
    setQuery("");
    setIsFocused(false);
  };

  const handleClear = () => {
    setQuery("");
    onSelectLocation(null);
  };

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search campus locations..."
          className="pl-12 pr-12 h-14 text-lg shadow-strong rounded-xl border-none bg-card"
        />
        {(query || selectedLocation) && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      {isFocused && filteredLocations.length > 0 && (
        <Card className="absolute top-full mt-2 w-full max-h-96 overflow-y-auto shadow-strong z-[1000] bg-background border-2">
          <div className="p-2">
            {filteredLocations.map((location) => (
              <button
                key={location.id}
                onClick={() => handleSelect(location)}
                className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors text-left"
              >
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {location.name}
                  </p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {location.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}

      {selectedLocation && (
        <Card className="mt-2 p-4 shadow-elevation">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground">
                {selectedLocation.name}
              </p>
              <p className="text-sm text-muted-foreground capitalize">
                {selectedLocation.category}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default SearchBar;
