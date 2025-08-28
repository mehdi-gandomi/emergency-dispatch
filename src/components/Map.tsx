import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom CSS for pulsing animation
const pulsingCSS = `
  @keyframes pulse {
    0% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(1.3);
      opacity: 0.7;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
  
  .pulsing-marker {
    animation: pulse 2s infinite;
  }
  
  .emergency-marker-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .emergency-marker-pulse {
    position: absolute;
    border-radius: 50%;
    animation: pulse-ring 2s infinite;
  }
  
  @keyframes pulse-ring {
    0% {
      transform: scale(0.5);
      opacity: 1;
    }
    100% {
      transform: scale(3);
      opacity: 0;
    }
  }
`;

// Create custom emergency marker with pulsing effect
const createEmergencyIcon = (status: string) => {

  
  const color = '#ff6d66';
  
  return L.divIcon({
    className: 'emergency-marker',
    html: `
      <style>${pulsingCSS}</style>
      <div class="emergency-marker-wrapper">
        <div class="emergency-marker-pulse" style="
          width: 40px;
          height: 40px;
          background-color: ${color};
          opacity: 0.3;
        "></div>
        <div class="pulsing-marker" style="
          background-color: ${color};
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 4px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          z-index: 1000;
          position: relative;
        ">
          🚨
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

// Component to handle map updates and flying to new positions
function MapController({ position }: { position: { id: string, coordinates: [number, number], status: 'available' | 'busy' | 'offline' } }) {
  const map = useMap();
  const prevCoordinates = useRef<[number, number] | null>(null);

  useEffect(() => {
    if (position.coordinates) {
      const [lat, lng] = position.coordinates;
      
      // Check if coordinates have changed
      if (!prevCoordinates.current || 
          prevCoordinates.current[0] !== lat || 
          prevCoordinates.current[1] !== lng) {
        
        // Fly to the new position with smooth animation
        map.flyTo([lat, lng], 15, {
          animate: true,
          duration: 2, // 2 seconds animation
        });
        
        // Update previous coordinates
        prevCoordinates.current = [lat, lng];
      }
    }
  }, [map, position.coordinates]);

  // Handle zoom events and invalidate size
  useEffect(() => {
    const handleZoomStart = () => {
      // Invalidate size when zoom starts
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    };

    const handleZoomEnd = () => {
      // Invalidate size when zoom ends
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    };

    const handleResize = () => {
      // Handle window resize
      map.invalidateSize();
    };

    // Add event listeners
    map.on('zoomstart', handleZoomStart);
    map.on('zoomend', handleZoomEnd);
    map.on('resize', handleResize);
    window.addEventListener('resize', handleResize);

    // Cleanup event listeners
    return () => {
      map.off('zoomstart', handleZoomStart);
      map.off('zoomend', handleZoomEnd);
      map.off('resize', handleResize);
      window.removeEventListener('resize', handleResize);
    };
  }, [map]);

  return null;
}

// Tehran coordinates
const TEHRAN_CENTER: [number, number] = [35.6892, 51.3890];

export default function InteractiveMap({ position }: { position: { id: string, coordinates: [number, number], status: 'available' | 'busy' | 'offline' } }) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Handle fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isNowFullscreen = !!document.fullscreenElement;
      setIsFullscreen(isNowFullscreen);
      
      // Invalidate size when entering/exiting fullscreen
      setTimeout(() => {
        const mapContainer = document.querySelector('.leaflet-container');
        if (mapContainer && (mapContainer as any).__leaflet_map__) {
          (mapContainer as any).__leaflet_map__.invalidateSize();
        }
      }, 300);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleFullscreen = () => {
    const mapElement = document.querySelector('.leaflet-container')?.parentElement;
    if (mapElement) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        mapElement.requestFullscreen();
      }
      
      // Invalidate size after fullscreen change
      setTimeout(() => {
        const mapInstance = document.querySelector('.leaflet-container')?.__leaflet_map__;
        if (mapInstance) {
          mapInstance.invalidateSize();
        }
      }, 300);
    }
  };

  return (
    <div className="relative">
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 overflow-hidden">
       
        
        <div className="h-96 rounded-xl overflow-hidden shadow-inner">
          <MapContainer
            center={position.coordinates || TEHRAN_CENTER}
            zoom={position.coordinates ? 15 : 11}
            style={{ height: '100%', width: '100%' }}
            className="rounded-xl"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {/* Add the MapController component */}
            <MapController position={position} />
            
            {position.coordinates && (
              <Marker
                key={position.id}
                position={position.coordinates}
                icon={createEmergencyIcon(position.status)}
              >
                <Popup>
                  <div className="text-center">
                    <div className="font-semibold text-red-600 mb-2">🚨 Emergency Alert</div>
                    <div className="text-sm text-gray-600">
                      <div>Status: <span className="font-medium capitalize">{position.status}</span></div>
                      <div>Coordinates: {position.coordinates[0].toFixed(4)}, {position.coordinates[1].toFixed(4)}</div>
                      <div className="mt-2 text-xs text-gray-500">Last Updated: {new Date().toLocaleTimeString()}</div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>
      </div>
      
      {/* Map Controls */}
      <div className="absolute top-6 left-6 bg-white rounded-lg shadow-lg p-2 space-y-2">
        <button
          onClick={handleRefresh}
          className="w-10 h-10 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center"
          title="Refresh Map"
        >
          🔄
        </button>
        <button
          className="w-10 h-10 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center"
          title="Toggle Fullscreen"
          onClick={handleFullscreen}
        >
          {isFullscreen ? '⛶' : '⛶'}
        </button>
      </div>

      {/* Status indicator */}
      {position.coordinates && (
        <div className="absolute bottom-6 right-6 bg-white rounded-lg shadow-lg p-3">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">Live Tracking</span>
          </div>
        </div>
      )}
    </div>
  );
}