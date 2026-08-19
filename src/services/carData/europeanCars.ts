import { BrandData } from '../carDatabase';

const currentYear = new Date().getFullYear();
const makeYearRange = (start: number, end: number = currentYear) => 
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

export const EUROPEAN_CAR_BRANDS: BrandData[] = [
  {
    brand: 'Peugeot',
    country: 'Франция',
    continent: 'Европа',
    oemDiagnosticProtocol: 'PSA DiagBox / Lexia 3 CAN UDS / ISO 15765-4',
    models: [
      {
        name: '206 / 207 / 208',
        years: makeYearRange(1999),
        generations: ['206 (1998-2012)', '207 (2006-2014)', '208 I (2012-2019)', '208 II (2019+)'],
        engines: [
          { name: '1.2L PureTech Turbo (EB2DTS)', code: 'EB2DTS', displacement: '1.2L', fuelType: 'petrol', powerHp: 130, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L VTi 16V (EP6 / TU5JP4)', code: 'EP6', displacement: '1.6L', fuelType: 'petrol', powerHp: 120, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.4L 8V / 16V (TU3JP / ET3J4)', code: 'TU3JP', displacement: '1.4L', fuelType: 'petrol', powerHp: 75, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['manual', 'automatic'] },
          { name: '1.6L HDi / BlueHDi (DV6D / DV6FC)', code: 'DV6FC', displacement: '1.6L', fuelType: 'diesel', powerHp: 115, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: '307 / 308',
        years: makeYearRange(2001),
        generations: ['307 (2001-2008)', '308 I T7 (2007-2013)', '308 II T9 (2013-2021)', '308 III P5 (2021+)'],
        engines: [
          { name: '1.6L THP PureTech Turbo (EP6FDT)', code: 'EP6FDT', displacement: '1.6L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L VTi (EP6C)', code: 'EP6C', displacement: '1.6L', fuelType: 'petrol', powerHp: 120, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L BlueHDi Diesel (DW10FC)', code: 'DW10FC', displacement: '2.0L', fuelType: 'diesel', powerHp: 180, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.5L BlueHDi Diesel (DV5RC)', code: 'DV5RC', displacement: '1.5L', fuelType: 'diesel', powerHp: 130, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: '408 / 508',
        years: makeYearRange(2010),
        generations: ['408 I / II (2010+)', '508 I W23 (2011-2018)', '508 II R83 (2018+)'],
        engines: [
          { name: '1.6L THP Turbo (EP6CDT)', code: 'EP6CDT', displacement: '1.6L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L HDi (DV6C)', code: 'DV6C', displacement: '1.6L', fuelType: 'diesel', powerHp: 114, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '2.0L HDi / BlueHDi (DW10CTED4)', code: 'DW10C', displacement: '2.0L', fuelType: 'diesel', powerHp: 163, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L VTi 16V (EP6)', code: 'EP6', displacement: '1.6L', fuelType: 'petrol', powerHp: 120, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: '2008 / 3008 / 5008',
        years: makeYearRange(2009),
        generations: ['3008 I (2009-2016)', '3008 II (2016-2023)', '3008 III (2024+)', '5008 I / II (2009+)'],
        engines: [
          { name: '1.6L THP Turbo (EP6FDTMD)', code: 'EP6FDTMD', displacement: '1.6L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L BlueHDi (DW10FD)', code: 'DW10FD', displacement: '2.0L', fuelType: 'diesel', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.2L PureTech Turbo (EB2DTS)', code: 'EB2DTS', displacement: '1.2L', fuelType: 'petrol', powerHp: 130, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Partner / Boxer / Traveller',
        years: makeYearRange(2002),
        generations: ['Partner Origin/Tepee/Rifter', 'Boxer 2/3 (2006+)', 'Traveller (2016+)'],
        engines: [
          { name: '1.6L HDi (DV6DTED)', code: 'DV6DTED', displacement: '1.6L', fuelType: 'diesel', powerHp: 92, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '2.2L HDi Puma / DW12 (Boxer)', code: '4HU / 4HV', displacement: '2.2L', fuelType: 'diesel', powerHp: 130, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '2.0L BlueHDi (DW10FE)', code: 'DW10FE', displacement: '2.0L', fuelType: 'diesel', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Renault',
    country: 'Франция',
    continent: 'Европа',
    oemDiagnosticProtocol: 'Renault CAN Clip / ISO 15765-4 CAN',
    models: [
      {
        name: 'Logan / Sandero / Stepway',
        years: makeYearRange(2004),
        generations: ['Gen 1 (2004-2015)', 'Gen 2 (2012-2022)', 'Gen 3 (2020+)'],
        engines: [
          { name: '1.6L 16V (H4M / HR16DE)', code: 'H4M', displacement: '1.6L', fuelType: 'petrol', powerHp: 113, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L 16V (K4M)', code: 'K4M', displacement: '1.6L', fuelType: 'petrol', powerHp: 102, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L 8V (K7M)', code: 'K7M', displacement: '1.6L', fuelType: 'petrol', powerHp: 82, ecuProtocol: 'ISO 15765-4 / KWP2000', commonTransmissions: ['manual'] },
          { name: '1.4L 8V (K7J)', code: 'K7J', displacement: '1.4L', fuelType: 'petrol', powerHp: 75, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Duster',
        years: makeYearRange(2010),
        generations: ['Gen 1 (2010-2020)', 'Gen 2 (2020+)'],
        engines: [
          { name: '1.3L TCe Turbo (H5Ht)', code: 'H5Ht', displacement: '1.3L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L 16V (F4R)', code: 'F4R', displacement: '2.0L', fuelType: 'petrol', powerHp: 143, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.5L dCi Turbo Diesel (K9K)', code: 'K9K', displacement: '1.5L', fuelType: 'diesel', powerHp: 109, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '1.6L 16V (H4M / HR16DE)', code: 'H4M', displacement: '1.6L', fuelType: 'petrol', powerHp: 114, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Kaptur / Arkana',
        years: makeYearRange(2016),
        generations: ['Kaptur I (2016+)', 'Arkana I (2019+)'],
        engines: [
          { name: '1.3L TCe Turbo (H5Ht)', code: 'H5Ht', displacement: '1.3L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.6L 16V (H4M)', code: 'H4M', displacement: '1.6L', fuelType: 'petrol', powerHp: 114, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L 16V (F4R)', code: 'F4R', displacement: '2.0L', fuelType: 'petrol', powerHp: 143, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Megane / Fluence',
        years: makeYearRange(2002),
        generations: ['Megane 2 (2002-2008)', 'Megane 3 / Fluence (2008-2016)', 'Megane 4 (2016+)'],
        engines: [
          { name: '1.6L 16V (K4M / H4M)', code: 'K4M', displacement: '1.6L', fuelType: 'petrol', powerHp: 106, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L (M4R / F4R)', code: 'M4R', displacement: '2.0L', fuelType: 'petrol', powerHp: 137, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.5L dCi Diesel (K9K)', code: 'K9K', displacement: '1.5L', fuelType: 'diesel', powerHp: 110, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Koleos / Master / Kangoo',
        years: makeYearRange(2003),
        generations: ['Koleos 1 / 2 (2008+)', 'Kangoo 1 / 2 / 3', 'Master 2 / 3'],
        engines: [
          { name: '2.5L 16V (QR25DE / 2TR)', code: '2TR700', displacement: '2.5L', fuelType: 'petrol', powerHp: 171, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L dCi Turbo Diesel (M9R)', code: 'M9R', displacement: '2.0L', fuelType: 'diesel', powerHp: 177, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.3L dCi Turbo Diesel Master (M9T)', code: 'M9T', displacement: '2.3L', fuelType: 'diesel', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Mercedes-Benz',
    country: 'Германия',
    continent: 'Европа',
    oemDiagnosticProtocol: 'Mercedes Star Diagnosis (Xentry/DAS) / ISO 15765-4 CAN',
    models: [
      {
        name: 'C-Class (W203, W204, W205, W206)',
        years: makeYearRange(2000),
        generations: ['W203 (2000-2007)', 'W204 (2007-2014)', 'W205 (2014-2021)', 'W206 (2021+)'],
        engines: [
          { name: '1.5L Turbo EQ Boost (M254)', code: 'M254', displacement: '1.5L', fuelType: 'hybrid', powerHp: 204, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo (M274 / M264)', code: 'M274', displacement: '2.0L', fuelType: 'petrol', powerHp: 211, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.1L CDI Turbo Diesel (OM651)', code: 'OM651', displacement: '2.1L', fuelType: 'diesel', powerHp: 170, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L Kompressor / CGI (M271)', code: 'M271', displacement: '1.8L', fuelType: 'petrol', powerHp: 156, ecuProtocol: 'ISO 15765-4 / KWP2000', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.0L V6 Biturbo (M276)', code: 'M276', displacement: '3.0L', fuelType: 'petrol', powerHp: 333, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'E-Class (W211, W212, W213, W214)',
        years: makeYearRange(2000),
        generations: ['W211 (2002-2009)', 'W212 (2009-2016)', 'W213 (2016-2023)', 'W214 (2024+)'],
        engines: [
          { name: '2.0L Turbo Diesel (OM654)', code: 'OM654', displacement: '2.0L', fuelType: 'diesel', powerHp: 194, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo (M274 / M264)', code: 'M274', displacement: '2.0L', fuelType: 'petrol', powerHp: 211, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Inline-6 Turbo (M256)', code: 'M256', displacement: '3.0L', fuelType: 'hybrid', powerHp: 367, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.5L V6 CGI (M272 / M276)', code: 'M272', displacement: '3.5L', fuelType: 'petrol', powerHp: 272, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.0L V8 Biturbo AMG (M177)', code: 'M177', displacement: '4.0L', fuelType: 'petrol', powerHp: 612, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'S-Class (W220, W221, W222, W223)',
        years: makeYearRange(2000),
        generations: ['W220 (1998-2005)', 'W221 (2005-2013)', 'W222 (2013-2020)', 'W223 (2020+)'],
        engines: [
          { name: '3.0L Turbo Diesel (OM656)', code: 'OM656', displacement: '3.0L', fuelType: 'diesel', powerHp: 286, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Inline-6 Turbo EQ Boost (M256)', code: 'M256', displacement: '3.0L', fuelType: 'hybrid', powerHp: 435, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.0L V8 Biturbo (M176)', code: 'M176', displacement: '4.0L', fuelType: 'petrol', powerHp: 503, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '5.5L V8 (M273)', code: 'M273', displacement: '5.5L', fuelType: 'petrol', powerHp: 388, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'GLC / GLE / GLS (X253, W166, V167, X166, X167)',
        years: makeYearRange(2005),
        generations: ['GLK / GLC (2008+)', 'ML / GLE (2005+)', 'GL / GLS (2006+)'],
        engines: [
          { name: '3.0L V6 / I6 Turbo Diesel (OM642 / OM656)', code: 'OM656', displacement: '3.0L', fuelType: 'diesel', powerHp: 330, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 / I6 Biturbo (M276 / M256)', code: 'M256', displacement: '3.0L', fuelType: 'hybrid', powerHp: 367, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.0L V8 Biturbo AMG (M177)', code: 'M177', displacement: '4.0L', fuelType: 'petrol', powerHp: 612, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'G-Class Geländewagen (W463)',
        years: makeYearRange(2000),
        generations: ['W463 I (1990-2018)', 'W463 II (2018+)'],
        engines: [
          { name: '4.0L V8 Biturbo G63 AMG (M177)', code: 'M177', displacement: '4.0L', fuelType: 'petrol', powerHp: 585, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Turbo Diesel G350d / G400d (OM656)', code: 'OM656', displacement: '3.0L', fuelType: 'diesel', powerHp: 330, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '5.5L V8 Biturbo G63 (M157)', code: 'M157', displacement: '5.5L', fuelType: 'petrol', powerHp: 571, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Sprinter / Vito / V-Class',
        years: makeYearRange(2003),
        generations: ['W906 NCV3 (2006-2018)', 'W907/W910 (2018+)', 'V-Class W447 (2014+)'],
        engines: [
          { name: '2.1L CDI Turbo Diesel (OM651)', code: 'OM651', displacement: '2.1L', fuelType: 'diesel', powerHp: 163, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L CDI Turbo Diesel (OM654)', code: 'OM654', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 CDI (OM642)', code: 'OM642', displacement: '3.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'BMW',
    country: 'Германия',
    continent: 'Европа',
    oemDiagnosticProtocol: 'BMW ISTA/D Rheingold / EDIABAS CAN',
    models: [
      {
        name: '3 Series (E46, E90, F30, G20)',
        years: makeYearRange(2000),
        generations: ['E46 (1998-2006)', 'E90/E92 (2005-2013)', 'F30/F34 (2011-2019)', 'G20 (2018+)'],
        engines: [
          { name: '2.0L TwinPower Turbo B48 (320i/330i)', code: 'B48B20', displacement: '2.0L', fuelType: 'petrol', powerHp: 258, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L TwinPower Turbo Diesel B47 (320d)', code: 'B47D20', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.0L Inline-6 Turbo B58 (340i / M340i)', code: 'B58B30', displacement: '3.0L', fuelType: 'petrol', powerHp: 387, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo N20 (320i/328i)', code: 'N20B20', displacement: '2.0L', fuelType: 'petrol', powerHp: 245, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.0L Inline-6 N54/N55 (335i)', code: 'N55B30', displacement: '3.0L', fuelType: 'petrol', powerHp: 306, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: '5 Series (E39, E60, F10, G30, G60)',
        years: makeYearRange(2000),
        generations: ['E39 (1995-2004)', 'E60 (2003-2010)', 'F10 (2010-2017)', 'G30 (2017-2023)', 'G60 (2024+)'],
        engines: [
          { name: '3.0L Inline-6 Turbo Diesel B57 (530d)', code: 'B57D30', displacement: '3.0L', fuelType: 'diesel', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Turbo B58 (540i)', code: 'B58B30', displacement: '3.0L', fuelType: 'petrol', powerHp: 340, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo B48 (520i/530i)', code: 'B48B20', displacement: '2.0L', fuelType: 'petrol', powerHp: 184, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.4L V8 Twin-Turbo N63 / S63 (550i / M5)', code: 'N63B44', displacement: '4.4L', fuelType: 'petrol', powerHp: 450, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: '7 Series (E65, F01, G11, G70)',
        years: makeYearRange(2001),
        generations: ['E65 (2001-2008)', 'F01 (2008-2015)', 'G11 (2015-2022)', 'G70 (2022+)'],
        engines: [
          { name: '3.0L Turbo Diesel B57 / N57 (730d / 740d)', code: 'B57D30', displacement: '3.0L', fuelType: 'diesel', powerHp: 265, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Turbo B58 (740i)', code: 'B58B30', displacement: '3.0L', fuelType: 'petrol', powerHp: 340, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.4L V8 Twin-Turbo N63 (750i)', code: 'N63B44', displacement: '4.4L', fuelType: 'petrol', powerHp: 530, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'X3 / X4 (E83, F25, G01, G02)',
        years: makeYearRange(2003),
        generations: ['E83 (2003-2010)', 'F25 (2010-2017)', 'G01 (2017+)'],
        engines: [
          { name: '2.0L Turbo Diesel B47 (20d)', code: 'B47D20', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Turbo Petrol B48 (20i / 30i)', code: 'B48B20', displacement: '2.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Turbo B58 (M40i)', code: 'B58B30', displacement: '3.0L', fuelType: 'petrol', powerHp: 360, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Turbo Diesel B57 (30d)', code: 'B57D30', displacement: '3.0L', fuelType: 'diesel', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'X5 / X6 / X7 (E53, E70, F15, F16, G05, G06, G07)',
        years: makeYearRange(2000),
        generations: ['E53 (1999-2006)', 'E70 / E71 (2006-2013)', 'F15 / F16 (2013-2018)', 'G05 / G06 / G07 (2018+)'],
        engines: [
          { name: '3.0L Turbo Diesel B57 (xDrive30d / 40d)', code: 'B57D30', displacement: '3.0L', fuelType: 'diesel', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Turbo B58 (xDrive40i)', code: 'B58B30', displacement: '3.0L', fuelType: 'petrol', powerHp: 340, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L Quad-Turbo Diesel B57 (M50d)', code: 'B57S', displacement: '3.0L', fuelType: 'diesel', powerHp: 400, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.4L V8 Twin-Turbo N63 / S63 (M50i / X5 M)', code: 'S63B44', displacement: '4.4L', fuelType: 'petrol', powerHp: 625, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Audi',
    country: 'Германия',
    continent: 'Европа',
    oemDiagnosticProtocol: 'VAG VCDS / ODIS Diagnostic CAN UDS',
    models: [
      {
        name: 'A3 / S3 / RS3 (8L, 8P, 8V, 8Y)',
        years: makeYearRange(2000),
        generations: ['8L (1996-2003)', '8P (2003-2013)', '8V (2012-2020)', '8Y (2020+)'],
        engines: [
          { name: '1.4L TFSI (EA211 CZDA)', code: 'CZDA', displacement: '1.4L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L TFSI Quattro (EA888 Gen 3)', code: 'DKZA', displacement: '2.0L', fuelType: 'petrol', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L TFSI 5-Cyl RS3 (EA855 evo)', code: 'DAZA', displacement: '2.5L', fuelType: 'petrol', powerHp: 400, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'A4 (B6, B7, B8, B9)',
        years: makeYearRange(2000),
        generations: ['B6 (2000-2004)', 'B7 (2004-2008)', 'B8 (2007-2015)', 'B9 (2015+)'],
        engines: [
          { name: '2.0L TFSI (EA888 Gen 3 CYRB / CDNC)', code: 'CYRB', displacement: '2.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L TDI (EA288 DETA / CAGA)', code: 'DETA', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L TFSI (EA888 CDAA / CJEB)', code: 'CJEB', displacement: '1.8L', fuelType: 'petrol', powerHp: 170, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '3.0L V6 TDI Quattro (CRTC)', code: 'CRTC', displacement: '3.0L', fuelType: 'diesel', powerHp: 272, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'A6 (C5, C6, C7, C8)',
        years: makeYearRange(2000),
        generations: ['C5 (1997-2004)', 'C6 (2004-2011)', 'C7 (2011-2018)', 'C8 (2018+)'],
        engines: [
          { name: '3.0L V6 TFSI Kompressor / Turbo (CREC / DLZA)', code: 'DLZA', displacement: '3.0L', fuelType: 'petrol', powerHp: 340, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 TDI Clean Diesel (CDUC / CVMD)', code: 'CVMD', displacement: '3.0L', fuelType: 'diesel', powerHp: 245, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L TFSI Ultra (EA888 CYPA)', code: 'CYPA', displacement: '2.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.0L V8 Twin-Turbo RS6 (EA825)', code: 'DJPB', displacement: '4.0L', fuelType: 'petrol', powerHp: 600, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'Q3 / Q5 (8U, F3, 8R, FY)',
        years: makeYearRange(2008),
        generations: ['Q3 8U/F3 (2011+)', 'Q5 8R (2008-2017)', 'Q5 FY (2017+)'],
        engines: [
          { name: '2.0L TFSI Quattro (EA888 DAXB / CPMB)', code: 'DAXB', displacement: '2.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L TDI Quattro (DETA)', code: 'DETA', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 TFSI SQ5 (CWGD)', code: 'CWGD', displacement: '3.0L', fuelType: 'petrol', powerHp: 354, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Q7 / Q8 (4L, 4M, 4M8)',
        years: makeYearRange(2006),
        generations: ['4L (2006-2015)', '4M (2015+)', 'Q8 (2018+)'],
        engines: [
          { name: '3.0L V6 TDI (CRCA / CVMD / DHXA)', code: 'CVMD', displacement: '3.0L', fuelType: 'diesel', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 TFSI (CJTC / DCBD)', code: 'DCBD', displacement: '3.0L', fuelType: 'petrol', powerHp: 340, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '4.0L V8 Twin-Turbo SQ7 / SQ8 / RSQ8', code: 'DMVB', displacement: '4.0L', fuelType: 'petrol', powerHp: 600, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Volkswagen',
    country: 'Германия',
    continent: 'Европа',
    oemDiagnosticProtocol: 'VAG ODIS / VCDS UDS Protocol',
    models: [
      {
        name: 'Polo / Polo Sedan',
        years: makeYearRange(2001),
        generations: ['Polo 4 9N (2001-2009)', 'Polo Sedan 6R (2010-2020)', 'Polo Liftback (2020+)'],
        engines: [
          { name: '1.6L MPI (CWVA / CFNA)', code: 'CWVA', displacement: '1.6L', fuelType: 'petrol', powerHp: 110, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.4L TSI (EA211 CZCA)', code: 'CZCA', displacement: '1.4L', fuelType: 'petrol', powerHp: 125, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L MPI 85hp (CWVB / CFNB)', code: 'CWVB', displacement: '1.6L', fuelType: 'petrol', powerHp: 90, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Golf (IV, V, VI, VII, VIII)',
        years: makeYearRange(2000),
        generations: ['Golf 4 (1997-2004)', 'Golf 5 (2003-2009)', 'Golf 6 (2008-2013)', 'Golf 7 (2012-2020)', 'Golf 8 (2020+)'],
        engines: [
          { name: '1.4L TSI / 1.5L eTSI (EA211)', code: 'CZDA', displacement: '1.4L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L TSI GTI / R (EA888)', code: 'DKTB', displacement: '2.0L', fuelType: 'petrol', powerHp: 245, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L MPI (BSE / CWVA)', code: 'CWVA', displacement: '1.6L', fuelType: 'petrol', powerHp: 110, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Passat (B5, B6, B7, B8)',
        years: makeYearRange(2000),
        generations: ['B5 (1996-2005)', 'B6 (2005-2010)', 'B7 (2010-2014)', 'B8 (2014+)'],
        engines: [
          { name: '1.4L / 1.5L TSI (EA211)', code: 'CZDA', displacement: '1.4L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L TSI (EA888 CHHB)', code: 'CHHB', displacement: '2.0L', fuelType: 'petrol', powerHp: 220, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L TDI (EA288 DFCA)', code: 'DFCA', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L TSI (EA888 CDAB)', code: 'CDAB', displacement: '1.8L', fuelType: 'petrol', powerHp: 152, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Tiguan (5N, AD1, CT1)',
        years: makeYearRange(2007),
        generations: ['5N (2007-2016)', 'AD1 (2016-2023)', 'CT1 (2024+)'],
        engines: [
          { name: '2.0L TSI 4Motion (EA888 Gen 3 CHHB / DKZA)', code: 'DKZA', displacement: '2.0L', fuelType: 'petrol', powerHp: 180, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.4L TSI (EA211 CZDA)', code: 'CZDA', displacement: '1.4L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L TDI 4Motion (EA288 DFHA)', code: 'DFHA', displacement: '2.0L', fuelType: 'diesel', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Touareg (7L, 7P, CR7)',
        years: makeYearRange(2002),
        generations: ['7L (2002-2010)', '7P (2010-2018)', 'CR7 (2018+)'],
        engines: [
          { name: '3.0L V6 TDI (CRCA / CVMD / BKS)', code: 'CVMD', displacement: '3.0L', fuelType: 'diesel', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.0L V6 TSI Turbo (DCBE)', code: 'DCBE', displacement: '3.0L', fuelType: 'petrol', powerHp: 340, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '3.6L V6 FSI (BHK / CMTA)', code: 'CMTA', displacement: '3.6L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      }
    ]
  },
  {
    brand: 'Volvo',
    country: 'Швеция',
    continent: 'Европа',
    oemDiagnosticProtocol: 'Volvo VIDA / DiCE Enhanced CAN',
    models: [
      {
        name: 'XC90',
        years: makeYearRange(2002),
        generations: ['Gen 1 (2002-2014)', 'Gen 2 (2015+)'],
        engines: [
          { name: '2.0L Turbo / Supercharged T6 (Drive-E)', code: 'B4204T27', displacement: '2.0L', fuelType: 'petrol', powerHp: 320, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Twin-Turbo Diesel D5 (Drive-E)', code: 'D4204T23', displacement: '2.0L', fuelType: 'diesel', powerHp: 235, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L Turbo 5-Cyl (B5254T2)', code: 'B5254T2', displacement: '2.5L', fuelType: 'petrol', powerHp: 210, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.4L D5 Turbo Diesel 5-Cyl', code: 'D5244T4', displacement: '2.4L', fuelType: 'diesel', powerHp: 185, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'XC60 / XC40',
        years: makeYearRange(2008),
        generations: ['XC60 I (2008-2017)', 'XC60 II (2017+)', 'XC40 (2017+)'],
        engines: [
          { name: '2.0L Turbo T5 (Drive-E)', code: 'B4204T23', displacement: '2.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Diesel D4 / D5', code: 'D4204T14', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic']
      },
      {
        name: 'S60 / S80 / S90 / V90',
        years: makeYearRange(2000),
        generations: ['S60 1/2/3', 'S80 1/2', 'S90/V90 (2016+)'],
        engines: [
          { name: '2.0L Turbo T5 / T6 Drive-E', code: 'B4204T23', displacement: '2.0L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L Diesel D4 / D5 Drive-E', code: 'D4204T14', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.5L Turbo 5-Cyl (B5254T5)', code: 'B5254T5', displacement: '2.5L', fuelType: 'petrol', powerHp: 249, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Skoda',
    country: 'Чехия',
    continent: 'Европа',
    oemDiagnosticProtocol: 'VAG ODIS / VCDS CAN UDS',
    models: [
      {
        name: 'Octavia (A4, A5, A7, A8)',
        years: makeYearRange(2000),
        generations: ['A4/1U (1996-2010)', 'A5/1Z (2004-2013)', 'A7/5E (2012-2020)', 'A8/NX (2020+)'],
        engines: [
          { name: '1.4L TSI (EA211 CZDA / CZEA)', code: 'CZDA', displacement: '1.4L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.8L TSI (EA888 Gen 3 CJSA)', code: 'CJSA', displacement: '1.8L', fuelType: 'petrol', powerHp: 180, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.6L MPI (CWVA / BSE)', code: 'CWVA', displacement: '1.6L', fuelType: 'petrol', powerHp: 110, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '2.0L TDI (EA288 CKFC)', code: 'CKFC', displacement: '2.0L', fuelType: 'diesel', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Rapid / Fabia / Scala',
        years: makeYearRange(2000),
        generations: ['Fabia 1/2/3', 'Rapid NH3 (2012-2020)', 'Rapid II (2020+)'],
        engines: [
          { name: '1.6L MPI (CWVA / CFNA)', code: 'CWVA', displacement: '1.6L', fuelType: 'petrol', powerHp: 110, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] },
          { name: '1.4L TSI (EA211 CZCA)', code: 'CZCA', displacement: '1.4L', fuelType: 'petrol', powerHp: 125, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.2L TSI (CBZA / CJZA)', code: 'CJZA', displacement: '1.2L', fuelType: 'petrol', powerHp: 105, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Kodiaq / Karoq / Yeti',
        years: makeYearRange(2009),
        generations: ['Yeti (2009-2017)', 'Karoq (2017+)', 'Kodiaq (2016+)'],
        engines: [
          { name: '2.0L TSI 4x4 (EA888 CZPA)', code: 'CZPA', displacement: '2.0L', fuelType: 'petrol', powerHp: 180, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L TDI 4x4 (EA288 DBGC)', code: 'DBGC', displacement: '2.0L', fuelType: 'diesel', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.4L TSI (EA211 CZDA)', code: 'CZDA', displacement: '1.4L', fuelType: 'petrol', powerHp: 150, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Superb',
        years: makeYearRange(2001),
        generations: ['B5 (2001-2008)', 'B6 (2008-2015)', 'B8 (2015-2023)', 'B9 (2024+)'],
        engines: [
          { name: '2.0L TSI 4x4 (EA888 CHHB / CJXA)', code: 'CJXA', displacement: '2.0L', fuelType: 'petrol', powerHp: 280, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '2.0L TDI (EA288 DFCA)', code: 'DFCA', displacement: '2.0L', fuelType: 'diesel', powerHp: 190, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.8L TSI (EA888 CJSA / CDAB)', code: 'CJSA', displacement: '1.8L', fuelType: 'petrol', powerHp: 180, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic', 'manual'] }
        ],
        defaultTransmission: 'automatic',
        supportedTransmissions: ['automatic', 'manual']
      }
    ]
  },
  {
    brand: 'Lada',
    country: 'Россия',
    continent: 'Европа',
    oemDiagnosticProtocol: 'Итэлма / Bosch M74 / M86 / M73 KWP2000 & CAN',
    models: [
      {
        name: 'Vesta / Vesta Cross / SW Cross',
        years: makeYearRange(2015),
        generations: ['Vesta (2015-2022)', 'Vesta NG (2022+)'],
        engines: [
          { name: '1.6L 16V ВАЗ-21129 (106 л.с.)', code: '21129', displacement: '1.6L', fuelType: 'petrol', powerHp: 106, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] },
          { name: '1.8L 16V ВАЗ-21179 (122 л.с.)', code: '21179', displacement: '1.8L', fuelType: 'petrol', powerHp: 122, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] },
          { name: '1.6L Renault H4M / HR16DE (113 л.с.)', code: 'H4M', displacement: '1.6L', fuelType: 'petrol', powerHp: 113, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] },
          { name: '1.8L Evo ВАЗ-21179-77 (122 л.с. Вариатор)', code: '21179-77', displacement: '1.8L', fuelType: 'petrol', powerHp: 122, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['automatic'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Granta / Kalina',
        years: makeYearRange(2004),
        generations: ['Kalina 1/2', 'Granta 1 (2011-2018)', 'Granta FL (2018+)'],
        engines: [
          { name: '1.6L 8V ВАЗ-11182 (90 л.с.)', code: '11182', displacement: '1.6L', fuelType: 'petrol', powerHp: 90, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '1.6L 16V ВАЗ-21127 (106 л.с.)', code: '21127', displacement: '1.6L', fuelType: 'petrol', powerHp: 106, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] },
          { name: '1.6L 8V ВАЗ-11186 (87 л.с.)', code: '11186', displacement: '1.6L', fuelType: 'petrol', powerHp: 87, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual', 'automatic'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['automatic', 'manual']
      },
      {
        name: 'Niva Legend / Niva Travel / Chevrolet Niva',
        years: makeYearRange(1998),
        generations: ['ВАЗ-21214 / 2131', 'Chevrolet Niva (2002-2020)', 'Niva Travel (2020+)'],
        engines: [
          { name: '1.7L 8V ВАЗ-21214 / 2123 (83 л.с.)', code: '21214', displacement: '1.7L', fuelType: 'petrol', powerHp: 83, ecuProtocol: 'ISO 15765-4 (CAN / K-Line)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['manual']
      },
      {
        name: 'Largus / XRAY',
        years: makeYearRange(2012),
        generations: ['Largus 1 / FL', 'XRAY / XRAY Cross (2016-2022)'],
        engines: [
          { name: '1.6L 16V ВАЗ-21129', code: '21129', displacement: '1.6L', fuelType: 'petrol', powerHp: 106, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '1.6L 8V ВАЗ-11182 (90 л.с.)', code: '11182', displacement: '1.6L', fuelType: 'petrol', powerHp: 90, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] },
          { name: '1.6L Renault K4M (102 л.с.)', code: 'K4M', displacement: '1.6L', fuelType: 'petrol', powerHp: 102, ecuProtocol: 'ISO 15765-4 (CAN 11/500)', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['manual', 'automatic']
      },
      {
        name: 'Priora / 2110 / 2114 / 2107',
        years: makeYearRange(1998, 2018),
        generations: ['2110-2112', '2113-2115 Samara-2', 'Priora 2170 (2007-2018)'],
        engines: [
          { name: '1.6L 16V ВАЗ-21126 Priora (98 л.с.)', code: '21126', displacement: '1.6L', fuelType: 'petrol', powerHp: 98, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['manual'] },
          { name: '1.6L 8V ВАЗ-21114 / 11183 (81 л.с.)', code: '21114', displacement: '1.6L', fuelType: 'petrol', powerHp: 81, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['manual'] },
          { name: '1.5L 16V ВАЗ-2112 (93 л.с.)', code: '21120', displacement: '1.5L', fuelType: 'petrol', powerHp: 93, ecuProtocol: 'ISO 9141-2 / KWP2000', commonTransmissions: ['manual'] }
        ],
        defaultTransmission: 'manual',
        supportedTransmissions: ['manual']
      }
    ]
  }
];
