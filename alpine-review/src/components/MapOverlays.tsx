import React, { useEffect, useRef } from 'react';
import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { LatLngLiteral, StrategyType, GolfHole } from '../types/golf';
import { computeDestinationPoint, decodePolyline } from '../utils/geo';
import {
  CourseWeatherState,
  DEFAULT_WEATHER_STATE,
  computeSunLightingState,
} from '../utils/atmosphere';

interface MapOverlaysProps {
  teePosition: LatLngLiteral;
  targetPosition: LatLngLiteral;
  pinPosition: LatLngLiteral;
  showRings: boolean;
  showFlightArc: boolean;
  onMapClick?: (e: google.maps.MapMouseEvent) => void;
  strategy?: StrategyType;
  layupPosition?: LatLngLiteral;
  hole?: GolfHole;
  showHazards?: boolean;
  weather?: CourseWeatherState;
}

export const MapOverlays: React.FC<MapOverlaysProps> = ({
  teePosition,
  targetPosition,
  pinPosition,
  showRings,
  showFlightArc,
  onMapClick,
  strategy = '2-shot',
  layupPosition,
  hole,
  showHazards = true,
  weather = DEFAULT_WEATHER_STATE,
}) => {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');

  const shot1GlowRef = useRef<google.maps.Polyline | null>(null);
  const shot1LineRef = useRef<google.maps.Polyline | null>(null);
  const shot2LineRef = useRef<google.maps.Polyline | null>(null);
  const shot3LineRef = useRef<google.maps.Polyline | null>(null);
  const pinShadowRef = useRef<google.maps.Polyline | null>(null);
  const circlesRef = useRef<google.maps.Circle[]>([]);
  const polylineOverlaysRef = useRef<(google.maps.Polygon | google.maps.Polyline)[]>([]);

  useEffect(() => {
    if (!map || !onMapClick) return;
    const listener = map.addListener('click', onMapClick);
    return () => {
      google.maps.event.removeListener(listener);
    };
  }, [map, onMapClick]);

  // Gold Trajectory & Shot Lines
  useEffect(() => {
    if (!map || !mapsLib) return;

    if (shot1GlowRef.current) shot1GlowRef.current.setMap(null);
    if (shot1LineRef.current) shot1LineRef.current.setMap(null);
    if (shot2LineRef.current) shot2LineRef.current.setMap(null);
    if (shot3LineRef.current) shot3LineRef.current.setMap(null);

    if (!showFlightArc) return;

    if (strategy === '3-shot' && layupPosition) {
      shot1GlowRef.current = new google.maps.Polyline({
        path: [teePosition, layupPosition],
        geodesic: true,
        strokeColor: '#D4AF37',
        strokeOpacity: 0.28,
        strokeWeight: 9,
        map,
        zIndex: 18,
      });

      shot1LineRef.current = new google.maps.Polyline({
        path: [teePosition, layupPosition],
        geodesic: true,
        strokeColor: '#E5C158',
        strokeOpacity: 0.96,
        strokeWeight: 3.5,
        icons: [
          {
            icon: {
              path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
              scale: 3,
              strokeColor: '#0A1914',
              fillColor: '#E5C158',
              fillOpacity: 1,
            },
            offset: '100%',
          },
        ],
        map,
        zIndex: 19,
      });

      shot2LineRef.current = new google.maps.Polyline({
        path: [layupPosition, targetPosition],
        geodesic: true,
        strokeColor: '#4ADE80',
        strokeOpacity: 0.92,
        strokeWeight: 3.5,
        icons: [
          {
            icon: {
              path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
              scale: 2.8,
              strokeColor: '#0A1914',
              fillColor: '#4ADE80',
              fillOpacity: 1,
            },
            offset: '100%',
          },
        ],
        map,
        zIndex: 19,
      });

      shot3LineRef.current = new google.maps.Polyline({
        path: [targetPosition, pinPosition],
        geodesic: true,
        strokeColor: '#F3E5AB',
        strokeOpacity: 0.9,
        strokeWeight: 3,
        icons: [
          {
            icon: {
              path: 'M 0,-1 0,1',
              strokeOpacity: 1,
              scale: 2.4,
              strokeColor: '#E5C158',
            },
            offset: '0',
            repeat: '10px',
          },
        ],
        map,
        zIndex: 19,
      });
    } else {
      shot1GlowRef.current = new google.maps.Polyline({
        path: [teePosition, targetPosition],
        geodesic: true,
        strokeColor: '#D4AF37',
        strokeOpacity: 0.28,
        strokeWeight: 9,
        map,
        zIndex: 18,
      });

      shot1LineRef.current = new google.maps.Polyline({
        path: [teePosition, targetPosition],
        geodesic: true,
        strokeColor: '#E5C158',
        strokeOpacity: 0.96,
        strokeWeight: 3.5,
        icons: [
          {
            icon: {
              path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
              scale: 3,
              strokeColor: '#0A1914',
              fillColor: '#E5C158',
              fillOpacity: 1,
            },
            offset: '100%',
          },
        ],
        map,
        zIndex: 19,
      });

      const isTargetDirectPin =
        Math.abs(targetPosition.lat - pinPosition.lat) < 0.00002 &&
        Math.abs(targetPosition.lng - pinPosition.lng) < 0.00002;

      if (!isTargetDirectPin) {
        shot2LineRef.current = new google.maps.Polyline({
          path: [targetPosition, pinPosition],
          geodesic: true,
          strokeColor: '#F3E5AB',
          strokeOpacity: 0.9,
          strokeWeight: 3,
          icons: [
            {
              icon: {
                path: 'M 0,-1 0,1',
                strokeOpacity: 1,
                scale: 2.4,
                strokeColor: '#E5C158',
              },
              offset: '0',
              repeat: '10px',
            },
            {
              icon: {
                path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
                scale: 2.5,
                strokeColor: '#0A1914',
                fillColor: '#E5C158',
                fillOpacity: 1,
              },
              offset: '100%',
            },
          ],
          map,
          zIndex: 19,
        });
      }
    }

    return () => {
      if (shot1GlowRef.current) shot1GlowRef.current.setMap(null);
      if (shot1LineRef.current) shot1LineRef.current.setMap(null);
      if (shot2LineRef.current) shot2LineRef.current.setMap(null);
      if (shot3LineRef.current) shot3LineRef.current.setMap(null);
    };
  }, [map, mapsLib, teePosition, targetPosition, pinPosition, layupPosition, strategy, showFlightArc]);

  // Concentric Gold Yardage Rings (Pin Approach + Tee Carry Rings)
  useEffect(() => {
    if (!map || !mapsLib) return;

    circlesRef.current.forEach((circle) => circle.setMap(null));
    circlesRef.current = [];

    if (!showRings) return;

    const pinDistancesYards = [50, 100, 150];
    pinDistancesYards.forEach((distYards, idx) => {
      const circle = new google.maps.Circle({
        strokeColor: idx === 1 ? '#E5C158' : '#D4AF37',
        strokeOpacity: idx === 1 ? 0.65 : 0.45,
        strokeWeight: 1.5,
        fillColor: '#D4AF37',
        fillOpacity: 0.025,
        map,
        center: pinPosition,
        radius: distYards * 0.9144,
        clickable: false,
        zIndex: 8,
      });
      circlesRef.current.push(circle);
    });

    // Tee Carry Rings (200y, 250y) for Par 4 / Par 5 planning
    if (hole && hole.par >= 4) {
      [200, 250].forEach((carryYards) => {
        const teeCircle = new google.maps.Circle({
          strokeColor: '#E5C158',
          strokeOpacity: 0.35,
          strokeWeight: 1.25,
          fillOpacity: 0,
          map,
          center: teePosition,
          radius: carryYards * 0.9144,
          clickable: false,
          zIndex: 7,
        });
        circlesRef.current.push(teeCircle);
      });
    }

    return () => {
      circlesRef.current.forEach((circle) => circle.setMap(null));
      circlesRef.current = [];
    };
  }, [map, mapsLib, pinPosition, teePosition, hole, showRings]);

  // Render Hazard and Course Polygons (Red Water, Cream/Gold Bunkers, Emerald Green)
  useEffect(() => {
    if (!map || !mapsLib) return;

    polylineOverlaysRef.current.forEach((overlay) => overlay.setMap(null));
    polylineOverlaysRef.current = [];

    if (!showHazards && !hole?.polylines?.length) return;

    const polylinesToRender: {
      id: string;
      name?: string;
      encoded: string;
      strokeColor: string;
      fillColor: string;
    }[] = [];

    if (hole?.polylines) {
      hole.polylines.forEach((p) => {
        const isGreen = p.id.includes('green') || p.name?.toLowerCase().includes('green');
        const isWater = p.id.includes('water') || p.id.includes('creek');
        const isBunker = p.id.includes('bunker');
        polylinesToRender.push({
          ...p,
          strokeColor: isWater
            ? '#EF4444'
            : isBunker
              ? '#D4AF37'
              : isGreen
                ? '#4ADE80'
                : p.strokeColor || '#D4AF37',
          fillColor: isWater
            ? '#0F2942'
            : isBunker
              ? '#F3E5AB'
              : isGreen
                ? '#16A34A'
                : p.fillColor || '#E5C158',
        });
      });
    }

    if (showHazards && hole?.hazards) {
      hole.hazards.forEach((h) => {
        if (h.polyline && !polylinesToRender.some((p) => p.encoded === h.polyline)) {
          const isWater = h.type === 'water' || h.type === 'ocean';
          polylinesToRender.push({
            id: `hazard-poly-${h.id}`,
            name: `${h.name} Contour`,
            encoded: h.polyline,
            strokeColor: isWater ? '#EF4444' : h.type === 'bunker' ? '#D4AF37' : '#F59E0B',
            fillColor: isWater ? '#0F2942' : h.type === 'bunker' ? '#F3E5AB' : '#FDE68A',
          });
        }
      });
    }

    polylinesToRender.forEach((item) => {
      try {
        const path = decodePolyline(item.encoded);
        if (path.length < 2) return;

        const isClosed =
          Boolean(item.fillColor) ||
          (path.length > 2 &&
            Math.abs(path[0].lat - path[path.length - 1].lat) < 0.00015 &&
            Math.abs(path[0].lng - path[path.length - 1].lng) < 0.00015);

        let zIndex = 15;
        let fillOpacity = 0.42;
        let strokeWeight = 2.2;

        if (item.id.includes('green')) {
          zIndex = 11;
          fillOpacity = 0.28;
          strokeWeight = 2.2;
        } else if (item.id.includes('creek') || item.id.includes('water')) {
          zIndex = 13;
          fillOpacity = 0.42;
          strokeWeight = 2.5;
        } else if (item.id.includes('bunker')) {
          zIndex = 16;
          fillOpacity = 0.48;
          strokeWeight = 2;
        }

        if (isClosed && item.fillColor) {
          const polygon = new google.maps.Polygon({
            paths: path,
            strokeColor: item.strokeColor,
            strokeOpacity: 0.95,
            strokeWeight,
            fillColor: item.fillColor,
            fillOpacity,
            geodesic: true,
            map,
            zIndex,
          });
          polylineOverlaysRef.current.push(polygon);
        } else {
          const polyline = new google.maps.Polyline({
            path,
            strokeColor: item.strokeColor,
            strokeOpacity: 0.95,
            strokeWeight,
            geodesic: true,
            map,
            zIndex,
          });
          polylineOverlaysRef.current.push(polyline);
        }
      } catch (err) {
        console.warn('Failed to render polyline overlay:', item.id, err);
      }
    });

    return () => {
      polylineOverlaysRef.current.forEach((overlay) => overlay.setMap(null));
      polylineOverlaysRef.current = [];
    };
  }, [map, mapsLib, hole, showHazards]);

  // Directional Geographic Flagstick Shadow Driven by Time of Day
  useEffect(() => {
    if (!map || !mapsLib) return;
    if (pinShadowRef.current) {
      pinShadowRef.current.setMap(null);
      pinShadowRef.current = null;
    }

    const lighting = computeSunLightingState(weather);
    const shadowYards = Math.max(2, Math.min(16, 3.2 * lighting.shadowLengthFactor));
    const shadowTip = computeDestinationPoint(
      pinPosition,
      shadowYards,
      lighting.shadowAzimuthDeg
    );

    pinShadowRef.current = new google.maps.Polyline({
      path: [pinPosition, shadowTip],
      geodesic: true,
      strokeColor: '#040C09',
      strokeOpacity: Math.min(0.65, lighting.shadowOpacity + 0.14),
      strokeWeight: 4,
      clickable: false,
      map,
      zIndex: 17,
    });

    return () => {
      if (pinShadowRef.current) {
        pinShadowRef.current.setMap(null);
        pinShadowRef.current = null;
      }
    };
  }, [map, mapsLib, pinPosition, weather]);

  return null;
};
