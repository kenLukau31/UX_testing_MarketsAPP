export type TransportMode = "driving" | "walking" | "transit";

const toRad = (value: number) => (value * Math.PI) / 180;

export const haversineDistanceKm = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) => {
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const averageSpeedsKmh: Record<TransportMode, number> = {
  driving: 40,
  walking: 5,
  transit: 20,
};

export const estimateDurationMinutes = (
  distanceKm: number,
  mode: TransportMode,
) => {
  const speed = averageSpeedsKmh[mode];
  if (!speed || distanceKm <= 0) return 0;
  return Math.round((distanceKm / speed) * 60);
};

export const calculateDistanceAndDuration = (
  origin: { latitude: number; longitude: number },
  destination: { latitude: number; longitude: number },
  mode: TransportMode = "driving",
) => {
  const distance = haversineDistanceKm(
    origin.latitude,
    origin.longitude,
    destination.latitude,
    destination.longitude,
  );
  const duration = estimateDurationMinutes(distance, mode);
  return {
    distance: `${distance.toFixed(1)} km`,
    duration: `${duration} min`,
  };
};
