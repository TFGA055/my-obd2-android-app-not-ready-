import { BrandData } from '../carDatabase';

const currentYear = new Date().getFullYear();
const makeYearRange = (start: number, end: number = currentYear) => 
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

export const ASIAN_CAR_BRANDS: BrandData[] = [
  {
    brand: 'Toyota',
    country: 'Япония',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Toyota Enhanced OBD-II / CAN TIS Techstream',
    models: [
      {
        name: 'Camry',
        years: makeYearRange(2000),
        generations: ['XV30 (2001-2006)', 'XV40 (2006-2011)', 'XV50/XV55 (2011-2017)', 'XV70 (2017-2023)', 'XV80 (2024+)'],
        engines: [
          { name: '2.5L Dual VVT-i Dynamic Force (A25A-FKS)', code: 'A25A-FKS', displacement: '2.5L', fuelType: 'petrol', powerHp: 206, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L VVT-i (2AR-FE)', code: '2AR-FE', displacement: '2.5L', fuelType: 'petrol', powerHp: 181, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 (2GR-FKS / 2GR-FE)', code: '2GR-FKS', displacement: '3.5L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L VVT-iW (6AR-FSE / M20A-FKS)', code: 'M20A-FKS', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.4L VVT-i (2AZ-FE)', code: '2AZ-FE', displacement: '2.4L', fuelType: 'petrol', powerHp: 167, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.5L Hybrid Synergy Drive (A25A-FXS)', code: 'A25A-FXS', displacement: '2.5L', fuelType: 'hybrid', powerHp: 218, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Land Cruiser Prado (120, 150, 250)',
        years: makeYearRange(2000),
        generations: ['120 Series (2002-2009)', '150 Series (2009-2023)', '250 Series (2024+)'],
        engines: [
          { name: '2.8L D-4D Turbo Diesel (1GD-FTV)', code: '1GD-FTV', displacement: '2.8L', fuelType: 'diesel', powerHp: 200, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.0L V6 Dual VVT-i (1GR-FE)', code: '1GR-FE', displacement: '4.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L D-4D Turbo Diesel (1KD-FTV)', code: '1KD-FTV', displacement: '3.0L', fuelType: 'diesel', powerHp: 173, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.7L VVT-i (2TR-FE)', code: '2TR-FE', displacement: '2.7L', fuelType: 'petrol', powerHp: 163, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Land Cruiser (100, 200, 300)',
        years: makeYearRange(2000),
        generations: ['LC 100 (1998-2007)', 'LC 200 (2007-2021)', 'LC 300 (2021+)'],
        engines: [
          { name: '4.5L V8 Twin Turbo Diesel (1VD-FTV)', code: '1VD-FTV', displacement: '4.5L', fuelType: 'diesel', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.6L V8 Dual VVT-i (1UR-FE)', code: '1UR-FE', displacement: '4.6L', fuelType: 'petrol', powerHp: 309, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.7L V8 (2UZ-FE)', code: '2UZ-FE', displacement: '4.7L', fuelType: 'petrol', powerHp: 288, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 Twin-Turbo (V35A-FTS)', code: 'V35A-FTS', displacement: '3.5L', fuelType: 'petrol', powerHp: 415, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.3L V6 Twin Turbo Diesel (F33A-FTV)', code: 'F33A-FTV', displacement: '3.3L', fuelType: 'diesel', powerHp: 299, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'RAV4 / Highlander / Hilux',
        years: makeYearRange(2000),
        generations: ['RAV4 XA20-XA50', 'Highlander 1/2/3/4', 'Hilux Gen 6/7/8'],
        engines: [
          { name: '2.0L Dynamic Force (M20A-FKS)', code: 'M20A-FKS', displacement: '2.0L', fuelType: 'petrol', powerHp: 149, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.5L Dynamic Force (A25A-FKS)', code: 'A25A-FKS', displacement: '2.5L', fuelType: 'petrol', powerHp: 199, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 Dual VVT-i (2GR-FE / 2GR-FKS)', code: '2GR-FKS', displacement: '3.5L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.8L D-4D Diesel Hilux (1GD-FTV)', code: '1GD-FTV', displacement: '2.8L', fuelType: 'diesel', powerHp: 200, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Corolla / Auris / Yaris',
        years: makeYearRange(2000),
        generations: ['E120 (2000-2006)', 'E140/E150 (2006-2013)', 'E160/E180 (2013-2019)', 'E210 (2019+)'],
        engines: [
          { name: '1.6L Dual VVT-i (1ZR-FE)', code: '1ZR-FE', displacement: '1.6L', fuelType: 'petrol', powerHp: 122, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L Dual VVT-i (2ZR-FE)', code: '2ZR-FE', displacement: '1.8L', fuelType: 'petrol', powerHp: 140, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.33L Dual VVT-i (1NR-FE)', code: '1NR-FE', displacement: '1.33L', fuelType: 'petrol', powerHp: 99, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Lexus',
    country: 'Япония',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Lexus Diagnostic TIS CAN',
    models: [
      {
        name: 'RX (RX300, RX330, RX350, RX450h, RX500h)',
        years: makeYearRange(2000),
        generations: ['XU30 (2003-2009)', 'AL10 (2008-2015)', 'AL20 (2015-2022)', 'ALA10 (2022+)'],
        engines: [
          { name: '3.5L V6 Dual VVT-i (2GR-FKS / 2GR-FE)', code: '2GR-FKS', displacement: '3.5L', fuelType: 'petrol', powerHp: 299, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo Dual VVT-iW (8AR-FTS)', code: '8AR-FTS', displacement: '2.0L', fuelType: 'petrol', powerHp: 238, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.4L Turbo Hybrid (T24A-FTS)', code: 'T24A-FTS', displacement: '2.4L', fuelType: 'hybrid', powerHp: 371, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 Hybrid Synergy Drive (2GR-FXS)', code: '2GR-FXS', displacement: '3.5L', fuelType: 'hybrid', powerHp: 313, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'LX / GX (LX470, LX570, LX600, GX460, GX550)',
        years: makeYearRange(2000),
        generations: ['LX 470 / 570 / 600', 'GX 470 / 460 / 550'],
        engines: [
          { name: '5.7L V8 Dual VVT-i (3UR-FE)', code: '3UR-FE', displacement: '5.7L', fuelType: 'petrol', powerHp: 367, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.6L V8 Dual VVT-i (1UR-FE GX460)', code: '1UR-FE', displacement: '4.6L', fuelType: 'petrol', powerHp: 296, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 Twin-Turbo (V35A-FTS LX600)', code: 'V35A-FTS', displacement: '3.5L', fuelType: 'petrol', powerHp: 415, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.5L V8 Twin Turbo Diesel (1VD-FTV)', code: '1VD-FTV', displacement: '4.5L', fuelType: 'diesel', powerHp: 272, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'ES / IS / GS / LS',
        years: makeYearRange(2000),
        generations: ['ES 5/6/7', 'IS 2/3', 'GS 3/4', 'LS 430/460/500'],
        engines: [
          { name: '3.5L V6 Dual VVT-i (2GR-FKS / 2GR-FSE)', code: '2GR-FKS', displacement: '3.5L', fuelType: 'petrol', powerHp: 300, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L Dynamic Force (A25A-FKS ES250)', code: 'A25A-FKS', displacement: '2.5L', fuelType: 'petrol', powerHp: 200, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo Dual VVT-iW (8AR-FTS IS300)', code: '8AR-FTS', displacement: '2.0L', fuelType: 'petrol', powerHp: 245, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'KIA',
    country: 'Южная Корея',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Kia GDS / KDS Diagnostic CAN',
    models: [
      {
        name: 'Rio / Rio X / Rio X-Line',
        years: makeYearRange(2004),
        generations: ['JB (2005-2011)', 'QB (2011-2017)', 'FB (2017-2023)'],
        engines: [
          { name: '1.6L Gamma D-CVVT (G4FG)', code: 'G4FG', displacement: '1.6L', fuelType: 'petrol', powerHp: 123, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.4L Kappa D-CVVT (G4LC)', code: 'G4LC', displacement: '1.4L', fuelType: 'petrol', powerHp: 100, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Ceed / Cerato / Forte / ProCeed',
        years: makeYearRange(2006),
        generations: ['ED / TD (2006-2012)', 'JD / YD (2012-2018)', 'CD / BD (2018+)'],
        engines: [
          { name: '1.6L Gamma D-CVVT (G4FG)', code: 'G4FG', displacement: '1.6L', fuelType: 'petrol', powerHp: 128, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Nu MPI (G4NA)', code: 'G4NA', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.4L / 1.5L Turbo T-GDI (G4LD / G4LH)', code: 'G4LH', displacement: '1.5L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'K5 / Optima / Stinger',
        years: makeYearRange(2000),
        generations: ['TF (2010-2015)', 'JF (2015-2020)', 'DL3 (2020+)', 'Stinger CK (2017-2023)'],
        engines: [
          { name: '2.5L Smartstream GDI (G4KN)', code: 'G4KN', displacement: '2.5L', fuelType: 'petrol', powerHp: 194, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Nu MPI (G4NA)', code: 'G4NA', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo T-GDI (G4KH / G4KL)', code: 'G4KL', displacement: '2.0L', fuelType: 'petrol', powerHp: 247, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.3L V6 Twin-Turbo (G6DP Stinger GT)', code: 'G6DP', displacement: '3.3L', fuelType: 'petrol', powerHp: 370, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Sportage / Seltos / Soul',
        years: makeYearRange(2004),
        generations: ['Sportage KM/SL/QL/NQ5', 'Seltos SP2 (2019+)', 'Soul AM/PS/SK3'],
        engines: [
          { name: '2.0L Nu MPI (G4NA)', code: 'G4NA', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.5L Smartstream (G4KM)', code: 'G4KM', displacement: '2.5L', fuelType: 'petrol', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L Turbo T-GDI (G4FJ)', code: 'G4FJ', displacement: '1.6L', fuelType: 'petrol', powerHp: 177, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L CRDi Turbo Diesel (D4HA)', code: 'D4HA', displacement: '2.0L', fuelType: 'diesel', powerHp: 185, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Sorento / Mohave / Carnival',
        years: makeYearRange(2002),
        generations: ['Sorento BL/XM/UM/MQ4', 'Mohave HM (2008+)', 'Carnival VQ/YP/KA4'],
        engines: [
          { name: '2.2L CRDi Turbo Diesel (D4HB / D4HE)', code: 'D4HE', displacement: '2.2L', fuelType: 'diesel', powerHp: 199, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 CRDi Diesel Mohave (D6EB)', code: 'D6EB', displacement: '3.0L', fuelType: 'diesel', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 Smartstream (G6DU)', code: 'G6DU', displacement: '3.5L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L Smartstream MPI (G4KM)', code: 'G4KM', displacement: '2.5L', fuelType: 'petrol', powerHp: 180, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Nissan',
    country: 'Япония',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Nissan Consult III+ / ISO 15765-4 CAN',
    models: [
      {
        name: 'Qashqai / X-Trail',
        years: makeYearRange(2000),
        generations: ['T30 / J10 (2000-2013)', 'T32 / J11 (2013-2021)', 'T33 / J12 (2021+)'],
        engines: [
          { name: '2.0L MR20DD / MR20DE', code: 'MR20DD', displacement: '2.0L', fuelType: 'petrol', powerHp: 144, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.5L QR25DE', code: 'QR25DE', displacement: '2.5L', fuelType: 'petrol', powerHp: 171, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L dCi Turbo Diesel (R9M)', code: 'R9M', displacement: '1.6L', fuelType: 'diesel', powerHp: 130, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.2L DIG-T Turbo (HRA2DDT)', code: 'HRA2DDT', displacement: '1.2L', fuelType: 'petrol', powerHp: 115, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Almera / Tiida / Sentra / Teana',
        years: makeYearRange(2000),
        generations: ['Almera N16/G15', 'Tiida C11/C13', 'Sentra B17', 'Teana J31/J32/J33'],
        engines: [
          { name: '1.6L (HR16DE / K4M)', code: 'HR16DE', displacement: '1.6L', fuelType: 'petrol', powerHp: 114, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.5L V6 (VQ25DE Teana)', code: 'VQ25DE', displacement: '2.5L', fuelType: 'petrol', powerHp: 182, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 (VQ35DE Teana / Murano)', code: 'VQ35DE', displacement: '3.5L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Patrol / Armada / Murano / Pathfinder',
        years: makeYearRange(2000),
        generations: ['Patrol Y61 / Y62', 'Pathfinder R51 / R52', 'Murano Z50 / Z51 / Z52'],
        engines: [
          { name: '5.6L V8 VVEL DIG (VK56VD Patrol)', code: 'VK56VD', displacement: '5.6L', fuelType: 'petrol', powerHp: 405, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 (VQ35DE Murano / Pathfinder)', code: 'VQ35DE', displacement: '3.5L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L dCi Turbo Diesel (YD25DDTi)', code: 'YD25DDTi', displacement: '2.5L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Juke / Terrano / Navara / GT-R',
        years: makeYearRange(2004),
        generations: ['Juke YF15 (2010+)', 'Terrano D10 (2014+)', 'Navara D40/D23', 'GT-R R35 (2007+)'],
        engines: [
          { name: '1.6L HR16DE', code: 'HR16DE', displacement: '1.6L', fuelType: 'petrol', powerHp: 117, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L DIG-T Turbo (MR16DDT)', code: 'MR16DDT', displacement: '1.6L', fuelType: 'petrol', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.8L V6 Twin-Turbo GT-R (VR38DETT)', code: 'VR38DETT', displacement: '3.8L', fuelType: 'petrol', powerHp: 570, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Mazda',
    country: 'Япония',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Mazda Modular Diagnostic System (M-MDS) CAN',
    models: [
      {
        name: 'Mazda 3 (BK, BL, BM, BP)',
        years: makeYearRange(2003),
        generations: ['BK (2003-2009)', 'BL (2009-2013)', 'BM (2013-2019)', 'BP (2019+)'],
        engines: [
          { name: '2.0L SkyActiv-G (PE-VPS)', code: 'PE-VPS', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.5L SkyActiv-G (P5-VPS)', code: 'P5-VPS', displacement: '1.5L', fuelType: 'petrol', powerHp: 120, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L MZR (Z6)', code: 'Z6', displacement: '1.6L', fuelType: 'petrol', powerHp: 105, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.3L DISI Turbo (MPS)', code: 'L3-VDT', displacement: '2.3L', fuelType: 'petrol', powerHp: 260, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Mazda 6 (GG, GH, GJ, GL)',
        years: makeYearRange(2002),
        generations: ['GG (2002-2008)', 'GH (2007-2012)', 'GJ/GL (2012-2024)'],
        engines: [
          { name: '2.5L SkyActiv-G (PY-VPS)', code: 'PY-VPS', displacement: '2.5L', fuelType: 'petrol', powerHp: 194, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L Turbo SkyActiv-G (PY-VPTS)', code: 'PY-VPTS', displacement: '2.5L', fuelType: 'petrol', powerHp: 231, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L SkyActiv-G (PE-VPS)', code: 'PE-VPS', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L / 2.5L MZR (LF / L5-VE)', code: 'LF-DE', displacement: '2.0L', fuelType: 'petrol', powerHp: 147, ecuProtocol: 'ISO 15765-4 / CAN', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'CX-5 / CX-30 / CX-9 / CX-60 / CX-90',
        years: makeYearRange(2012),
        generations: ['CX-5 KE/KF', 'CX-30 DM', 'CX-9 TB/TC', 'CX-60/CX-90 Large Architecture'],
        engines: [
          { name: '2.5L SkyActiv-G (PY-VPS)', code: 'PY-VPS', displacement: '2.5L', fuelType: 'petrol', powerHp: 194, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L SkyActiv-G (PE-VPS)', code: 'PE-VPS', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.5L Turbo SkyActiv-G (PY-VPTS CX-9)', code: 'PY-VPTS', displacement: '2.5L', fuelType: 'petrol', powerHp: 231, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.3L Inline-6 Turbo e-Skyactiv G (CX-90)', code: 'e-Skyactiv-G', displacement: '3.3L', fuelType: 'hybrid', powerHp: 345, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Haval',
    country: 'Китай',
    continent: 'Азия',
    oemDiagnosticProtocol: 'GWM Intelligent Diagnostic System CAN UDS',
    models: [
      {
        name: 'Jolion',
        years: makeYearRange(2021),
        generations: ['Gen 1 (2021+)'],
        engines: [
          { name: '1.5L Turbo 4WD (GW4B15D)', code: 'GW4B15D', displacement: '1.5L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.5L Turbo 2WD (GW4G15K)', code: 'GW4G15K', displacement: '1.5L', fuelType: 'petrol', powerHp: 143, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'F7 / F7x',
        years: makeYearRange(2019),
        generations: ['Gen 1 (2019-2024)', 'Gen 2 (2024+)'],
        engines: [
          { name: '2.0L Turbo 4WD (GW4C20NT)', code: 'GW4C20NT', displacement: '2.0L', fuelType: 'petrol', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L Turbo (GW4B15A)', code: 'GW4B15A', displacement: '1.5L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Dargo / Big Dog / H9 / M6',
        years: makeYearRange(2015),
        generations: ['Dargo / Dargo X', 'H9 I / II', 'M6 (2020+)'],
        engines: [
          { name: '2.0L Turbo Dargo (GW4N20)', code: 'GW4N20', displacement: '2.0L', fuelType: 'petrol', powerHp: 192, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo Diesel H9 (GW4D20)', code: 'GW4D20', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L Turbo M6 (GW4G15F)', code: 'GW4G15F', displacement: '1.5L', fuelType: 'petrol', powerHp: 143, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Chery',
    country: 'Китай',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Chery Diagnostic Tool CAN UDS',
    models: [
      {
        name: 'Tiggo 4 / 4 Pro',
        years: makeYearRange(2017),
        generations: ['Tiggo 4 (2017-2022)', 'Tiggo 4 Pro (2022+)'],
        engines: [
          { name: '1.5L Turbo (SQRE4T15C)', code: 'SQRE4T15C', displacement: '1.5L', fuelType: 'petrol', powerHp: 147, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.5L Naturally Aspirated (SQRE4G15C)', code: 'SQRE4G15C', displacement: '1.5L', fuelType: 'petrol', powerHp: 113, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Tiggo 7 Pro / 7 Pro Max',
        years: makeYearRange(2020),
        generations: ['Tiggo 7 Pro (2020-2023)', 'Tiggo 7 Pro Max (2023+)'],
        engines: [
          { name: '1.6L TGDI Acteco (SQRF4J16)', code: 'SQRF4J16', displacement: '1.6L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L Turbo (SQRE4T15C)', code: 'SQRE4T15C', displacement: '1.5L', fuelType: 'petrol', powerHp: 147, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Tiggo 8 Pro / 8 Pro Max / Arrizo 8',
        years: makeYearRange(2019),
        generations: ['Tiggo 8 Pro (2021+)', 'Tiggo 8 Pro Max AWD (2022+)', 'Arrizo 8 (2022+)'],
        engines: [
          { name: '2.0L TGDI Kunpeng (SQRF4J20)', code: 'SQRF4J20', displacement: '2.0L', fuelType: 'petrol', powerHp: 197, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L TGDI Acteco (SQRF4J16)', code: 'SQRF4J16', displacement: '1.6L', fuelType: 'petrol', powerHp: 186, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Great Wall',
    country: 'Китай',
    continent: 'Азия',
    oemDiagnosticProtocol: 'GWM CAN Diagnostic Protocol',
    models: [
      {
        name: 'Tank 300 / Tank 500',
        years: makeYearRange(2021),
        generations: ['Tank 300 (2021+)', 'Tank 500 (2022+)'],
        engines: [
          { name: '3.0L V6 Twin-Turbo Mild-Hybrid (E30Z Tank 500)', code: 'E30Z', displacement: '3.0L', fuelType: 'hybrid', powerHp: 299, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo (E20CB Tank 300)', code: 'E20CB', displacement: '2.0L', fuelType: 'petrol', powerHp: 220, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Poer / Wingle 7 / Hover H3 / Hover H5',
        years: makeYearRange(2005),
        generations: ['Hover H3/H5 (2005-2016)', 'Poer / KingKong Poer (2020+)', 'Wingle 7 (2018+)'],
        engines: [
          { name: '2.0L Turbo Diesel (GW4D20M Poer)', code: 'GW4D20M', displacement: '2.0L', fuelType: 'diesel', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Turbo Petrol (GW4C20B)', code: 'GW4C20B', displacement: '2.0L', fuelType: 'petrol', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Mitsubishi 4G63S4M (Hover H3)', code: '4G63S4M', displacement: '2.0L', fuelType: 'petrol', powerHp: 116, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Exeed',
    country: 'Китай',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Exeed Intelligent CAN UDS Diagnostic',
    models: [
      {
        name: 'LX / TXL / VX / RX',
        years: makeYearRange(2020),
        generations: ['LX (2020+)', 'TXL (2020+)', 'VX (2021+)', 'RX (2023+)'],
        engines: [
          { name: '2.0L TGDI Kunpeng (SQRF4J20 VX/RX/TXL)', code: 'SQRF4J20', displacement: '2.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L TGDI (SQRF4J16 TXL/LX)', code: 'SQRF4J16', displacement: '1.6L', fuelType: 'petrol', powerHp: 186, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L Turbo (SQRE4T15C LX)', code: 'SQRE4T15C', displacement: '1.5L', fuelType: 'petrol', powerHp: 147, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Omoda',
    country: 'Китай',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Omoda CAN UDS Diagnostic Tool',
    models: [
      {
        name: 'C5 / S5 / S5 GT',
        years: makeYearRange(2022),
        generations: ['C5 Crossover (2022+)', 'S5 Sedan (2023+)', 'S5 GT (2023+)'],
        engines: [
          { name: '1.6L TGDI AWD (SQRF4J16 C5 AWD / S5 GT)', code: 'SQRF4J16', displacement: '1.6L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L Turbo FWD (SQRE4T15C)', code: 'SQRE4T15C', displacement: '1.5L', fuelType: 'petrol', powerHp: 147, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L Naturally Aspirated (SQRE4G15C S5)', code: 'SQRE4G15C', displacement: '1.5L', fuelType: 'petrol', powerHp: 113, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Geely',
    country: 'Китай',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Geely CMA / SEA Diagnostic CAN',
    models: [
      {
        name: 'Monjaro / Tugella',
        years: makeYearRange(2020),
        generations: ['CMA Platform (2020+)'],
        engines: [
          { name: '2.0L Turbo Volvo Drive-E (JLH-4G20TD)', code: 'JLH-4G20TD', displacement: '2.0L', fuelType: 'petrol', powerHp: 238, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Coolray / Atlas / Atlas Pro / Preface / Emgrand',
        years: makeYearRange(2018),
        generations: ['Coolray (2019+)', 'Atlas NL-3 / Atlas Pro', 'Emgrand 4 (2021+)', 'Preface (2020+)'],
        engines: [
          { name: '1.5L 4-Cyl Turbo (BHE15-EFZ New Coolray/Atlas)', code: 'BHE15-EFZ', displacement: '1.5L', fuelType: 'petrol', powerHp: 147, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L 3-Cyl Turbo Mild-Hybrid (JLH-3G15TD)', code: 'JLH-3G15TD', displacement: '1.5L', fuelType: 'hybrid', powerHp: 177, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L Naturally Aspirated (BHE15-AFD Emgrand)', code: 'BHE15-AFD', displacement: '1.5L', fuelType: 'petrol', powerHp: 122, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Turbo Volvo Drive-E (JLH-4G20TD Preface)', code: 'JLH-4G20TD', displacement: '2.0L', fuelType: 'petrol', powerHp: 200, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Zeekr',
    country: 'Китай',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Zeekr SEA Intelligent CAN/DoIP Diagnostic',
    models: [
      {
        name: '001 / 007 / 009 / X',
        years: makeYearRange(2021),
        generations: ['Zeekr 001 (2021+)', 'Zeekr X (2023+)', 'Zeekr 007 (2024+)', 'Zeekr 009 (2023+)'],
        engines: [
          { name: 'Dual Motor AWD 400kW (544 л.с. 001/X)', code: 'TZ220XSA01', displacement: 'Electric', fuelType: 'hybrid', powerHp: 544, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: 'Single Motor RWD 200kW (272 л.с.)', code: 'TZ220XSA02', displacement: 'Electric', fuelType: 'hybrid', powerHp: 272, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: 'Dual Motor Silicon Carbide 800V (646 л.с. 007)', code: 'TZ220XYA01', displacement: 'Electric', fuelType: 'hybrid', powerHp: 646, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Subaru',
    country: 'Япония',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Subaru Select Monitor (SSM4) CAN',
    models: [
      {
        name: 'Forester',
        years: makeYearRange(2000),
        generations: ['SF (1997-2002)', 'SG (2002-2008)', 'SH (2007-2013)', 'SJ (2012-2018)', 'SK (2018+)'],
        engines: [
          { name: '2.5L Boxer DOHC (FB25 / EJ25)', code: 'FB25', displacement: '2.5L', fuelType: 'petrol', powerHp: 185, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Boxer DOHC (FB20 / EJ20)', code: 'FB20', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Turbo DIT (FA20F)', code: 'FA20F', displacement: '2.0L', fuelType: 'petrol', powerHp: 241, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Outback / Legacy / XV / Crosstrek',
        years: makeYearRange(2000),
        generations: ['Legacy / Outback Gen 3-6', 'XV / Crosstrek (2011+)'],
        engines: [
          { name: '2.5L Boxer DOHC (FB25D)', code: 'FB25D', displacement: '2.5L', fuelType: 'petrol', powerHp: 188, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.4L Boxer Turbo DIT (FA24F)', code: 'FA24F', displacement: '2.4L', fuelType: 'petrol', powerHp: 260, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.6L Boxer-6 (EZ36D)', code: 'EZ36D', displacement: '3.6L', fuelType: 'petrol', powerHp: 260, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Boxer (FB20)', code: 'FB20', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Impreza / WRX / STI',
        years: makeYearRange(2000),
        generations: ['GD/GG (2000-2007)', 'GE/GH/GR/GV (2007-2014)', 'VA (2014-2021)', 'VB (2021+)'],
        engines: [
          { name: '2.5L Boxer Turbo STI (EJ257)', code: 'EJ257', displacement: '2.5L', fuelType: 'petrol', powerHp: 300, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '2.0L Boxer Turbo WRX (FA20F / EJ205)', code: 'FA20F', displacement: '2.0L', fuelType: 'petrol', powerHp: 268, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] },
          { name: '2.4L Boxer Turbo WRX (FA24F)', code: 'FA24F', displacement: '2.4L', fuelType: 'petrol', powerHp: 271, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['manual', 'automatic']
      }
    ]
  },
  {
    brand: 'Honda',
    country: 'Япония',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Honda Diagnostic System (HDS) CAN / K-Line',
    models: [
      {
        name: 'Civic',
        years: makeYearRange(2000),
        generations: ['7th Gen (2000-2005)', '8th Gen (2005-2011)', '9th Gen (2011-2017)', '10th Gen (2015-2021)', '11th Gen (2021+)'],
        engines: [
          { name: '1.5L VTEC Turbo (L15B7 / L15CA)', code: 'L15B7', displacement: '1.5L', fuelType: 'petrol', powerHp: 182, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L i-VTEC (R18A1 / R18Z4)', code: 'R18A1', displacement: '1.8L', fuelType: 'petrol', powerHp: 140, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L i-VTEC (K20Z2 / K20C2)', code: 'K20C2', displacement: '2.0L', fuelType: 'petrol', powerHp: 158, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L VTEC Turbo Type R (K20C1)', code: 'K20C1', displacement: '2.0L', fuelType: 'petrol', powerHp: 320, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Accord',
        years: makeYearRange(2000),
        generations: ['7th Gen (2002-2008)', '8th Gen (2008-2013)', '9th Gen (2012-2017)', '10th Gen (2017-2022)', '11th Gen (2023+)'],
        engines: [
          { name: '2.4L i-VTEC (K24A3 / K24Z3 / K24W)', code: 'K24W', displacement: '2.4L', fuelType: 'petrol', powerHp: 188, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.5L VTEC Turbo (L15BE)', code: 'L15BE', displacement: '1.5L', fuelType: 'petrol', powerHp: 192, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L VTEC Turbo (K20C4)', code: 'K20C4', displacement: '2.0L', fuelType: 'petrol', powerHp: 252, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 i-VTEC VCM (J35Y / J35Z)', code: 'J35Y', displacement: '3.5L', fuelType: 'petrol', powerHp: 281, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'CR-V / Pilot / HR-V',
        years: makeYearRange(2000),
        generations: ['CR-V RD/RE/RM/RW/RS (2001+)', 'Pilot YF/YG (2002+)', 'HR-V (2015+)'],
        engines: [
          { name: '2.0L i-VTEC (R20A / K20A)', code: 'R20A', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.4L i-VTEC (K24Z / K24W)', code: 'K24W', displacement: '2.4L', fuelType: 'petrol', powerHp: 188, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L VTEC Turbo (L15BE)', code: 'L15BE', displacement: '1.5L', fuelType: 'petrol', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 i-VTEC Pilot (J35Y6)', code: 'J35Y6', displacement: '3.5L', fuelType: 'petrol', powerHp: 280, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Acura',
    country: 'Япония',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Acura HDS / CAN i-HDS Protocol',
    models: [
      {
        name: 'MDX / RDX',
        years: makeYearRange(2001),
        generations: ['MDX YD1/YD2/YD3/YD4', 'RDX TB1/TB3/TC1/TC2'],
        engines: [
          { name: '3.5L V6 i-VTEC (J35Y5 MDX)', code: 'J35Y5', displacement: '3.5L', fuelType: 'petrol', powerHp: 290, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo VTEC (K20C4 RDX)', code: 'K20C4', displacement: '2.0L', fuelType: 'petrol', powerHp: 272, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.7L V6 VTEC (J37A1 MDX Gen 2)', code: 'J37A1', displacement: '3.7L', fuelType: 'petrol', powerHp: 300, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 Turbo Type-S (MDX Type-S)', code: 'J30AC', displacement: '3.0L', fuelType: 'petrol', powerHp: 355, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'TLX / TSX / ILX / Integra',
        years: makeYearRange(2004),
        generations: ['TSX CL9/CU2', 'TLX UB1/UB5', 'Integra DE4 (2022+)'],
        engines: [
          { name: '2.4L i-VTEC (K24A2 / K24W7)', code: 'K24W7', displacement: '2.4L', fuelType: 'petrol', powerHp: 206, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Turbo VTEC (K20C6 TLX / Integra)', code: 'K20C6', displacement: '2.0L', fuelType: 'petrol', powerHp: 272, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.5L V6 i-VTEC (J35Y6 TLX)', code: 'J35Y6', displacement: '3.5L', fuelType: 'petrol', powerHp: 290, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Mitsubishi',
    country: 'Япония',
    continent: 'Азия',
    oemDiagnosticProtocol: 'Mitsubishi MUT-III / CAN ISO 15765-4',
    models: [
      {
        name: 'Outlander / Outlander XL',
        years: makeYearRange(2003),
        generations: ['Outlander 1 CU (2003-2006)', 'Outlander XL CW (2006-2012)', 'Outlander 3 GF (2012-2021)', 'Outlander 4 GM (2021+)'],
        engines: [
          { name: '2.0L MIVEC (4B11 / 4J11)', code: '4B11', displacement: '2.0L', fuelType: 'petrol', powerHp: 146, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.4L MIVEC (4B12 / 4J12)', code: '4B12', displacement: '2.4L', fuelType: 'petrol', powerHp: 167, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 MIVEC (6B31)', code: '6B31', displacement: '3.0L', fuelType: 'petrol', powerHp: 227, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.4L PHEV Hybrid (4B12 / 4B12-MIVEC)', code: '4B12-PHEV', displacement: '2.4L', fuelType: 'hybrid', powerHp: 224, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Lancer (IX, X, Evolution)',
        years: makeYearRange(2000),
        generations: ['Lancer 9 CS (2000-2010)', 'Lancer 10 CY (2007-2017)', 'Lancer Evo VII-X'],
        engines: [
          { name: '1.6L 16V (4G18 Lancer 9)', code: '4G18', displacement: '1.6L', fuelType: 'petrol', powerHp: 98, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L MIVEC (4B10 Lancer 10)', code: '4B10', displacement: '1.8L', fuelType: 'petrol', powerHp: 143, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L MIVEC (4B11 Lancer 10)', code: '4B11', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Turbo MIVEC (4B11T Lancer Evolution X)', code: '4B11T', displacement: '2.0L', fuelType: 'petrol', powerHp: 295, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Pajero / Pajero Sport / L200',
        years: makeYearRange(2000),
        generations: ['Pajero 3 / 4 (2000-2021)', 'Pajero Sport 1 / 2 / 3 (2000+)', 'L200 4 / 5 / 6 (2006+)'],
        engines: [
          { name: '2.4L DI-D MIVEC Clean Diesel (4N15)', code: '4N15', displacement: '2.4L', fuelType: 'diesel', powerHp: 181, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.0L V6 MIVEC (6B31 / 6G72)', code: '6B31', displacement: '3.0L', fuelType: 'petrol', powerHp: 209, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.2L DI-D Turbo Diesel (4M41 Pajero)', code: '4M41', displacement: '3.2L', fuelType: 'diesel', powerHp: 200, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L DI-D Turbo Diesel (4D56)', code: '4D56', displacement: '2.5L', fuelType: 'diesel', powerHp: 178, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.8L V6 MIVEC (6G75 Pajero 4)', code: '6G75', displacement: '3.8L', fuelType: 'petrol', powerHp: 250, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'ASX / Eclipse Cross',
        years: makeYearRange(2010),
        generations: ['ASX (2010+)', 'Eclipse Cross (2017+)'],
        engines: [
          { name: '1.5L Turbo MIVEC (4B40 Eclipse Cross)', code: '4B40', displacement: '1.5L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L MIVEC (4A92 ASX)', code: '4A92', displacement: '1.6L', fuelType: 'petrol', powerHp: 117, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '2.0L MIVEC (4B11 ASX)', code: '4B11', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  }
];
