import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import "leaflet-routing-machine";
import { campusLocations, MAIN_GATE_COORDS, type Location } from "@/data/locations";
import { Navigation, Clock, Route } from "lucide-react";
import { Card } from "@/components/ui/card";

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom icon for current location
const currentLocationIcon = L.divIcon({
  className: 'custom-current-location-icon',
  html: `
    <div style="
      position: relative;
      width: 24px;
      height: 24px;
    ">
      <div style="
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 16px;
        height: 16px;
        background: #2563eb;
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 0 8px rgba(37, 99, 235, 0.6);
      "></div>
      <div style="
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 40px;
        height: 40px;
        background: rgba(37, 99, 235, 0.2);
        border-radius: 50%;
        animation: pulse 2s infinite;
      "></div>
    </div>
    <style>
      @keyframes pulse {
        0% {
          transform: translate(-50%, -50%) scale(0.8);
          opacity: 1;
        }
        100% {
          transform: translate(-50%, -50%) scale(1.5);
          opacity: 0;
        }
      }
    </style>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

// Custom red icon for selected location
const selectedLocationIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface MapControllerProps {
  selectedLocation: Location | null;
}

const MapController = ({ selectedLocation }: MapControllerProps) => {
  const map = useMap();

  useEffect(() => {
    if (selectedLocation) {
      map.flyTo([selectedLocation.lat, selectedLocation.lng], 17, {
        duration: 1.5,
      });
    }
  }, [selectedLocation, map]);

  return null;
};

interface RouteInfo {
  distance: string;
  duration: string;
}

interface RoutingControlProps {
  start: [number, number] | null;
  end: [number, number] | null;
  onRouteFound: (info: RouteInfo) => void;
}

const RoutingControl = ({ start, end, onRouteFound }: RoutingControlProps) => {
  const map = useMap();

  useEffect(() => {
    if (!start || !end || !map) return;

    let routingControl: any = null;

    try {
      // @ts-ignore - leaflet-routing-machine doesn't have proper TypeScript definitions
      routingControl = (L as any).Routing.control({
        waypoints: [
          L.latLng(start[0], start[1]),
          L.latLng(end[0], end[1])
        ],
        routeWhileDragging: false,
        addWaypoints: false,
        draggableWaypoints: false,
        fitSelectedRoutes: true,
        showAlternatives: false,
        lineOptions: {
          styles: [
            { color: '#60a5fa', opacity: 0.9, weight: 8 }  // Blue route path
          ],
          extendToWaypoints: true,
          missingRouteTolerance: 0
        },
        show: false, // Hide the instruction panel
        createMarker: function() { return null; }, // Hide route waypoint markers
        // @ts-ignore
        router: (L as any).Routing.osrmv1({
          serviceUrl: 'https://router.project-osrm.org/route/v1',
          profile: 'foot' // Use foot routing for campus navigation
        })
      }).addTo(map);

      // Listen for route found event to extract distance and time
      routingControl.on('routesfound', function(e: any) {
        const routes = e.routes;
        const summary = routes[0].summary;
        
        // Convert distance from meters to kilometers
        const distanceKm = (summary.totalDistance / 1000).toFixed(2);
        
        // Convert time from seconds to minutes
        const durationMin = Math.round(summary.totalTime / 60);
        
        onRouteFound({
          distance: `${distanceKm} km`,
          duration: `${durationMin} min`
        });
      });

      // Hide the routing container since we're using our custom info card
      const container = routingControl.getContainer();
      if (container) {
        container.style.display = 'none';
      }
    } catch (error) {
      console.error('Error initializing routing control:', error);
    }

    return () => {
      try {
        if (routingControl && map && map.hasLayer && map.removeControl) {
          map.removeControl(routingControl);
        }
      } catch (error) {
        console.error('Error removing routing control:', error);
      }
    };
  }, [map, start, end, onRouteFound]);

  return null;
};

interface CampusMapProps {
  selectedLocation: Location | null;
}

const CampusMap = ({ selectedLocation }: CampusMapProps) => {
  const [currentPosition, setCurrentPosition] = useState<[number, number] | null>(null);
  const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentPosition([latitude, longitude]);
        },
        (error) => {
          console.error("Error getting location:", error);
          // Fallback to main gate if geolocation fails
          setCurrentPosition([MAIN_GATE_COORDS.lat, MAIN_GATE_COORDS.lng]);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    } else {
      // Fallback to main gate
      setCurrentPosition([MAIN_GATE_COORDS.lat, MAIN_GATE_COORDS.lng]);
    }
  }, []);

  useEffect(() => {
    if (!selectedLocation) {
      setRouteInfo(null);
    }
  }, [selectedLocation]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-strong">
      <MapContainer
        center={[MAIN_GATE_COORDS.lat, MAIN_GATE_COORDS.lng]}
        zoom={16}
        style={{ height: "100%", width: "100%" }}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        <MapController selectedLocation={selectedLocation} />
        
        {/* Routing control for turn-by-turn directions */}
        <RoutingControl 
          start={currentPosition}
          end={selectedLocation ? [selectedLocation.lat, selectedLocation.lng] : null}
          onRouteFound={setRouteInfo}
        />

        {/* Current location marker */}
        {currentPosition && (
          <Marker 
            key="current-location" 
            position={currentPosition}
            icon={currentLocationIcon}
          >
            <Popup>
              <div className="text-center p-2">
                <Navigation className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="font-semibold">Your Location</p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Campus location markers */}
        {campusLocations.map((location) => {
          const isSelected = selectedLocation?.id === location.id;
          
          return (
            <Marker
              key={`marker-${location.id}-${isSelected ? 'red' : 'blue'}`}
              position={[location.lat, location.lng]}
              {...(isSelected && { icon: selectedLocationIcon })}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-semibold text-base mb-1">{location.name}</h3>
                  <p className="text-sm text-muted-foreground capitalize">{location.category}</p>
                  {isSelected && (
                    <p className="text-xs text-red-600 mt-1 font-semibold">📍 Selected Destination</p>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Route Info Card */}
      {routeInfo && selectedLocation && (
        <Card className="absolute top-4 right-4 z-[1000] bg-background/95 backdrop-blur-sm border-2 shadow-lg">
          <div className="p-4 space-y-2">
            <h3 className="font-semibold text-sm text-foreground">Route to {selectedLocation.name}</h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Route className="h-4 w-4 text-primary" />
                <span className="font-medium">{routeInfo.distance}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-medium">{routeInfo.duration}</span>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default CampusMap;
