const SOIL_TYPES = ['regolith', 'sand', 'dust', 'cemented', 'rocky'];
const OBJECT_TYPES = ['rock', 'pebble', 'outcrop', 'crater', 'bedrock'];
let classifications = [];

export function classify(imageId) {
  const soil = SOIL_TYPES[Math.floor(Math.random() * SOIL_TYPES.length)];
  const obj = OBJECT_TYPES[Math.floor(Math.random() * OBJECT_TYPES.length)];
  const c = {
    id: `SPOC-${Date.now()}`,
    imageId: imageId || `IMG-${Date.now()}`,
    soil: { type: soil, confidence: 60 + Math.floor(Math.random() * 40) },
    object: { type: obj, confidence: 60 + Math.floor(Math.random() * 40) },
    timestamp: new Date().toISOString(),
  };
  classifications.unshift(c);
  return c;
}

export function getClassifications() { return classifications; }
