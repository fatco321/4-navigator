const addressLat = 59.9342802;
const addressLong = 30.3350986;
const positionLat = 55.9342802;
const positionLong = 35.3350986;

const toRad = (deg) => (deg * Math.PI) / 180;

const getDistanceInKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // радиус Земли в км

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

const distance = getDistanceInKm(
  positionLat,
  positionLong,
  addressLat,
  addressLong,
);

console.log("Дистанция от адреса до позиции: " + distance);
