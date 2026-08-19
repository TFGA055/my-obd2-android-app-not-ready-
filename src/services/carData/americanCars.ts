import { BrandData } from '../carDatabase';

const currentYear = new Date().getFullYear();
const makeYearRange = (start: number, end: number = currentYear) => 
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

export const AMERICAN_CAR_BRANDS: BrandData[] = [
  {
    brand: 'Ford',
    country: 'США',
    continent: 'Америка',
    oemDiagnosticProtocol: 'Ford Integrated Diagnostic Software (IDS) / MS-CAN / HS-CAN',
    models: [
      {
        name: 'Focus (I, II, III, IV)',
        years: makeYearRange(1998),
        generations: ['Focus 1 (1998-2005)', 'Focus 2 (2004-2011)', 'Focus 3 (2011-2018)', 'Focus 4 (2018+)'],
        engines: [
          { name: '1.5L EcoBoost Turbo (M8DA)', code: 'M8DA', displacement: '1.5L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Duratec-HE GDI', code: 'MGDA', displacement: '2.0L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L Ti-VCT Duratec', code: 'IQDB', displacement: '1.6L', fuelType: 'petrol', powerHp: 125, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L Duratec-HE (QQDB)', code: 'QQDB', displacement: '1.8L', fuelType: 'petrol', powerHp: 125, ecuProtocol: 'ISO 15765-4 / PWM', commonTransmissions: ['manual'] },
          { name: '2.0L EcoBoost ST (R9DA)', code: 'R9DA', displacement: '2.0L', fuelType: 'petrol', powerHp: 250, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Mondeo / Fusion',
        years: makeYearRange(2000),
        generations: ['Mondeo 3 (2000-2007)', 'Mondeo 4 (2007-2014)', 'Mondeo 5 / Fusion USA (2014+)'],
        engines: [
          { name: '2.0L EcoBoost Turbo (TPBA)', code: 'TPBA', displacement: '2.0L', fuelType: 'petrol', powerHp: 240, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L Duratec 25 (L5-VE)', code: 'L5-VE', displacement: '2.5L', fuelType: 'petrol', powerHp: 175, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.3L Duratec-HE (SEBA)', code: 'SEBA', displacement: '2.3L', fuelType: 'petrol', powerHp: 160, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L TDCi Turbo Diesel (TXBA)', code: 'TXBA', displacement: '2.0L', fuelType: 'diesel', powerHp: 163, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Kuga / Escape',
        years: makeYearRange(2008),
        generations: ['Kuga 1 (2008-2012)', 'Kuga 2 / Escape 3 (2012-2019)', 'Kuga 3 / Escape 4 (2019+)'],
        engines: [
          { name: '1.5L / 1.6L EcoBoost (M8MA / JQMA)', code: 'JQMA', displacement: '1.6L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.5L Duratec 25 (L5-VE)', code: 'L5-VE', displacement: '2.5L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L TDCi Diesel (TXMA)', code: 'TXMA', displacement: '2.0L', fuelType: 'diesel', powerHp: 163, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Explorer / Edge',
        years: makeYearRange(2001),
        generations: ['Explorer 3/4 (2001-2010)', 'Explorer 5 (2011-2019)', 'Explorer 6 (2020+)'],
        engines: [
          { name: '3.5L V6 Ti-VCT Cyclone', code: 'Cyclone35', displacement: '3.5L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 EcoBoost Twin-Turbo (Sport)', code: 'EcoBoost35', displacement: '3.5L', fuelType: 'petrol', powerHp: 365, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.3L EcoBoost Turbo', code: 'EcoBoost23', displacement: '2.3L', fuelType: 'petrol', powerHp: 300, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'F-150 / Raptor',
        years: makeYearRange(2000),
        generations: ['10th Gen (1997-2004)', '11th Gen (2004-2008)', '12th Gen (2009-2014)', '13th Gen (2015-2020)', '14th Gen (2021+)'],
        engines: [
          { name: '3.5L V6 EcoBoost Twin-Turbo High Output', code: 'EcoBoost35HO', displacement: '3.5L', fuelType: 'petrol', powerHp: 450, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '5.0L V8 Coyote 32V', code: 'Coyote50', displacement: '5.0L', fuelType: 'petrol', powerHp: 400, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.7L V6 EcoBoost Nano', code: 'EcoBoost27', displacement: '2.7L', fuelType: 'petrol', powerHp: 325, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '6.2L V8 Boss', code: 'Boss62', displacement: '6.2L', fuelType: 'petrol', powerHp: 411, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Mustang',
        years: makeYearRange(2000),
        generations: ['SN95 (1994-2004)', 'S197 (2005-2014)', 'S550 (2015-2023)', 'S650 (2024+)'],
        engines: [
          { name: '5.0L V8 Coyote (GT)', code: 'Coyote50', displacement: '5.0L', fuelType: 'petrol', powerHp: 460, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.3L EcoBoost Turbo', code: 'EcoBoost23', displacement: '2.3L', fuelType: 'petrol', powerHp: 310, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '5.2L V8 Voodoo Flat-Plane (Shelby GT350)', code: 'Voodoo52', displacement: '5.2L', fuelType: 'petrol', powerHp: 526, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '4.6L Modular V8 3V', code: 'Mod46', displacement: '4.6L', fuelType: 'petrol', powerHp: 300, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Chevrolet',
    country: 'США',
    continent: 'Америка',
    oemDiagnosticProtocol: 'GM GDS2 / Tech2 GMLAN / Global A',
    models: [
      {
        name: 'Tahoe / Suburban / Silverado',
        years: makeYearRange(2000),
        generations: ['GMT800 (2000-2006)', 'GMT900 (2007-2014)', 'K2XX (2015-2020)', 'GMTT1XX (2021+)'],
        engines: [
          { name: '5.3L V8 EcoTec3 (L83 / L84)', code: 'L84', displacement: '5.3L', fuelType: 'petrol', powerHp: 355, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '6.2L V8 EcoTec3 (L86 / L87)', code: 'L87', displacement: '6.2L', fuelType: 'petrol', powerHp: 420, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '5.3L V8 Vortec 5300 (LM7 / LC9)', code: 'LC9', displacement: '5.3L', fuelType: 'petrol', powerHp: 320, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Duramax Inline-6 Turbo Diesel (LM2)', code: 'LM2', displacement: '3.0L', fuelType: 'diesel', powerHp: 277, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Camaro / Corvette',
        years: makeYearRange(2000),
        generations: ['Camaro Gen 5 (2010-2015)', 'Camaro Gen 6 (2016-2024)', 'Corvette C6 / C7 / C8'],
        engines: [
          { name: '6.2L V8 LT1 (Camaro SS / C7)', code: 'LT1', displacement: '6.2L', fuelType: 'petrol', powerHp: 455, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.6L V6 High Feature (LGX / LFX)', code: 'LGX', displacement: '3.6L', fuelType: 'petrol', powerHp: 335, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L Turbo (LTG)', code: 'LTG', displacement: '2.0L', fuelType: 'petrol', powerHp: 275, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '6.2L V8 Supercharged LT4 (ZL1 / Z06)', code: 'LT4', displacement: '6.2L', fuelType: 'petrol', powerHp: 650, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Cruze / Aveo / Lacetti / Cobalt',
        years: makeYearRange(2003),
        generations: ['Lacetti / Cobalt', 'Cruze J300 / J400', 'Aveo T250 / T300'],
        engines: [
          { name: '1.4L Turbo Ecotec (A14NET / LE2)', code: 'A14NET', displacement: '1.4L', fuelType: 'petrol', powerHp: 140, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L Ecotec (F16D4 / LDE)', code: 'F16D4', displacement: '1.6L', fuelType: 'petrol', powerHp: 109, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L Ecotec (F18D4 / 2H0)', code: '2H0', displacement: '1.8L', fuelType: 'petrol', powerHp: 141, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.5L 16V (B15D2 Cobalt)', code: 'B15D2', displacement: '1.5L', fuelType: 'petrol', powerHp: 106, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Captiva / TrailBlazer / Traverse',
        years: makeYearRange(2003),
        generations: ['Captiva C100 / C140', 'TrailBlazer 1 / 2', 'Traverse 1 / 2'],
        engines: [
          { name: '2.4L Ecotec (LE5 / LE9)', code: 'LE9', displacement: '2.4L', fuelType: 'petrol', powerHp: 167, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.0L V6 SIDI (LF1 / LFW)', code: 'LFW', displacement: '3.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.2L CDTi Turbo Diesel (Z22D1)', code: 'Z22D1', displacement: '2.2L', fuelType: 'diesel', powerHp: 184, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Dodge',
    country: 'США',
    continent: 'Америка',
    oemDiagnosticProtocol: 'Chrysler wiTECH 2.0 / CAN-C',
    models: [
      {
        name: 'RAM 1500 / 2500 (Classic & TRX)',
        years: makeYearRange(2000),
        generations: ['3rd Gen (2002-2008)', '4th Gen DS (2009-2023)', '5th Gen DT (2019+)'],
        engines: [
          { name: '5.7L V8 HEMI MDS VVT', code: 'HEMI57', displacement: '5.7L', fuelType: 'petrol', powerHp: 395, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '6.2L V8 Supercharged HEMI (TRX)', code: 'Hellcat62', displacement: '6.2L', fuelType: 'petrol', powerHp: 702, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.6L V6 Pentastar eTorque', code: 'Pentastar36', displacement: '3.6L', fuelType: 'petrol', powerHp: 305, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 EcoDiesel (EXF)', code: 'EXF', displacement: '3.0L', fuelType: 'diesel', powerHp: 260, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Challenger / Charger',
        years: makeYearRange(2006),
        generations: ['LX / LD / LA (2006-2023)'],
        engines: [
          { name: '6.4L V8 392 HEMI SRT (Apache)', code: 'ESG', displacement: '6.4L', fuelType: 'petrol', powerHp: 485, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '6.2L Supercharged HEMI Hellcat', code: 'ESD', displacement: '6.2L', fuelType: 'petrol', powerHp: 717, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '5.7L V8 HEMI', code: 'EZH', displacement: '5.7L', fuelType: 'petrol', powerHp: 375, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.6L V6 Pentastar', code: 'ERB', displacement: '3.6L', fuelType: 'petrol', powerHp: 305, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Durango / Journey / Caravan',
        years: makeYearRange(2003),
        generations: ['Durango 2/3 (2004+)', 'Journey (2008-2020)', 'Grand Caravan (2008-2020)'],
        engines: [
          { name: '3.6L V6 Pentastar', code: 'ERC', displacement: '3.6L', fuelType: 'petrol', powerHp: 295, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '5.7L V8 HEMI VVT', code: 'EZH', displacement: '5.7L', fuelType: 'petrol', powerHp: 360, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.4L Tigershark MultiAir2 (ED6)', code: 'ED6', displacement: '2.4L', fuelType: 'petrol', powerHp: 173, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '6.4L V8 SRT 392 (Durango SRT)', code: 'ESG', displacement: '6.4L', fuelType: 'petrol', powerHp: 475, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Jeep',
    country: 'США',
    continent: 'Америка',
    oemDiagnosticProtocol: 'Chrysler FCA wiTECH 2.0 CAN Security Gateway (SGW)',
    models: [
      {
        name: 'Grand Cherokee (WJ, WK, WK2, WL)',
        years: makeYearRange(2000),
        generations: ['WJ (1999-2004)', 'WK (2005-2010)', 'WK2 (2011-2021)', 'WL (2021+)'],
        engines: [
          { name: '3.6L V6 Pentastar VVT', code: 'ERC', displacement: '3.6L', fuelType: 'petrol', powerHp: 286, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '5.7L V8 HEMI MDS', code: 'EZH', displacement: '5.7L', fuelType: 'petrol', powerHp: 352, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 CRD Turbo Diesel (VM Motori)', code: 'EXF', displacement: '3.0L', fuelType: 'diesel', powerHp: 243, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '6.4L V8 SRT8 HEMI', code: 'ESG', displacement: '6.4L', fuelType: 'petrol', powerHp: 468, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo 4xe PHEV (ECX)', code: 'ECX', displacement: '2.0L', fuelType: 'hybrid', powerHp: 375, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Wrangler / Gladiator (TJ, JK, JL, JT)',
        years: makeYearRange(2000),
        generations: ['TJ (1997-2006)', 'JK (2007-2018)', 'JL / JT Gladiator (2018+)'],
        engines: [
          { name: '2.0L Turbo Hurricane (GME-T4)', code: 'EC1', displacement: '2.0L', fuelType: 'petrol', powerHp: 272, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.6L V6 Pentastar', code: 'ERC', displacement: '3.6L', fuelType: 'petrol', powerHp: 285, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.8L CRD Turbo Diesel (RA428)', code: 'ENS', displacement: '2.8L', fuelType: 'diesel', powerHp: 200, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '6.4L V8 392 Rubicon', code: 'ESG', displacement: '6.4L', fuelType: 'petrol', powerHp: 470, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Compass / Renegade / Cherokee',
        years: makeYearRange(2007),
        generations: ['Cherokee KL (2014-2023)', 'Compass MK/MP (2007+)', 'Renegade BU (2014+)'],
        engines: [
          { name: '2.4L Tigershark MultiAir2', code: 'ED6', displacement: '2.4L', fuelType: 'petrol', powerHp: 180, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.3L Turbo GSE MultiAir3', code: 'EYF', displacement: '1.3L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.2L V6 Pentastar (Cherokee KL)', code: 'EHB', displacement: '3.2L', fuelType: 'petrol', powerHp: 272, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  }
];
