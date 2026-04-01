export interface ParcelFeature {
  type: "Feature";
  properties: {
    id: string;
    name: string;
    areaSqMeters: number;
    dateRecorded: string;
  };
  geometry: {
    type: "Polygon";
    coordinates: number[][][]; // GeoJSON format uses [lng, lat]
  };
}

// Convert an array of simple [lat, lng] arrays to a GeoJSON Feature
export function createParcelFeature(name: string, pathPoints: [number, number][]): ParcelFeature | null {
  if (pathPoints.length < 3) return null; // A polygon needs at least 3 points

  // Close the polygon if not already closed
  const points = [...pathPoints];
  const first = points[0];
  const last = points[points.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    points.push(first);
  }

  // Convert [lat, lng] -> [lng, lat] for GeoJSON
  const coordinates = [points.map(p => [p[1], p[0]])];

  const newFeature: ParcelFeature = {
    type: "Feature",
    properties: {
      id: crypto.randomUUID(),
      name,
      areaSqMeters: calculateApproxArea(points), // Simplified area calculation
      dateRecorded: new Date().toISOString(),
    },
    geometry: {
      type: "Polygon",
      coordinates
    }
  };

  return newFeature;
}

// Very rough approximation of area in square meters using Haversine-based formula or simplified planar
function calculateApproxArea(pathPoints: [number, number][]): number {
  if (pathPoints.length < 3) return 0;
  
  // Convert lat/lng to approximate meters from the first point
  const R = 6378137; // Earth's radius in meters
  const firstPoint = pathPoints[0];
  const latRef = (firstPoint[0] * Math.PI) / 180;
  
  const pointsXY = pathPoints.map(p => {
    const lat = p[0];
    const lng = p[1];
    const x = R * (lng * Math.PI / 180) * Math.cos(latRef);
    const y = R * (lat * Math.PI / 180);
    return { x, y };
  });

  // Shoelace formula
  let area = 0;
  let j = pointsXY.length - 1;
  for (let i = 0; i < pointsXY.length; i++) {
    area += (pointsXY[j].x + pointsXY[i].x) * (pointsXY[j].y - pointsXY[i].y);
    j = i;
  }
  
  return Math.abs(area / 2);
}
