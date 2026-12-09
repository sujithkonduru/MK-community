const locationLevels = ["state", "district", "mandal", "village"];

export const administrativeLocations = [
  { state: "Andhra Pradesh", district: "Nellore", mandal: "Nellore Rural", village: "Venkatachalam" },
  { state: "Andhra Pradesh", district: "Tirupati", mandal: "Tirupati Rural", village: "Chandragiri" },
  { state: "Andhra Pradesh", district: "Visakhapatnam", mandal: "Anandapuram", village: "Anandapuram" },
  { state: "Andhra Pradesh", district: "NTR", mandal: "Vijayawada Rural", village: "Gannavaram" },
  { state: "Telangana", district: "Hyderabad", mandal: "Secunderabad", village: "Shamirpet" },
  { state: "Telangana", district: "Warangal", mandal: "Hanamkonda", village: "Dharmasagar" },
  { state: "Tamil Nadu", district: "Chennai", mandal: "Ambattur", village: "Puzhal" },
  { state: "Tamil Nadu", district: "Coimbatore", mandal: "Sulur", village: "Sulur" },
  { state: "Karnataka", district: "Bengaluru Urban", mandal: "Anekal", village: "Attibele" },
  { state: "Karnataka", district: "Mysuru", mandal: "Hunsur", village: "Varuna" },
  { state: "Maharashtra", district: "Mumbai City", mandal: "Andheri", village: "Gorai" },
  { state: "Maharashtra", district: "Pune", mandal: "Haveli", village: "Uruli Kanchan" },
];

export function filterByLocation(records, filters) {
  return records.filter((record) =>
    locationLevels.every(
      (level) => !filters[level] || record[level] === filters[level]
    )
  );
}

export function getLocationOptions(records, level, filters, fixedFilters = {}) {
  const levelIndex = locationLevels.indexOf(level);
  const parentLevels = locationLevels.slice(0, levelIndex);

  return [
    ...new Set(
      records
        .filter((record) =>
          parentLevels.every((parentLevel) => {
            const selectedLocation = fixedFilters[parentLevel] || filters[parentLevel];
            return !selectedLocation || record[parentLevel] === selectedLocation;
          })
        )
        .map((record) => record[level])
        .filter(Boolean)
    ),
  ].sort();
}

export function updateLocationFilter(filters, level, value) {
  const changedLevelIndex = locationLevels.indexOf(level);

  return Object.fromEntries(
    locationLevels.map((locationLevel, index) => [
      locationLevel,
      index <= changedLevelIndex
        ? locationLevel === level
          ? value
          : filters[locationLevel]
        : "",
    ])
  );
}

export const emptyLocationFilters = {
  state: "",
  district: "",
  mandal: "",
  village: "",
};
