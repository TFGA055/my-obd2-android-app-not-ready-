import { EUROPEAN_CAR_BRANDS } from './carData/europeanCars';
import { AMERICAN_CAR_BRANDS } from './carData/americanCars';
import { ASIAN_CAR_BRANDS } from './carData/asianCars';

export interface EngineOption {
  name: string;
  code: string;
  displacement: string; // e.g. "2.5L"
  fuelType: 'petrol' | 'diesel' | 'hybrid' | 'gas';
  powerHp: number;
  ecuProtocol: string;
  commonTransmissions: ('automatic' | 'manual')[];
}

export interface ModelData {
  name: string;
  years: number[]; // range of years
  generations?: string[];
  engines: EngineOption[];
  defaultTransmission: 'automatic' | 'manual';
  supportedTransmissions: ('automatic' | 'manual')[];
}

export interface BrandData {
  brand: string;
  country: string;
  continent: 'Европа' | 'Америка' | 'Азия';
  logoIcon?: string;
  oemDiagnosticProtocol: string;
  models: ModelData[];
}

export const ALL_CAR_BRANDS_DATABASE: BrandData[] = [
  ...EUROPEAN_CAR_BRANDS,
  ...AMERICAN_CAR_BRANDS,
  ...ASIAN_CAR_BRANDS
];

/**
 * Searches for a brand in the database with flexible matching
 */
export function findCarBrand(brandName: string): BrandData | undefined {
  if (!brandName) return undefined;
  const query = brandName.trim().toLowerCase();
  
  // Exact match
  const exact = ALL_CAR_BRANDS_DATABASE.find(b => b.brand.toLowerCase() === query);
  if (exact) return exact;

  // Substring or split match
  return ALL_CAR_BRANDS_DATABASE.find(b => {
    const brandLower = b.brand.toLowerCase();
    if (brandLower.includes(query) || query.includes(brandLower)) return true;
    const parts = brandLower.split(/[\s/\\-]+/).filter(Boolean);
    return parts.some(p => p === query || query.includes(p));
  });
}

/**
 * Finds a specific model within a brand
 */
export function findCarModel(brandName: string, modelName: string): ModelData | undefined {
  const brand = findCarBrand(brandName);
  if (!brand || !modelName) return undefined;
  const query = modelName.trim().toLowerCase();

  const exact = brand.models.find(m => m.name.toLowerCase() === query);
  if (exact) return exact;

  return brand.models.find(m => {
    const nameLower = m.name.toLowerCase();
    return nameLower.includes(query) || query.includes(nameLower);
  });
}

/**
 * Finds an engine within a model
 */
export function findCarEngine(brandName: string, modelName: string, engineNameOrCode: string): EngineOption | undefined {
  const model = findCarModel(brandName, modelName);
  if (!model || !engineNameOrCode) return undefined;
  const query = engineNameOrCode.trim().toLowerCase();

  return model.engines.find(e => 
    e.name.toLowerCase().includes(query) || 
    e.code.toLowerCase().includes(query) ||
    query.includes(e.code.toLowerCase())
  );
}

/**
 * Returns a list of all unique brand names grouped by continent
 */
export function getAllBrandsGrouped(): Record<string, string[]> {
  const grouped: Record<string, string[]> = {
    'Европа': [],
    'Америка': [],
    'Азия': []
  };

  for (const b of ALL_CAR_BRANDS_DATABASE) {
    if (grouped[b.continent]) {
      grouped[b.continent].push(b.brand);
    }
  }

  return grouped;
}
