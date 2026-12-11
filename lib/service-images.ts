export const serviceImageFiles = [
  "NDT Inspection Services.webp",
  "Aboveground Storage Tank Inspection.jpg",
  "Pressure Vessel Inspection.webp",
  "Ultrasonic Flaw Testing C-Scan.webp",
  "Ultrasonic Flaw Testing B-Scan.webp",
  "/view-male-engineer-work-engineers-day-celebration.webp",
  "Magnetic Particle Testing.webp",
  "Fluorescent Magnet Particle Testing.webp",
  "Positive Material Identification Testing.webp",
  "3D Laser Scanning Services.webp",
  "Fitness for Service.jpg",
  "Murban Gas Detection.webp",
  "Murban Pressure Testing.webp",
  "Floormap 3D MFL Scanning.webp",
  "Surface Hardness Testing.webp",
  "detailed engineering.webp",
  "procurement.webp",
  "alternating current.webp",
  "Boiler Inspection Services.webp",
  "construction and erection.webp",
  "dye.webp",
  "fabrication.webp",
  "lifting.webp",
  "painting.webp",
  "piping inspection.webp",
  "radiography.webp",
  "specialized welding.webp",
  "sphere tank inspections.webp",
  "storage terminal.jpg",
  "tank calibration.jpg",
  "thermal camera.webp",
  "uav.webp",
  "UTM Ultrasonic Thickness Measurement.webp",
  "welding 2.webp",
] as const;

const getImageSrc = (file: string) => (file.startsWith("/") ? file : `/images/${file}`);

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const explicitKeywordMap: Array<{ keyword: string; file: string }> = [
  { keyword: "ndt inspection services", file: "NDT Inspection Services.webp" },
  {
    keyword: "api 653 aboveground storage tank inspection and certification",
    file: "Aboveground Storage Tank Inspection.jpg",
  },
  { keyword: "api 510 pressure vessel inspection", file: "Pressure Vessel Inspection.webp" },
  { keyword: "ultrasonic flaw testing c scan", file: "radiography.webp" },
  { keyword: "ultrasonic flaw testing b scan", file: "Ultrasonic Flaw Testing B-Scan.webp" },
  { keyword: "visual inspection", file: "/view-male-engineer-work-engineers-day-celebration.webp" },
  { keyword: "magnetic particle testing", file: "Magnetic Particle Testing.webp" },
  {
    keyword: "fluorescent magnet particle testing",
    file: "Fluorescent Magnet Particle Testing.webp",
  },
  {
    keyword: "positive material identification testing",
    file: "Positive Material Identification Testing.webp",
  },
  { keyword: "phased array testing", file: "/close-up-man-repairing-computer-chips.webp" },
  { keyword: "3d laser scanning services", file: "3D Laser Scanning Services.webp" },
  { keyword: "api 579 fitness for service", file: "Fitness for Service.jpg" },
  { keyword: "api 580 risk based inspection", file: "NDT Inspection Services.webp" },
  { keyword: "gas detection", file: "Murban Gas Detection.webp" },
  { keyword: "pressure testing", file: "Murban Pressure Testing.webp" },
  { keyword: "floormap 3d mfl scanning", file: "Floormap 3D MFL Scanning.webp" },
  { keyword: "surface hardness testing", file: "Surface Hardness Testing.webp" },
  { keyword: "detailed engineering", file: "detailed engineering.webp" },
  { keyword: "procurement", file: "procurement.webp" },
  { keyword: "lifting equipment", file: "lifting.webp" },
  { keyword: "boiler inspection", file: "Boiler Inspection Services.webp" },
  { keyword: "tank calibration", file: "tank calibration.jpg" },
  { keyword: "piping inspection", file: "piping inspection.webp" },
  { keyword: "sphere tank", file: "sphere tank inspections.webp" },
  { keyword: "thermal camera", file: "thermal camera.webp" },
  { keyword: "alternating current", file: "alternating current.webp" },
  { keyword: "dye penetrant", file: "dye.webp" },
  { keyword: "radiographic", file: "radiography.webp" },
  { keyword: "radiography", file: "radiography.webp" },
  { keyword: "paint", file: "painting.webp" },
  { keyword: "construction and erection", file: "construction and erection.webp" },
  { keyword: "fabrication", file: "fabrication.webp" },
  { keyword: "specialised welding", file: "specialized welding.webp" },
  { keyword: "specialized welding", file: "specialized welding.webp" },
  { keyword: "ultrasonic thickness measurement", file: "UTM Ultrasonic Thickness Measurement.webp" },
  { keyword: "uav", file: "uav.webp" },
];

export const getServiceImageForTitle = (title: string) => {
  const normalizedTitle = normalize(title);

  const explicitMatch = explicitKeywordMap.find(({ keyword }) =>
    normalizedTitle.includes(normalize(keyword)),
  );

  if (explicitMatch) {
    return getImageSrc(explicitMatch.file);
  }

  const looseMatch = serviceImageFiles.find((file) => {
    const normalizedFile = normalize(file);
    return normalizedTitle.includes(normalizedFile) || normalizedFile.includes(normalizedTitle);
  });

  return looseMatch ? getImageSrc(looseMatch) : null;
};
