import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, MapPin, X } from 'lucide-react';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create pulsing marker icon
const createPulsingIcon = () => {
  return L.divIcon({
    className: 'pulsing-marker',
    html: `
      <div style="
        position: relative;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background-color: rgba(220, 38, 38, 0.7);
          animation: pulse 2s infinite ease-in-out;
        "></div>
        <div style="
          background-color: #dc2626;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
          font-size: 14px;
          z-index: 1;
          position: relative;
        ">
          🚨
        </div>
      </div>
      <style>
        @keyframes pulse {
          0% { 
            transform: scale(1); 
            opacity: 0.7; 
          }
          50% { 
            transform: scale(2.2); 
            opacity: 0.2; 
          }
          100% { 
            transform: scale(1); 
            opacity: 0.7; 
          }
        }
        
        .pulsing-marker {
          animation: none;
        }
        
        .pulsing-marker div:first-child {
          animation: pulse 2s infinite ease-in-out;
        }
      </style>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

// Component to handle flying to new positions
function FlyToPosition({ position, shouldFlyTo }: { position: [number, number] | null, shouldFlyTo: boolean }) {
  const map = useMap();
  const prevPosition = useRef<[number, number] | null>(null);
  const isFlying = useRef(false);

  useEffect(() => {
    // Only flyTo when shouldFlyTo is true (coordinates set via props like "دریافت موقعیت")
    if (position && position !== prevPosition.current && !isFlying.current && shouldFlyTo) {
      isFlying.current = true;
      
      // Wait for tiles to load before flying
      const flyToPosition = () => {
        map.flyTo(position, 15, {
          animate: true,
          duration: 1.5,
        });
        prevPosition.current = position;
        isFlying.current = false;
      };

      // Check if map is ready
      if (map.getSize().x > 0 && map.getSize().y > 0) {
        // Map is ready, fly immediately
        flyToPosition();
      } else {
        // Wait for map to be ready, then fly
        map.once('load', flyToPosition);
        // Also try to fly after a short delay as backup
        setTimeout(flyToPosition, 200);
      }
    } else if (position && position !== prevPosition.current) {
      // Just update the previous position without flying
      prevPosition.current = position;
    }
  }, [position, map, shouldFlyTo]);

  return null;
}

// Component to handle map size invalidation and tile loading
function InvalidateSize() {
  const map = useMap();
  
  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
      
      // Force tile refresh after size invalidation
      setTimeout(() => {
        map.getContainer().dispatchEvent(new Event('resize'));
      }, 100);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [map]);
  
  return null;
}

// Component to handle tile loading
function TileLoader() {
  const map = useMap();
  
  useEffect(() => {
    const handleTileLoad = () => {
      // Force a refresh when tiles load
      map.invalidateSize();
    };

    map.on('tileload', handleTileLoad);
    
    return () => {
      map.off('tileload', handleTileLoad);
    };
  }, [map]);
  
  return null;
}

// Component to handle map interactions
function MapInteractions({ position, onPositionChange }: { position: [number, number] | null, onPositionChange: (pos: [number, number]) => void }) {
  const map = useMap();
  const [searchResults, setSearchResults] = useState<Array<{ display_name: string, lat: string, lon: string }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle map click to set marker (without flyTo)
  useEffect(() => {
    const handleMapClick = (e: any) => {
      const { lat, lng } = e.latlng;
      onPositionChange([lat, lng]);
      // Don't flyTo here - just set the marker position
    };

    map.on('click', handleMapClick);
    
    return () => {
      map.off('click', handleMapClick);
    };
  }, [map, onPositionChange]);

  // Geocoding search function
  const searchAddress = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&countrycodes=ir`
      );
      const data = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error('Geocoding error:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Handle search result selection (without flyTo)
  const handleResultSelect = (result: { lat: string, lon: string }) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    onPositionChange([lat, lon]);
    // Don't flyTo here - just set the marker position
    setSearchResults([]);
    setSearchQuery('');
    setIsSearchExpanded(false);
  };

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    searchAddress(query);
  };

  // Toggle search expansion (prevent marker setting)
  const toggleSearch = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSearchExpanded(!isSearchExpanded);
    if (!isSearchExpanded) {
      setSearchResults([]);
      setSearchQuery('');
    }
  };

  return (
    <div className="absolute top-4 right-4 z-[1000]">
      {/* Search Icon/Input */}
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        {!isSearchExpanded ? (
          // Search Icon Button
                      <button
            onClick={toggleSearch}
            onMouseDown={(e) => e.stopPropagation()}
            className="w-12 h-12 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 flex items-center justify-center"
                      >
            <Search className="h-5 w-5 text-gray-600" />
                      </button>
        ) : (
          // Expanded Search Input
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="جستجوی آدرس..."
                value={searchQuery}
                onChange={handleSearchChange}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                className="w-80 h-12 pl-10 pr-12 py-2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right transition-all duration-300"
                autoFocus
              />
                      <button
                onClick={toggleSearch}
                onMouseDown={(e) => e.stopPropagation()}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded"
                      >
                <X className="h-4 w-4 text-gray-400" />
                      </button>
                    </div>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto z-50">
                {searchResults.map((result, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleResultSelect(result);
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                    className="w-full p-3 text-right hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700 line-clamp-2">{result.display_name}</span>
                  </div>
                  </button>
            ))}
        </div>
            )}

            {/* Loading Indicator */}
            {isSearching && (
              <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg shadow-xl text-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500 mx-auto"></div>
                <span className="text-sm text-gray-600 mr-2">در حال جستجو...</span>
        </div>
            )}
      </div>
        )}
      </div>
    </div>
  );
}

// Default center (Tehran)
const DEFAULT_CENTER: [number, number] = [32.4279, 53.6880];

interface MapProps {
  position: [number, number] | null;
  onPositionChange?: (position: [number, number]) => void;
  shouldFlyTo?: boolean;
}

export default function Map({ position, onPositionChange, shouldFlyTo = false }: MapProps) {
  const center = DEFAULT_CENTER;
  const zoom = position ? 15 : 5;
  const pulsingIcon = createPulsingIcon();

  // Cast components to any to avoid TypeScript issues
  const AnyMapContainer: any = MapContainer as any;
  const AnyTileLayer: any = TileLayer as any;
  const AnyMarker: any = Marker as any;

  // Default position change handler
  const handlePositionChange = (newPosition: [number, number]) => {
    if (onPositionChange) {
      onPositionChange(newPosition);
    }
  };

  return (
    <div className="h-full w-full relative">
      <AnyMapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        className="rounded-xl"
        scrollWheelZoom={true}
      >
        <AnyTileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          minZoom={2}
          updateWhenIdle={false}
          updateWhenZooming={false}
          keepBuffer={2}
        />
        
        {/* Show marker only when position is available */}
        {position && (
          <AnyMarker
            position={position}
            icon={pulsingIcon}
          />
        )}
        
        {/* Helper components */}
        <InvalidateSize />
        <FlyToPosition position={position} shouldFlyTo={shouldFlyTo} />
        <TileLoader />
        <MapInteractions position={position} onPositionChange={handlePositionChange} />
      </AnyMapContainer>
    </div>
  );
}