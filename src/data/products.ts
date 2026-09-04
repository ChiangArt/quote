import type { Product } from "../types";

// Catálogo generado desde stock disponible MIROMINA.
// Fecha del stock fuente: 21/05/2026.
// Incluye todos los productos detectados en el archivo MIROMINA, incluso cuando no tienen unidades.
// Regla: si hay T.M y unidades, weightTn = T.M / Unidades.
// Si no hay unidades pero sí T.M, se toma como 1 unidad y weightTn = T.M.
// Los códigos no incluyen prefijos de proveedor como FER-, FERV-, FERVI- o MET-.
export const PRODUCTS: Product[] = [
  {
    code: "9552",
    name: "BOBINA ACERO CORRUGADO 6MM",
    weightTn: 45.785,
  },
  {
    code: "19010052",
    name: "TUBO CUAD. GALV. 2 X 2.0 X 6 MTS (50MM) (P.I) (VERDE)",
    weightTn: 0.01826,
  },
  {
    code: "24000011",
    name: "PLANCHA LAF 1.15 X 1200 X 2400 MM (P.N)",
    weightTn: 0.026,
  },
  {
    code: "15070007",
    name: "PLANCHA LAF 1.15 X 1200 X 2400 MM (P.I)",
    weightTn: 0.026,
  },
  {
    code: "15050007",
    name: "PLANCHA LAC 2.0 X 1200 X 2400 MM (P.I)",
    weightTn: 0.04522,
  },
  {
    code: "19010047",
    name: "TUBO CUAD. GALV. 2 X 1.5 X 6 MTS (50 MM) (P.N) (ROJO)",
    weightTn: 0.01421,
  },
  {
    code: "00012345",
    name: "MALLA OLIMPICA GALVANIZADA N 10 COCADA 2'' X 2' ALTO 2.35 X 20 MTS",
    weightTn: 0,
  },
  {
    code: "19010053",
    name: "TUBO CUAD. GALV. 2 X 2.0 X 6 MTS (50MM) (P.N) (NEGRO)",
    weightTn: 0.01881,
  },

  {
    code: "CAL009",
    name: "CALAMINA GALVANIZADA 0.22 X 800MM X 3600MM",
    unit: "Uni",
    weightTn: 0.00498,
  },
  {
    code: "20030002",
    name: "TUBO RECT. NEGRO 3 X 2 X 1.8 X 6 MTS (75 X 50) (P.N) (BLANCO)",
    weightTn: 0.02115,
  },
  {
    code: "20030152",
    name: "TUBO RECT. NEGRO 40 X 60 X 1.8 X 6 MTS (P.N) (BLANCO)",
    weightTn: 0.01648,
  },
  {
    code: "01050025",
    name: "SOLD. SUPERCITO E-7018 3/32 KG.",
    weightTn: 0.001,
  },
  {
    code: "01050020",
    name: "SOLD. PUNTO AZUL E-6011-1/8 KG.",
    weightTn: 0.001,
  },
  {
    code: "01030036",
    name: "DISCO DE CORTE 4.1/2 X (1.0MM) - DRAXOR",
    weightTn: 0.0005,
  },
  {
    code: "01030012",
    name: "DISCO DE CORTE 14 (NORTON)",
    weightTn: 0.0005,
  },
  {
    code: "1011011",
    name: 'DISCO DE CORTE NORTON 14" X 7/64 X 1 BNA 32',
    weightTn: 0.0005,
  },
  {
    code: "10110110",
    name: 'DISCO DE CORTE NORTON 4 1/2" X 3/64 X 7/8 BNA 12 NF',
    weightTn: 0.0005,
  },
  {
    code: "19020041",
    name: "TUBO RECT. GALV. 40 X 80 X 1.5 X 6 MTS (P.N) (ROJO)",
    weightTn: 0.01712,
  },
  {
    code: "19020046",
    name: "TUBO RECT. GALV. 40 X 80 X 2.0 X 6 MTS (P.I) (VERDE)",
    weightTn: 0.02203,
  },
  {
    code: "22000012",
    name: "PLANCHA GALV. (0.9) 1200 X 2400 (P.N)",
    weightTn: 0.02087,
  },
  {
    code: "13010016",
    name: "ANGULO 2.0MM X 38MM (1.1/2 IND) X 6 MTS (P.I)",
    weightTn: 0.0073,
  },

  {
    code: "20020097",
    name: "TUBO CUAD. NEGRO 2 X 2.0 X 6 MTS (50 X 50) (P.N) (NEGRO)",
    unit: "Uni",
    weightTn: 0.01825,
  },
  {
    code: "101101101",
    name: 'DISCO DE CORTE NORTON 7" X 1/16 X 7/8 BNA 12',
    weightTn: 0.0005,
  },
  {
    code: "0300117",
    name: "COBERTURA ALUZINC AZUL 0.30MM RAL-5002 CURVO MODELO TR4",
    weightTn: 0.00295,
  },
  {
    code: "1403005",
    name: "BASE ZINCROMATO VERDE - GALÓN (UN 1263 CLASE 3 C.F1 GRUPO EMB III)",
    weightTn: 0,
  },
  {
    code: "1340",
    name: "PLANCHA LAF A1008 1.00X1200X2400MM P.T.",
    weightTn: 0.022608,
  },
  {
    code: "10525",
    name: "PLANCHA LAC A709 GR50 16X3000X6000MM P.T.",
    weightTn: 2.261,
  },
  {
    code: "4937",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 50X150X2.0X6.0M P.T.",
    weightTn: 0.037086,
  },
  {
    code: "10820",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø2 1/2´´(ØE73.0)X2.5X6M P.T.",
    weightTn: 0.02608,
  },
  {
    code: "0300129",
    name: "COBERTURA ALUZINC AZUL 0.50MM RAL-5002",
    unit: "m",
    weightTn: 0.00491,
  },
  {
    code: "18010019",
    name: "TUBO CUAD. ELECT. 1 1/4 X 1.2 X 6 MTS (AZUL)",
    unit: "Uni",
    weightTn: 0.00697,
  },
  {
    code: "18010013",
    name: "TUBO CUAD. ELECT. 1 1/2 X 1.2 X 6 MTS (AZUL)",
    unit: "Uni",
    weightTn: 0.0084,
  },
  {
    code: "18030012",
    name: "TUBO RECT. ELECT. 2 X 1 X 1.2 X 6 MTS (AZUL)",
    unit: "Uni",
    weightTn: 0.0084,
  },
  {
    code: "5125",
    name: "PLANCHA LAC A709 GR50 25.0X1200X2400MM P.T.",
    weightTn: 0.56525,
  },
  {
    code: "8578",
    name: "BOBINA GALVANIZADA 1.70X1200MM",
    weightTn: 415.167,
  },
  {
    code: "4953",
    name: "TUBO CUADRADO GALV. 120 LAC A500 GRA 30X30X1.5X6M P.T.",
    weightTn: 0.008409,
  },
  {
    code: "5921",
    name: "TUBO CUADRADO GALV 120 A500 GRA 1 1/2´´X1 1/2´´X1.5X6M P.T.",
    weightTn: 0.01075,
  },
  {
    code: "SOL01614403",
    name: "SOL PUNTO AZUL 1/8 E6011 (25KG)",
    unit: "Kg",
    weightTn: 0.001,
  },
  {
    code: "SOL01615203",
    name: "SOL NAZCA PRO 1/8 E7018 (25KG)",
    unit: "Kg",
    weightTn: 0.001,
  },
  {
    code: "ACC01550301",
    name: "DISCO DE CORTE DAMASK 7 X 1.60MM (50U)",
    unit: "Uni",
    weightTn: 0.0001,
  },
  {
    code: "ACC01550501",
    name: "DISCO DE CORTE DAMASK 14 X 7/64 (25U)",
    unit: "Uni",
    weightTn: 0.00061,
  },
  {
    code: "DPB00544303",
    name: "THINNER ACRILICO MAESTRAZO ANYPSA X 1GL",
    unit: "Uni",
    weightTn: 0.002,
  },
  {
    code: "COT45512602",
    name: "COBERTURA ROJO TR4 0.45MM X 1.080M X 1.0 METRO",
    unit: "m",
    weightTn: 0.00431,
  },

  {
    code: "AS2460",
    name: "THINNER ACRILICO AUTOMOTRIZ REF. X 2.8LT - ANYPSA",
    weightTn: 0,
  },
  {
    code: "AS3998",
    name: "BASE AL ACEITE C/VARIOS X 1GL - ANYPSA",
    weightTn: 0,
  },
  {
    code: "12345",
    name: "COBERTURA ALUZINC ROJO 0.45MM RAL-3020 4MTR",
    weightTn: 0.00442,
  },

  {
    code: "CAC00512921",
    name: "AUTOPERFORANTE ZINCADO DAMASK #10 X 1 X ENVASE 500 UNIDADES",
    unit: "Caja",
    weightTn: 0.00198,
  },
  {
    code: "DPB00539803",
    name: "BASE ACEITE X20 ANYPSA GRIS X 1GL",
    unit: "Gal",
    weightTn: 0.00525,
  },
  {
    code: "TNG30103901",
    name: "TUBO RECTANGULAR LAC 3 X 2 X 3.0 X 6M",
    unit: "Uni",
    weightTn: 0.03358,
  },
  {
    code: "10696",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 50X150X2.0X6M P.T.",
    weightTn: 0.037106,
  },
  {
    code: "01020006",
    name: "BISAGRAS EJE 3/8 X 4 (02 ALAS)",
    unit: "Uni",
    weightTn: 0.00016,
  },
  {
    code: "01020007",
    name: "BISAGRAS EJE 3/8 X 4 (03 ALAS)",
    unit: "Uni",
    weightTn: 0.00016,
  },
  {
    code: "14000002",
    name: "ANGULO 1/8 X 2 X 6 MTS (P.N)",
    unit: "Uni",
    weightTn: 0.01473,
  },
  {
    code: "19010002",
    name: "TUBO CUAD. GALV. 1 X 2.0 X 6 MTS (25MM) (P.N) (NEGRO)",
    unit: "Uni",
    weightTn: 0.0091,
  },
  {
    code: "13050025",
    name: "PLATINA 1/8 X 2 X 6 MTS (P.I)",
    unit: "Uni",
    weightTn: 0.00741,
  },
  {
    code: "18000006",
    name: "PLATINA 1/8 X 2 X 6 MTS (P.N)",
    unit: "Uni",
    weightTn: 0.00741,
  },
  {
    code: "20010324",
    name: "TUBO RED. LAC. 3/4 X 2.0 X 6.0 MTS (26.7MM) (P.I) (VERDE)",
    unit: "Uni",
    weightTn: 0.00732,
  },
  {
    code: "20020090",
    name: "TUBO CUAD. NEGRO 2 X 1.5 X 6 MTS (50 X 50) (P.I) (AMARILLO)",
    unit: "Uni",
    weightTn: 0.0138,
  },
  {
    code: "20030097",
    name: "TUBO RECT. NEGRO 2 X 1 X 3.0 X 6 MTS (50 X 25) (P.I) (NARANJA)",
    unit: "Uni",
    weightTn: 0.0198,
  },
  {
    code: "20010165",
    name: "TUBO RED. LAC. 2 X 3.0 X 6.0 MTS (60MM) (P.N) (AMARILLO)",
    unit: "Uni",
    weightTn: 0.02544,
  },
  {
    code: "2345",
    name: "PLANCHA NAVAL A131 GR A 12.7 X1800X6000MM",
    weightTn: 1.076696,
  },
  {
    code: "2347",
    name: "PLANCHA NAVAL A131 GR A 9.525 X1800X6000MM",
    weightTn: 0.807525,
  },
  {
    code: "2788",
    name: "VIGA H A36 W-4´´ X 13LBS/PIE X 20´ P.T.",
    weightTn: 0.1178,
  },
  {
    code: "8760",
    name: "PLANCHA GALVANIZADA 2.0X1200X2400MM P.T.",
    weightTn: 0.045216,
  },
  {
    code: "10715",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 25X25X2.0X6M P.T.",
    weightTn: 0.008833,
  },
  {
    code: "10786",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1´´(ØE33.4)X2.0X6M P.T.",
    weightTn: 0.009292,
  },
  {
    code: "10832",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø4´´(ØE114.3)X2.0X6M P.T.",
    weightTn: 0.033234,
  },
  {
    code: "9475",
    name: "BOBINA LAC 1.40X1199MM",
    weightTn: 488.55,
  },
  {
    code: "10201",
    name: "BOBINA LAC 2.35X1200MM",
    weightTn: 502.28,
  },
  {
    code: "20020011",
    name: "TUBO CUAD. NEGRO 1 X 2.0 X 6 MTS (25 X 25) (P.N) (NEGRO)",
    weightTn: 0.00883,
  },
  {
    code: "20030116",
    name: "TUBO RECT. NEGRO 3 X 2 X 2.0 X 6 MTS (75 X 50) (P.N) (NEGRO)",
    weightTn: 0.02297,
  },
  {
    code: "20020103",
    name: "TUBO CUAD. NEGRO 2 X 3.0 X 6 MTS (50 X 50) (P.N) (AMARILLO)",
    weightTn: 0.02693,
  },
  {
    code: "19020020",
    name: "TUBO RECT. GALV. 2 X 1 X 2.0 X 6 MTS (50 X 25) (P.N.) (NEGRO)",
    weightTn: 0.01395,
  },
  {
    code: "19020019",
    name: "TUBO RECT. GALV. 2 X 1 X 2.0 X 6 MTS (50 X 25) (P.I.) (VERDE)",
    weightTn: 0.01355,
  },
  {
    code: "10204",
    name: "BOBINA LAC 2.85X1200MM",
    weightTn: 476.56,
  },
  {
    code: "CAL007",
    name: "CALAMINA RAL 3002 0.22 X 800 MM X 3600 MM",
    weightTn: 0.00485,
  },
  {
    code: "6747",
    name: "TUBO ACERO LAC A500 GRA Ø2 1/2´´X2.0X6M P.T.",
    weightTn: 0.021009,
  },
  {
    code: "43002134",
    name: "RT. 75 X 50 X 2.00 X 6.00 LAC",
    weightTn: 0.023,
  },
  {
    code: "43000672",
    name: "RT. 80 X 40 X 1.80 X 6.00 LAC",
    weightTn: 0.01932,
  },
  {
    code: "43000736",
    name: "CD 1 X 2.00 X 6.00 LAC",
    weightTn: 0.00834,
  },
  {
    code: "43000740",
    name: "CD. 2 X 1.80 X 6.00 LAC",
    weightTn: 0.0162,
  },

  {
    code: "9255",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 100X3.0X6.0M P.T.",
    weightTn: 0.055205,
  },
  {
    code: "43000699",
    name: "RT 80 X 40 X 1.50 X 6.00 GAL",
    unit: "Uni",
    weightTn: 0.0162,
  },
  {
    code: "43003530",
    name: "CD 75 X 1.80 X 6.00 GAL",
    unit: "Uni",
    weightTn: 0.02518,
  },
  {
    code: "43000701",
    name: "RT 80 X 40 X 2.00 X 6.00 GAL",
    unit: "Uni",
    weightTn: 0.02166,
  },
  {
    code: "19020032",
    name: "TUBO RECT. GALV. 40 X 60 X 1.5 X 6 MTS (P.N) (ROJO)",
    unit: "Uni",
    weightTn: 0.01421,
  },
  {
    code: "20030116",
    name: "TUBO RECT. NEGRO 3 X 2 X 2.0 X 6 MTS (75 X 50) (P.N) (NEGRO)",
    weightTn: 0.02297,
  },
  {
    code: "20030086",
    name: "TUBO RECT. NEGRO 2 X 1 X 1.5 X 6 MTS (50 X 25) (P.N) (ROJO)",
    weightTn: 0.0103,
  },
  {
    code: "19020028",
    name: "TUBO RECT. GALV. 3 X 2 X 2.0 X 6 MTS (75 X 50) (P.I) (VERDE)",
    weightTn: 0.02297,
  },
  {
    code: "08010010",
    name: "TORNILLO AUTOPERFORANTE 3/4 X 12 (CIENTO)",
    weightTn: 0.0005,
  },
  {
    code: "10743",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 50X50X1.8X6M P.T.",
    weightTn: 0.016485,
  },
  {
    code: "11587",
    name: "EJE SAE 1045 Ø50MM X 3.18M",
    weightTn: 0.049,
  },
  {
    code: "11586",
    name: "EJE SAE 1045 Ø50MM X 3.4M",
    weightTn: 0.052,
  },
  {
    code: "11585",
    name: "EJE SAE 1045 Ø50MM X 4.23M",
    weightTn: 0.065,
  },
  {
    code: "11584",
    name: "EJE SAE 1045 Ø50MM X 4.32M",
    weightTn: 0.066,
  },
  {
    code: "11583",
    name: "EJE SAE 1045 Ø50MM X 4.64M",
    weightTn: 0.071,
  },
  {
    code: "11582",
    name: "EJE SAE 1045 Ø50MM X 4.65M",
    weightTn: 0.071,
  },
  {
    code: "11581",
    name: "EJE SAE 1045 Ø50MM X 4.85M",
    weightTn: 0.074,
  },
  {
    code: "11580",
    name: "EJE SAE 1045 Ø50MM X 4.9M",
    weightTn: 0.075,
  },
  {
    code: "11579",
    name: "EJE SAE 1045 Ø50MM X 5.0M",
    weightTn: 0.077,
  },
  {
    code: "11578",
    name: "EJE SAE 1045 Ø50MM X 5.15M",
    weightTn: 0.079333,
  },
  {
    code: "11558",
    name: 'PLATINA A36 5.0MM X 1" X 6M.',
    weightTn: 0.00598,
  },
  {
    code: "2767",
    name: "PLATINA A36 6.0MM X 1´´ X 6M",
    weightTn: 0.007194,
  },
  {
    code: "4262",
    name: "PLANCHA LAC A709 GR50 12.0X2400X12000MM",
    weightTn: 2.712944,
  },
  {
    code: "6375",
    name: "PLANCHA ZINCADA ONDULADA. 0.22X800X3600 MM P.T.",
    weightTn: 0.0056,
  },
  {
    code: "11603",
    name: "COBERTURA ALUZINC NATURAL JJTR4 0.40X40MMX1.02MX4M",
    weightTn: 0.001,
  },
  {
    code: "5502",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/2´´X1.8X6.0M P.T.",
    weightTn: 0.012385,
  },
  {
    code: "10745",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 50X50X2.0X6M P.T.",
    weightTn: 0.018258,
  },
  {
    code: "5529",
    name: "TUBO CUADRADO GALVANIZADO 120 A500 GRA 50X50X2.5X6M P.T.",
    weightTn: 0.023286,
  },
  {
    code: "19010059",
    name: "TUBO CUADRADO GALVANIZADO 75X75X2.0X6M P.N. NEGRO",
    unit: "Uni",
    weightTn: 0.02851,
  },
  {
    code: "03000092",
    name: "COBERTURA ALUZINC ROJO 0.45MM RAL-3020 MODELO CR5 X 4.50M Largo 4.50 mt",
    weightTn: 0.01989,
  },
  {
    code: "00001",
    name: "CABO DE MADERA PARA MARTILLO 16 OZ HERRAMIENTAS MANUALES STANLEY",
    weightTn: 0,
  },
  {
    code: "00002",
    name: "DISCO DE SIERRA STANLEY 7-1/4 X 40D",
    weightTn: 0,
  },

  {
    code: "20020100",
    name: "TUBO CUAD. NEGRO 2 X 2.5 X 6 MTS (50 X 50) (P.N) (CELESTE)",
    weightTn: 0.02263,
  },
  {
    code: "20030194",
    name: "TUBO RECT. NEGRO 6 X 2 X 2.5 X 6 MTS (150 X 50) (P.N) (CELESTE)",
    weightTn: 0.04617,
  },
  {
    code: "00003",
    name: "DISCO DE CORTE BRIKER 7 X 1/16 X 7/8",
    weightTn: 0,
  },
  {
    code: "00004",
    name: "DISCO DE CORTE BRIKER 14 X 7/64 X 1",
    weightTn: 0,
  },
  {
    code: "00005",
    name: "DISCO DE CORTE BRIKER 4 1/2 X 3/64 X 7/8",
    weightTn: 0,
  },
  {
    code: "00006",
    name: "DISCO FLAP BRIKER 4 1/2 X 7/8 G040 A",
    weightTn: 0,
  },
  {
    code: "20030134",
    name: "TUBO RECT. NEGRO 4 X 2 X 3.0 X 6 MTS (100 X 50) (P.N) (AMARILLO)",
    weightTn: 0.04107,
  },
  {
    code: "20030173",
    name: "TUBO RECT. NEGRO 40 X 80 X 2.5 X 6 MTS (P.N) (CELESTE)",
    weightTn: 0.02734,
  },
  {
    code: "20030092",
    name: "TUBO RECT. NEGRO 2 X 1 X 2.0 X 6 MTS (50 X 25) (P.N) (NEGRO)",
    weightTn: 0.01354,
  },
  {
    code: "18010040",
    name: "TUBO CUAD. ELECT. 3/4 X 1.5 X 6 MTS (ROJO)",
    weightTn: 0.00505,
  },

  {
    code: "10759",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 100X100X3.0X6M P.T.",
    weightTn: 0.055216,
  },
  {
    code: "08010002",
    name: "TORNILLO AUTOPERFORANTE 1 X 12 (CIENTO)",
    weightTn: 0.0005,
  },
  {
    code: "1066",
    name: "PLANCHA LAC A36 9.0X1200X2400MM P.T.",
    weightTn: 0.203481,
  },
  {
    code: "18010036",
    name: "TUBO CUAD. ELECT. 3/4 X 0.8 X 6 MTS (ROSADO)",
    unit: "Uni",
    weightTn: 0.00278,
  },
  {
    code: "03000092",
    name: "COBERTURA ALUZINC ROJO 0.45MM RAL-3020",
    unit: "mt",
    weightTn: 0.00442,
  },
  {
    code: "5927",
    name: "TUBO RECTANGULAR GALV 120 LAC A500 GRA 25X50X2.0X6M P.T.",
    weightTn: 0.013952,
  },
  {
    code: "10825",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø3´´(ØE88.9)X2.0X6M P.T.",
    weightTn: 0.025717,
  },
  {
    code: "4003",
    name: "TUBO C/C A53/API5L GRB Ø6´´X4X6M",
    weightTn: 0.097267,
  },
  {
    code: "11605",
    name: "PLANCHA ANTIABRASIVA NM450 1/4´´X8´X12´ P.T.",
    weightTn: 0.4505,
  },
  {
    code: "4930",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 30X1.5X6.0M P.T.",
    weightTn: 0.008145,
  },
  {
    code: "6684",
    name: "EJE SAE 1018 CALIBRADO 3/4´´(19.05)X 6.00",
    weightTn: 0.013425,
  },
  {
    code: "4192",
    name: "EJE SAE 1018 CALIBRADO 2´´ X 6.00",
    weightTn: 0.095375,
  },
  {
    code: "2593",
    name: "EJE SAE 1045 CALIBRADO 1 1/4´´ X 6.0",
    weightTn: 0.03729,
  },
  {
    code: "2594",
    name: "EJE SAE 1045 CALIBRADO 1 1/2´´ X 6.0",
    weightTn: 0.053695,
  },
  {
    code: "2771",
    name: "ANGULO A36 3/4´´ X 3/4´´ X 2.5MM X 6M",
    weightTn: 0.004237,
  },
  {
    code: "0645",
    name: "ANGULO A36 4´´ X 4´´ X 1/2´´X6M",
    weightTn: 0.11467,
  },
  {
    code: "3888",
    name: "PLATINA A36 3/8´´ X 5´´ X 6M",
    weightTn: 0.055556,
  },
  {
    code: "1050020",
    name: "SOLD. PUNTO AZUL E-6011-1/8 KG.",
    weightTn: 0.001,
  },
  {
    code: "8984",
    name: "RIEL 30KG(60LB) X 6M Q55",
    weightTn: 0.180599,
  },
  {
    code: "7702",
    name: "VIGA H A572 GR50/A992 W-10´´X 22LBS/PIE X 20´ P.T.",
    weightTn: 0.199,
  },
  {
    code: "2159",
    name: "BARRA ACERO CORRUGADO ASTM A615/A706 GR60 6MM P.T.",
    weightTn: 0.001938,
  },
  {
    code: "6352",
    name: "BARRA DE CONSTRUCCION ASTM A615/A706 GR60 8MM X 9M",
    weightTn: 0.003448,
  },
  {
    code: "1291",
    name: "ALAMBRE NEGRO RECOCIDO B #16 F-100",
    weightTn: 0.099766,
  },
  {
    code: "11564",
    name: "PLANCHA LAC A709 GR50 75X1500X3000MM P.T.",
    weightTn: 2.649333,
  },
  {
    code: "7443",
    name: "PLANCHA ANTIABRASIVA NM500 3/8´´X4´X8´ P.T.",
    weightTn: 0.2224,
  },
  {
    code: "7445",
    name: "PLANCHA ANTIABRASIVA NM500 5/8´´X4´X8´ P.T.",
    weightTn: 0.3706,
  },
  {
    code: "5037",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 100X2.0X6.0M P.T.",
    weightTn: 0.037106,
  },
  {
    code: "10765",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1/2´´(ØE 21.3)X1.5X6M P.T.",
    weightTn: 0.004395,
  },
  {
    code: "10771",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø3/4´´(ØE26.7)X1.2X6M P.T.",
    weightTn: 0.004528,
  },
  {
    code: "10808",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø2´´(ØE60.3)X1.5X6M P.T.",
    weightTn: 0.013051,
  },
  {
    code: "10812",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø2´´(ØE60.3)X2.0X6M P.T.",
    weightTn: 0.017253,
  },
  {
    code: "10818",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø2 1/2´´(ØE73.0)X2.0X6M P.T.",
    weightTn: 0.021012,
  },
  {
    code: "01050020",
    name: "SOLD. PUNTO AZUL E-6011-1/8 KG.",
    weightTn: 0.001,
  },
  {
    code: "01050021",
    name: "SOLD. PUNTO AZUL E-6011-3/32 KG.",
    weightTn: 0.001,
  },
  {
    code: "09010011",
    name: "CODO SOLD. SCH-40 - 90°-3/4",
    weightTn: 0.00008,
  },
  {
    code: "PLAR001",
    name: "PANEL TERMOACUSTICO K5 ASA UPVC ROJO 1.5MM X 1075MM X 3600MM",
    weightTn: 0.0114,
  },
  {
    code: "01050020",
    name: "SOLD. PUNTO AZUL E-6011-1/8 KG.",
    weightTn: 0.001,
  },
  {
    code: "01050021",
    name: "SOLD. PUNTO AZUL E-6011-3/32 KG.",
    weightTn: 0.001,
  },
  {
    code: "15070044",
    name: "PLANCHA LAF. (0.85) 1220 X 2400 (P.I)",
    weightTn: 0.0195,
  },
  {
    code: "20030119",
    name: "TUBO RECT. NEGRO 3 X 2 X 2.5 X 6 MTS (75 X 50) (P.N) (CELESTE)",
    weightTn: 0.0295,
  },
  {
    code: "01050025",
    name: "SOLD. SUPERCITO E-7018 3/32 KG.",
    weightTn: 0.001,
  },
  {
    code: "01050009",
    name: "SOLD. CELLOCORD-AP E-6011-1/8 KG.",
    weightTn: 0.001,
  },
  {
    code: "08010002",
    name: "TORNILLO AUTOPERFORANTE 1 X 12 (CIENTO)",
    weightTn: 0.0005,
  },
  {
    code: "08010004",
    name: "TORNILLO AUTOPERFORANTE 1.1/2 X 12 (CIENTO)",
    weightTn: 0.0005,
  },
  {
    code: "08010008",
    name: "TORNILLO AUTOPERFORANTE 3 X 12 (CIENTO)",
    weightTn: 0.0005,
  },
  {
    code: "08010007",
    name: "TORNILLO AUTOPERFORANTE 2 X 12 (CIENTO)",
    weightTn: 0.0005,
  },
  {
    code: "08010010",
    name: "TORNILLO AUTOPERFORANTE 3/4 X 12 (CIENTO)",
    weightTn: 0.0005,
  },
  {
    code: "01030036",
    name: "DISCO DE CORTE 4.1/2 X (1.0MM) - DRAXOR",
    weightTn: 0.0005,
  },
  {
    code: "01030037",
    name: "DISCO DE CORTE 7 (1.6) (DRAXOR)",
    weightTn: 0.0005,
  },
  {
    code: "01030053",
    name: "DISCO DE CORTE 14 - DRAXOR",
    weightTn: 0.0005,
  },
  {
    code: "01030055",
    name: "DISCO FLAP DRAXOR 4.1/2 X 7/8-GRANO 40",
    weightTn: 0.0005,
  },
  {
    code: "01030054",
    name: "DISCO FLAP DRAXOR 4.1/2 X 7/8-GRANO 60",
    weightTn: 0.0005,
  },
  {
    code: "01030056",
    name: "DISCO FLAP DRAXOR 4.1/2 X 7/8-GRANO 80",
    weightTn: 0.0005,
  },
  {
    code: "09010023",
    name: "CODO SOLD. SCH-40 - 45°-3/4",
    weightTn: 0,
  },
  {
    code: "09010022",
    name: "CODO SOLD. SCH-40 - 45°-1/2",
    weightTn: 0.00014,
  },
  {
    code: "09010004",
    name: "CODO SOLD. SCH-40 - 45°-2",
    weightTn: 0.00023,
  },
  {
    code: "09010001",
    name: "CODO SOLD. SCH-40 - 45°-1.1/2",
    weightTn: 0.00013,
  },
  {
    code: "09010002",
    name: "CODO SOLD. SCH-40 - 45°-1.1/4",
    weightTn: 0.00012,
  },
  {
    code: "09010003",
    name: "CODO SOLD. SCH-40 - 45°-1",
    weightTn: 0.00007,
  },
  {
    code: "09010015",
    name: "CODO SOLD. SCH-40 - 90°-6",
    weightTn: 0.0107,
  },
  {
    code: "09010013",
    name: "CODO SOLD. SCH-40 - 90°-4",
    weightTn: 0.00385,
  },
  {
    code: "09010012",
    name: "CODO SOLD. SCH-40 - 90°-3",
    weightTn: 0.002,
  },
  {
    code: "09010010",
    name: "CODO SOLD. SCH-40 - 90°-2",
    weightTn: 0.00045,
  },
  {
    code: "09010005",
    name: "CODO SOLD. SCH-40 - 90°-1.1/2",
    weightTn: 0.00026,
  },
  {
    code: "09010006",
    name: "CODO SOLD. SCH-40 - 90°-1.1/4",
    weightTn: 0.00024,
  },
  {
    code: "09010008",
    name: "CODO SOLD. SCH-40 - 90°-1",
    weightTn: 0.00013,
  },
  {
    code: "09010011",
    name: "CODO SOLD. SCH-40 - 90°-3/4",
    weightTn: 0.00008,
  },
  {
    code: "09010007",
    name: "CODO SOLD. SCH-40 - 90°-1/2",
    weightTn: 0.00006,
  },
  {
    code: "20030134",
    name: "TUBO RECT. NEGRO 4 X 2 X 3.0 X 6 MTS (100 X 50) (P.N) (AMARILLO)",
    weightTn: 0.04107,
  },
  {
    code: "20030173",
    name: "TUBO RECT. NEGRO 40 X 80 X 2.5 X 6 MTS (P.N) (CELESTE)",
    weightTn: 0.02734,
  },
  {
    code: "20030092",
    name: "TUBO RECT. NEGRO 2 X 1 X 2.0 X 6 MTS (50 X 25) (P.N) (NEGRO)",
    weightTn: 0.01354,
  },

  {
    code: "0300123",
    name: "COBERTURA ALUZINC AZUL 0.40MM RAL-5002 MODELO TR4 6MTS LARGO",
    unit: "mt",
    weightTn: 0.00393,
  },
  {
    code: "0300123",
    name: "COBERTURA ALUZINC AZUL 0.40 MM RAL 5002 MODELO CURVO, LARGO 3.60 M",
    weightTn: 0.00393,
    unit: "mt",
  },
  {
    code: "0300120",
    name: "COBERTURA ALUZINC AZUL 0.35 MM RAL 5002 MODELO CURVO, LARGO 3.60 M",
    weightTn: 0.00344,
    unit: "mt",
  },
  {
    code: "19010068",
    name: "TUBO CUAD. GALV. 4 X 2.0 X 6 MTS (100MM) (P.N) (NEGRO)",
    weightTn: 0.03822,
  },
  {
    code: "19020044",
    name: "TUBO RECT GALV. 40 X 80 X 1.8 X 6 MTS (P.N) (BLANCO)",
    weightTn: 0.02046,
  },
  {
    code: "19020044",
    name: "TUBO RECT. GALV. 40 X 80 X 1.8 X 6 MTS (P.N) (BLANCO)",
    weightTn: 0.02046,
  },
  {
    code: "19010022",
    name: "TUBO CUAD. GALV. 1 X 1.8 X 6 MTS (25MM) (P.I) (ROSADO)",
    weightTn: 0.008,
  },
  {
    code: "803014357",
    name: "TUBO RECTANGULAR LAC A500 100 X 50 X 4.0 MM X 6 MTS (2 X 4)",
    weightTn: 0.05351,
  },
  {
    code: "11111234",
    name: "SINCROMATO",
    weightTn: 0,
  },
  {
    code: "CAN090240",
    name: "CANALETA GALVANIZADA 0.90 MM X 2.40 M",
    weightTn: 0,
  },
  {
    code: "15020005",
    name: "PLANCHA ESTRIADA (1.5) 1200 X 2400 (P.I)",
    weightTn: 0.03472,
  },
  {
    code: "4211",
    name: "CANALETA SEGÚN DISEÑO GALVANIZADA 0.90 MM X 3000 MM",
    weightTn: 0.01295,
  },
  {
    code: "4211112",
    name: "Olimpica  en calibre 12",
    weightTn: 0.076,
  },
  {
    code: "20020097",
    name: "TUBO CUADRADO NEGRO 2 X 2 X 2.0 MM X 6 MTS (50 X 50) (P.N) (NEGRO)",
    weightTn: 0.01825,
  },
  {
    code: "20030116",
    name: "TUBO RECT. NEGRO 3 X 2 X 2.0 X 6 MTS (75 X 50) (P.N) (NEGRO)",
    weightTn: 0.02297,
  },
  {
    code: "03000052",
    name: "COBERTURA ALUZINC ROJO 0.30 MM RAL-3020",
    unit: "mt",
    weightTn: 0.00295,
  },
  {
    code: "03000082",
    name: "COBERTURA ALUZINC ROJO 0.40 MM RAL-3020",
    unit: "mt",
    weightTn: 0.00393,
  },
  {
    code: "4938",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 50X150X3.0X6.0M P.",
    weightTn: 0.0551,
  },
  {
    code: "19020035",
    name: "TUBO RECT. GALV. 40 X 60 X 1.8 X 6 MTS (P.N) (BLANCO)",
    weightTn: 0.01698,
  },
  {
    code: "19010032",
    name: "TUBO CUAD. GALV. 1.1/2 X 1.8 X 6 MTS (38MM) (P.N) (BLANCO)",
    weightTn: 0.0128,
  },
  {
    code: "25000000",
    name: "PLANCHA ESTRIADA (2.0) 1200 X 2400 (P.N)",
    weightTn: 0.04689,
  },
  {
    code: "15040007",
    name: "PLANCHA GALV. (0.5) 1200 X 2400 (P.I)",
    weightTn: 0.01182,
  },

  {
    code: "09010026",
    name: "TAPON CAP. SOLDABLE 6",
    weightTn: 0,
  },
  {
    code: "09010025",
    name: "TAPON CAP. SOLDABLE 4",
    weightTn: 0,
  },
  {
    code: "09010024",
    name: "TAPON CAP. SOLDABLE 3",
    weightTn: 0,
  },
  {
    code: "09010020",
    name: "TAPON CAP. SOLDABLE 3/4",
    weightTn: 0.00004,
  },
  {
    code: "09010019",
    name: "TAPON CAP. SOLDABLE 2",
    weightTn: 0.00022,
  },
  {
    code: "09010016",
    name: "TAPON CAP. SOLDABLE 1.1/2",
    weightTn: 0.00014,
  },
  {
    code: "09010017",
    name: "TAPON CAP. SOLDABLE 1.1/4",
    weightTn: 0.00011,
  },
  {
    code: "03000082",
    name: "COBERTURA ALUZINC ROJO 0.40MM RAL - 3020 TR4 LARGO 6.00 MT",
    weightTn: 0.02358,
  },

  {
    code: "09010018",
    name: "TAPON CAP. SOLDABLE 1",
    weightTn: 0.00011,
  },
  {
    code: "PLAR006",
    name: "PANEL TERMOACUSTICO K5 UPVC AZUL 1.5MM X 1075MM X 3600MM",
    weightTn: 0.0114,
  },
  {
    code: "02010022",
    name: "CARTERA DESCANSO LADO DERECHO",
    weightTn: 0.0007,
  },
  {
    code: "02010045",
    name: "TAMBOR 1.2 MM + GANCHO",
    weightTn: 0.0008,
  },
  {
    code: "20010027",
    name: "TUBO RED. LAC. 1 X 3.0 X 6.0 MTS (33MM) (P.N) (AMARILLO)",
    weightTn: 0.01363,
  },
  {
    code: "02010013",
    name: "BALLETAS EXTRA (0.6) [10 CM] X 6 MTS",
    weightTn: 0.00562,
  },
  {
    code: "14000001",
    name: "ANGULO 1.1/2 X 1/8 (NORMAL) X 6 MTS (P.N)",
    weightTn: 0.01049,
  },
  {
    code: "19010020",
    name: "TUBO CUAD. GALV. 1 X 1.5 X 6 MTS (25MM) (P.N) (ROJO)",
    weightTn: 0.00694,
  },
  {
    code: "20020020",
    name: "TUBO CUAD. NEGRO 1.1/2 X 1.5 X 6 MTS (38 X 38) (P.N) (ROJO)",
    weightTn: 0.01098,
  },
  {
    code: "24000010",
    name: "PLANCHA LAF. (1.0) 1200 X 2400 (1/24) (P.N)",
    weightTn: 0.02261,
  },
  {
    code: "19010011",
    name: "TUBO CUAD. GALV. 1.1/4 X 1.5 X 6 MTS (30MM) (P.N) (ROJO)",
    weightTn: 0.00839,
  },
  {
    code: "01050009",
    name: "SOLD. CELLOCORD-AP E-6011-1/8 KG",
    weightTn: 0.001,
  },
  {
    code: "PLAR005",
    name: "PANEL TERMOACUSTICO K5 ASA UPVC AZUL 1.5MM X 1075MM X 6000MM",
    weightTn: 0.01818,
  },
  {
    code: "PLAR002",
    name: "PANEL TERMOACUSTICO K5 ASA UPVC ROJO 1.5MM X 1075MM X 6000MM",
    weightTn: 0.0185,
  },
  {
    code: "09010013",
    name: "CODO SOLD. SCH-40 - 90°-4",
    weightTn: 0.00385,
  },
  {
    code: "09010005",
    name: "CODO SOLD. SCH-40 - 90°-1.1/2",
    weightTn: 0.00026,
  },
  {
    code: "09010006",
    name: "CODO SOLD. SCH-40 - 90°-1.1/4",
    weightTn: 0.00024,
  },
  {
    code: "09010010",
    name: "CODO SOLD. SCH-40 - 90°-2",
    weightTn: 0.00045,
  },
  {
    code: "09010007",
    name: "CODO SOLD. SCH-40 - 90°-1/2",
    weightTn: 0.00006,
  },
  {
    code: "09010025",
    name: "TAPON CAP. SOLDABLE 4",
    weightTn: 0,
  },
  {
    code: "09010026",
    name: "TAPON CAP. SOLDABLE 6",
    weightTn: 0,
  },
  {
    code: "09010012",
    name: "CODO SOLD. SCH-40 - 90°-3",
    weightTn: 0.002,
  },
  {
    code: "10828",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø3´´(ØE88.9)X2.5X6M P.T.",
    weightTn: 0.031727,
  },
  {
    code: "10698",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 50X150X2.5X6M P.T.",
    weightTn: 0.0461,
  },

  {
    code: "ACA341",
    name: 'TUBO NEGRO CUA (8") 200X200X6.0MMX6.0M A500-B',
    weightTn: 0.22,
  },
  {
    code: "ACA551",
    name: "TUBO NEGRO REC. (4X8) 100X200X4.5MMX6.0M GR-B",
    weightTn: 0.12503,
  },
  {
    code: "01030020",
    name: 'DISCO DE DESBASTE 7" DEWALT',
    weightTn: 0.0005,
  },
  {
    code: "08010008",
    name: "TORNILLO AUTOPERFORANTE 3 X 12",
    weightTn: 0.0005,
  },
  {
    code: "11571",
    name: "EJE SAE 1020 Ø32MM X 4.04M",
    weightTn: 0.026,
  },
  {
    code: "11570",
    name: "EJE SAE 1020 Ø32MM X 4.05M",
    weightTn: 0.026,
  },
  {
    code: "11569",
    name: "EJE SAE 1020 Ø32MM X 4.45M",
    weightTn: 0.028,
  },
  {
    code: "11568",
    name: "EJE SAE 1020 Ø32MM X 4.65M",
    weightTn: 0.029,
  },
  {
    code: "11567",
    name: "EJE SAE 1020 Ø32MM X 5.1M",
    weightTn: 0.032,
  },
  {
    code: "11573",
    name: "EJE SAE 1045 CALIBRADO 3 1/2´´ X 5.00 M",
    weightTn: 0.179,
  },
  {
    code: "11574",
    name: "EJE SAE 1045 CALIBRADO 3 1/2´´ X 5.15 M",
    weightTn: 0.184,
  },
  {
    code: "11572",
    name: "EJE SAE 1045 CALIBRADO 3 1/2´´ X 5.25 M",
    weightTn: 0.188,
  },
  {
    code: "5768",
    name: "BARRA ACERO REDONDA LISA A36 Ø3 1/2´´X6M",
    weightTn: 0.292357,
  },
  {
    code: "3044",
    name: "BARRA CUADRADA LISA A36 9MMX6M",
    weightTn: 0.003817,
  },
  {
    code: "3383",
    name: "PLATINA A36 6MM X 4´´ X 6M",
    weightTn: 0.028667,
  },
  {
    code: "2896",
    name: "VIGA H A36 W-6´´ X 12LBS/PIE X 20´ P.T.",
    weightTn: 0.109,
  },
  {
    code: "11270",
    name: "VIGA H A36 W-8´´ X 35LBS/PIE X 20´ P.T.",
    weightTn: 0.317,
  },
  {
    code: "6354",
    name: "BARRA DE CONSTRUCCION ASTM A615/A706 GR60 12MM X 9M",
    weightTn: 0.007692,
  },
  {
    code: "6353",
    name: "BARRA DE CONSTRUCCION ASTM A615/A706 GR60 3/8 X 9M",
    weightTn: 0.004808,
  },
  {
    code: "2775",
    name: "ANGULO A36 2´´ X 2´´ X 4.5MM X 6M",
    weightTn: 0.020833,
  },
  {
    code: "13010020",
    name: "ANGULO 3/16 X 2 X 6 MTS (P.I)",
    weightTn: 0.02151,
  },
  {
    code: "14000004",
    name: "ANGULO 3/16 X 2 X 6 MTS (P.N)",
    weightTn: 0.02151,
  },
  {
    code: "19030145",
    name: "TUBO RED. GALV. 2 X 2.0 X 6 MTS (60MM) (P.N)",
    weightTn: 0.01759,
  },
  {
    code: "03000062",
    name: "COBERTURA ALUZINC ROJO 0.35MM RAL-3020 MODELO TR4 LARGO 6M",
    weightTn: 0.02064,
  },
  {
    code: "6355",
    name: "BARRA DE CONSTRUCCION ASTM A615/A706 GR60 1/2 X 9M",
    weightTn: 0.008621,
  },
  {
    code: "43002602",
    name: "RT ESTR 75 X 50 X 1.80 X 6.00 GAL",
    unit: "Uni",
    weightTn: 0.02088,
  },
  {
    code: "43000722",
    name: "RT 2 X 1 X 1.50 X 6.00 GAL",
    unit: "Uni",
    weightTn: 0.01014,
  },
  {
    code: "43000812",
    name: "RT 2 X 1 X 1.80 X 6.00 GAL",
    unit: "Uni",
    weightTn: 0.01242,
  },
  {
    code: "43000775",
    name: "CD 2 X 1.50 X 6.00 GAL",
    unit: "Uni",
    weightTn: 0.01362,
  },
  {
    code: "43002590",
    name: "CD 2 X 1.80 X 6.00 GAL",
    unit: "Uni",
    weightTn: 0.0162,
  },
  {
    code: "5539",
    name: "TUBO RECTANGULAR GALVANIZADO 120 A500 GRA 50X100X4.5X6M",
    unit: "Uni",
    weightTn: 0.06244,
  },
    {
    "code": "1036",
    "name": "PLANCHA LAC A36 8X1200X2400MM P.T.",
    "weightTn": 0.180852
  },
  {
    "code": "11611",
    "name": "PLANCHA LAC A36 12X3000X6000MM P.T.",
    "weightTn": 1.696
  },
  {
    "code": "10476",
    "name": "PLANCHA GALV ESTRIADA 2.0 X 1200 X 2400 MM",
    "weightTn": 0.049738
  },
  {
    "code": "10478",
    "name": "PLANCHA GALV ESTRIADA 2.9 X 1200 X 2400 MM",
    "weightTn": 0.071369
  },
  {
    "code": "0302",
    "name": "PLANCHA LAC A36 16X1500X6000MM P.T.",
    "weightTn": 1.1305
  },
  {
    "code": "11627",
    "name": "PLANCHA LAC A36 16.0X3000X6000MM P.T.",
    "weightTn": 2.261
  },
  {
    "code": "5341",
    "name": "PLANCHA LAC A709 GR50 12X1200X2400MM P.T.",
    "weightTn": 0.27125
  },
  {
    "code": "7288",
    "name": "PLANCHA LAC A709 GR50 16X1500X6000MM P.T.",
    "weightTn": 1.131
  },
  {
    "code": "7442",
    "name": "PLANCHA ANTIABRASIVA NM500 1/4´´X4´X8´ P.T.",
    "weightTn": 0.149
  },
  {
    "code": "9170",
    "name": "BOBINA LAC 1.20X1199MM",
    "weightTn": 54.02
  },
  {
    "code": "8510",
    "name": "BOBINA GALVANIZADA 0.60X1200MM",
    "weightTn": 41.136
  },
  {
    "code": "8528",
    "name": "BOBINA GALVANIZADA 0.85X1200MM",
    "weightTn": 122.676
  },
  {
    "code": "8558",
    "name": "BOBINA GALVANIZADA 1.45X1200MM",
    "weightTn": 92.076
  },
  {
    "code": "11382",
    "name": "BOBINA GALVANIZADA 2.40X1200MM",
    "weightTn": 22.086
  },
  {
    "code": "8847",
    "name": "BOBINA GALVANIZADA ROJO 3020 0.17X900MM",
    "weightTn": 239.425
  },
  {
    "code": "11628",
    "name": "COBERTURA ALUZINC BLANCO RAL9003 JJTR4 0.45X40X1.02MX4.7M P.T.",
    "weightTn": 0.020257
  },
  {
    "code": "11629",
    "name": "COBERTURA ALUZINC BLANCO RAL9003 JJTR4 0.45X40X1.02MX5.8M P.T.",
    "weightTn": 0.025
  },
  {
    "code": "11630",
    "name": "COBERTURA ALUZINC BLANCO RAL9003 JJTR4 0.45X40X1.02MX7M P.T.",
    "weightTn": 0.030234
  },
  {
    "code": "5501",
    "name": "TUBO ACERO LAC A500 GRA Ø1/2´´X1.8X6.0M P.T.",
    "weightTn": 0.005194
  },
  {
    "code": "5509",
    "name": "TUBO ACERO CUADRADO LAC A500 GRA 100X3.0X6.0M P.T.",
    "weightTn": 0.055217
  },
  {
    "code": "5900",
    "name": "TUBO ACERO CUADRADO LAC A500 GRA 100X4.5X6.0M P.T.",
    "weightTn": 0.081824
  },
  {
    "code": "10756",
    "name": "TUBO CUADRADO GALVANIZADO A500 GRA 100X100X2.0X6M P.T.",
    "weightTn": 0.037
  },
  {
    "code": "5928",
    "name": "TUBO RECTANGULAR GALV 120 LAC A500 GRA 40X80X2.5X6M P.T.",
    "weightTn": 0.028169
  },
  {
    "code": "10691",
    "name": "TUBO RECTANGULAR GALVANIZADO A500 GRA 50X100X3.0X6M P.T.",
    "weightTn": 0.041083
  },
  {
    "code": "5539",
    "name": "TUBO RECTANGULAR GALVANIZADO 120 A500 GRA 50X100X4.5X6 P.T.",
    "weightTn": 0.062435
  },
  {
    "code": "11634",
    "name": "EJE SAE 1020 Ø50MM X3.820M",
    "weightTn": 0.059
  },
  {
    "code": "11635",
    "name": "EJE SAE 1020 Ø50MM X4.050M",
    "weightTn": 0.062
  },
  {
    "code": "11636",
    "name": "EJE SAE 1020 Ø50MM X4.720M",
    "weightTn": 0.073
  },
  {
    "code": "11637",
    "name": "EJE SAE 1020 Ø50MM X4.940M",
    "weightTn": 0.076
  },
  {
    "code": "11638",
    "name": "EJE SAE 1020 Ø50MM X4.960M",
    "weightTn": 0.076
  },
  {
    "code": "11639",
    "name": "EJE SAE 1020 Ø50MM X4.080M",
    "weightTn": 0.063
  },
  {
    "code": "11640",
    "name": "EJE SAE 1045 Ø200MM X4.200M",
    "weightTn": 1.036
  },
  {
    "code": "11641",
    "name": "EJE SAE 1045 Ø200MM X4.300M",
    "weightTn": 1.06
  },
  {
    "code": "11642",
    "name": "EJE SAE 1045 Ø200MM X4.400M",
    "weightTn": 1.085
  },
  {
    "code": "11643",
    "name": "EJE SAE 1045 Ø200MM X4.900M",
    "weightTn": 1.208
  },
  {
    "code": "11644",
    "name": "EJE SAE 1045 Ø200MM X5.770M",
    "weightTn": 1.423
  },
  {
    "code": "11645",
    "name": "EJE SAE 1045 Ø200MM X5.800M",
    "weightTn": 1.43025
  },
  {
    "code": "11647",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X5.75M",
    "weightTn": 0.091
  },
  {
    "code": "11648",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X5.50M",
    "weightTn": 0.087
  },
  {
    "code": "11649",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X5.48M",
    "weightTn": 0.087
  },
  {
    "code": "11650",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X5.47M",
    "weightTn": 0.087
  },
  {
    "code": "11651",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X5.36M",
    "weightTn": 0.085
  },
  {
    "code": "11652",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X5.25M",
    "weightTn": 0.083
  },
  {
    "code": "11653",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X5.07M",
    "weightTn": 0.08
  },
  {
    "code": "11654",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X4.55M",
    "weightTn": 0.072
  },
  {
    "code": "11655",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X4.10M",
    "weightTn": 0.065
  },
  {
    "code": "11656",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X3.43M",
    "weightTn": 0.054
  },
  {
    "code": "11657",
    "name": "EJE SAE 1045 CALIBRADO 2´´ X3.38M",
    "weightTn": 0.053
  },
  {
    "code": "11658",
    "name": "BARRA ACERO REDONDA LISA A36 Ø1 1/4´´X5.8M",
    "weightTn": 0.036041
  },
  {
    "code": "2562",
    "name": "TEE A36 20MMX3MMX6M.",
    "weightTn": 0.00528
  },
  {
    "code": "1216",
    "name": "CANAL U-3´´ X 4.10 LBS/PIE X 6M",
    "weightTn": 0.036716
  },
  {
    "code": "3954",
    "name": "EJE SAE 1018 CALIBRADO 1/2´´(12.7)",
    "weightTn": 11.436
  },
  {
    "code": "6422",
    "name": "EJE SAE 1018 CALIBRADO 3/4´´(19.05)",
    "weightTn": 2.056
  },
  {
    "code": "3955",
    "name": "EJE SAE 1018 CALIBRADO 1´´(25.4)",
    "weightTn": 10.927
  },
  {
    "code": "6423",
    "name": "EJE SAE 1018 CALIBRADO 1 1/4´´(31.75)",
    "weightTn": 10.88
  },
  {
    "code": "3780",
    "name": "EJE SAE 1018 CALIBRADO 1 1/2´´(38.1)",
    "weightTn": 10.744
  },
  {
    "code": "4046",
    "name": "EJE SAE 1045 CALIBRADO 1 1/4´´",
    "weightTn": 2.175
  },
  {
    "code": "4047",
    "name": "EJE SAE 1045 CALIBRADO 1 1/2´´",
    "weightTn": 2.461
  },
  {
    "code": "7411",
    "name": "EJE SAE 1045 CALIBRADO 1 3/4´´(44.45)",
    "weightTn": 10.875
  },
  {
    "code": "4048",
    "name": "EJE SAE 1045 CALIBRADO 2´´",
    "weightTn": 16.604
  },
  {
    "code": "7835",
    "name": "VIGA H A572 GR50/A992 W-14´´X 34LBS/PIE X 20´ P.T.",
    "weightTn": 0.308
  },
  {
    code: "20030158",
    name: "TUBO RECT. NEGRO 40 X 60 X 2.5 X 6 MTS (P.N) (CELESTE)",
    weightTn: 0.012,
  },
  {
    code: "6356",
    name: "BARRA DE CONSTRUCCION ASTM A615/A706 GR60 5/8 X 9M",
    weightTn: 0.013333,
  },
  {
    code: "6357",
    name: "BARRA DE CONSTRUCCION ASTM A615/A706 GR60 3/4 X 9M",
    weightTn: 0.019609,
  },
  {
    code: "6358",
    name: "BARRA DE CONSTRUCCION ASTM A615/A706 GR60 1 X 9M",
    weightTn: 0.034482,
  },
  {
    code: "6485",
    name: "BARRA DE CONSTRUCCION ASTM A615 GR60 3/8 X 9M P.T.",
    weightTn: 0.004808,
  },
  {
    code: "1423",
    name: "BARRA DE CONSTRUCCIÓN ASTM A615 GR60 1 3/8 X 12M",
    weightTn: 0.095238,
  },
  {
    code: "5941",
    name: "BARRA DE CONSTRUCCION ASTM A615 GR60 5/8 X 9M P.T.",
    weightTn: 0.013333,
  },
  {
    code: "1849",
    name: "BOBINA ALAMBRON Ø 5.5MM SAE 1006",
    weightTn: 1909.11,
  },
  {
    code: "2479",
    name: "BOBINA ALAMBRON Ø 6.5MM SAE 1008",
    weightTn: 2.085,
  },
  {
    code: "10448",
    name: "BOBINA ALAMBRON Ø 6.5MM SAE 1055",
    weightTn: 2.316,
  },
  {
    code: "2481",
    name: "BOBINA ALAMBRON Ø 5.5MM SAE 1065",
    weightTn: 2.366,
  },
  {
    code: "10433",
    name: "BOBINA ALAMBRON Ø 5.5MM SAE 1006KI",
    weightTn: 4.777,
  },
  {
    code: "10436",
    name: "BOBINA ALAMBRON Ø 8.0MM SAE 1008",
    weightTn: 4.178,
  },
  {
    code: "10439",
    name: "BOBINA ALAMBRON Ø 5.5MM SAE 1060",
    weightTn: 6.986,
  },
  {
    code: "10442",
    name: "BOBINA ALAMBRON Ø 7.0MM SAE 1070",
    weightTn: 2.261,
  },
  {
    code: "1378",
    name: "ALAMBRE NEGRO RECOCIDO B #8",
    weightTn: 0.1,
  },
  {
    code: "10445",
    name: "BOBINA ALAMBRON Ø 5.5MM SAE 1070",
    weightTn: 4.491,
  },
  {
    code: "9140",
    name: "ALAMBRE NEGRO RECOCIDO BWG18(1.25MM) - 1 KG.",
    weightTn: 0.001,
  },
  {
    code: "9143",
    name: "ALAMBRE NEGRO REC/RET 2 BWG18(1.25MM) - 1 KG.",
    weightTn: 0.001,
  },
  {
    code: "9151",
    name: "MALLA GALLINERA HEXAG. GALV 0.86MMX1´´X3´(914MM)X135´(41M)",
    weightTn: 0.0257,
  },
  {
    code: "9152",
    name: "MALLA GALLINERA HEXAG. GALV 0.86MMX1´´X4´(1.22M)X135´(41M)",
    weightTn: 0.034,
  },
  {
    code: "9153",
    name: "MALLA GALLINERA HEXAG. GALV 0.86MMX1´´X5´(1.52M)X135´(41M)",
    weightTn: 0.042171,
  },
  {
    code: "9154",
    name: "MALLA GALLINERA HEXAG. GALV 0.86MMX1´´X6´(1.82M)X135´(41M)",
    weightTn: 0.049,
  },
  {
    code: "9144",
    name: "ARANDELA BWG 9 - 25 KG.",
    weightTn: 0.025,
  },
  {
    code: "2118",
    name: "CLAVO ALBAÑIL 2´´X12 G30KG P.T.",
    weightTn: 0.03,
  },
  {
    code: "2119",
    name: "CLAVO ALBAÑIL 2 1/2´´ X10 G30KG P.T.",
    weightTn: 0.03,
  },
  {
    code: "2127",
    name: "CLAVO ALBAÑIL 3´´X 9 G30KG P.T.",
    weightTn: 0.03,
  },
  {
    code: "2120",
    name: "CLAVO ALBAÑIL 4´´ X 7 G30KG P.T.",
    weightTn: 0.03,
  },
  {
    code: "1029",
    name: "CLAVO DE CALAMINA GALVANIZADO BWG 9 X 2 1/2´´",
    weightTn: 0.025,
  },
  {
    code: "2301",
    name: "CLAVO DE CALAMINA GALVANIZADO BWG 9 X 2 1/2´´ CON ARANDELA",
    weightTn: 0.025,
  },
  {
    code: "5143",
    name: "CLAVO ALBAÑIL 2´´X 12-EMBOLSADO 1KG",
    weightTn: 0.001,
  },
  {
    code: "0025",
    name: "PLANCHA LAC A36 2X1200X2400 MM",
    weightTn: 0.045217,
  },
  {
    code: "11316",
    name: "PLANCHA LAC JIS 3132 SPHT1 2.00X1200X6000MM P.T.",
    weightTn: 0.113167,
  },
  {
    code: "3793",
    name: "PLANCHA LAC A36 2.4X1200X2400MM",
    weightTn: 0.054292,
  },
  {
    code: "0026",
    name: "PLANCHA LAC A36 2.5X1200X2400 MM",
    weightTn: 0.056519,
  },
  {
    code: "0018",
    name: "PLANCHA LAC A36 2.5X1500X6000 MM",
    weightTn: 0.176636,
  },
  {
    code: "0739",
    name: "PLANCHA LAC A36 2.9X1200X2400MM",
    weightTn: 0.065564,
  },
  {
    code: "0027",
    name: "PLANCHA LAC A36 3X1200X2400 MM",
    weightTn: 0.067828,
  },
  {
    code: "0019",
    name: "PLANCHA LAC A36 3X1500X6000 MM",
    weightTn: 0.211948,
  },
  {
    code: "0740",
    name: "PLANCHA LAC A36 3.9X1200X2400MM",
    weightTn: 0.088172,
  },
  {
    code: "5237",
    name: "PLANCHA LAC A36 4.0X1200X2400MM",
    weightTn: 0.090434,
  },
  {
    code: "6239",
    name: "PLANCHA LAC A36 4.0X1500X6000 MM",
    weightTn: 0.282599,
  },
  {
    code: "0741",
    name: "PLANCHA LAC A36 4.4X1200X2400MM",
    weightTn: 0.099473,
  },
  {
    code: "0020",
    name: "PLANCHA LAC A36 4.5X1500X6000 MM",
    weightTn: 0.317911,
  },
  {
    code: "0742",
    name: "PLANCHA LAC A36 5.9X1200X2400MM",
    weightTn: 0.133386,
  },
  {
    code: "0029",
    name: "PLANCHA LAC A36 6X1200X2400 MM",
    weightTn: 0.13563,
  },
  {
    code: "2330",
    name: "PLANCHA LAC A36 6X1500X3000MM P.T.",
    weightTn: 0.210333,
  },
  {
    code: "0021",
    name: "PLANCHA LAC A36 6X1500X6000 MM",
    weightTn: 0.423902,
  },
  {
    code: "1961",
    name: "PLANCHA LAC A36 6.4X1200X2400MM",
    weightTn: 0.144688,
  },
  {
    code: "9213",
    name: "PLANCHA LAC A36 6.4X2400X6000MM",
    weightTn: 0.72345,
  },
  {
    code: "6396",
    name: "PLANCHA LAC A36 6.4X2400X12000MM",
    weightTn: 1.4469,
  },
  {
    code: "10542",
    name: "PLANCHA LAC A36 6.4X3000X12000MM",
    weightTn: 1.808583,
  },
  {
    code: "11149",
    name: "PLANCHA LAC A36 6.4X3000X6000MM P.T.",
    weightTn: 0.001,
  },
  {
    code: "0030",
    name: "PLANCHA LAC A36 8X1200X2400 MM",
    weightTn: 0.180862,
  },
  {
    code: "5624",
    name: "PLANCHA LAC A36 8X1500X3000 MM P.T.",
    weightTn: 0.282667,
  },
  {
    code: "0022",
    name: "PLANCHA LAC A36 8X1500X6000 MM",
    weightTn: 0.565204,
  },
  {
    code: "0153",
    name: "PLANCHA LAC A36 8.00 X 2400 X 6000 MM",
    weightTn: 0.90433,
  },
  {
    code: "0944",
    name: "PLANCHA LAC A36 8X2400X12000MM",
    weightTn: 1.808628,
  },
  {
    code: "1395",
    name: "PLANCHA LAC A36 9X1200X2400MM",
    weightTn: 0.203471,
  },
  {
    code: "0972",
    name: "PLANCHA LAC A36 9X1500X6000MM",
    weightTn: 0.635838,
  },
  {
    code: "0743",
    name: "PLANCHA LAC A36 9X2400X6000MM",
    weightTn: 1.017391,
  },
  {
    code: "10215",
    name: "PLANCHA LAC A36 9.5X2400X6000MM",
    weightTn: 1.073939,
  },
  {
    code: "0948",
    name: "PLANCHA LAC A36 9.5X2400X12000MM",
    weightTn: 2.14775,
  },
  {
    code: "0494",
    name: "PLANCHA LAC A36 12X1200X2400MM P.T.",
    weightTn: 0.271313,
  },
  {
    code: "0032",
    name: "PLANCHA LAC A36 12X1200X2400 MM",
    weightTn: 0.271288,
  },
  {
    code: "1038",
    name: "PLANCHA LAC A36 12X1500X3000MM P.T.",
    weightTn: 0.42387,
  },
  {
    code: "0024",
    name: "PLANCHA LAC A36 12X1500X6000 MM",
    weightTn: 0.847793,
  },
  {
    code: "0155",
    name: "PLANCHA LAC A36 12.0 X 2400 X 6000 MM",
    weightTn: 1.3565,
  },
  {
    code: "0950",
    name: "PLANCHA LAC A36 12X2400X12000MM",
    weightTn: 2.71275,
  },
  {
    code: "10544",
    name: "PLANCHA LAC A36 12X3000X12000MM",
    weightTn: 3.391273,
  },
  {
    code: "0826",
    name: "PLANCHA LAC ESTRIADA A36 2.0X1200X2400MM",
    weightTn: 0.04974,
  },
  {
    code: "1933",
    name: "PLANCHA LAC ESTRIADA A36 2.4 X 1200 X 2400 MM",
    weightTn: 0.060739,
  },
  {
    code: "0167",
    name: "PLANCHA LAC ESTRIADA A36 2.9 X 1200 X 2400 MM",
    weightTn: 0.071371,
  },
  {
    code: "1934",
    name: "PLANCHA LAC ESTRIADA A36 3.9 X 1200 X 2400 MM",
    weightTn: 0.102918,
  },
  {
    code: "0168",
    name: "PLANCHA LAC ESTRIADA A36 4.4 X 1200 X 2400 MM",
    weightTn: 0.105355,
  },
  {
    code: "5620",
    name: "PLANCHA LAC ESTRIADA A36 4.4 X 1500 X 3000 MM P.T.",
    weightTn: 0.164,
  },
  {
    code: "5487",
    name: "PLANCHA LAC ESTRIADA A36 4.4 X 1500 X 6000 MM",
    weightTn: 0.329733,
  },
  {
    code: "5240",
    name: "PLANCHA LAC ESTRIADA A36 4.5 X 1500 X 6000 MM",
    weightTn: 0.329444,
  },
  {
    code: "0827",
    name: "PLANCHA LAC ESTRIADA A36 5.9X1200X2400MM",
    weightTn: 0.155691,
  },
  {
    code: "5241",
    name: "PLANCHA LAC ESTRIADA A36 6.0 X 1500 X 6000 MM",
    weightTn: 0.436,
  },
  {
    code: "10477",
    name: "PLANCHA GALV ESTRIADA 2.5 X 1200 X 2400 MM",
    weightTn: 0.063505,
  },
  {
    code: "1962",
    name: "PLANCHA LAC A36 12.5X2400X6000MM",
    weightTn: 1.413,
  },
  {
    code: "1963",
    name: "PLANCHA LAC A36 12.5X2400X12000MM",
    weightTn: 2.826,
  },
  {
    code: "10545",
    name: "PLANCHA LAC A36 12.5X3000X12000MM",
    weightTn: 3.532476,
  },
  {
    code: "6703",
    name: "PLANCHA LAC A36 15X1200X2400MM P.T.",
    weightTn: 0.339161,
  },
  {
    code: "7491",
    name: "PLANCHA LAC A36 15X1200X2400MM",
    weightTn: 0.339206,
  },
  {
    code: "6704",
    name: "PLANCHA LAC A36 15X2400X6000MM P.T.",
    weightTn: 1.6955,
  },
  {
    code: "6244",
    name: "PLANCHA LAC A36 15X2400X12000MM",
    weightTn: 3.391231,
  },
  {
    code: "0295",
    name: "PLANCHA LAC A36 16.0 X1200X2400MM P.T.",
    weightTn: 0.361733,
  },
  {
    code: "3539",
    name: "PLANCHA LAC A36 16.X 1200 X 2400 MM",
    weightTn: 0.361621,
  },
  {
    code: "1098",
    name: "PLANCHA LAC A36 16X2400X6000MM P.T.",
    weightTn: 1.808621,
  },
  {
    code: "0952",
    name: "PLANCHA LAC A36 16X2400X12000MM",
    weightTn: 3.617273,
  },
  {
    code: "6465",
    name: "PLANCHA LAC A36 16X3000X12000MM",
    weightTn: 4.521583,
  },
  {
    code: "3540",
    name: "PLANCHA LAC A36 19.X 1200 X 2400 MM",
    weightTn: 0.429534,
  },
  {
    code: "1399",
    name: "PLANCHA LAC A36 19X1500X6000MM",
    weightTn: 1.342433,
  },
  {
    code: "1099",
    name: "PLANCHA LAC A36 19X2400X6000MM P.T.",
    weightTn: 2.14775,
  },
  {
    code: "0157",
    name: "PLANCHA LAC A36 19.0 X 2400 X 6000 MM",
    weightTn: 2.147737,
  },
  {
    code: "0954",
    name: "PLANCHA LAC A36 19X2400X12000MM",
    weightTn: 4.2955,
  },
  {
    code: "6468",
    name: "PLANCHA LAC A36 19X3000X12000MM",
    weightTn: 5.369333,
  },
  {
    code: "10062",
    name: "PLANCHA LAC A36 20X1200X2400MM P.T.",
    weightTn: 0.452222,
  },
  {
    code: "10083",
    name: "PLANCHA LAC A36 20X2400X6000MM P.T.",
    weightTn: 2.260857,
  },
  {
    code: "9537",
    name: "PLANCHA LAC A36 20X2400X12000MM",
    weightTn: 4.521,
  },
  {
    code: "6768",
    name: "PLANCHA LAC A36 22X1200X2400MM P.T.",
    weightTn: 0.497438,
  },
  {
    code: "5606",
    name: "PLANCHA LAC A36 22X2400X12000MM",
    weightTn: 4.974,
  },
  {
    code: "0297",
    name: "PLANCHA LAC A36 25.0X1200X2400MM P.T.",
    weightTn: 0.5652,
  },
  {
    code: "3541",
    name: "PLANCHA LAC A36 25.X 1200 X 2400 MM",
    weightTn: 0.565208,
  },
  {
    code: "1408",
    name: "PLANCHA LAC A36 25X1500X6000MM",
    weightTn: 1.766216,
  },
  {
    code: "0158",
    name: "PLANCHA LAC A36 25.0 X 2400 X 6000 MM",
    weightTn: 2.826,
  },
  {
    code: "0956",
    name: "PLANCHA LAC A36 25X2400X12000MM",
    weightTn: 5.652,
  },
  {
    code: "10546",
    name: "PLANCHA LAC A36 25.4X2400X12000MM",
    weightTn: 5.7425,
  },
  {
    code: "11117",
    name: "PLANCHA LAC A36 25.4X2400X6000MM P.T.",
    weightTn: 2.871,
  },
  {
    code: "1275",
    name: "PLANCHA LAC A36 32X1200X2400MM P.T.",
    weightTn: 0.723643,
  },
  {
    code: "1409",
    name: "PLANCHA LAC A36 32X1200X2400MM",
    weightTn: 0.725,
  },
  {
    code: "1101",
    name: "PLANCHA LAC A36 32X2400X6000MM P.T.",
    weightTn: 3.6175,
  },
  {
    code: "1412",
    name: "PLANCHA LAC A36 32X2400X6000MM",
    weightTn: 3.616,
  },
  {
    code: "0958",
    name: "PLANCHA LAC A36 32X2400X12000MM",
    weightTn: 7.2345,
  },
  {
    code: "10141",
    name: "PLANCHA LAC A36 32X3000X12000MM",
    weightTn: 9.043,
  },
  {
    code: "1202",
    name: "PLANCHA LAC A36 38X1200X2400MM P.T.",
    weightTn: 0.8594,
  },
  {
    code: "3542",
    name: "PLANCHA LAC A36 38.X 1200 X 2400 MM",
    weightTn: 0.859106,
  },
  {
    code: "1415",
    name: "PLANCHA LAC A36 38X2400X6000MM",
    weightTn: 4.29525,
  },
  {
    code: "0960",
    name: "PLANCHA LAC A36 38X2400X12000MM",
    weightTn: 8.591077,
  },
  {
    code: "3427",
    name: "PLANCHA LAC A36 44X1200X2400MM P.T",
    weightTn: 0.994667,
  },
  {
    code: "3404",
    name: "PLANCHA LAC A36 44X1200X2400MM",
    weightTn: 0.994742,
  },
  {
    code: "2842",
    name: "PLANCHA LAC A36 44X2400X6000MM",
    weightTn: 4.973714,
  },
  {
    code: "1278",
    name: "PLANCHA LAC A36 50X1200X2400MM P.T.",
    weightTn: 1.130474,
  },
  {
    code: "3543",
    name: "PLANCHA LAC A36 50.X 1200 X 2400 MM",
    weightTn: 1.130379,
  },
  {
    code: "1418",
    name: "PLANCHA LAC A36 50X2400X6000MM",
    weightTn: 5.651974,
  },
  {
    code: "0962",
    name: "PLANCHA LAC A36 50X2400X12000MM",
    weightTn: 11.304,
  },
  {
    code: "10574",
    name: "PLANCHA LAC A36 50.8X2400X12000MM",
    weightTn: 11.484727,
  },
  {
    code: "11098",
    name: "PLANCHA LAC A36 50.8X1200X2400MM P.T.",
    weightTn: 1.148667,
  },
  {
    code: "10575",
    name: "PLANCHA LAC A36 50.8X3000X12000MM",
    weightTn: 14.356,
  },
  {
    code: "7393",
    name: "PLANCHA LAC A36 63X1200X2400 MM P.T.",
    weightTn: 1.424324,
  },
  {
    code: "7517",
    name: "PLANCHA LAC A36 63X2400X6000MM",
    weightTn: 7.1215,
  },
  {
    code: "2123",
    name: "PLANCHA LAC A36 75X1200X2400MM P.T.",
    weightTn: 1.694867,
  },
  {
    code: "1866",
    name: "PLANCHA LAC A36 75X2400X6000MM",
    weightTn: 8.478,
  },
  {
    code: "2113",
    name: "PLANCHA LAC A36 100X1200X2400MM P.T.",
    weightTn: 2.26061,
  },
  {
    code: "1414",
    name: "PLANCHA LAC A36 38X1500X6000MM",
    weightTn: 2.684667,
  },
  {
    code: "10959",
    name: "PLANCHA LAC A36 125X2400X6000MM",
    weightTn: 14.13,
  },
  {
    code: "10962",
    name: "PLANCHA LAC A36 150X2400X6000MM",
    weightTn: 16.949,
  },
  {
    code: "10965",
    name: "PLANCHA LAC A36 175X2400X6000MM",
    weightTn: 19.782,
  },
  {
    code: "10968",
    name: "PLANCHA LAC A36 200X2400X6000MM",
    weightTn: 22.608,
  },
  {
    code: "5376",
    name: "PLANCHA LAC A709 GR50 6.0X1200X2400MM P.T.",
    weightTn: 0.136,
  },
  {
    code: "10257",
    name: "PLANCHA LAC A709 GR50 6X1500X6000MM",
    weightTn: 0.423892,
  },
  {
    code: "5378",
    name: "PLANCHA LAC A709 GR50 6.0X2400X3000MM P.T.",
    weightTn: 0.339105,
  },
  {
    code: "5379",
    name: "PLANCHA LAC A709 GR50 6.0X2400X6000MM P.T.",
    weightTn: 0.679,
  },
  {
    code: "9540",
    name: "PLANCHA LAC A709 GR50 6.0X2400X6000MM",
    weightTn: 0.678292,
  },
  {
    code: "4260",
    name: "PLANCHA LAC A709 GR50 6.0X2400X12000MM",
    weightTn: 1.356444,
  },
  {
    code: "6247",
    name: "PLANCHA LAC A709 GR50 6X3000X12000MM",
    weightTn: 1.695586,
  },
  {
    code: "10548",
    name: "PLANCHA LAC A709 GR50 6.4X2400X12000MM",
    weightTn: 1.446914,
  },
  {
    code: "10549",
    name: "PLANCHA LAC A709 GR50 6.4X3000X12000MM",
    weightTn: 1.80863,
  },
  {
    code: "10933",
    name: "PLANCHA LAC A709 GR50 8X1200X2400MM P.T.",
    weightTn: 0.181,
  },
  {
    code: "10510",
    name: "PLANCHA LAC A709 GR50 8X1500X6000MM",
    weightTn: 0.565217,
  },
  {
    code: "10952",
    name: "PLANCHA LAC A709 GR50 8X2400X6000MM",
    weightTn: 0.90431,
  },
  {
    code: "7223",
    name: "PLANCHA LAC A709 GR50 8X2400X6000MM P.T.",
    weightTn: 0.905,
  },
  {
    code: "7041",
    name: "PLANCHA LAC A709 GR50 8X2400X12000MM",
    weightTn: 1.808614,
  },
  {
    code: "10511",
    name: "PLANCHA LAC A709 GR50 9.5X1500X6000MM",
    weightTn: 0.671197,
  },
  {
    code: "4261",
    name: "PLANCHA LAC A709 GR50 9.5X2400X12000MM",
    weightTn: 2.147741,
  },
  {
    code: "9543",
    name: "PLANCHA LAC A709 GR50 9.5X2400X6000MM",
    weightTn: 1.073864,
  },
  {
    code: "10258",
    name: "PLANCHA LAC A709 GR50 9.5X3000X6000MM",
    weightTn: 1.342351,
  },
  {
    code: "5830",
    name: "PLANCHA LAC A709 GR50 9.5X3000X12000MM",
    weightTn: 2.684687,
  },
  {
    code: "7060",
    name: "PLANCHA LAC A709 GR50 10.0X1200X2400MM P.T.",
    weightTn: 0.2264,
  },
  {
    code: "9318",
    name: "PLANCHA LAC A709 GR50 10.0X1500X12000MM P.T.",
    weightTn: 1.413,
  },
  {
    code: "7306",
    name: "PLANCHA LAC A709 GR50 10.0X2400X6000MM P.T.",
    weightTn: 1.131,
  },
  {
    code: "9274",
    name: "PLANCHA LAC A709 10.0X2400X6000MM",
    weightTn: 1.130429,
  },
  {
    code: "5831",
    name: "PLANCHA LAC A709 GR50 10.0X2400X12000MM",
    weightTn: 2.260818,
  },
  {
    code: "6939",
    name: "PLANCHA LAC A709 GR50 12.0X1500X6000MM P.T.",
    weightTn: 0.8475,
  },
  {
    code: "10512",
    name: "PLANCHA LAC A709 GR50 12X1500X6000MM",
    weightTn: 0.847788,
  },
  {
    code: "2564",
    name: "PLANCHA LAC A709 GR50 12X2400X6000MM",
    weightTn: 1.356481,
  },
  {
    code: "10259",
    name: "PLANCHA LAC A709 GR50 12.0X3000X6000MM",
    weightTn: 1.695588,
  },
  {
    code: "10550",
    name: "PLANCHA LAC A709 GR50 12.5X2400X6000MM",
    weightTn: 1.413,
  },
  {
    code: "10551",
    name: "PLANCHA LAC A709 GR50 12.5X3000X12000MM",
    weightTn: 3.5325,
  },
  {
    code: "5122",
    name: "PLANCHA LAC A709 GR50 16X1200X2400MM P.T.",
    weightTn: 0.361775,
  },
  {
    code: "3952",
    name: "PLANCHA LAC A709 GR50 16X2400X6000MM",
    weightTn: 1.808623,
  },
  {
    code: "4264",
    name: "PLANCHA LAC A709 GR50 16.0X2400X12000MM",
    weightTn: 3.617268,
  },
  {
    code: "5833",
    name: "PLANCHA LAC A709 GR50 16.0X3000X12000MM",
    weightTn: 4.521636,
  },
  {
    code: "5388",
    name: "PLANCHA LAC A709 GR50 19.0X1500X3000MM P.T.",
    weightTn: 0.671667,
  },
  {
    code: "5412",
    name: "PLANCHA LAC A709 GR50 19.0X1500X6000MM P.T.",
    weightTn: 1.343,
  },
  {
    code: "10513",
    name: "PLANCHA LAC A709 GR50 19X1500X6000MM",
    weightTn: 1.342385,
  },
  {
    code: "10499",
    name: "PLANCHA LAC A709 GR50 19.0X1500X12000MM P.T.",
    weightTn: 2.684,
  },
  {
    code: "2565",
    name: "PLANCHA LAC A709 GR50 19X2400X6000MM",
    weightTn: 2.146333,
  },
  {
    code: "4265",
    name: "PLANCHA LAC A709 GR50 19.0X2400X12000MM",
    weightTn: 4.2955,
  },
  {
    code: "10260",
    name: "PLANCHA LAC A709 GR50 19.0X3000X6000MM",
    weightTn: 2.684667,
  },
  {
    code: "4266",
    name: "PLANCHA LAC A709 GR50 19.0X3000X12000MM",
    weightTn: 5.3694,
  },
  {
    code: "9544",
    name: "PLANCHA LAC A709 GR50 20.0X2400X6000MM",
    weightTn: 2.260758,
  },
  {
    code: "5834",
    name: "PLANCHA LAC A709 GR50 20.0X2400X12000MM",
    weightTn: 4.521571,
  },
  {
    code: "10514",
    name: "PLANCHA LAC A709 GR50 25X1500X6000MM",
    weightTn: 1.766296,
  },
  {
    code: "2566",
    name: "PLANCHA LAC A709 GR50 25X2400X6000MM",
    weightTn: 2.826,
  },
  {
    code: "4267",
    name: "PLANCHA LAC A709 GR50 25.0X2400X12000MM",
    weightTn: 5.652,
  },
  {
    code: "4268",
    name: "PLANCHA LAC A709 GR50 25.0X3000X12000MM",
    weightTn: 7.065,
  },
  {
    code: "10552",
    name: "PLANCHA LAC A709 GR50 25.4X2400X12000MM",
    weightTn: 5.742433,
  },
  {
    code: "10553",
    name: "PLANCHA LAC A709 GR50 25.4X3000X12000MM",
    weightTn: 7.178,
  },
  {
    code: "7397",
    name: "PLANCHA LAC A709 GR50 30X1500X6000MM P.T.",
    weightTn: 2.1195,
  },
  {
    code: "6696",
    name: "PLANCHA LAC A709 GR50 32.0X1200X2400MM P.T.",
    weightTn: 0.724429,
  },
  {
    code: "9341",
    name: "PLANCHA LAC A709 GR50 32.0X2400X6000MM",
    weightTn: 3.616333,
  },
  {
    code: "5838",
    name: "PLANCHA LAC A709 GR50 32.0X2400X12000MM",
    weightTn: 7.234556,
  },
  {
    code: "5839",
    name: "PLANCHA LAC A709 GR50 32.0X3000X12000MM",
    weightTn: 9.043,
  },
  {
    code: "9344",
    name: "PLANCHA LAC A709 GR50 38.0X2400X6000MM",
    weightTn: 4.2955,
  },
  {
    code: "4269",
    name: "PLANCHA LAC A709 GR50 38.0X2400X12000MM",
    weightTn: 8.591036,
  },
  {
    code: "10516",
    name: "PLANCHA LAC A709 GR50 38X3000X6000MM",
    weightTn: 5.369375,
  },
  {
    code: "5840",
    name: "PLANCHA LAC A709 GR50 38.0X3000X12000MM",
    weightTn: 10.738833,
  },
  {
    code: "5399",
    name: "PLANCHA LAC A709 GR50 50.0X1500X3000MM P.T.",
    weightTn: 1.766,
  },
  {
    code: "9347",
    name: "PLANCHA LAC A709 GR50 50.0X2400X6000MM",
    weightTn: 5.652,
  },
  {
    code: "4270",
    name: "PLANCHA LAC A709 GR50 50.0X2400X12000MM",
    weightTn: 11.304,
  },
  {
    code: "5841",
    name: "PLANCHA LAC A709 GR50 50.0X3000X12000MM",
    weightTn: 14.13,
  },
  {
    code: "10572",
    name: "PLANCHA LAC A709 GR50 50.8X2400X12000MM",
    weightTn: 11.484857,
  },
  {
    code: "10573",
    name: "PLANCHA LAC A709 GR50 50.8X3000X12000MM",
    weightTn: 14.356,
  },
  {
    code: "7136",
    name: "PLANCHA LAC A709 GR50 63X2400X12000MM",
    weightTn: 14.243,
  },
  {
    code: "9215",
    name: "PLANCHA LAC A709 GR50 63X3000X12000MM",
    weightTn: 17.803,
  },
  {
    code: "10261",
    name: "PLANCHA LAC A709 GR50 75X2400X6000MM",
    weightTn: 8.478,
  },
  {
    code: "7141",
    name: "PLANCHA LAC A709 GR50 75X2400X12000MM",
    weightTn: 16.956,
  },
  {
    code: "10955",
    name: "PLANCHA LAC A709 GR50 75X3000X6000MM",
    weightTn: 10.5974,
  },
  {
    code: "9216",
    name: "PLANCHA LAC A709 GR50 75X3000X12000MM",
    weightTn: 21.195,
  },
  {
    code: "9639",
    name: "PLANCHA LAC A709 GR50 100X2400X6000MM",
    weightTn: 11.304,
  },
  {
    code: "7426",
    name: "PLANCHA A514 GRB 6.35(1/4´´)X8´X24´ MM",
    weightTn: 0.89,
  },
  {
    code: "7427",
    name: "PLANCHA A514 GRB 9.52(3/8´´)X8´X24´ MM",
    weightTn: 1.333667,
  },
  {
    code: "7428",
    name: "PLANCHA A514 GRB 12.7(1/2´´)X8´X24´ MM",
    weightTn: 1.778323,
  },
  {
    code: "7429",
    name: "PLANCHA A514 GRB 15.87(5/8´´)X8´X24´ MM",
    weightTn: 2.222727,
  },
  {
    code: "7432",
    name: "PLANCHA A514 GRB 38.1(1 1/2´´)X8´X24´ MM",
    weightTn: 5.333714,
  },
  {
    code: "2346",
    name: "PLANCHA NAVAL A131 GR A 6.35 X1800X6000MM",
    weightTn: 0.538353,
  },
  {
    code: "10387",
    name: "PLANCHA NAVAL A131 GR A 8 X1800X6000MM",
    weightTn: 0.678286,
  },
  {
    code: "2253",
    name: "PLANCHA LAC A285 GR C 1/4´´X8´X24´",
    weightTn: 0.8894,
  },
  {
    code: "2578",
    name: "PLANCHA LAC A285 GR C 3/8´´X8´X24´",
    weightTn: 1.336,
  },
  {
    code: "3758",
    name: "PLANCHA LAC A285 GR C 3/4´´X8´X24´",
    weightTn: 2.668,
  },
  {
    code: "2251",
    name: "PLANCHA LAC A516 GR 70 1/4´´X8´X24´",
    weightTn: 0.88914,
  },
  {
    code: "2576",
    name: "PLANCHA LAC A516 GR 70 3/8´´X8´X24´",
    weightTn: 1.333711,
  },
  {
    code: "2577",
    name: "PLANCHA LAC A516 GR 70 5/8´´X8´X24´",
    weightTn: 2.222852,
  },
  {
    code: "9351",
    name: "PLANCHA LAC A612 3/8´´X8´X24´",
    weightTn: 1.334194,
  },
  {
    code: "9356",
    name: "PLANCHA LAC A612 5/8´´X8´X24´",
    weightTn: 2.22325,
  },
  {
    code: "10402",
    name: "PLANCHA ANTIABRASIVA NM450 1/4´´X5´X36´",
    weightTn: 0.833576,
  },
  {
    code: "10399",
    name: "PLANCHA ANTIABRASIVA NM450 1/4´´X8´X24´",
    weightTn: 0.88928,
  },
  {
    code: "8109",
    name: "PLANCHA ANTIABRASIVA NM450 1/4´´X9.84´X36´",
    weightTn: 1.640714,
  },
  {
    code: "10247",
    name: "PLANCHA ANTIABRASIVA NM450 1/4´´X9.84´X6´ P.T.",
    weightTn: 0.2735,
  },
  {
    code: "10249",
    name: "PLANCHA ANTIABRASIVA NM500 1/4´´X4.84´X10´ P.T.",
    weightTn: 0.225,
  },
  {
    code: "7169",
    name: "PLANCHA ANTIABRASIVA NM500 1/4´´X8´X24´",
    weightTn: 0.889211,
  },
  {
    code: "10250",
    name: "PLANCHA ANTIABRASIVA NM500 1/4´´X9.84´X6´ P.T.",
    weightTn: 0.273333,
  },
  {
    code: "9331",
    name: "PLANCHA ANTIABRASIVA NM500 1/4´´X9.84´X9´ P.T.",
    weightTn: 0.4105,
  },
  {
    code: "8112",
    name: "PLANCHA ANTIABRASIVA NM500 1/4´´X9.84´X36´",
    weightTn: 1.640565,
  },
  {
    code: "10271",
    name: "PLANCHA ANTIABRASIVA NM450 9MMX5´X36´",
    weightTn: 1.181354,
  },
  {
    code: "10347",
    name: "PLANCHA ANTIABRASIVA NM450 9MMX8´X24´",
    weightTn: 1.260229,
  },
  {
    code: "10265",
    name: "PLANCHA ANTIABRASIVA NM500 9MMX0.84´X1´ P.T.",
    weightTn: 0.0055,
  },
  {
    code: "10252",
    name: "PLANCHA ANTIABRASIVA NM500 9MMX4.84´X10´ P.T.",
    weightTn: 0.317571,
  },
  {
    code: "10351",
    name: "PLANCHA ANTIABRASIVA NM500 9MMX8´X24´",
    weightTn: 1.260211,
  },
  {
    code: "10253",
    name: "PLANCHA ANTIABRASIVA NM500 9MMX9.84´X6´ P.T.",
    weightTn: 0.387,
  },
  {
    code: "7170",
    name: "PLANCHA ANTIABRASIVA NM500 3/8´´X8´X24´",
    weightTn: 1.333718,
  },
  {
    code: "10043",
    name: "PLANCHA ANTIABRASIVA NM450 1/2´´X4´X8´ P.T.",
    weightTn: 0.2968,
  },
  {
    code: "10348",
    name: "PLANCHA ANTIABRASIVA NM450 1/2´´X5´X36´",
    weightTn: 1.66715,
  },
  {
    code: "8121",
    name: "PLANCHA ANTIABRASIVA NM450 1/2´´X8´X24´",
    weightTn: 1.778353,
  },
  {
    code: "8124",
    name: "PLANCHA ANTIABRASIVA NM450 1/2´´X9.84´X32.8´",
    weightTn: 2.99,
  },
  {
    code: "10272",
    name: "PLANCHA ANTIABRASIVA NM450 1/2´´X10´X36´",
    weightTn: 3.3341,
  },
  {
    code: "11527",
    name: "PLANCHA ANTIABRASIVA NM500 1/2´´X1.84´X36´P.T.",
    weightTn: 0.614,
  },
  {
    code: "7444",
    name: "PLANCHA ANTIABRASIVA NM500 1/2´´X4´X8´ P.T.",
    weightTn: 0.296333,
  },
  {
    code: "9333",
    name: "PLANCHA ANTIABRASIVA NM500 1/2´´X9.84´X9´ P.T.",
    weightTn: 0.820318,
  },
  {
    code: "8127",
    name: "PLANCHA ANTIABRASIVA NM500 1/2´´X9.84´X32.8´",
    weightTn: 2.990333,
  },
  {
    code: "11547",
    name: "PLANCHA ANTIABRASIVA NM500 1/2´´X1´X10´ P.T.",
    weightTn: 0.092667,
  },
  {
    code: "11548",
    name: "PLANCHA ANTIABRASIVA NM500 1/2´´X5´X10´ P.T.",
    weightTn: 0.4631,
  },
  {
    code: "10408",
    name: "PLANCHA ANTIABRASIVA NM450 5/8´´X8´X24´",
    weightTn: 2.222818,
  },
  {
    code: "10289",
    name: "PLANCHA ANTIABRASIVA NM450 16MMX9.84´X9´ P.T.",
    weightTn: 1.033625,
  },
  {
    code: "10349",
    name: "PLANCHA ANTIABRASIVA NM450 16MMX8´X24´",
    weightTn: 2.241,
  },
  {
    code: "8136",
    name: "PLANCHA ANTIABRASIVA NM450 16MMX9.84´X36´",
    weightTn: 4.133667,
  },
  {
    code: "10350",
    name: "PLANCHA ANTIABRASIVA NM450 16MMX10´X36´",
    weightTn: 4.133556,
  },
  {
    code: "10352",
    name: "PLANCHA ANTIABRASIVA NM500 16MMX8´X24´",
    weightTn: 2.240383,
  },
  {
    code: "8139",
    name: "PLANCHA ANTIABRASIVA NM500 16MMX9.84´X36´",
    weightTn: 4.133833,
  },
  {
    code: "10290",
    name: "PLANCHA ANTIABRASIVA NM500 16MMX9.84´X 9´P.T.",
    weightTn: 1.0335,
  },
  {
    code: "10037",
    name: "PLANCHA ANTIABRASIVA NM450 3/4´´X4´X8´ P.T.",
    weightTn: 0.4442,
  },
  {
    code: "7434",
    name: "PLANCHA ANTIABRASIVA NM450 3/4´´X9.84´X32.8´",
    weightTn: 4.484,
  },
  {
    code: "7446",
    name: "PLANCHA ANTIABRASIVA NM500 3/4´´X4´X8´ P.T.",
    weightTn: 0.4445,
  },
  {
    code: "7173",
    name: "PLANCHA ANTIABRASIVA NM500 3/4´´X8´X24´",
    weightTn: 2.667526,
  },
  {
    code: "10899",
    name: "PLANCHA ANTIABRASIVA NM500 3/4´´X10´X36´",
    weightTn: 5.0016,
  },
  {
    code: "10044",
    name: "PLANCHA ANTIABRASIVA NM450 1´´X4´X8´ P.T.",
    weightTn: 0.592727,
  },
  {
    code: "8148",
    name: "PLANCHA ANTIABRASIVA NM450 1´´X8´X24´",
    weightTn: 3.556494,
  },
  {
    code: "7435",
    name: "PLANCHA ANTIABRASIVA NM450 1´´X9.84´X32.8´",
    weightTn: 5.978646,
  },
  {
    code: "7439",
    name: "PLANCHA ANTIABRASIVA NM500 1´´X4´X8´ P.T.",
    weightTn: 0.592742,
  },
  {
    code: "10255",
    name: "PLANCHA ANTIABRASIVA NM500 1´´X4.84´X10´ P.T.",
    weightTn: 0.896429,
  },
  {
    code: "7174",
    name: "PLANCHA ANTIABRASIVA NM500 1´´X8´X24´",
    weightTn: 3.5565,
  },
  {
    code: "8151",
    name: "PLANCHA ANTIABRASIVA NM500 1´´X9.84´X32.8´",
    weightTn: 5.981,
  },
  {
    code: "10256",
    name: "PLANCHA ANTIABRASIVA NM500 1´´X9.84´X2.8´ P.T.",
    weightTn: 0.510333,
  },
  {
    code: "10411",
    name: "PLANCHA ANTIABRASIVA NM500 1´´X10´X36´",
    weightTn: 6.6686,
  },
  {
    code: "10036",
    name: "PLANCHA ANTIABRASIVA NM450 1 1/4´´X4´X8´ P.T.",
    weightTn: 0.741,
  },
  {
    code: "8154",
    name: "PLANCHA ANTIABRASIVA NM450 1 1/4´´X8´X24´",
    weightTn: 4.445714,
  },
  {
    code: "8157",
    name: "PLANCHA ANTIABRASIVA NM500 1 1/4´´X8´X24´",
    weightTn: 4.445743,
  },
  {
    code: "8160",
    name: "PLANCHA ANTIABRASIVA NM450 1 1/2´´X8´X24´",
    weightTn: 5.334727,
  },
  {
    code: "7447",
    name: "PLANCHA ANTIABRASIVA NM500 1 1/2´´X4´X8´ P.T.",
    weightTn: 0.88925,
  },
  {
    code: "7175",
    name: "PLANCHA ANTIABRASIVA NM500 1 1/2´´X8´X24´",
    weightTn: 5.334857,
  },
  {
    code: "10046",
    name: "PLANCHA ANTIABRASIVA NM450 2´´X4´X8´ P.T.",
    weightTn: 1.185455,
  },
  {
    code: "8163",
    name: "PLANCHA ANTIABRASIVA NM450 2´´X8´X24´",
    weightTn: 7.11325,
  },
  {
    code: "10233",
    name: "PLANCHA ANTIABRASIVA NM450 2 1/2´´X8´X24´",
    weightTn: 8.89,
  },
  {
    code: "10047",
    name: "PLANCHA ANTIABRASIVA NM450 3´´X4´X8´ P.T.",
    weightTn: 1.778333,
  },
  {
    code: "8166",
    name: "PLANCHA ANTIABRASIVA NM450 3´´X8´X24´",
    weightTn: 10.66975,
  },
  {
    code: "7449",
    name: "PLANCHA ANTIABRASIVA NM500 3´´X4´X8´ P.T.",
    weightTn: 1.778667,
  },
  {
    code: "8429",
    name: "PLANCHA ANTIABRASIVA NM500 3´´X8´X12´ P.T.",
    weightTn: 5.335,
  },
  {
    code: "7177",
    name: "PLANCHA ANTIABRASIVA NM500 3´´X8´X24´",
    weightTn: 10.66975,
  },
  {
    code: "8169",
    name: "PLANCHA ANTIABRASIVA NM500 3´´X8´X24.47´",
    weightTn: 10.881,
  },
  {
    code: "10067",
    name: "PLANCHA ANTIABRASIVA NM450 4´´X8´X4.07´ P.T.",
    weightTn: 2.412,
  },
  {
    code: "9796",
    name: "PLANCHA ANTIABRASIVA NM450 4´´X8´X23.83´ P.T.",
    weightTn: 14.126,
  },
  {
    code: "8172",
    name: "PLANCHA ANTIABRASIVA NM450 4´´X8´X24.44´",
    weightTn: 14.48825,
  },
  {
    code: "7178",
    name: "PLANCHA ANTIABRASIVA NM500 4´´X8´X24´",
    weightTn: 14.226333,
  },
  {
    code: "8178",
    name: "PLANCHA ANTIABRASIVA NM500 5´´X8´X25.26´",
    weightTn: 18.7185,
  },
  {
    code: "8181",
    name: "PLANCHA ANTIABRASIVA NM450 6´´X8´X23.62´",
    weightTn: 21.004,
  },
  {
    code: "10432",
    name: "PLANCHA ANTIABRASIVA NM500 6´´X1.43´X8´ P.T.",
    weightTn: 1.271,
  },
  {
    code: "7452",
    name: "PLANCHA ANTIABRASIVA NM500 6´´X4´X8´ P.T.",
    weightTn: 3.556667,
  },
  {
    code: "9805",
    name: "PLANCHA ANTIABRASIVA NM500 6´´X8´X17.69´ P.T.",
    weightTn: 14.13,
  },
  {
    code: "8184",
    name: "PLANCHA ANTIABRASIVA NM500 6´´X8´X23.62´",
    weightTn: 21.004,
  },
  {
    code: "8187",
    name: "PLANCHA ANTIABRASIVA NM500 6´´X8´X25.43´",
    weightTn: 22.608,
  },
  {
    code: "10845",
    name: "PLANCHA LAF 0.40X1200X2400MM P.T.",
    weightTn: 0.009043,
  },
  {
    code: "6709",
    name: "PLANCHA LAF A1008 0.45X1200X2400MM P.T.",
    weightTn: 0.010173,
  },
  {
    code: "10847",
    name: "PLANCHA LAF 0.50X1200X2400MM P.T.",
    weightTn: 0.011304,
  },
  {
    code: "10848",
    name: "PLANCHA LAF 0.55X1200X2400MM P.T.",
    weightTn: 0.012435,
  },
  {
    code: "10849",
    name: "PLANCHA LAF 0.60X1200X2400MM P.T.",
    weightTn: 0.013566,
  },
  {
    code: "10850",
    name: "PLANCHA LAF 0.70X1200X2400MM P.T.",
    weightTn: 0.015825,
  },
  {
    code: "10851",
    name: "PLANCHA LAF 0.75X1200X2400MM P.T.",
    weightTn: 0.016956,
  },
  {
    code: "10852",
    name: "PLANCHA LAF 0.80X1200X2400MM P.T.",
    weightTn: 0.018086,
  },
  {
    code: "10853",
    name: "PLANCHA LAF 0.85X1200X2400MM P.T.",
    weightTn: 0.019216,
  },
  {
    code: "10854",
    name: "PLANCHA LAF 0.90X1200X2400MM P.T.",
    weightTn: 0.020349,
  },
  {
    code: "10855",
    name: "PLANCHA LAF 0.95X1200X2400MM P.T.",
    weightTn: 0.021479,
  },
  {
    code: "10856",
    name: "PLANCHA LAF 1.00X1200X2400MM P.T.",
    weightTn: 0.022611,
  },
  {
    code: "10863",
    name: "PLANCHA LAF 1.12X1200X2400MM P.T.",
    weightTn: 0.025326,
  },
  {
    code: "10857",
    name: "PLANCHA LAF 1.15X1200X2400MM P.T.",
    weightTn: 0.026,
  },
  {
    code: "10859",
    name: "PLANCHA LAF 1.45X1200X2400MM P.T.",
    weightTn: 0.03278,
  },
  {
    code: "10862",
    name: "PLANCHA LAF 1.90X1200X2400MM P.T.",
    weightTn: 0.042955,
  },
  {
    code: "8699",
    name: "PLANCHA GALVANIZADA 0.30X1200X2400MM P.T.",
    weightTn: 0.006783,
  },
  {
    code: "8701",
    name: "PLANCHA GALVANIZADA 0.40X1200X2400MM P.T.",
    weightTn: 0.009044,
  },
  {
    code: "8703",
    name: "PLANCHA GALVANIZADA 0.45X1200X2400MM P.T.",
    weightTn: 0.010173,
  },
  {
    code: "8705",
    name: "PLANCHA GALVANIZADA 0.50X1200X2400MM P.T.",
    weightTn: 0.011304,
  },
  {
    code: "8707",
    name: "PLANCHA GALVANIZADA 0.55X1200X2400MM P.T.",
    weightTn: 0.012434,
  },
  {
    code: "8709",
    name: "PLANCHA GALVANIZADA 0.60X1200X2400MM P.T.",
    weightTn: 0.013565,
  },
  {
    code: "8711",
    name: "PLANCHA GALVANIZADA 0.65X1200X2400MM P.T.",
    weightTn: 0.014695,
  },
  {
    code: "8712",
    name: "PLANCHA GALVANIZADA 0.65X1200X2400 MM",
    weightTn: 0.014429,
  },
  {
    code: "6872",
    name: "PLANCHA ZINCADA LISA 0.65X1200X2400MM P.T.",
    weightTn: 0.01469,
  },
  {
    code: "8713",
    name: "PLANCHA GALVANIZADA 0.70X1200X2400MM P.T.",
    weightTn: 0.015823,
  },
  {
    code: "8716",
    name: "PLANCHA GALVANIZADA 0.75X1200X2400MM P.T.",
    weightTn: 0.016956,
  },
  {
    code: "8718",
    name: "PLANCHA GALVANIZADA 0.80X1200X2400MM P.T.",
    weightTn: 0.018085,
  },
  {
    code: "8721",
    name: "PLANCHA GALVANIZADA 0.85X1200X2400MM P.T.",
    weightTn: 0.019212,
  },
  {
    code: "8724",
    name: "PLANCHA GALVANIZADA 0.90X1200X2400MM P.T.",
    weightTn: 0.020347,
  },
  {
    code: "11008",
    name: "PLANCHA GALVANIZADA 0.93X1200X2400MM P.T.",
    weightTn: 0.021025,
  },
  {
    code: "8726",
    name: "PLANCHA GALVANIZADA 0.95X1200X2400MM P.T.",
    weightTn: 0.021476,
  },
  {
    code: "8728",
    name: "PLANCHA GALVANIZADA 1.0X1200X2400MM P.T.",
    weightTn: 0.02261,
  },
  {
    code: "11268",
    name: "PLANCHA GALVANIZADA 1.05X1200X2400MM P.T.",
    weightTn: 0.02374,
  },
  {
    code: "8732",
    name: "PLANCHA GALVANIZADA 1.15X1200X2400MM P.T.",
    weightTn: 0.026002,
  },
  {
    code: "8734",
    name: "PLANCHA GALVANIZADA 1.20X1200X2400MM P.T.",
    weightTn: 0.027129,
  },
  {
    code: "9272",
    name: "PLANCHA GALVANIZADA 1.27X1200X2400MM",
    weightTn: 0.028754,
  },
  {
    code: "11269",
    name: "PLANCHA GALVANIZADA 1.27X1200X2400MM P.T.",
    weightTn: 0.028715,
  },
  {
    code: "8738",
    name: "PLANCHA GALVANIZADA 1.40X1200X2400MM P.T.",
    weightTn: 0.03165,
  },
  {
    code: "8740",
    name: "PLANCHA GALVANIZADA 1.45X1200X2400MM P.T.",
    weightTn: 0.032781,
  },
  {
    code: "8742",
    name: "PLANCHA GALVANIZADA 1.50X1200X2400MM P.T.",
    weightTn: 0.033914,
  },
  {
    code: "9273",
    name: "PLANCHA GALVANIZADA 1.58(1/16´´) X1200X2400MM",
    weightTn: 0.036333,
  },
  {
    code: "8751",
    name: "PLANCHA GALVANIZADA 1.80X1200X2400MM P.T.",
    weightTn: 0.040693,
  },
  {
    code: "8756",
    name: "PLANCHA GALVANIZADA 1.90X1200X2400MM P.T.",
    weightTn: 0.042955,
  },
  {
    code: "8764",
    name: "PLANCHA GALVANIZADA 2.30X1200X2400MM P.T.",
    weightTn: 0.052,
  },
  {
    code: "11144",
    name: "PLANCHA GALVANIZADA 2.80X1200X2400MM P.T.",
    weightTn: 0.063281,
  },
  {
    code: "8775",
    name: "PLANCHA GALVANIZADA 3.0X1200X2400MM P.T.",
    weightTn: 0.067823,
  },
  {
    code: "10168",
    name: "PLANCHA GALVANIZADA 4.20X1500X6000MM P.T.",
    weightTn: 0.2965,
  },
  {
    code: "9145",
    name: "PLANCHA EXPANDIDA NEGRA 3/8´´(10X20) X 1.33 X 1.60MM",
    weightTn: 0.011777,
  },
  {
    code: "9146",
    name: "PLANCHA EXPANDIDA NEGRA 1/2´´(12X30) X 1.33 X 1.65MM",
    weightTn: 0.008802,
  },
  {
    code: "9147",
    name: "PLANCHA EXPANDIDA GALVANIZADA 3/8´´(10X20) X 1.33 X 1.60MM",
    weightTn: 0.01178,
  },
  {
    code: "9148",
    name: "PLANCHA EXPANDIDA GALVANIZADA 1/2´´(12X30) X 1.33 X 1.65MM",
    weightTn: 0.0088,
  },
  {
    code: "9149",
    name: "PLANCHA EXPANDIDA INOX 304 3/8´´(10X20) X 1.33 X 1.60MM",
    weightTn: 0.011776,
  },
  {
    code: "9150",
    name: "PLANCHA EXPANDIDA INOX 304 1/2´´(12X30) X 1.33 X 1.65MM",
    weightTn: 0.008798,
  },
  {
    code: "4315",
    name: "PLANCHA ALUZINC LISA RAL9003 0.45X1220X3000MM P.T.",
    weightTn: 0.012923,
  },
  {
    code: "4103",
    name: "PLANCHA ALUZINC LISA RAL9003 0.50X1220X3000MM P.T.",
    weightTn: 0.014362,
  },
  {
    code: "11027",
    name: "BOBINA LAC 1.10X1219MM",
    weightTn: 179.18,
  },
  {
    code: "8635",
    name: "BOBINA LAC 1.12X1200MM",
    weightTn: 481.66,
  },
  {
    code: "9176",
    name: "BOBINA LAC 1.38X1199MM",
    weightTn: 201.77,
  },
  {
    code: "8647",
    name: "BOBINA LAC 1.65X1200MM",
    weightTn: 1299.11,
  },
  {
    code: "10284",
    name: "BOBINA LAC 1.68X1200MM",
    weightTn: 230.36,
  },
  {
    code: "8650",
    name: "BOBINA LAC 1.85X1200MM",
    weightTn: 12.77,
  },
  {
    code: "8653",
    name: "BOBINA LAC 1.90X1200MM",
    weightTn: 280.88,
  },
  {
    code: "8659",
    name: "BOBINA LAC 2.30X1200MM",
    weightTn: 419.44,
  },
  {
    code: "6066",
    name: "BOBINA LAC JIS 3132 SPHT1 2.30X1200MM",
    weightTn: 43.02,
  },
  {
    code: "8671",
    name: "BOBINA LAC 2.75X1200MM",
    weightTn: 272.45,
  },
  {
    code: "8683",
    name: "BOBINA LAC 3.00X1200MM",
    weightTn: 103.35,
  },
  {
    code: "10524",
    name: "BOBINA LAC 4.20X1200MM",
    weightTn: 26.03,
  },
  {
    code: "10077",
    name: "BOBINA LAF 0.40X1200MM",
    weightTn: 93.15,
  },
  {
    code: "9777",
    name: "BOBINA LAF 0.45X1200MM",
    weightTn: 61.55,
  },
  {
    code: "9780",
    name: "BOBINA LAF 0.50X1200MM",
    weightTn: 42.525,
  },
  {
    code: "9278",
    name: "BOBINA LAF 0.55X1200MM",
    weightTn: 114.315,
  },
  {
    code: "10359",
    name: "BOBINA LAF 0.60X1200MM",
    weightTn: 121.46,
  },
  {
    code: "9908",
    name: "BOBINA LAF 0.70X1200MM",
    weightTn: 101.99,
  },
  {
    code: "8946",
    name: "BOBINA LAF 0.75X1200MM",
    weightTn: 157.655,
  },
  {
    code: "9911",
    name: "BOBINA LAF 0.80X1200MM",
    weightTn: 94.09,
  },
  {
    code: "9284",
    name: "BOBINA LAF 0.85X1200MM",
    weightTn: 125.53,
  },
  {
    code: "10080",
    name: "BOBINA LAF 0.90X1200MM",
    weightTn: 20.425,
  },
  {
    code: "9287",
    name: "BOBINA LAF 0.95X1200MM",
    weightTn: 108.27,
  },
  {
    code: "9914",
    name: "BOBINA LAF 1.00X1200MM",
    weightTn: 105.44,
  },
  {
    code: "10292",
    name: "BOBINA LAF 1.12X1200MM",
    weightTn: 63.04,
  },
  {
    code: "10004",
    name: "BOBINA LAF 1.15X1200MM",
    weightTn: 300.99,
  },
  {
    code: "9290",
    name: "BOBINA LAF 1.45X1200MM",
    weightTn: 272.635,
  },
  {
    code: "10007",
    name: "BOBINA LAF 1.90X1200MM",
    weightTn: 123.47,
  },
  {
    code: "10946",
    name: "BOBINA LAF 2.00X1200MM",
    weightTn: 62.61,
  },
  {
    code: "8495",
    name: "BOBINA GALVANIZADA 0.30X1200MM",
    weightTn: 58.63,
  },
  {
    code: "8498",
    name: "BOBINA GALVANIZADA 0.40X1200MM",
    weightTn: 75.42,
  },
  {
    code: "8501",
    name: "BOBINA GALVANIZADA 0.45X1200MM",
    weightTn: 43.39,
  },
  {
    code: "8504",
    name: "BOBINA GALVANIZADA 0.50X1200MM",
    weightTn: 21.9,
  },
  {
    code: "8507",
    name: "BOBINA GALVANIZADA 0.55X1200MM",
    weightTn: 129.27,
  },
  {
    code: "8516",
    name: "BOBINA GALVANIZADA 0.70X1200MM",
    weightTn: 42.89,
  },
  {
    code: "8519",
    name: "BOBINA GALVANIZADA 0.75X1200MM",
    weightTn: 64.39,
  },
  {
    code: "8522",
    name: "BOBINA GALVANIZADA 0.80X1200MM",
    weightTn: 63.91,
  },
  {
    code: "8940",
    name: "BOBINA GALVANIZADA 0.83X1200MM",
    weightTn: 44.592,
  },
  {
    code: "5803",
    name: "BOBINA GALVANIZADA JIS G3302 SGCC 0.85X1200MM",
    weightTn: 10.56,
  },
  {
    code: "8531",
    name: "BOBINA GALVANIZADA 0.90X1200MM",
    weightTn: 30.49,
  },
  {
    code: "8689",
    name: "BOBINA GALVANIZADA 0.93X1200MM",
    weightTn: 203.626,
  },
  {
    code: "8534",
    name: "BOBINA GALVANIZADA 0.95X1200MM",
    weightTn: 51.26,
  },
  {
    code: "10908",
    name: "BOBINA GALVANIZADA 1.05X1200MM",
    weightTn: 29.774,
  },
  {
    code: "10358",
    name: "BOBINA GALVANIZADA 1.10X1200MM",
    weightTn: 52.73,
  },
  {
    code: "8543",
    name: "BOBINA GALVANIZADA 1.12X1200MM",
    weightTn: 988.78,
  },
  {
    code: "8546",
    name: "BOBINA GALVANIZADA 1.15X1200MM",
    weightTn: 102.4,
  },
  {
    code: "8549",
    name: "BOBINA GALVANIZADA 1.20X1200MM",
    weightTn: 10.75,
  },
  {
    code: "10911",
    name: "BOBINA GALVANIZADA 1.27X1200MM",
    weightTn: 33.25,
  },
  {
    code: "8552",
    name: "BOBINA GALVANIZADA 1.38X1200MM",
    weightTn: 171.74,
  },
  {
    code: "8555",
    name: "BOBINA GALVANIZADA 1.40X1200MM",
    weightTn: 291.832,
  },
  {
    code: "8567",
    name: "BOBINA GALVANIZADA 1.65X1200MM",
    weightTn: 389.39,
  },
  {
    code: "8584",
    name: "BOBINA GALVANIZADA 1.85X1200MM",
    weightTn: 137.19,
  },
  {
    code: "8590",
    name: "BOBINA GALVANIZADA 1.90X1200MM",
    weightTn: 622.96,
  },
  {
    code: "8596",
    name: "BOBINA GALVANIZADA 2.00X1200MM",
    weightTn: 31.54,
  },
  {
    code: "10195",
    name: "BOBINA GALVANIZADA 2.35X1200MM",
    weightTn: 412.23,
  },
  {
    code: "9303",
    name: "BOBINA GALVANIZADA 2.75X1000MM",
    weightTn: 54.438,
  },
  {
    code: "9306",
    name: "BOBINA GALVANIZADA 2.75X1200MM",
    weightTn: 193.764,
  },
  {
    code: "9534",
    name: "BOBINA GALVANIZADA 2.80X1000MM",
    weightTn: 93.544,
  },
  {
    code: "9220",
    name: "BOBINA GALVANIZADA 2.80X1500MM",
    weightTn: 174.875,
  },
  {
    code: "8614",
    name: "BOBINA GALVANIZADA 3.00X1200MM",
    weightTn: 67.74,
  },
  {
    code: "8943",
    name: "BOBINA ALUZINC 0.28X1220MM",
    weightTn: 132.104,
  },
  {
    code: "9056",
    name: "BOBINA ALUZINC 0.30X1220MM.",
    weightTn: 106.18,
  },
  {
    code: "9062",
    name: "BOBINA ALUZINC 0.35X1220MM",
    weightTn: 63.642,
  },
  {
    code: "9094",
    name: "BOBINA ALUZINC 0.38X1220MM",
    weightTn: 80.74,
  },
  {
    code: "9097",
    name: "BOBINA ALUZINC 0.40X1220MM.",
    weightTn: 59.616,
  },
  {
    code: "9067",
    name: "BOBINA ALUZINC 0.45X1220MM",
    weightTn: 4.47,
  },
  {
    code: "4694",
    name: "BOBINA ALUZINC ROJO RAL3002 0.28X1220MM",
    weightTn: 114.155,
  },
  {
    code: "3565",
    name: "BOBINA ALUZINC ROJO RAL3002 0.30X1220MM",
    weightTn: 31.29,
  },
  {
    code: "4695",
    name: "BOBINA ALUZINC ROJO RAL3002 0.33X1220MM",
    weightTn: 103.03,
  },
  {
    code: "3080",
    name: "BOBINA ALUZINC ROJO RAL3002 0.35X1220MM",
    weightTn: 177.345,
  },
  {
    code: "4696",
    name: "BOBINA ALUZINC ROJO RAL3002 0.38X1220MM",
    weightTn: 29.98,
  },
  {
    code: "3566",
    name: "BOBINA ALUZINC ROJO RAL3002 0.40X1220MM",
    weightTn: 107.325,
  },
  {
    code: "3567",
    name: "BOBINA ALUZINC ROJO RAL3002 0.45X1220MM",
    weightTn: 148.345,
  },
  {
    code: "5178",
    name: "BOBINA ALUZINC ROJO RAL3003 0.28X1220MM",
    weightTn: 22.675,
  },
  {
    code: "5157",
    name: "BOBINA ALUZINC ROJO RAL3003 0.30X1220MM",
    weightTn: 54.675,
  },
  {
    code: "4697",
    name: "BOBINA ALUZINC ROJO RAL3003 0.33X1220MM",
    weightTn: 23.785,
  },
  {
    code: "3568",
    name: "BOBINA ALUZINC ROJO RAL3003 0.35X1220MM",
    weightTn: 50.035,
  },
  {
    code: "5672",
    name: "BOBINA ALUZINC ROJO RAL3003 0.38X1220MM",
    weightTn: 33.295,
  },
  {
    code: "3569",
    name: "BOBINA ALUZINC ROJO RAL3003 0.40X1220MM",
    weightTn: 27.4,
  },
  {
    code: "5062",
    name: "BOBINA ALUZINC ROJO RAL3009 0.28X1220MM",
    weightTn: 70.125,
  },
  {
    code: "3571",
    name: "BOBINA ALUZINC ROJO RAL3009 0.30X1220MM",
    weightTn: 49.072,
  },
  {
    code: "5058",
    name: "BOBINA ALUZINC ROJO RAL3009 0.33X1220MM",
    weightTn: 46.09,
  },
  {
    code: "5625",
    name: "BOBINA ALUZINC ROJO RAL3009 0.35X1200MM",
    weightTn: 30.985,
  },
  {
    code: "3785",
    name: "BOBINA ALUZINC ROJO RAL3009 0.35X1220MM",
    weightTn: 59.005,
  },
  {
    code: "5161",
    name: "BOBINA ALUZINC ROJO RAL3009 0.38X1220MM",
    weightTn: 83.38,
  },
  {
    code: "3546",
    name: "BOBINA ALUZINC ROJO RAL3009 0.40X1220MM.",
    weightTn: 23.535,
  },
  {
    code: "9210",
    name: "BOBINA ALUZINC ROJO RAL3009 0.45X1220MM",
    weightTn: 96.23,
  },
  {
    code: "5054",
    name: "BOBINA ALUZINC ROJO RAL3020 0.28X1220MM",
    weightTn: 166.155,
  },
  {
    code: "8958",
    name: "BOBINA ALUZINC ROJO RAL3020 0.30X1220MM",
    weightTn: 28.24,
  },
  {
    code: "2236",
    name: "BOBINA ALUZINC LISA ROJO RAL3020 0.30X1220MM",
    weightTn: 48.895,
  },
  {
    code: "5066",
    name: "BOBINA ALUZINC ROJO RAL3020 0.33X1220MM",
    weightTn: 121.235,
  },
  {
    code: "3055",
    name: "BOBINA ALUZINC ROJO RAL3020 0.35X1220MM",
    weightTn: 35.275,
  },
  {
    code: "5186",
    name: "BOBINA ALUZINC ROJO RAL3020 0.38X1220MM",
    weightTn: 53.06,
  },
  {
    code: "3547",
    name: "BOBINA ALUZINC ROJO RAL3020 0.40X1220MM.",
    weightTn: 7.01,
  },
  {
    code: "3548",
    name: "BOBINA ALUZINC ROJO RAL3020 0.45X1220MM .",
    weightTn: 51.585,
  },
  {
    code: "4698",
    name: "BOBINA ALUZINC AZUL RAL5002 0.28X1220MM",
    weightTn: 34.93,
  },
  {
    code: "8970",
    name: "BOBINA ALUZINC AZUL RAL5002 0.30X1220MM",
    weightTn: 189.29,
  },
  {
    code: "4699",
    name: "BOBINA ALUZINC AZUL RAL5002 0.33X1220MM",
    weightTn: 69.066,
  },
  {
    code: "3544",
    name: "BOBINA ALUZINC AZUL RAL5002 0.35X1220MM.",
    weightTn: 29.31,
  },
  {
    code: "3058",
    name: "BOBINA ALUZINC AZUL RAL5002 0.35X1220MM",
    weightTn: 86.61,
  },
  {
    code: "4700",
    name: "BOBINA ALUZINC AZUL RAL5002 0.38X1220MM",
    weightTn: 84.1,
  },
  {
    code: "8959",
    name: "BOBINA ALUZINC AZUL RAL5009 0.40X1220MM",
    weightTn: 102.445,
  },
  {
    code: "3545",
    name: "BOBINA ALUZINC AZUL RAL5002 0.40X1220MM.",
    weightTn: 204.22,
  },
  {
    code: "3060",
    name: "BOBINA ALUZINC AZUL RAL5002 0.45X1220MM",
    weightTn: 45.03,
  },
  {
    code: "5070",
    name: "BOBINA ALUZINC AZUL RAL5009 0.28X1220MM",
    weightTn: 39.98,
  },
  {
    code: "3752",
    name: "BOBINA ALUZINC AZUL RAL5009 0.30X1220MM",
    weightTn: 33.756,
  },
  {
    code: "4701",
    name: "BOBINA ALUZINC AZUL RAL5009 0.38X1220MM",
    weightTn: 38.024,
  },
  {
    code: "4702",
    name: "BOBINA ALUZINC AZUL RAL5017 0.28X1220MM",
    weightTn: 97.65,
  },
  {
    code: "4703",
    name: "BOBINA ALUZINC AZUL RAL5017 0.30X1220MM",
    weightTn: 71.264,
  },
  {
    code: "4704",
    name: "BOBINA ALUZINC AZUL RAL5017 0.33X1220MM",
    weightTn: 73.146,
  },
  {
    code: "3561",
    name: "BOBINA ALUZINC AZUL RAL5017 0.35X1220MM",
    weightTn: 53.49,
  },
  {
    code: "7033",
    name: "BOBINA ALUZINC AZUL RAL5017 0.38X1220MM",
    weightTn: 95.305,
  },
  {
    code: "3562",
    name: "BOBINA ALUZINC AZUL RAL5017 0.40X1220MM",
    weightTn: 41.345,
  },
  {
    code: "6226",
    name: "BOBINA ALUZINC LISA VERDE RAL6002 0.28X1220MM",
    weightTn: 13.522,
  },
  {
    code: "9622",
    name: "BOBINA ALUZINC VERDE 6002 0.28X1220MM",
    weightTn: 4.6,
  },
  {
    code: "6230",
    name: "BOBINA ALUZINC LISA VERDE RAL6002 0.33X1220MM",
    weightTn: 76.196,
  },
  {
    code: "9102",
    name: "BOBINA ALUZINC VERDE RAL6002 0.35X1220MM",
    weightTn: 38.747,
  },
  {
    code: "4705",
    name: "BOBINA ALUZINC VERDE RAL6002 0.38X1220MM",
    weightTn: 46.605,
  },
  {
    code: "2238",
    name: "BOBINA ALUZINC LISA VERDE RAL6002 0.40X1220MM",
    weightTn: 4.455,
  },
  {
    code: "2679",
    name: "BOBINA ALUZINC LISA VERDE RAL6002 0.45X1220MM",
    weightTn: 8.906,
  },
  {
    code: "9211",
    name: "BOBINA ALUZINC VERDE RAL6002 0.45X1220MM",
    weightTn: 37.645,
  },
  {
    code: "9105",
    name: "BOBINA ALUZINC VERDE RAL6002 0.50X1220MM",
    weightTn: 25.295,
  },
  {
    code: "5090",
    name: "BOBINA ALUZINC VERDE RAL6035 0.28X1220MM",
    weightTn: 32.08,
  },
  {
    code: "3890",
    name: "BOBINA ALUZINC LISA VERDE RAL6035 0.30X1220MM",
    weightTn: 61.728,
  },
  {
    code: "5078",
    name: "BOBINA ALUZINC VERDE RAL6035 0.33X1220MM",
    weightTn: 44.164,
  },
  {
    code: "3549",
    name: "BOBINA ALUZINC VERDE RAL6035 0.35X1220MM.",
    weightTn: 73.1,
  },
  {
    code: "4706",
    name: "BOBINA ALUZINC VERDE RAL6035 0.38X1220MM",
    weightTn: 70.348,
  },
  {
    code: "3062",
    name: "BOBINA ALUZINC VERDE RAL6035 0.40X1220MM",
    weightTn: 46.386,
  },
  {
    code: "3063",
    name: "BOBINA ALUZINC VERDE RAL6035 0.45X1220MM",
    weightTn: 27.175,
  },
  {
    code: "2685",
    name: "BOBINA ALUZINC LISA VERDE RAL6035 0.50X1220MM",
    weightTn: 50.44,
  },
  {
    code: "10322",
    name: "BOBINA ALUZINC GRIS RAL7024 0.35X1220MM",
    weightTn: 52.8,
  },
  {
    code: "10325",
    name: "BOBINA ALUZINC GRIS RAL7024 0.40X1220MM",
    weightTn: 43.74,
  },
  {
    code: "8449",
    name: "BOBINA ALUZINC GRIS RAL7040 0.30X1220MM",
    weightTn: 58.87,
  },
  {
    code: "3067",
    name: "BOBINA ALUZINC GRIS RAL7040 0.35X1220MM",
    weightTn: 73.475,
  },
  {
    code: "7025",
    name: "BOBINA ALUZINC GRIS RAL7040 0.38X1220MM",
    weightTn: 14.906,
  },
  {
    code: "3068",
    name: "BOBINA ALUZINC GRIS RAL7040 0.40X1220MM",
    weightTn: 7.55,
  },
  {
    code: "5082",
    name: "BOBINA ALUZINC MARRON RAL8004 0.28X1220MM",
    weightTn: 80.548,
  },
  {
    code: "4148",
    name: "BOBINA ALUZINC MARRON RAL8004 0.30X1220MM",
    weightTn: 35.266,
  },
  {
    code: "4150",
    name: "BOBINA ALUZINC MARRON RAL8004 0.40X1220MM",
    weightTn: 31.745,
  },
  {
    code: "4151",
    name: "BOBINA ALUZINC MARRON RAL8004 0.45X1220MM",
    weightTn: 15.45,
  },
  {
    code: "5182",
    name: "BOBINA ALUZINC BLANCO RAL9003 0.28X1220MM",
    weightTn: 75.712,
  },
  {
    code: "3564",
    name: "BOBINA ALUZINC BLANCO RAL9003 0.30X1220MM",
    weightTn: 71.39,
  },
  {
    code: "5668",
    name: "BOBINA ALUZINC BLANCO RAL9003 0.33X1220MM",
    weightTn: 56.575,
  },
  {
    code: "3064",
    name: "BOBINA ALUZINC BLANCO RAL9003 0.35X1220MM",
    weightTn: 12.74,
  },
  {
    code: "7029",
    name: "BOBINA ALUZINC BLANCO RAL9003 0.38X1220MM",
    weightTn: 3.9,
  },
  {
    code: "3065",
    name: "BOBINA ALUZINC BLANCO RAL9003 0.40X1220MM",
    weightTn: 104.775,
  },
  {
    code: "3066",
    name: "BOBINA ALUZINC BLANCO RAL9003 0.45X1220MM",
    weightTn: 80.919,
  },
  {
    code: "8957",
    name: "BOBINA ALUZINC BLANCO RAL9003 0.50X1220MM",
    weightTn: 147.453,
  },
  {
    code: "10389",
    name: "BOBINA ALUZINC LADRILLO 0.30X1220MM",
    weightTn: 25.665,
  },
  {
    code: "10392",
    name: "BOBINA GALVANIZADA 0.10X900MM",
    weightTn: 7.682,
  },
  {
    code: "8850",
    name: "BOBINA GALVANIZADA ROJO 3020 0.18X900MM",
    weightTn: 378.725,
  },
  {
    code: "9723",
    name: "BOBINA LAC 1.60X1200MM",
    weightTn: 459.23,
  },
  {
    code: "6371",
    name: "PLANCHA ZINCADA ONDULADA. 0.18X800X3600 MM P.T.",
    weightTn: 0.004578,
  },
  {
    code: "10945",
    name: "PLANCHA ZINCADA ONDULADA LIVIANA 0.22X800X3600MM P.T.",
    weightTn: 0.004324,
  },
  {
    code: "11553",
    name: "PLANCHA ZINCADA ONDULADA ROJO RAL3020 0.18X800X3600MM P.T.",
    weightTn: 0.004578,
  },
  {
    code: "11554",
    name: "PLANCHA ZINCADA ONDULADA LIVIANA ROJO RAL3020 0.20X800X3600MM P.T.",
    weightTn: 0.005087,
  },
  {
    code: "5595",
    name: "PLANCHA ZINCADA ONDULADA ROJO RAL3020 0.22X800X3600 P.T.",
    weightTn: 0.005595,
  },
  {
    code: "10087",
    name: "PLANCHA ZINCADA ONDU LIV ROJO RAL3020 0.22X800X3600MM P.T.",
    weightTn: 0.005263,
  },
  {
    code: "11369",
    name: "PLANCHA ZINCADA ONDULADA AZUL RAL5002 0.18X800X3600MM P.T.",
    weightTn: 0.004324,
  },
  {
    code: "5591",
    name: "PLANCHA ZINCADA ONDULADA AZUL RAL5002 0.22X800X3600MM P.T.",
    weightTn: 0.005595,
  },
  {
    code: "10088",
    name: "PLANCHA ZINCADA ONDU LIV AZUL RAL5002 0.22X800X3600MM P.T.",
    weightTn: 0.005263,
  },
  {
    code: "10089",
    name: "PLANCHA ZINCADA ONDU LIV VERDE RAL6002 0.22X800X3600MM P.T.",
    weightTn: 0.005545,
  },
  {
    code: "9961",
    name: "PLANCHA ZINCADA ONDULADA VERDE RAL6002 0.22X800X3600MM P.T.",
    weightTn: 0.005595,
  },
  {
    code: "10076",
    name: "PLANCHA ZINCADA ONDULADA LIVIANA 0.25X800X3600MM P.T.",
    weightTn: 0.005952,
  },
  {
    code: "6377",
    name: "PLANCHA ZINCADA ONDULADA. 0.25X800X3600 MM P.T.",
    weightTn: 0.006359,
  },
  {
    code: "5597",
    name: "PLANCHA ZINCADA ONDULADA ROJO RAL3020 0.25X800X3600 P.T.",
    weightTn: 0.006359,
  },
  {
    code: "5593",
    name: "PLANCHA ZINCADA ONDULADA AZUL RAL5002 0.25X800X3600MM P.T.",
    weightTn: 0.006326,
  },
  {
    code: "10049",
    name: "PLANCHA ZINCADA ONDULADA VERDE RAL6002 0.25X800X3600MM P.T.",
    weightTn: 0.006358,
  },
  {
    code: "10003",
    name: "PLANCHA ZINCADA ONDULADA AZUL RAL5002 0.30X800X3600MM P.T.",
    weightTn: 0.00763,
  },
  {
    code: "10050",
    name: "PLANCHA ZINCADA ONDULADA VERDE RAL6002 0.30X800X3600MM P.T.",
    weightTn: 0.00763,
  },
  {
    code: "7384",
    name: "COBERTURA ALUZINC NATURAL JJTR4 0.25X40MMX1.02MX6M",
    weightTn: 0.014366,
  },
  {
    code: "7386",
    name: "COBERTURA ALUZINC AZUL RAL5017 JJTR4 0.28X40MMX1.02MX6M",
    weightTn: 0.016092,
  },
  {
    code: "7387",
    name: "COBERTURA ALUZINC MARRON RAL8004 JJTR4 0.28X40MMX1.02MX6M",
    weightTn: 0.016088,
  },
  {
    code: "7389",
    name: "COBERTURA ALUZINC MARRON RAL8004 JJTR4 0.30X40MMX1.02MX6M",
    weightTn: 0.01725,
  },
  {
    code: "6437",
    name: "COBERTURA ALUZINC VERDE RAL6002 JJTR4 0.35X40MMX1.02X6M",
    weightTn: 0.020243,
  },
  {
    code: "10581",
    name: "COBERTURA ALUZINC NATURAL JJTR4 0.45X40MMX1.02MX3.6M",
    weightTn: 0.015519,
  },
  {
    code: "11559",
    name: "COBERTURA ALUZINC BLANCA RAL9003 JJTR4 0.45X40MMX1.02MX6M",
    weightTn: 0.02584,
  },
  {
    code: "6667",
    name: "TUBO ACERO LAC A500 GRA Ø3/4´´X1.5X6.0M P.T.",
    weightTn: 0.005593,
  },
  {
    code: "6360",
    name: "TUBO ACERO LAC A500 GRA Ø3/4´´X1.8X6.0M P.T.",
    weightTn: 0.002,
  },
  {
    code: "6737",
    name: "TUBO ACERO LAC A500 GRA Ø3/4´´X2.0X6.0M P.T.",
    weightTn: 0.007303,
  },
  {
    code: "6666",
    name: "TUBO ACERO LAC A500 GRA Ø1/2´´X1.5X6.0M P.T.",
    weightTn: 0.004394,
  },
  {
    code: "6736",
    name: "TUBO ACERO LAC A500 GRA Ø1/2´´X2.0X6.0M P.T.",
    weightTn: 0.005723,
  },
  {
    code: "6668",
    name: "TUBO ACERO LAC A500 GRA Ø1´´X1.5X6.0M P.T.",
    weightTn: 0.00708,
  },
  {
    code: "6740",
    name: "TUBO ACERO LAC A500 GRA Ø1´´X1.8X6.0M P.T.",
    weightTn: 0.008412,
  },
  {
    code: "6741",
    name: "TUBO ACERO LAC A500 GRA Ø1´´X2.0X6.0M P.T.",
    weightTn: 0.009293,
  },
  {
    code: "8436",
    name: "TUBO ACERO LAC A500 GRA Ø1´´X2.3X6.0M P.T.",
    weightTn: 0.010586,
  },
  {
    code: "4939",
    name: "TUBO ACERO LAC A500 GRA Ø1´´X2.5X6.0M P.T.",
    weightTn: 0.010125,
  },
  {
    code: "6669",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/4´´X1.5X6.0M P.T.",
    weightTn: 0.009035,
  },
  {
    code: "6742",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/4´´X1.8X6.0M P.T.",
    weightTn: 0.010758,
  },
  {
    code: "6743",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/4´´X2.0X6.0M P.T.",
    weightTn: 0.011895,
  },
  {
    code: "8437",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/4´´X2.3X6.0M P.T.",
    weightTn: 0.01358,
  },
  {
    code: "5246",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/4´´X2.5X6.0M P.T.",
    weightTn: 0.014683,
  },
  {
    code: "6632",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/4´´X3.0X6.0M P.T.",
    weightTn: 0.017401,
  },
  {
    code: "7332",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/4´´X3.5X6.0M P.T.",
    weightTn: 0.020047,
  },
  {
    code: "6670",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/2´´X1.5X6.0M P.T.",
    weightTn: 0.010388,
  },
  {
    code: "6772",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/2´´X2.0X6M P.T.",
    weightTn: 0.013705,
  },
  {
    code: "5247",
    name: "TUBO ACERO LAC A500 GRA 1 1/2´´X2.5X6.0M P.T.",
    weightTn: 0.016945,
  },
  {
    code: "6633",
    name: "TUBO ACERO LAC A500 GRA Ø1 1/2´´X3.0X6.0M P.T.",
    weightTn: 0.02011,
  },
  {
    code: "6744",
    name: "TUBO ACERO LAC A500 GRA Ø2´´X1.5X6.0M P.T.",
    weightTn: 0.013042,
  },
  {
    code: "6361",
    name: "TUBO ACERO LAC A500 GRA Ø2´´X1.8X6.0M P.T.",
    weightTn: 0.015578,
  },
  {
    code: "6745",
    name: "TUBO ACERO LAC A500 GRA Ø2´´X2.0X6.0M P.T.",
    weightTn: 0.017252,
  },
  {
    code: "4940",
    name: "TUBO ACERO LAC A500 GRA Ø2´´X2.5X6.0M P.T.",
    weightTn: 0.021383,
  },
  {
    code: "6746",
    name: "TUBO ACERO LAC A500 GRA Ø2´´X3.0X6.0M P.T.",
    weightTn: 0.025434,
  },
  {
    code: "4941",
    name: "TUBO ACERO LAC A500 GRA Ø2 1/2´´X2.5X6M P.T.",
    weightTn: 0.026095,
  },
  {
    code: "6748",
    name: "TUBO ACERO LAC A500 GRA Ø2 1/2´´X3.0X6M P.T.",
    weightTn: 0.031072,
  },
  {
    code: "6749",
    name: "TUBO ACERO LAC A500 GRA Ø3´´X2.0X6.0M P.T.",
    weightTn: 0.025716,
  },
  {
    code: "6750",
    name: "TUBO ACERO LAC A500 GRA Ø3´´X2.5X6.0M P.T.",
    weightTn: 0.03196,
  },
  {
    code: "5503",
    name: "TUBO ACERO LAC A500 GRA Ø3´´X3.0X6.0M P.T.",
    weightTn: 0.038217,
  },
  {
    code: "7127",
    name: "TUBO ACERO LAC A500 GRA Ø4´´X2.0X6.0M P.T.",
    weightTn: 0.033236,
  },
  {
    code: "5248",
    name: "TUBO ACERO LAC A500 GRA Ø4´´X2.5X6.0M P.T.",
    weightTn: 0.041346,
  },
  {
    code: "5505",
    name: "TUBO ACERO LAC A500 GRA Ø4´´X3.0X6.0M P.T.",
    weightTn: 0.049427,
  },
  {
    code: "6947",
    name: "TUBO ACERO LAC A500 GRA Ø6´´X3.0X6.0M P.T.",
    weightTn: 0.072802,
  },
  {
    code: "7215",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 25X1.2X6.0M P.T.",
    weightTn: 0.005442,
  },
  {
    code: "5249",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 25X1.5X6.0M P.T.",
    weightTn: 0.006735,
  },
  {
    code: "5038",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 25X1.8X6.0M P.T.",
    weightTn: 0.008,
  },
  {
    code: "5250",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 25X2.0X6.0M P.T.",
    weightTn: 0.008831,
  },
  {
    code: "11370",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 30X1.2X6.0M P.T.",
    weightTn: 0.006572,
  },
  {
    code: "6739",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 38X1.8X6.0M P.T.",
    weightTn: 0.012414,
  },
  {
    code: "5353",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 30X1.8X6.0M P.T.",
    weightTn: 0.009699,
  },
  {
    code: "6738",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 30X2.0X6.0M P.T.",
    weightTn: 0.010684,
  },
  {
    code: "10494",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 1 1/4´´X1.2X6.0M P.T.",
    weightTn: 0.006978,
  },
  {
    code: "6752",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 38X1.5X6.0M P.T.",
    weightTn: 0.010411,
  },
  {
    code: "6753",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 38X2.0X6.0M P.T.",
    weightTn: 0.013734,
  },
  {
    code: "7216",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 38X1.2X6.0M P.T.",
    weightTn: 0.008382,
  },
  {
    code: "7217",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 50X1.2X6.0M P.T.",
    weightTn: 0.011093,
  },
  {
    code: "5507",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 50X1.5X6.0M P.T.",
    weightTn: 0.013806,
  },
  {
    code: "5508",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 50X1.8X6.0M P.T.",
    weightTn: 0.016484,
  },
  {
    code: "5251",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 50X2.0X6.0M P.T.",
    weightTn: 0.018257,
  },
  {
    code: "8440",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 1 1/2´´X2.3X6.0M P.T.",
    weightTn: 0.014867,
  },
  {
    code: "5352",
    name: "TUBO ACERO CUADRADO LAC A500 GRA 100X2.5X6.0M P.T.",
    weightTn: 0.046154,
  },
  {
    code: "7218",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 25X50X1.2X6.0M P.T.",
    weightTn: 0.00827,
  },
  {
    code: "4224",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 25X50X1.5X6.0M P.T.",
    weightTn: 0.010273,
  },
  {
    code: "4932",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 25X50X1.8X6.0M P.T.",
    weightTn: 0.012237,
  },
  {
    code: "4225",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 25X50X2.0X6.0M P.T.",
    weightTn: 0.001,
  },
  {
    code: "7219",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 40X60X1.2X6.0M P.T.",
    weightTn: 0.011097,
  },
  {
    code: "4226",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 40X60X1.5X6.0M P.T.",
    weightTn: 0.013921,
  },
  {
    code: "4227",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 40X60X1.8X6.0M P.T.",
    weightTn: 0.016485,
  },
  {
    code: "5253",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 40X60X2.0X6.0M P.T.",
    weightTn: 0.018256,
  },
  {
    code: "5254",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 40X80X2.0X6.0M P.T.",
    weightTn: 0.022027,
  },
  {
    code: "4934",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 40X80X2.5X6.0M P.T.",
    weightTn: 0.027334,
  },
  {
    code: "5255",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 40X80X3.0X6.0M P.T.",
    weightTn: 0.032598,
  },
  {
    code: "7334",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 40X80X3.5X6.0M P.T.",
    weightTn: 0.037767,
  },
  {
    code: "4935",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 50X100X2.0X6.0M P.T.",
    weightTn: 0.027668,
  },
  {
    code: "5901",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 50X100X2.5X6.0M P.T.",
    weightTn: 0.03442,
  },
  {
    code: "4936",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 50X100X3.0X6.0M P.T.",
    weightTn: 0.041057,
  },
  {
    code: "7102",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 50X100X4.5X6.0M P.T.",
    weightTn: 0.061,
  },
  {
    code: "5902",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 50X150X2.5X6.0M P.T.",
    weightTn: 0.046193,
  },
  {
    code: "5904",
    name: "TUBO ACERO RECTANGULAR LAC A500 GRA 50X150X4.5X6.0M P.T.",
    weightTn: 0.081827,
  },
  {
    code: "10763",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1/2´´(ØE 21.3)X1.2X6M P.T.",
    weightTn: 0.003567,
  },
  {
    code: "10767",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1/2´´(ØE 21.3)X1.8X6M P.T.",
    weightTn: 0.005195,
  },
  {
    code: "5514",
    name: "TUBO GALVANIZADO 120 A500 GRA Ø3/4´´(DE 26.7)X1.2X6M P.T.",
    weightTn: 0.004611,
  },
  {
    code: "10773",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø3/4´´(ØE26.7)X1.5X6M P.T.",
    weightTn: 0.004,
  },
  {
    code: "10775",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø3/4´´(ØE26.7)X1.8X6M P.T.",
    weightTn: 0.006632,
  },
  {
    code: "10777",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø3/4´´(ØE26.7)X2.0X6M P.T.",
    weightTn: 0.007667,
  },
  {
    code: "10780",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1´´(ØE33.4)X1.2X6M P.T.",
    weightTn: 0.005,
  },
  {
    code: "7152",
    name: "TUBO GALVANIZADO 120 LAC A500 GRA Ø1´´(33.4MM)X1.2X6M P.T.",
    weightTn: 0.005,
  },
  {
    code: "10782",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1´´(ØE33.4)X1.5X6M P.T.",
    weightTn: 0.007053,
  },
  {
    code: "10784",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1´´(ØE33.4)X1.8X6M P.T.",
    weightTn: 0.008417,
  },
  {
    code: "6608",
    name: "TUBO GALV. 120 LAC A500 GRA Ø1´´(DE 33.4)X2.5X6M P.T.",
    weightTn: 0.011774,
  },
  {
    code: "10790",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/4´´(ØE42.2)X1.2X6M P.T.",
    weightTn: 0.00728,
  },
  {
    code: "10792",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/4´´(ØE42.2)X1.5X6M P.T.",
    weightTn: 0.009034,
  },
  {
    code: "10794",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/4´´(ØE42.2)X1.8X6M P.T.",
    weightTn: 0.01076,
  },
  {
    code: "10796",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/4´´(ØE42.2)X2.0X6M P.T.",
    weightTn: 0.011896,
  },
  {
    code: "10797",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/4´´(ØE42.2)X2.5X6M P.T.",
    weightTn: 0.014552,
  },
  {
    code: "7297",
    name: "TUBO GALV. 120 A500 GRA Ø1 1/4´´(DE 42.2MM)X2.5X6M P.T.",
    weightTn: 0.015127,
  },
  {
    code: "7097",
    name: "TUBO GALV. 120 LAC A500 GRA Ø1 1/4´´(DE 42.2MM)X3.0X6M P.T.",
    weightTn: 0.017924,
  },
  {
    code: "10801",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/2´´(ØE 48.3)X1.5X6M P.T.",
    weightTn: 0.010387,
  },
  {
    code: "10803",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/2´´(ØE 48.3)X1.8X6M P.T.",
    weightTn: 0.012385,
  },
  {
    code: "10805",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/2´´(ØE 48.3)X2.0X6M P.T.",
    weightTn: 0.013702,
  },
  {
    code: "10806",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø1 1/2´´(ØE 48.3)X2.5X6M P.T.",
    weightTn: 0.016942,
  },
  {
    code: "10810",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø2´´(ØE60.3)X1.8X6M P.T.",
    weightTn: 0.015581,
  },
  {
    code: "10814",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø2´´(ØE60.3)X2.5X6M P.T.",
    weightTn: 0.001,
  },
  {
    code: "10816",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø2 1/2´´(ØE73.0)X1.5X6M P.T.",
    weightTn: 0.01587,
  },
  {
    code: "10817",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø2 1/2´´(ØE73.0)X1.8X6M P.T.",
    weightTn: 0.019,
  },
  {
    code: "10829",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø3´´(ØE88.9)X3.0X6M P.T.",
    weightTn: 0.037,
  },
  {
    code: "10834",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø4´´(ØE114.3)X2.5X6M P.T.",
    weightTn: 0.0405,
  },
  {
    code: "10836",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø4´´(ØE114.3)X3.0X6M P.T.",
    weightTn: 0.049375,
  },
  {
    code: "10841",
    name: "TUBO REDONDO GALVANIZADO A500 GRA Ø6´´(ØE 168.3)X3.0X6M P.T.",
    weightTn: 0.0732,
  },
  {
    code: "6958",
    name: "TUBO GALV 120 LAC A500 GRA Ø6´´(DE 167)X4.5X6M P.T.",
    weightTn: 0.111473,
  },
  {
    code: "10709",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 25X25X1.2X6M P.T.",
    weightTn: 0.005443,
  },
  {
    code: "5129",
    name: "TUBO CUADRADO GALVANIZADO 120 LAC A500 GRA 25X25X1.2X6M P.T.",
    weightTn: 0.005606,
  },
  {
    code: "10711",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 25X25X1.5X6M P.T.",
    weightTn: 0.006715,
  },
  {
    code: "10281",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 25X25X1.8X6M P.T.",
    weightTn: 0.00816,
  },
  {
    code: "9256",
    name: "TUBO CUADRADO GALVANIZADO 120 LAC A500 GRA 30X30X0.9X6M P.T.",
    weightTn: 0.005083,
  },
  {
    code: "10718",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 30X30X1.2X6M P.T.",
    weightTn: 0.006572,
  },
  {
    code: "5132",
    name: "TUBO CUADRADO GALVANIZADO 120 LAC A500 GRA 30X30X1.2X6M P.T.",
    weightTn: 0.00675,
  },
  {
    code: "10722",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 30X30X1.8X6M P.T.",
    weightTn: 0.0096,
  },
  {
    code: "11375",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 38X38X1.2X6M P.T.",
    weightTn: 0.008383,
  },
  {
    code: "10731",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 1 1/2´´X1 1/2´´X1.2X6M P.T.",
    weightTn: 0.009,
  },
  {
    code: "5920",
    name: "TUBO CUADRADO GALV 120 A500 GRA 1 1/2´´X1 1/2´´X1.2X6M P.T.",
    weightTn: 0.008333,
  },
  {
    code: "10727",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 38X38X1.5X6M P.T.",
    weightTn: 0.010411,
  },
  {
    code: "10729",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 38X38X1.8X6M P.T.",
    weightTn: 0.012416,
  },
  {
    code: "5922",
    name: "TUBO CUADRADO GALV 120 A500 GRA 1 1/2´´X1 1/2´´X1.8X6M P.T.",
    weightTn: 0.013,
  },
  {
    code: "10730",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 38X38X2.0X6M P.T.",
    weightTn: 0.013739,
  },
  {
    code: "7213",
    name: "TUBO CUADRADO GALVANIZADO 120 A500 GRA 50X50X1.2X6M P.T.",
    weightTn: 0.011432,
  },
  {
    code: "10741",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 50X50X1.5X6M P.T.",
    weightTn: 0.013805,
  },
  {
    code: "10746",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 50X50X2.5X6M P.T.",
    weightTn: 0.022643,
  },
  {
    code: "10758",
    name: "TUBO CUADRADO GALVANIZADO A500 GRA 100X100X2.5X6M P.T.",
    weightTn: 0.0455,
  },
  {
    code: "5534",
    name: "TUBO CUADRADO GALVANIZADO 120 A500 GRA 100X100X4.5X6M P.T.",
    weightTn: 0.083,
  },
  {
    code: "10651",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 25X50X1.2X6M P.T.",
    weightTn: 0.0072,
  },
  {
    code: "10654",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 25X50X1.5X6M P.T.",
    weightTn: 0.01027,
  },
  {
    code: "10656",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 25X50X1.8X6M P.T.",
    weightTn: 0.012327,
  },
  {
    code: "10658",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 25X50X2.0X6M P.T.",
    weightTn: 0.013544,
  },
  {
    code: "10660",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 40X60X1.2X6M P.T.",
    weightTn: 0.011099,
  },
  {
    code: "10662",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 40X60X1.5X6M P.T.",
    weightTn: 0.013805,
  },
  {
    code: "10664",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 40X60X1.8X6M P.T.",
    weightTn: 0.016484,
  },
  {
    code: "10666",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 40X60X2.0X6M P.T.",
    weightTn: 0.018257,
  },
  {
    code: "10673",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 40X80X2.0X6M P.T.",
    weightTn: 0.022028,
  },
  {
    code: "10674",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 40X80X2.5X6M P.T.",
    weightTn: 0.027364,
  },
  {
    code: "10675",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 40X80X3.0X6M P.T.",
    weightTn: 0.032596,
  },
  {
    code: "5929",
    name: "TUBO RECTANGULAR GALV 120 LAC A500 GRA 40X80X3.0X6M P.T.",
    weightTn: 0.033562,
  },
  {
    code: "5537",
    name: "TUBO RECTANGULAR GALVANIZADO 120 A500 GRA 40X80X4.5X6M P.T.",
    weightTn: 0.049336,
  },
  {
    code: "10688",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 50X100X2.0X6M P.T.",
    weightTn: 0.027692,
  },
  {
    code: "10690",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 50X100X2.5X6M P.T.",
    weightTn: 0.034417,
  },
  {
    code: "10699",
    name: "TUBO RECTANGULAR GALVANIZADO A500 GRA 50X150X3.0X6M P.T.",
    weightTn: 0.056,
  },
  {
    code: "5541",
    name: "TUBO RECTANGULAR GALVANIZADO 120 A500 GRA 50X150X3.0X6 P.T.",
    weightTn: 0.0575,
  },
  {
    code: "5543",
    name: "TUBO RECTANGULAR GALVANIZADO 120 A500 GRA 50X150X4.5X6 P.T.",
    weightTn: 0.084299,
  },
  {
    code: "1557",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø 1/2´´X2.77X6M",
    weightTn: 0.007621,
  },
  {
    code: "1559",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø1´´X3.38X6M",
    weightTn: 0.015,
  },
  {
    code: "1560",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø1 1/4´´X3.56X6M",
    weightTn: 0.02034,
  },
  {
    code: "1561",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø1 1/2´´X3.68X6M",
    weightTn: 0.0243,
  },
  {
    code: "1562",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø2´´X3.91X6M",
    weightTn: 0.03264,
  },
  {
    code: "1563",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø2 1/2´´X5.16X6M",
    weightTn: 0.051776,
  },
  {
    code: "1564",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø3´´X5.49X6M",
    weightTn: 0.06774,
  },
  {
    code: "1565",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø4´´X6.02X6M",
    weightTn: 0.09648,
  },
  {
    code: "1566",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø5´´X6.55X6M",
    weightTn: 0.130621,
  },
  {
    code: "1814",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø6´´X7.11X6M",
    weightTn: 0.17025,
  },
  {
    code: "1815",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø8´´X8.18X6M",
    weightTn: 0.254944,
  },
  {
    code: "4274",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø 14´´X11.1X6M",
    weightTn: 0.567299,
  },
  {
    code: "4275",
    name: "TUBO ACERO S/C A53/A106/API5L SCH40 GRB Ø 16´´X12.7X6M",
    weightTn: 0.739857,
  },
  {
    code: "3759",
    name: "TUBO ACERO C/C A53/A106/API5L SCH40 GRB Ø20´´X15.09X12M",
    weightTn: 2.20125,
  },
  {
    code: "1908",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø1/2´´X3.73X6M",
    weightTn: 0.009729,
  },
  {
    code: "1909",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø3/4´´X3.91X6M",
    weightTn: 0.013141,
  },
  {
    code: "1910",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø1´´X4.55X6M",
    weightTn: 0.019366,
  },
  {
    code: "1911",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø1-1/4´´X4.85X6M",
    weightTn: 0.026635,
  },
  {
    code: "1912",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø1 1/2´´X5.08X6M",
    weightTn: 0.032394,
  },
  {
    code: "1913",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø2´´X5.54X6M",
    weightTn: 0.044821,
  },
  {
    code: "1914",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø2 1/2´´X7.01X6M",
    weightTn: 0.068401,
  },
  {
    code: "1915",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø3´´X7.62X6M",
    weightTn: 0.091505,
  },
  {
    code: "1916",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø4´´X8.56X6M",
    weightTn: 0.13375,
  },
  {
    code: "2460",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø5´´X9.52X6.0M",
    weightTn: 0.185677,
  },
  {
    code: "9218",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø6´´X10.97X6M",
    weightTn: 0.255378,
  },
  {
    code: "2429",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø8´´X12.7X6M",
    weightTn: 0.387837,
  },
  {
    code: "9315",
    name: "TUBO ACERO S/C A53/A106/API5L SCH80 GRB Ø10´´X15.09X6M",
    weightTn: 0.575868,
  },
  {
    code: "5467",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø 1/2´´X4.78X6M",
    weightTn: 0.011619,
  },
  {
    code: "6776",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø1´´X6.35X6M",
    weightTn: 0.025455,
  },
  {
    code: "5468",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø1 1/2´´X7.14X6M",
    weightTn: 0.04353,
  },
  {
    code: "5469",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø2´´X8.74X6M",
    weightTn: 0.066642,
  },
  {
    code: "2820",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø2 1/2´´X9.53X6M",
    weightTn: 0.089474,
  },
  {
    code: "2821",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø3´´X11.13X6M",
    weightTn: 0.128093,
  },
  {
    code: "5470",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø4´´X13.49X6M",
    weightTn: 0.2014,
  },
  {
    code: "5471",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø6´´X18.26X6M",
    weightTn: 0.40544,
  },
  {
    code: "2824",
    name: "TUBO ACERO S/C A53/A106/API5L SCH160 GRB Ø10´´X28.58X6M",
    weightTn: 1.034,
  },
  {
    code: "2876",
    name: "TUBO ACERO S/C A192 CALD Ø1 1/2´´X2.60X9.144M",
    weightTn: 0.023729,
  },
  {
    code: "4287",
    name: "TUBO ACERO S/C A192 CALD Ø2 1/2´´X2.9X11M",
    weightTn: 0.05511,
  },
  {
    code: "9989",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX10.05M",
    weightTn: 0.342,
  },
  {
    code: "9990",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX10.10M",
    weightTn: 0.343778,
  },
  {
    code: "9991",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX10.15M",
    weightTn: 0.3455,
  },
  {
    code: "9993",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX10.30M",
    weightTn: 0.350333,
  },
  {
    code: "9715",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX11.35M",
    weightTn: 0.386,
  },
  {
    code: "9417",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX11.45M",
    weightTn: 0.3895,
  },
  {
    code: "9444",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX11.50M",
    weightTn: 0.391333,
  },
  {
    code: "9443",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX11.55M",
    weightTn: 0.393231,
  },
  {
    code: "9415",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX11.6M",
    weightTn: 0.3946,
  },
  {
    code: "10125",
    name: "BARRA HUECA SAE 1020 Ø89X20MMX11.80M",
    weightTn: 0.402,
  },
  {
    code: "9602",
    name: "BARRA HUECA SAE 1020 Ø127X14MMX10M",
    weightTn: 0.390222,
  },
  {
    code: "9603",
    name: "BARRA HUECA SAE 1020 Ø127X14MMX10.1M",
    weightTn: 0.394174,
  },
  {
    code: "9647",
    name: "BARRA HUECA SAE 1020 Ø140X35MMX7.50M",
    weightTn: 0.679625,
  },
  {
    code: "9734",
    name: "BARRA HUECA SAE 1020 Ø152X25MMX8.55M",
    weightTn: 0.67,
  },
  {
    code: "9651",
    name: "BARRA HUECA SAE 1020 Ø159X50MMX11.25M",
    weightTn: 1.512125,
  },
  {
    code: "9659",
    name: "BARRA HUECA SAE 1020 Ø168X35MMX7.00M",
    weightTn: 0.8035,
  },
  {
    code: "9450",
    name: "BARRA HUECA SAE 1020 Ø203X50MMX8.15M",
    weightTn: 1.537,
  },
  {
    code: "9449",
    name: "BARRA HUECA SAE 1020 Ø203X50MMX8.20M",
    weightTn: 1.547,
  },
  {
    code: "9452",
    name: "BARRA HUECA SAE 1020 Ø203X50MMX8.25M",
    weightTn: 1.5566,
  },
  {
    code: "9971",
    name: "BARRA HUECA SAE 1020 Ø254X50MMX7.35M",
    weightTn: 1.849,
  },
  {
    code: "9431",
    name: "BARRA HUECA SAE 1020 Ø254X50MMX7.50M",
    weightTn: 1.886667,
  },
  {
    code: "9972",
    name: "BARRA HUECA SAE 1020 Ø254X50MMX7.55M",
    weightTn: 1.899,
  },
  {
    code: "9409",
    name: "BARRA HUECA SAE 1020 Ø254X50MMX7.6M",
    weightTn: 1.911556,
  },
  {
    code: "9407",
    name: "BARRA HUECA SAE 1020 Ø254X50MMX7.65M",
    weightTn: 1.9245,
  },
  {
    code: "9408",
    name: "BARRA HUECA SAE 1020 Ø254X50MMX7.7M",
    weightTn: 1.937,
  },
  {
    code: "9430",
    name: "BARRA HUECA SAE 1020 Ø254X50MMX7.75M",
    weightTn: 1.949429,
  },
  {
    code: "9396",
    name: "BARRA HUECA SAE 1020 Ø254X25MMX8.56M",
    weightTn: 1.208,
  },
  {
    code: "9427",
    name: "BARRA HUECA SAE 1020 Ø254X25MMX8.76M",
    weightTn: 1.237,
  },
  {
    code: "9403",
    name: "BARRA HUECA SAE 1020 Ø254X25MMX8.85M",
    weightTn: 1.2495,
  },
  {
    code: "9404",
    name: "BARRA HUECA SAE 1020 Ø254X25MMX8.99M",
    weightTn: 1.269,
  },
  {
    code: "9400",
    name: "BARRA HUECA SAE 1020 Ø254X25MMX9.05M",
    weightTn: 1.278,
  },
  {
    code: "9405",
    name: "BARRA HUECA SAE 1020 Ø254X25MMX9.1M",
    weightTn: 1.285,
  },
  {
    code: "9395",
    name: "BARRA HUECA SAE 1020 Ø254X25MMX9.13M",
    weightTn: 1.289,
  },
  {
    code: "9399",
    name: "BARRA HUECA SAE 1020 Ø254X25MMX9.19M",
    weightTn: 1.2975,
  },
  {
    code: "9433",
    name: "BARRA HUECA SAE 1020 Ø254X80MMX6.20M",
    weightTn: 2.1285,
  },
  {
    code: "9564",
    name: "BARRA HUECA SAE 1020 Ø254X80MMX6.30M",
    weightTn: 2.163,
  },
  {
    code: "9565",
    name: "BARRA HUECA SAE 1020 Ø254X80MMX6.45M",
    weightTn: 2.214,
  },
  {
    code: "9567",
    name: "BARRA HUECA SAE 1020 Ø254X80MMX6.80M",
    weightTn: 2.334,
  },
  {
    code: "10104",
    name: "BARRA HUECA SAE 1020 Ø299X50MMX9.80M",
    weightTn: 3.009,
  },
  {
    code: "9442",
    name: "BARRA HUECA SAE 1020 Ø299X50MMX10.10M",
    weightTn: 3.101,
  },
  {
    code: "9446",
    name: "BARRA HUECA SAE 1020 Ø299X50MMX10.15M",
    weightTn: 3.117,
  },
  {
    code: "9441",
    name: "BARRA HUECA SAE 1020 Ø299X50MMX10.20M",
    weightTn: 3.1318,
  },
  {
    code: "9668",
    name: "BARRA HUECA SAE 1020 Ø299X25MMX6.20M",
    weightTn: 1.047429,
  },
  {
    code: "9673",
    name: "BARRA HUECA SAE 1020 Ø299X25MMX7.90M",
    weightTn: 1.3345,
  },
  {
    code: "10102",
    name: "BARRA HUECA SAE 1020 Ø299X25MMX8.00M",
    weightTn: 1.351,
  },
  {
    code: "9437",
    name: "BARRA HUECA SAE 1020 Ø299X25MMX8.86M",
    weightTn: 1.49675,
  },
  {
    code: "9675",
    name: "BARRA HUECA SAE 1020 Ø299X25MMX9.10M",
    weightTn: 1.537333,
  },
  {
    code: "10101",
    name: "BARRA HUECA SAE 1020 Ø299X25MMX9.30M",
    weightTn: 1.571,
  },
  {
    code: "8316",
    name: "EJE SAE 1020 Ø25MM X 6.0M",
    weightTn: 0.023119,
  },
  {
    code: "8327",
    name: "EJE SAE 1020 Ø32MM X 6.0M",
    weightTn: 0.037667,
  },
  {
    code: "11516",
    name: "EJE SAE 1020 38MM X 5.5M",
    weightTn: 0.049,
  },
  {
    code: "11517",
    name: "EJE SAE 1020 38MM X 5.7M",
    weightTn: 0.051,
  },
  {
    code: "8338",
    name: "EJE SAE 1020 Ø38MM X 6.0M",
    weightTn: 0.053414,
  },
  {
    code: "8349",
    name: "EJE SAE 1020 Ø45MM X 6.0M",
    weightTn: 0.074872,
  },
  {
    code: "8360",
    name: "EJE SAE 1020 Ø50MM X 6.0M",
    weightTn: 0.092527,
  },
  {
    code: "11560",
    name: "EJE SAE 1018 75MM X 6.05M",
    weightTn: 0.209815,
  },
  {
    code: "11519",
    name: "EJE SAE 1020 65MM X 6.0M",
    weightTn: 0.1563,
  },
  {
    code: "11518",
    name: "EJE SAE 1020 75MM X 4.5M",
    weightTn: 0.156,
  },
  {
    code: "8382",
    name: "EJE SAE 1020 Ø75MM X 6.0M",
    weightTn: 0.208076,
  },
  {
    code: "10051",
    name: "EJE SAE 1020 Ø100MM X 4.20M",
    weightTn: 0.259,
  },
  {
    code: "10052",
    name: "EJE SAE 1020 Ø100MM X 4.64M",
    weightTn: 0.286,
  },
  {
    code: "10053",
    name: "EJE SAE 1020 Ø100MM X 4.90M",
    weightTn: 0.302,
  },
  {
    code: "10054",
    name: "EJE SAE 1020 Ø100MM X 5.25M",
    weightTn: 0.324,
  },
  {
    code: "8393",
    name: "EJE SAE 1020 Ø100MM X 6.0M",
    weightTn: 0.369761,
  },
  {
    code: "8404",
    name: "EJE SAE 1020 Ø125MM X 6.0M",
    weightTn: 0.578,
  },
  {
    code: "9503",
    name: "EJE SAE 1045 Ø16MM X 6.0M",
    weightTn: 0.009473,
  },
  {
    code: "9505",
    name: "EJE SAE 1045 Ø22MM X 6.0M",
    weightTn: 0.01791,
  },
  {
    code: "8217",
    name: "EJE SAE 1045 Ø25MM X 6.0M",
    weightTn: 0.02312,
  },
  {
    code: "9506",
    name: "EJE SAE 1045 Ø27MM X 6.0M",
    weightTn: 0.026967,
  },
  {
    code: "8228",
    name: "EJE SAE 1045 Ø32MM X 6.0M",
    weightTn: 0.037872,
  },
  {
    code: "11036",
    name: "EJE SAE 1045 Ø38MM X 5.40M",
    weightTn: 0.048,
  },
  {
    code: "11520",
    name: "EJE SAE 1045 Ø38MM X 5.9M",
    weightTn: 0.053,
  },
  {
    code: "8239",
    name: "EJE SAE 1045 Ø38MM X 6.0M",
    weightTn: 0.05342,
  },
  {
    code: "9507",
    name: "EJE SAE 1045 Ø40MM X 6.0M",
    weightTn: 0.058875,
  },
  {
    code: "8261",
    name: "EJE SAE 1045 Ø50MM X 6.0M",
    weightTn: 0.092667,
  },
  {
    code: "9508",
    name: "EJE SAE 1045 Ø53MM X 6.0M",
    weightTn: 0.103895,
  },
  {
    code: "9509",
    name: "EJE SAE 1045 Ø65MM X 6.0M",
    weightTn: 0.15625,
  },
  {
    code: "9510",
    name: "EJE SAE 1045 Ø70MM X 6.0M",
    weightTn: 0.181247,
  },
  {
    code: "8283",
    name: "EJE SAE 1045 Ø75MM X 6.0M",
    weightTn: 0.208133,
  },
  {
    code: "11523",
    name: "EJE SAE 1045 Ø80MM X 5.5M",
    weightTn: 0.217,
  },
  {
    code: "11524",
    name: "EJE SAE 1045 Ø80MM X 5.6M",
    weightTn: 0.221,
  },
  {
    code: "9511",
    name: "EJE SAE 1045 Ø80MM X 6.0M",
    weightTn: 0.236709,
  },
  {
    code: "9512",
    name: "EJE SAE 1045 Ø85MM X 6.0M",
    weightTn: 0.26728,
  },
  {
    code: "11521",
    name: "EJE SAE 1045 Ø90MM X 4.05M",
    weightTn: 0.20225,
  },
  {
    code: "9513",
    name: "EJE SAE 1045 Ø90MM X 6.0M",
    weightTn: 0.299615,
  },
  {
    code: "9514",
    name: "EJE SAE 1045 Ø95MM X 6.0M",
    weightTn: 0.333835,
  },
  {
    code: "8294",
    name: "EJE SAE 1045 Ø100MM X 6.0M",
    weightTn: 0.369908,
  },
  {
    code: "8230",
    name: "EJE SAE 1045 Ø38MM X 5.55M",
    weightTn: 0.049,
  },
  {
    code: "8232",
    name: "EJE SAE 1045 Ø38MM X 5.65M",
    weightTn: 0.05,
  },
  {
    code: "8234",
    name: "EJE SAE 1045 Ø38MM X 5.75M",
    weightTn: 0.051,
  },
  {
    code: "11525",
    name: "EJE SAE 1045 Ø105MM X 4.7M",
    weightTn: 0.3195,
  },
  {
    code: "9515",
    name: "EJE SAE 1045 Ø105MM X 6.0M",
    weightTn: 0.407758,
  },
  {
    code: "9516",
    name: "EJE SAE 1045 Ø110MM X 6.0M",
    weightTn: 0.447471,
  },
  {
    code: "9517",
    name: "EJE SAE 1045 Ø115MM X 6.0M",
    weightTn: 0.489242,
  },
  {
    code: "11522",
    name: "EJE SAE 1045 Ø125MM X 4.6M",
    weightTn: 0.4432,
  },
  {
    code: "8305",
    name: "EJE SAE 1045 Ø125MM X 6.0M",
    weightTn: 0.578,
  },
  {
    code: "9522",
    name: "EJE SAE 1045 Ø140MM X 6.0M",
    weightTn: 0.725062,
  },
  {
    code: "4534",
    name: "EJE SAE 1045 140MM X 6.00M",
    weightTn: 0.725067,
  },
  {
    code: "9523",
    name: "EJE SAE 1045 Ø150MM X 6.0M",
    weightTn: 0.832417,
  },
  {
    code: "11278",
    name: "EJE SAE 1045 Ø160MM X 6.00M",
    weightTn: 0.947,
  },
  {
    code: "9526",
    name: "EJE SAE 1045 Ø200MM X 6.0M",
    weightTn: 1.479565,
  },
  {
    code: "10905",
    name: "EJE SAE 1045 Ø210MM X 6.0M",
    weightTn: 1.631393,
  },
  {
    code: "10481",
    name: "EJE SAE 1045 Ø210MM X 6.73M",
    weightTn: 1.829857,
  },
  {
    code: "11154",
    name: "EJE SAE 1045 Ø220MM X 6.10M",
    weightTn: 1.82,
  },
  {
    code: "11155",
    name: "EJE SAE 1045 Ø220MM X 6.31M",
    weightTn: 1.882833,
  },
  {
    code: "10482",
    name: "EJE SAE 1045 Ø230MM X 6.33M",
    weightTn: 2.063667,
  },
  {
    code: "11156",
    name: "EJE SAE 1045 Ø240MM X 6.58M",
    weightTn: 2.365167,
  },
  {
    code: "10487",
    name: "EJE SAE 1045 Ø270MM X 5.85M",
    weightTn: 2.629,
  },
  {
    code: "11157",
    name: "EJE SAE 1045 Ø280MM X 6.82M",
    weightTn: 3.2966,
  },
  {
    code: "11159",
    name: "EJE SAE 1045 Ø290MM X 5.40M",
    weightTn: 2.8,
  },
  {
    code: "11160",
    name: "EJE SAE 1045 Ø290MM X 6.00M",
    weightTn: 3.111,
  },
  {
    code: "11161",
    name: "EJE SAE 1045 Ø300MM X 6.83M",
    weightTn: 3.789833,
  },
  {
    code: "11162",
    name: "EJE SAE 1045 Ø310MM X 6.00M",
    weightTn: 3.555,
  },
  {
    code: "11163",
    name: "EJE SAE 1045 Ø310MM X 6.80M",
    weightTn: 4.029,
  },
  {
    code: "11164",
    name: "EJE SAE 1045 Ø310MM X 6.96M",
    weightTn: 4.123667,
  },
  {
    code: "11279",
    name: "EJE SAE 1045 Ø330MM X 6.00M",
    weightTn: 4.0284,
  },
  {
    code: "11324",
    name: "EJE SAE 1045 Ø340MM X 5.30M",
    weightTn: 3.777,
  },
  {
    code: "11280",
    name: "EJE SAE 1045 Ø340MM X 6.00M",
    weightTn: 4.276667,
  },
  {
    code: "11281",
    name: "EJE SAE 1045 Ø350MM X 6.00M",
    weightTn: 4.5315,
  },
  {
    code: "11282",
    name: "EJE SAE 1045 Ø360MM X 6.00M",
    weightTn: 4.794333,
  },
  {
    code: "11099",
    name: "EJE SAE 1045 Ø500MM X 2.93M",
    weightTn: 4.516,
  },
  {
    code: "11100",
    name: "EJE SAE 1045 Ø500MM X 2.96M",
    weightTn: 4.562,
  },
  {
    code: "11101",
    name: "EJE SAE 1045 Ø500MM X 3.09M",
    weightTn: 4.763,
  },
  {
    code: "11102",
    name: "EJE SAE 1045 Ø500MM X 3.10M",
    weightTn: 4.778,
  },
  {
    code: "11103",
    name: "EJE SAE 1045 Ø600MM X 1.68M",
    weightTn: 3.729,
  },
  {
    code: "11104",
    name: "EJE SAE 1045 Ø600MM X 2.035M",
    weightTn: 4.517,
  },
  {
    code: "11105",
    name: "EJE SAE 1045 Ø660MM X 1.395M",
    weightTn: 3.746,
  },
  {
    code: "11106",
    name: "EJE SAE 1045 Ø660MM X 2.21M",
    weightTn: 5.935,
  },
  {
    code: "11107",
    name: "EJE SAE 1045 Ø730MM X 1.583M",
    weightTn: 5.201,
  },
  {
    code: "11108",
    name: "EJE SAE 1045 Ø730MM X 1.585M",
    weightTn: 5.208,
  },
  {
    code: "11109",
    name: "EJE SAE 1045 Ø810MM X 1.30M",
    weightTn: 5.259,
  },
  {
    code: "11110",
    name: "EJE SAE 1045 Ø810MM X 1.325M",
    weightTn: 5.36,
  },
  {
    code: "2217",
    name: "EJE SAE 1045 Ø170(6 1/2´´ ) X 6.0",
    weightTn: 1.0691,
  },
  {
    code: "9484",
    name: "EJE AISI 4140 Ø16MMMX6M",
    weightTn: 0.009473,
  },
  {
    code: "9485",
    name: "EJE AISI 4140 Ø20MMX6M",
    weightTn: 0.014794,
  },
  {
    code: "9486",
    name: "EJE AISI 4140 Ø22MMX6M",
    weightTn: 0.017892,
  },
  {
    code: "9487",
    name: "EJE AISI 4140 Ø25MMX6M",
    weightTn: 0.023125,
  },
  {
    code: "9488",
    name: "EJE AISI 4140 Ø27MMX6M",
    weightTn: 0.026961,
  },
  {
    code: "9490",
    name: "EJE AISI 4140 Ø38MMX6M",
    weightTn: 0.05342,
  },
  {
    code: "9491",
    name: "EJE AISI 4140 Ø40MMX6M",
    weightTn: 0.059201,
  },
  {
    code: "9492",
    name: "EJE AISI 4140 Ø50MMX6M",
    weightTn: 0.092507,
  },
  {
    code: "9493",
    name: "EJE AISI 4140 Ø53MMX6M",
    weightTn: 0.103806,
  },
  {
    code: "9494",
    name: "EJE AISI 4140 Ø65MMX6M",
    weightTn: 0.156298,
  },
  {
    code: "9495",
    name: "EJE AISI 4140 Ø70MMX6M",
    weightTn: 0.181,
  },
  {
    code: "9496",
    name: "EJE AISI 4140 Ø75MMX6M",
    weightTn: 0.208123,
  },
  {
    code: "9498",
    name: "EJE AISI 4140 Ø85MMX6M",
    weightTn: 0.267286,
  },
  {
    code: "9499",
    name: "EJE AISI 4140 Ø90MMX6M",
    weightTn: 0.2995,
  },
  {
    code: "9500",
    name: "EJE AISI 4140 Ø95MMX6M",
    weightTn: 0.3338,
  },
  {
    code: "9501",
    name: "EJE AISI 4140 Ø100MMX6M",
    weightTn: 0.369919,
  },
  {
    code: "9502",
    name: "EJE AISI 4140 Ø105MMX6M",
    weightTn: 0.4078,
  },
  {
    code: "11301",
    name: "EJE AISI 4140 QT 20MM X 6.00M",
    weightTn: 0.014798,
  },
  {
    code: "11302",
    name: "EJE AISI 4140 QT 22MM X 6.00M",
    weightTn: 0.017904,
  },
  {
    code: "11303",
    name: "EJE AISI 4140 QT 25MM X 6.00M",
    weightTn: 0.023121,
  },
  {
    code: "11304",
    name: "EJE AISI 4140 QT 27MM X 6.00M",
    weightTn: 0.026966,
  },
  {
    code: "11287",
    name: "EJE AISI 4140 QT 30MM X 6.00M",
    weightTn: 0.033293,
  },
  {
    code: "11305",
    name: "EJE AISI 4140 QT 32MM X 6.00M",
    weightTn: 0.037872,
  },
  {
    code: "11306",
    name: "EJE AISI 4140 QT 40MM X 6.00M",
    weightTn: 0.059191,
  },
  {
    code: "11289",
    name: "EJE AISI 4140 QT 42MM X 6.00M",
    weightTn: 0.065252,
  },
  {
    code: "11307",
    name: "EJE AISI 4140 QT 50MM X 6.00M",
    weightTn: 0.092482,
  },
  {
    code: "11308",
    name: "EJE AISI 4140 QT 53MM X 6.00M",
    weightTn: 0.103904,
  },
  {
    code: "11290",
    name: "EJE AISI 4140 QT 60MM X 6.00M",
    weightTn: 0.1332,
  },
  {
    code: "11309",
    name: "EJE AISI 4140 QT 65MM X 6.00M",
    weightTn: 0.15629,
  },
  {
    code: "11310",
    name: "EJE AISI 4140 QT 70MM X 6.00M",
    weightTn: 0.181258,
  },
  {
    code: "11311",
    name: "EJE AISI 4140 QT 75MM X 6.00M",
    weightTn: 0.208097,
  },
  {
    code: "11312",
    name: "EJE AISI 4140 QT 85MM X 6.00M",
    weightTn: 0.267276,
  },
  {
    code: "11313",
    name: "EJE AISI 4140 QT 90MM X 6.00M",
    weightTn: 0.299619,
  },
  {
    code: "9905",
    name: "EJE AISI 4140 QT 100MM X 6.00M",
    weightTn: 0.369867,
  },
  {
    code: "9857",
    name: "EJE AISI 4140 QT 100MM X 6.05M",
    weightTn: 0.375667,
  },
  {
    code: "9906",
    name: "EJE AISI 4140 QT 105MM X 6.00M",
    weightTn: 0.4078,
  },
  {
    code: "9863",
    name: "EJE AISI 4140 QT 105MM X 6.15M",
    weightTn: 0.4155,
  },
  {
    code: "9867",
    name: "EJE AISI 4140 QT 110MM X 6.00M",
    weightTn: 0.447545,
  },
  {
    code: "9869",
    name: "EJE AISI 4140 QT 115MM X 6.00M",
    weightTn: 0.49,
  },
  {
    code: "11291",
    name: "EJE AISI 4140 QT 120MM X 6.00M",
    weightTn: 0.532667,
  },
  {
    code: "10917",
    name: "EJE AISI 4140 QT 125MM X 4.45M",
    weightTn: 0.429,
  },
  {
    code: "10907",
    name: "EJE AISI 4140 QT 140MM X 6.00M",
    weightTn: 0.72525,
  },
  {
    code: "10927",
    name: "EJE AISI 4140 QT 150MM X 4.50M",
    weightTn: 0.624,
  },
  {
    code: "10928",
    name: "EJE AISI 4140 QT 150MM X 4.55M",
    weightTn: 0.631,
  },
  {
    code: "10929",
    name: "EJE AISI 4140 QT 150MM X 5.25M",
    weightTn: 0.728,
  },
  {
    code: "9878",
    name: "EJE AISI 4140 QT 150MM X 6.00M",
    weightTn: 0.83275,
  },
  {
    code: "10922",
    name: "EJE AISI 4140 QT 155MM X 4.10M",
    weightTn: 0.607,
  },
  {
    code: "9880",
    name: "EJE AISI 4140 QT 155MM X 6.00M",
    weightTn: 0.888714,
  },
  {
    code: "11292",
    name: "EJE AISI 4140 QT 160MM X 6.00M",
    weightTn: 0.947,
  },
  {
    code: "11293",
    name: "EJE AISI 4140 QT 170MM X 6.00M",
    weightTn: 1.069333,
  },
  {
    code: "11294",
    name: "EJE AISI 4140 QT 190MM X 6.00M",
    weightTn: 1.3356,
  },
  {
    code: "10923",
    name: "EJE AISI 4140 QT 200MM X 5.38M",
    weightTn: 1.327,
  },
  {
    code: "10924",
    name: "EJE AISI 4140 QT 200MM X 5.78M",
    weightTn: 1.425,
  },
  {
    code: "10925",
    name: "EJE AISI 4140 QT 200MM X 5.90M",
    weightTn: 1.455,
  },
  {
    code: "9817",
    name: "EJE AISI 4140 QT 200MM X 6M",
    weightTn: 1.47925,
  },
  {
    code: "9819",
    name: "EJE AISI 4140 QT 205MM X 6.05M",
    weightTn: 1.567333,
  },
  {
    code: "11325",
    name: "EJE AISI 4140 QT 210MM X 5.20M",
    weightTn: 1.413,
  },
  {
    code: "11295",
    name: "EJE AISI 4140 QT 210MM X 6.00M",
    weightTn: 1.631333,
  },
  {
    code: "9828",
    name: "EJE AISI 4140 QT 230MM X 6.05M",
    weightTn: 1.974,
  },
  {
    code: "11296",
    name: "EJE AISI 4140 QT 240MM X 6.00M",
    weightTn: 2.130667,
  },
  {
    code: "9881",
    name: "EJE AISI 4140 QT 250MM X 6.00M",
    weightTn: 2.312,
  },
  {
    code: "11297",
    name: "EJE AISI 4140 QT 260MM X 6.00M",
    weightTn: 2.50075,
  },
  {
    code: "9825",
    name: "EJE AISI 4140 QT 270MM X 6.05M",
    weightTn: 2.719,
  },
  {
    code: "11058",
    name: "EJE AISI 4140 QT 300MM X 5.85M",
    weightTn: 3.246,
  },
  {
    code: "11059",
    name: "EJE AISI 4140 QT 300MM X 6.00M",
    weightTn: 3.3295,
  },
  {
    code: "11327",
    name: "EJE AISI 4140 QT 310MM X 4.70M",
    weightTn: 2.785,
  },
  {
    code: "10343",
    name: "EJE SAE 1018 CALIBRADO 1/4´´ X 5.80",
    weightTn: 0.001442,
  },
  {
    code: "10344",
    name: "EJE SAE 1018 CALIBRADO 5/16´´ X 5.80",
    weightTn: 0.002249,
  },
  {
    code: "11012",
    name: "EJE SAE 1018 CALIBRADO 3/8´´ X 6.00M",
    weightTn: 0.003143,
  },
  {
    code: "11013",
    name: "EJE SAE 1020 CALIBRADO 3/8´´ X 6.00 M",
    weightTn: 0.003352,
  },
  {
    code: "9851",
    name: "EJE SAE 1018 CALIBRADO 7/16´´(11.11) X 6.04M",
    weightTn: 0.004596,
  },
  {
    code: "11014",
    name: "EJE SAE 1020 CALIBRADO 1/2´´ X 6.00 M",
    weightTn: 0.005966,
  },
  {
    code: "4180",
    name: "EJE SAE 1018 CALIBRADO 1/2´´ X 6.00",
    weightTn: 0.005965,
  },
  {
    code: "10346",
    name: "EJE SAE 1018 CALIBRADO 5/8´´ X 5.80",
    weightTn: 0.009017,
  },
  {
    code: "11015",
    name: "EJE SAE 1020 CALIBRADO 5/8´´ X 6.00 M",
    weightTn: 0.009327,
  },
  {
    code: "6683",
    name: "EJE SAE 1018 CALIBRADO 5/8´´(15.88)X 6.00",
    weightTn: 0.009337,
  },
  {
    code: "9635",
    name: "EJE SAE 1018 CALIBRADO 5/8´´(15.88) X 6.05M",
    weightTn: 0.009412,
  },
  {
    code: "9637",
    name: "EJE SAE 1018 CALIBRADO 11/16´´(17.46) X 6.05M",
    weightTn: 0.011371,
  },
  {
    code: "4182",
    name: "EJE SAE 1018 CALIBRADO 1´´ X 5.80",
    weightTn: 0.023067,
  },
  {
    code: "4183",
    name: "EJE SAE 1018 CALIBRADO 1´´ X 5.85",
    weightTn: 0.022,
  },
  {
    code: "11541",
    name: "EJE SAE 1018 CALIBRADO 1 1/2´´(38.1) X 3.45M",
    weightTn: 0.031,
  },
  {
    code: "11540",
    name: "EJE SAE 1018 CALIBRADO 1 1/2´´(38.1) X 4.15M",
    weightTn: 0.037,
  },
  {
    code: "11539",
    name: "EJE SAE 1018 CALIBRADO 1 1/2´´(38.1) X 5.55M",
    weightTn: 0.04975,
  },
  {
    code: "11538",
    name: "EJE SAE 1018 CALIBRADO 1 1/2´´(38.1) X 5.6M",
    weightTn: 0.05,
  },
  {
    code: "11537",
    name: "EJE SAE 1018 CALIBRADO 1 1/2´´(38.1) X 5.7M",
    weightTn: 0.051,
  },
  {
    code: "10345",
    name: "EJE SAE 1018 CALIBRADO 1 1/2´´ X 5.80",
    weightTn: 0.05191,
  },
  {
    code: "3689",
    name: "EJE SAE 1018 CALIBRADO 1 1/2´´(38.1) X 6M",
    weightTn: 0.0535,
  },
  {
    code: "5843",
    name: "EJE SAE 1018 CALIBRADO 1 1/2´´ X 6.10",
    weightTn: 0.054597,
  },
  {
    code: "10012",
    name: "EJE SAE 1018 CALIBRADO 1 3/4´´(44.45) X 2.40M",
    weightTn: 0.029,
  },
  {
    code: "10013",
    name: "EJE SAE 1018 CALIBRADO 1 3/4´´(44.45) X 2.60M",
    weightTn: 0.032,
  },
  {
    code: "10014",
    name: "EJE SAE 1018 CALIBRADO 1 3/4´´(44.45) X 2.90M",
    weightTn: 0.035,
  },
  {
    code: "9965",
    name: "EJE SAE 1018 CALIBRADO 1 3/4´´(44.45) X 5.78M",
    weightTn: 0.070523,
  },
  {
    code: "7546",
    name: "EJE SAE 1018 CALIBRADO 1 3/4´´X 6.0",
    weightTn: 0.073103,
  },
  {
    code: "11092",
    name: "EJE SAE 1020 CALIBRADO 1 3/4´´ X 6.00 M",
    weightTn: 0.073092,
  },
  {
    code: "7543",
    name: "EJE SAE 1018 CALIBRADO 2´´ X 3.70",
    weightTn: 0.05875,
  },
  {
    code: "9967",
    name: "EJE SAE 1018 CALIBRADO 2 1/4´´(57.15) X 6.05M",
    weightTn: 0.121816,
  },
  {
    code: "10231",
    name: "EJE SAE 1018 CALIBRADO 2 1/2´´(63.5) X 3.80M",
    weightTn: 0.094,
  },
  {
    code: "11351",
    name: "EJE SAE 1018 CALIBRADO 2´´ X 3.4 M",
    weightTn: 0.0545,
  },
  {
    code: "11352",
    name: "EJE SAE 1018 CALIBRADO 2´´ X 3.8 M",
    weightTn: 0.060444,
  },
  {
    code: "11353",
    name: "EJE SAE 1018 CALIBRADO 2´´ X 3.9 M",
    weightTn: 0.0625,
  },
  {
    code: "11354",
    name: "EJE SAE 1018 CALIBRADO 2´´ X 4.5 M",
    weightTn: 0.071,
  },
  {
    code: "11355",
    name: "EJE SAE 1018 CALIBRADO 2´´ X 4.55 M",
    weightTn: 0.072,
  },
  {
    code: "11356",
    name: "EJE SAE 1018 CALIBRADO 2´´ X 4.7 M",
    weightTn: 0.075,
  },
  {
    code: "3102",
    name: "EJE SAE 1045 CALIBRADO 1/2´´ X 5.80",
    weightTn: 0.005768,
  },
  {
    code: "2420",
    name: "EJE SAE 1045 CALIBRADO 1/2´´ X 6.0",
    weightTn: 0.005966,
  },
  {
    code: "3112",
    name: "EJE SAE 1045 CALIBRADO 5/8´´ X 5.80",
    weightTn: 0.009018,
  },
  {
    code: "3122",
    name: "EJE SAE 1045 CALIBRADO 3/4´´ X 5.80",
    weightTn: 0.012976,
  },
  {
    code: "3132",
    name: "EJE SAE 1045 CALIBRADO 1´´ X 5.80",
    weightTn: 0.023068,
  },
  {
    code: "4251",
    name: "EJE SAE 1045 CALIBRADO 1´´ X 6.10",
    weightTn: 0.024263,
  },
  {
    code: "3142",
    name: "EJE SAE 1045 CALIBRADO 1 1/4´´ X 5.80",
    weightTn: 0.036057,
  },
  {
    code: "3152",
    name: "EJE SAE 1045 CALIBRADO 1 1/2´´ X 5.80",
    weightTn: 0.051904,
  },
  {
    code: "7547",
    name: "EJE SAE 1045 CALIBRADO 1 3/4´´X 6.0",
    weightTn: 0.073,
  },
  {
    code: "10274",
    name: "EJE SAE 1045 CALIBRADO 2´´X 3.60M",
    weightTn: 0.058,
  },
  {
    code: "10338",
    name: "EJE SAE 1045 CALIBRADO 2´´ X 3.60M",
    weightTn: 0.0575,
  },
  {
    code: "10341",
    name: "EJE SAE 1045 CALIBRADO 2´´ X 3.85M",
    weightTn: 0.061333,
  },
  {
    code: "10340",
    name: "EJE SAE 1045 CALIBRADO 2´´ X 3.95M",
    weightTn: 0.063,
  },
  {
    code: "3162",
    name: "EJE SAE 1045 CALIBRADO 2´´ X 5.80",
    weightTn: 0.092281,
  },
  {
    code: "3904",
    name: "EJE SAE 1045 CALIBRADO 2´´X 6.0M",
    weightTn: 0.004,
  },
  {
    code: "5236",
    name: "EJE SAE 1045 CALIBRADO 2´´X 6.050M",
    weightTn: 0.096204,
  },
  {
    code: "3172",
    name: "EJE SAE 1045 CALIBRADO 2 1/2´´ X 5.80",
    weightTn: 0.144204,
  },
  {
    code: "3182",
    name: "EJE SAE 1045 CALIBRADO 3´´ X 5.80",
    weightTn: 0.207635,
  },
  {
    code: "3905",
    name: "EJE SAE 1045 CALIBRADO 3´´X 6.0M",
    weightTn: 0.21,
  },
  {
    code: "9853",
    name: "EJE SAE 1045 CALIBRADO 3´´ X 6.05M",
    weightTn: 0.2166,
  },
  {
    code: "11093",
    name: "EJE SAE 1045 CALIBRADO 3 1/2´´ X 6.00 M",
    weightTn: 0.2935,
  },
  {
    code: "7549",
    name: "EJE SAE 1045 CALIBRADO 4´´ X 4.80",
    weightTn: 0.306333,
  },
  {
    code: "11544",
    name: "EJE SAE 1045 CALIBRADO 4´´ X 5.80",
    weightTn: 0.369138,
  },
  {
    code: "11318",
    name: "EJE SAE 1045 CALIBRADO 3 1/2´ X 5.80M",
    weightTn: 0.282586,
  },
  {
    code: "5094",
    name: "BARRA ACERO REDONDA LISA A36 Ø6MM´X6M",
    weightTn: 0.001332,
  },
  {
    code: "1766",
    name: "BARRA ACERO REDONDA LISA A36 Ø3/8´´X6M",
    weightTn: 0.003357,
  },
  {
    code: "1131",
    name: "BARRA ACERO REDONDA LISA A36 Ø1/2´´X6M",
    weightTn: 0.006118,
  },
  {
    code: "2760",
    name: "BARRA ACERO REDONDA LISA A36 Ø5/8´´X6M.",
    weightTn: 0.009346,
  },
  {
    code: "1133",
    name: "BARRA ACERO REDONDA LISA A36 Ø3/4´´X6M",
    weightTn: 0.013626,
  },
  {
    code: "5989",
    name: "BARRA ACERO REDONDA LISA A36 Ø7/8´´X6M.",
    weightTn: 0.017855,
  },
  {
    code: "1134",
    name: "BARRA ACERO REDONDA LISA A36 Ø1´´X6M",
    weightTn: 0.024474,
  },
  {
    code: "2417",
    name: "BARRA ACERO REDONDA LISA A36 Ø1 1/4´´X6M",
    weightTn: 0.03729,
  },
  {
    code: "2418",
    name: "BARRA ACERO REDONDA LISA A36 Ø1 1/2´´X6M",
    weightTn: 0.053699,
  },
  {
    code: "6775",
    name: "BARRA ACERO REDONDA LISA A36 Ø1 3/4´´X6M",
    weightTn: 0.073095,
  },
  {
    code: "2419",
    name: "BARRA ACERO REDONDA LISA A36 Ø2´´X6M",
    weightTn: 0.095467,
  },
  {
    code: "5766",
    name: "BARRA ACERO REDONDA LISA A36 Ø2 1/2´´X6M",
    weightTn: 0.149161,
  },
  {
    code: "5767",
    name: "BARRA ACERO REDONDA LISA A36 Ø3´´X6M",
    weightTn: 0.214779,
  },
  {
    code: "5769",
    name: "BARRA ACERO REDONDA LISA A36 Ø4´´X6M",
    weightTn: 0.381851,
  },
  {
    code: "3045",
    name: "BARRA CUADRADA LISA A36 11MMX6M",
    weightTn: 0.005714,
  },
  {
    code: "3046",
    name: "BARRA CUADRADA LISA A36 11.5MMX6M",
    weightTn: 0.006212,
  },
  {
    code: "3047",
    name: "BARRA CUADRADA LISA A36 12MMX6M",
    weightTn: 0.001,
  },
  {
    code: "3048",
    name: "BARRA CUADRADA LISA A36 15MMX6M",
    weightTn: 0.010637,
  },
  {
    code: "3550",
    name: "BARRA CUADRADA LISA A36 3/4´´X6M",
    weightTn: 0.016759,
  },
  {
    code: "3551",
    name: "BARRA CUADRADA LISA A36 1´´X6M",
    weightTn: 0.030499,
  },
  {
    code: "4070",
    name: "BARRA CUADRADA LISA A36 1 1/2´´ (38MM) X 6M.",
    weightTn: 0.068091,
  },
  {
    code: "3665",
    name: "BARRA CUADRADA LISA A36 2´´ (50MM) X 6M",
    weightTn: 0.125,
  },
  {
    code: "3666",
    name: "BARRA CUADRADA LISA A36 2 1/2´´ (63MM) X 6M",
    weightTn: 0.2,
  },
  {
    code: "3667",
    name: "BARRA CUADRADA LISA A36 3´´ (75MM) X 6M",
    weightTn: 0.25,
  },
  {
    code: "2718",
    name: "ANGULO A36 3/4´´ X 3/4´´ X 2MM X 6M",
    weightTn: 0.003448,
  },
  {
    code: "2772",
    name: "ANGULO A36 3/4´´ X 3/4´´ X 3.0MM X 6M",
    weightTn: 0.005,
  },
  {
    code: "1938",
    name: "ANGULO A36 25X25X2.0MMX6M",
    weightTn: 0.004587,
  },
  {
    code: "5325",
    name: "ANGULO A36 25X25X2.3MMX6M",
    weightTn: 0.005208,
  },
  {
    code: "0617",
    name: "ANGULO A36 25X25X2.5MMX6M",
    weightTn: 0.005639,
  },
  {
    code: "0618",
    name: "ANGULO A36 25X25X3.0MMX6M",
    weightTn: 0.00672,
  },
  {
    code: "0619",
    name: "ANGULO A36 25X25X4.5MMX6M",
    weightTn: 0.009688,
  },
  {
    code: "2781",
    name: "ANGULO A36 25 X 25 X 6.0MM X 6M.",
    weightTn: 0.0125,
  },
  {
    code: "1939",
    name: "ANGULO A36 30X30X2.0MMX6M",
    weightTn: 0.005587,
  },
  {
    code: "0622",
    name: "ANGULO A36 30X30X2.5MMX6M",
    weightTn: 0.0069,
  },
  {
    code: "0623",
    name: "ANGULO A36 30X30X3.0MMX6M",
    weightTn: 0.00818,
  },
  {
    code: "0624",
    name: "ANGULO A36 30X30X4.5MMX6M",
    weightTn: 0.011889,
  },
  {
    code: "0625",
    name: "ANGULO A36 30X30X6.0MMX6M",
    weightTn: 0.015389,
  },
  {
    code: "7527",
    name: "ANGULO A36 38X38X2.0MMX6M",
    weightTn: 0.007143,
  },
  {
    code: "3073",
    name: "ANGULO A36 38X38X2.38MMX6M",
    weightTn: 0.008334,
  },
  {
    code: "2773",
    name: "ANGULO A36 1 1/2´´ X 1 1/2´´ X3.0MM X 6M",
    weightTn: 0.010526,
  },
  {
    code: "2774",
    name: "ANGULO A36 1 1/2´´ X 1 1/2´´ X 4.5MM X 6M",
    weightTn: 0.015385,
  },
  {
    code: "2795",
    name: "ANGULO A36 1 1/2´´ X 1 1/2´´ X 6 MM X 6M",
    weightTn: 0.02,
  },
  {
    code: "2719",
    name: "ANGULO A36 2´´ X 2´´ X 3MM X 6M",
    weightTn: 0.014085,
  },
  {
    code: "2775",
    name: "ANGULO A36 2´´ X 2´´ X 4.5MM X 6M",
    weightTn: 0.020833,
  },
  {
    code: "2776",
    name: "ANGULO A36 2´´ X 2´´ X 6.0MM X 6M",
    weightTn: 0.027027,
  },
  {
    code: "2777",
    name: "ANGULO A36 2 1/2´´ X 2 1/2´´ X 4.5MM X 6M",
    weightTn: 0.026316,
  },
  {
    code: "2778",
    name: "ANGULO A36 2 1/2´´ X 2 1/2´´ X 6.0MM X 6M",
    weightTn: 0.034482,
  },
  {
    code: "9110",
    name: "ANGULO A36 75X75X10X6M",
    weightTn: 0.06594,
  },
  {
    code: "0639",
    name: "ANGULO A36 3´´ X 3´´ X 1/4´´X6M",
    weightTn: 0.044089,
  },
  {
    code: "0641",
    name: "ANGULO A36 3´´ X 3´´ X 3/8´´X6M",
    weightTn: 0.06451,
  },
  {
    code: "9111",
    name: "ANGULO A36 100X100X6X6M",
    weightTn: 0.054853,
  },
  {
    code: "9112",
    name: "ANGULO A36 100X100X10X6M",
    weightTn: 0.089495,
  },
  {
    code: "9113",
    name: "ANGULO A36 100X100X12X6M",
    weightTn: 0.106259,
  },
  {
    code: "0642",
    name: "ANGULO A36 4´´ X 4´´ X 1/4´´X6M",
    weightTn: 0.05961,
  },
  {
    code: "9114",
    name: "ANGULO A36 125X125X10X6M",
    weightTn: 0.11304,
  },
  {
    code: "9115",
    name: "ANGULO A36 125X125X12X6M",
    weightTn: 0.134512,
  },
  {
    code: "9116",
    name: "ANGULO A36 125X125X14X6M",
    weightTn: 0.155618,
  },
  {
    code: "9117",
    name: "ANGULO A36 150X150X10X6M",
    weightTn: 0.136584,
  },
  {
    code: "9118",
    name: "ANGULO A36 150X150X12X6M",
    weightTn: 0.162761,
  },
  {
    code: "9119",
    name: "ANGULO A36 150X150X16X6M",
    weightTn: 0.214024,
  },
  {
    code: "9120",
    name: "ANGULO A36 200X200X16X6M",
    weightTn: 0.28937,
  },
  {
    code: "9121",
    name: "ANGULO A36 200X200X20X6M",
    weightTn: 0.357947,
  },
  {
    code: "10554",
    name: "ANGULO A572 GR50 75X75X9.5X6M",
    weightTn: 0.062868,
  },
  {
    code: "10555",
    name: "ANGULO A572 GR50 100X100X9.5X6M",
    weightTn: 0.085243,
  },
  {
    code: "9122",
    name: "ANGULO A572 GR50 100X100X10X6M",
    weightTn: 0.089493,
  },
  {
    code: "9123",
    name: "ANGULO A572 GR50 100X100X12X6M",
    weightTn: 0.106252,
  },
  {
    code: "10556",
    name: "ANGULO A572 GR50 100X100X12.7X6M",
    weightTn: 0.112038,
  },
  {
    code: "9124",
    name: "ANGULO A572 GR50 150X150X10X6M",
    weightTn: 0.13659,
  },
  {
    code: "9125",
    name: "ANGULO A572 GR50 150X150X12X6M",
    weightTn: 0.162777,
  },
  {
    code: "10209",
    name: "ANGULO A572 GR50 200X200X20X6M",
    weightTn: 0.357944,
  },
  {
    code: "10557",
    name: "ANGULO NAVAL GRA 125X75X8X6M",
    weightTn: 0.073201,
  },
  {
    code: "2761",
    name: "PLATINA A36 3.0MM X 1/2´´ X 6M",
    weightTn: 0.001795,
  },
  {
    code: "3038",
    name: "PLATINA A36 3MM X 5/8´´ X 6M",
    weightTn: 0.002242,
  },
  {
    code: "3049",
    name: "PLATINA A36 3MM X 3/4´´ X 6M",
    weightTn: 0.002688,
  },
  {
    code: "2720",
    name: "PLATINA A36 3.0MM X 1´´ X 6M",
    weightTn: 0.003584,
  },
  {
    code: "2721",
    name: "PLATINA A36 3.0MM X 1 1/4´´ X 6M",
    weightTn: 0.004484,
  },
  {
    code: "3039",
    name: "PLATINA A36 3MM X 1 1/2´´ X 6M",
    weightTn: 0.005376,
  },
  {
    code: "2762",
    name: "PLATINA A36 3.0MM X 2´´ X 6M",
    weightTn: 0.007194,
  },
  {
    code: "3050",
    name: "PLATINA A36 4.5MM X 1/2´´ X 6M",
    weightTn: 0.002688,
  },
  {
    code: "0761",
    name: "PLATINA A36 3/16´´ X 5/8´´ X 6M",
    weightTn: 0.00356,
  },
  {
    code: "2722",
    name: "PLATINA A36 4.5MM X 3/4´´ X 6M",
    weightTn: 0.004032,
  },
  {
    code: "2723",
    name: "PLATINA A36 4.5MM X 1´´ X 6M",
    weightTn: 0.005376,
  },
  {
    code: "3907",
    name: "PLATINA A36 4.5MM X 1 1/4´´ X 6M",
    weightTn: 0.006711,
  },
  {
    code: "2763",
    name: "PLATINA A36 4.5MM X 1 1/2´´ X 6M",
    weightTn: 0.008065,
  },
  {
    code: "2764",
    name: "PLATINA A36 4.5MM X 2´´ X 6M",
    weightTn: 0.010752,
  },
  {
    code: "5884",
    name: "PLATINA A36 4.5MMX2 1/2´´X6M",
    weightTn: 0.013458,
  },
  {
    code: "2766",
    name: "PLATINA A36 6.0MM X 1/2´´ X 6M",
    weightTn: 0.003585,
  },
  {
    code: "3051",
    name: "PLATINA A36 6MM X 5/8´´ X 6M",
    weightTn: 0.004484,
  },
  {
    code: "3052",
    name: "PLATINA A36 6MM X 3/4´´ X 6M",
    weightTn: 0.005375,
  },
  {
    code: "3053",
    name: "PLATINA A36 6MM X 1 1/4´´ X 6M",
    weightTn: 0.009009,
  },
  {
    code: "2768",
    name: "PLATINA A36 6.0MM X 1 1/2´´ X 6M",
    weightTn: 0.010752,
  },
  {
    code: "2725",
    name: "PLATINA A36 6.0MM X 2´´ X 6M",
    weightTn: 0.014286,
  },
  {
    code: "2769",
    name: "PLATINA A36 6.0MM X 2 1/2´´ X 6M",
    weightTn: 0.017857,
  },
  {
    code: "2770",
    name: "PLATINA A36 6.0MM X 3´´ X 6M",
    weightTn: 0.021738,
  },
  {
    code: "0778",
    name: "PLATINA A36 3/8´´ X 1´´ X 6M",
    weightTn: 0.0114,
  },
  {
    code: "0780",
    name: "PLATINA A36 3/8´´ X 1 1/2´´ X 6M",
    weightTn: 0.017119,
  },
  {
    code: "0781",
    name: "PLATINA A36 3/8´´ X 2´´ X 6M",
    weightTn: 0.022788,
  },
  {
    code: "0782",
    name: "PLATINA A36 3/8´´ X 2 1/2´´ X 6M",
    weightTn: 0.028489,
  },
  {
    code: "0783",
    name: "PLATINA A36 3/8´´ X 3´´ X 6M",
    weightTn: 0.034188,
  },
  {
    code: "0784",
    name: "PLATINA A36 3/8´´ X 4´´ X 6M",
    weightTn: 0.045575,
  },
  {
    code: "0785",
    name: "PLATINA A36 1/2´´ X 1´´ X 6M",
    weightTn: 0.015184,
  },
  {
    code: "0786",
    name: "PLATINA A36 1/2´´ X 1 1/2´´ X 6M",
    weightTn: 0.022769,
  },
  {
    code: "0787",
    name: "PLATINA A36 1/2´´ X 2´´ X 6M",
    weightTn: 0.030385,
  },
  {
    code: "0788",
    name: "PLATINA A36 1/2´´ X 2 1/2´´ X 6M",
    weightTn: 0.03798,
  },
  {
    code: "0789",
    name: "PLATINA A36 1/2´´ X 3´´ X 6M",
    weightTn: 0.045579,
  },
  {
    code: "0790",
    name: "PLATINA A36 1/2´´ X 4´´ X 6M",
    weightTn: 0.06077,
  },
  {
    code: "0068",
    name: "PLATINA A36 1/2´´ X 5´´ X 6M",
    weightTn: 0.075965,
  },
  {
    code: "0793",
    name: "PLATINA A36 5/8´´ X 4´´ X 6M",
    weightTn: 0.075961,
  },
  {
    code: "0794",
    name: "PLATINA A36 5/8´´ X 5´´ X 6M",
    weightTn: 0.09496,
  },
  {
    code: "0795",
    name: "PLATINA A36 3/4´´ X 4´´ X 6M",
    weightTn: 0.091139,
  },
  {
    code: "2451",
    name: "PLATINA A36 3/4´´ X 5´´ X 6M",
    weightTn: 0.113914,
  },
  {
    code: "0797",
    name: "PLATINA A36 1´´ X 4´´ X 6M",
    weightTn: 0.12155,
  },
  {
    code: "2563",
    name: "TEE A36 25MMX3MMX6M.",
    weightTn: 0.00672,
  },
  {
    code: "2672",
    name: "TEE A36 30MMX3MMX6M.",
    weightTn: 0.00804,
  },
  {
    code: "5676",
    name: "TEE A36 1 1/2´´X 3.0MM X 6M",
    weightTn: 0.01111,
  },
  {
    code: "0807",
    name: "TEE A36 1 1/2´´X 1/8´´X6M",
    weightTn: 0.012228,
  },
  {
    code: "4062",
    name: "TEE A36 1 1/2´´X 1 1/2´´X4.5MM",
    weightTn: 0.016128,
  },
  {
    code: "4314",
    name: "TEE A36 1 1/2´´X 4.5MM X 6M",
    weightTn: 0.01613,
  },
  {
    code: "1481",
    name: "CANAL U 50X25X3X6 X 6M",
    weightTn: 0.019504,
  },
  {
    code: "5986",
    name: "CANAL U-3´´ X 3.50 LBS/PIE X 6M",
    weightTn: 0.030292,
  },
  {
    code: "1486",
    name: "CANAL U 100X50X6X8.5 X 6M",
    weightTn: 0.0636,
  },
  {
    code: "5985",
    name: "CANAL U-4´´ X 4.50 LBS/PIE X 6M",
    weightTn: 0.04,
  },
  {
    code: "1217",
    name: "CANAL U-4´´ X 5.40 LBS/PIE X 6M",
    weightTn: 0.048184,
  },
  {
    code: "1218",
    name: "CANAL U-6´´ X 8.20 LBS/PIE X 6M",
    weightTn: 0.0732,
  },
  {
    code: "1219",
    name: "CANAL U-6´´ X 10.5 LBS/PIE X 6M",
    weightTn: 0.093719,
  },
  {
    code: "9267",
    name: "CANAL U-6´´(152.4) X 13.0 LBS/PIE X 6M",
    weightTn: 0.116103,
  },
  {
    code: "1220",
    name: "CANAL U-8´´ X 11.5 LBS/PIE X 6M",
    weightTn: 0.102659,
  },
  {
    code: "10873",
    name: "CANAL U-8´´ X 11.5 LBS/PIE X 9.15M",
    weightTn: 0.156553,
  },
  {
    code: "10874",
    name: "CANAL U-8´´ X 11.5 LBS/PIE X 12M",
    weightTn: 0.20532,
  },
  {
    code: "9268",
    name: "CANAL U-8´´(203.2) X 13.75 LBS/PIE X 6M",
    weightTn: 0.123,
  },
  {
    code: "9269",
    name: "CANAL U-8´´(203.2) X 18.75 LBS/PIE X 6M",
    weightTn: 0.167426,
  },
  {
    code: "8966",
    name: "CANAL U A36/A572 GR50 8´´ X 18.75 LBS/PIE X 20´ P.T.",
    weightTn: 0.17,
  },
  {
    code: "9270",
    name: "CANAL U-8´´(203.2) X 18.75 LBS/PIE X 12M",
    weightTn: 0.334838,
  },
  {
    code: "1871",
    name: "CANAL U-10´´ X 15.3 LBS/PIE X 6M",
    weightTn: 0.136623,
  },
  {
    code: "10875",
    name: "CANAL U-10´´ X 15.3 LBS/PIE X 12M",
    weightTn: 0.273248,
  },
  {
    code: "8979",
    name: "RIEL 12KG(25LB) X 6M Q235",
    weightTn: 0.073253,
  },
  {
    code: "8980",
    name: "RIEL 15KG(30LB) X 5M Q55",
    weightTn: 0.076,
  },
  {
    code: "8981",
    name: "RIEL 15KG(30LB) X 6M Q55",
    weightTn: 0.0912,
  },
  {
    code: "8982",
    name: "RIEL 22KG(45LB) X 5M Q55",
    weightTn: 0.111491,
  },
  {
    code: "3686",
    name: "RIEL 22KG/M (45LB/YARDA) H93.66XB93.66XM50.80 X 6M Q55",
    weightTn: 0.1336,
  },
  {
    code: "8983",
    name: "RIEL 22KG(45LB) X 6M Q55",
    weightTn: 0.133731,
  },
  {
    code: "9099",
    name: "RIEL 22KG(45LB) X 10M Q55",
    weightTn: 0.223,
  },
  {
    code: "11020",
    name: "EJE SAE 4140 QT CALIBRADO 3/4´´ X 6.00 M",
    weightTn: 0.013429,
  },
  {
    code: "11094",
    name: "EJE SAE 4140 QT CALIBRADO 1´´ X 6.00 M",
    weightTn: 0.023856,
  },
  {
    code: "11095",
    name: "EJE SAE 4140 QT CALIBRADO 1 1/4´´ X 6.00 M",
    weightTn: 0.03728,
  },
  {
    code: "11021",
    name: "EJE SAE 4140 QT CALIBRADO 1 1/2´´ X 6.00 M",
    weightTn: 0.0537,
  },
  {
    code: "11022",
    name: "EJE SAE 4140 QT CALIBRADO 1 3/4´´ X 6.00 M",
    weightTn: 0.073102,
  },
  {
    code: "11096",
    name: "EJE SAE 4140 QT CALIBRADO 2´´ X 6.00 M",
    weightTn: 0.095474,
  },
  {
    code: "11023",
    name: "EJE SAE 4140 QT CALIBRADO 2 3/8´´ X 6.00 M",
    weightTn: 0.134619,
  },
  {
    code: "11024",
    name: "EJE SAE 4140 QT CALIBRADO 2 3/4´´ X 6.00 M",
    weightTn: 0.180571,
  },
  {
    code: "11025",
    name: "EJE SAE 4140 QT CALIBRADO 3 1/8´´ X 6.00 M",
    weightTn: 0.233053,
  },
  {
    code: "11097",
    name: "EJE SAE 4140 QT CALIBRADO 3 1/2´´ X 6.00 M",
    weightTn: 0.2924,
  },
  {
    code: "11026",
    name: "EJE SAE 4140 QT CALIBRADO 4 1/8´´ X 6.00 M",
    weightTn: 0.406111,
  },
  {
    code: "11555",
    name: "VIGA H A36 W-4´´X 13 LIBRAS/PIE X 40 PIES",
    weightTn: 0.23592,
  },
  {
    code: "2619",
    name: "VIGA H A36 W-6´´ X 9LBS/PIE X 40´",
    weightTn: 0.163339,
  },
  {
    code: "2621",
    name: "VIGA H A36 W-6´´ X 12LBS/PIE X 40´",
    weightTn: 0.217765,
  },
  {
    code: "2827",
    name: "VIGA H A36 W-6´´ X 25LBS/PIE X 40´",
    weightTn: 0.453544,
  },
  {
    code: "9382",
    name: "VIGA H A572 GR50 W-8´´ X 13LBS/PIE X 12M",
    weightTn: 0.233391,
  },
  {
    code: "9385",
    name: "VIGA H A572 GR50 W-8´´ X 18LBS/PIE X 12M",
    weightTn: 0.322267,
  },
  {
    code: "10470",
    name: "VIGA H A36 W-8´´ X 18LBS/PIE X 40´",
    weightTn: 0.326533,
  },
  {
    code: "11086",
    name: "VIGA H A36 W-8´´ X 18LBS/PIE X 20´ P.T.",
    weightTn: 0.163,
  },
  {
    code: "10473",
    name: "VIGA H A36 W-8´´ X 35LBS/PIE X 40´",
    weightTn: 0.635086,
  },
  {
    code: "7704",
    name: "VIGA H A572 GR50/A992 W-10´´X 22LBS/PIE X 40´",
    weightTn: 0.399182,
  },
  {
    code: "7714",
    name: "VIGA H A572 GR50/A992 W-10´´X 30LBS/PIE X 40´",
    weightTn: 0.544472,
  },
  {
    code: "7763",
    name: "VIGA H A572 GR50/A992 W-12´´X 19LBS/PIE X 40´",
    weightTn: 0.344821,
  },
  {
    code: "7781",
    name: "VIGA H A572 GR50/A992 W-12´´X 35LBS/PIE X 20´ P.T.",
    weightTn: 0.318,
  },
  {
    code: "7822",
    name: "VIGA H A572 GR50/A992 W-14´´X 22LBS/PIE X 40´",
    weightTn: 0.399167,
  },
  {
    code: "7827",
    name: "VIGA H A572 GR50/A992 W-14´´X 26LBS/PIE X 40´",
    weightTn: 0.471741,
  },
  {
    code: "7876",
    name: "VIGA H A572 GR50/A992 W-14´´X 99LBS/PIEX40´",
    weightTn: 1.7966,
  },
  {
    code: "7880",
    name: "VIGA H A572 GR50/A992 W-14´´X 109LBS/PIE X 40´",
    weightTn: 1.977731,
  },
  {
    code: "2500",
    name: "VIGA H A36 W-4´´ X 13LBS/PIE X 40´",
    weightTn: 0.235911,
  },
  {
    code: "6258",
    name: "VIGA H A36 W-6´´ X 8.5LBS/PIE X 30´",
    weightTn: 0.115669,
  },
  {
    code: "6259",
    name: "VIGA H A36 W-6´´ X 8.5LBS/PIE X 40´",
    weightTn: 0.154215,
  },
  {
    code: "0671",
    name: "VIGA H A36 W-6´´ X 15LBS/PIE X 30´",
    weightTn: 0.204308,
  },
  {
    code: "2890",
    name: "VIGA H A36 W-6´´ X 20LBS/PIE X 20´ P.T.",
    weightTn: 0.181,
  },
  {
    code: "2502",
    name: "VIGA H A36 W-6´´ X 20LBS/PIE X 40´",
    weightTn: 0.362808,
  },
  {
    code: "2902",
    name: "VIGA H A36 W-6´´ X 25LBS/PIE X 20´ P.T.",
    weightTn: 0.227,
  },
  {
    code: "7621",
    name: "VIGA H A572 GR50/A992 W-8´´X 10LBS/PIE X 20´ P.T.",
    weightTn: 0.091,
  },
  {
    code: "7628",
    name: "VIGA H A572 GR50/A992 W-8´´X 13LBS/PIE X 40´",
    weightTn: 0.236,
  },
  {
    code: "7642",
    name: "VIGA H A572 GR50/A992 W-8´´X 21LBS/PIE X 20´ P.T.",
    weightTn: 0.19,
  },
  {
    code: "7652",
    name: "VIGA H A572 GR50/A992 W-8´´X 28LBS/PIE X 20´ P.T.",
    weightTn: 0.254,
  },
  {
    code: "7654",
    name: "VIGA H A572 GR50/A992 W-8´´X 28LBS/PIE X 40´",
    weightTn: 0.508194,
  },
  {
    code: "2631",
    name: "VIGA H A36/A572 GR50/A992 W-8´´ X 31LBS/PIE X 40´",
    weightTn: 0.562429,
  },
  {
    code: "7712",
    name: "VIGA H A572 GR50/A992 W-10´´X 30LBS/PIE X 20´ P.T.",
    weightTn: 0.272,
  },
  {
    code: "7719",
    name: "VIGA H A572 GR50/A992 W-10´´X 33LBS/PIE X 40´",
    weightTn: 0.598,
  },
  {
    code: "7744",
    name: "VIGA H A572 GR50/A992 W-10´´X 60LBS/PIE X 40´",
    weightTn: 1.0895,
  },
  {
    code: "7752",
    name: "VIGA H A572 GR50/A992 W-12´´X 14LBS/PIE X 30´",
    weightTn: 0.190462,
  },
  {
    code: "7757",
    name: "VIGA H A572 GR50/A992 W-12´´X 16LBS/PIE X 30´",
    weightTn: 0.218,
  },
  {
    code: "7758",
    name: "VIGA H A572 GR50/A992 W-12´´X 16LBS/PIE X 40´",
    weightTn: 0.290345,
  },
  {
    code: "7762",
    name: "VIGA H A572 GR50/A992 W-12´´X 19LBS/PIE X 30´",
    weightTn: 0.258667,
  },
  {
    code: "7773",
    name: "VIGA H A572 GR50/A992 W-12´´X 26LBS/PIE X 40´",
    weightTn: 0.471938,
  },
  {
    code: "7778",
    name: "VIGA H A572 GR50/A992 W-12´´X 30LBS/PIE X 40´",
    weightTn: 0.544607,
  },
  {
    code: "7813",
    name: "VIGA H A572 GR50/A992 W-12´´X 65LBS/PIE X 40´",
    weightTn: 1.18,
  },
  {
    code: "7837",
    name: "VIGA H A572 GR50/A992 W-14´´X 34LBS/PIE X 40´",
    weightTn: 0.617064,
  },
  {
    code: "7842",
    name: "VIGA H A572 GR50/A992 W-14´´X 38LBS/PIE X 40´",
    weightTn: 0.6897,
  },
  {
    code: "7887",
    name: "VIGA H A572 GR50/A992 W-14´´X 176LBS/PIE X 20´ P.T.",
    weightTn: 1.597,
  },
  {
    code: "7897",
    name: "VIGA H A572 GR50/A992 W-16´´X 26LBS/PIE X 40´",
    weightTn: 0.471,
  },
  {
    code: "7900",
    name: "VIGA H A572 GR50/A992 W-16´´X 31LBS/PIE X 20´ P.T.",
    weightTn: 0.281,
  },
  {
    code: "7902",
    name: "VIGA H A572 GR50/A992 W-16´´X 31LBS/PIE X 40´",
    weightTn: 0.56275,
  },
  {
    code: "7907",
    name: "VIGA H A572 GR50/A992 W-16´´X 36LBS/PIE X 40´",
    weightTn: 0.653692,
  },
  {
    code: "7932",
    name: "VIGA H A572 GR50/A992 W-16´´X 67LBS/PIE X 40´",
    weightTn: 1.215,
  },
  {
    code: "7937",
    name: "VIGA H A572 GR50/A992 W-16´´X 77LBS/PIE X 40´",
    weightTn: 1.397,
  },
  {
    code: "7952",
    name: "VIGA H A572 GR50/A992 W-18´´X 40LBS/PIE X 40´",
    weightTn: 0.72625,
  },
  {
    code: "8001",
    name: "VIGA H A572 GR50/A992 W-18´´X 86LBS/PIE X 40´",
    weightTn: 1.560333,
  },
  {
    code: "8010",
    name: "VIGA H A572 GR50/A992 W-21´´X 44LBS/PIE X 40´",
    weightTn: 0.798312,
  },
  {
    code: "8015",
    name: "VIGA H A572 GR50/A992 W-21´´X 48LBS/PIE X 40´",
    weightTn: 0.871,
  },
  {
    code: "8030",
    name: "VIGA H A572 GR50/A992 W-21´´X 68LBS/PIE X 40´",
    weightTn: 1.233778,
  },
  {
    code: "8039",
    name: "VIGA H A572 GR50/A992 W-21´´X 83LBS/PIE X 40´",
    weightTn: 1.505933,
  },
  {
    code: "8043",
    name: "VIGA H A572 GR50/A992 W-21´´X 147LBS/PIE X 40´",
    weightTn: 2.667,
  },
  {
    code: "8060",
    name: "VIGA H A572 GR50/A992 W-24´´X 162LBS/PIE X 20´ P.T.",
    weightTn: 1.469,
  },
  {
    code: "8061",
    name: "VIGA H A572 GR50/A992 W-24´´X 162LBS/PIE X 40´",
    weightTn: 2.94,
  },
  {
    code: "8064",
    name: "VIGA H A572 GR50/A992 W-24´´X 176LBS/PIE X 20´ P.T.",
    weightTn: 1.597,
  },
  {
    code: "8069",
    name: "VIGA H A572 GR50/A992 W-27´´X 84LBS/PIE X 30´",
    weightTn: 1.143,
  },
  {
    code: "8074",
    name: "VIGA H A572 GR50/A992 W-27´´X 94LBS/PIE X 30´",
    weightTn: 1.27925,
  },
  {
    code: "8082",
    name: "VIGA H A572 GR50/A992 W-27´´X 102LBS/PIE X 20´ P.T.",
    weightTn: 0.9255,
  },
  {
    code: "8083",
    name: "VIGA H A572 GR50/A992 W-27´´X 102LBS/PIE X 40´",
    weightTn: 1.855,
  },
  {
    code: "3356",
    name: "CODO 90° X 6´´ SOLDABLE SCH40",
    weightTn: 0.009202,
  },
  {
    code: "08080004",
    name: "TR4-POLICARBONATO (1 MM) 1.00 X 11.80 - TRANSPARENTE",
    unit: "Uni",
    weightTn: 0.01781,
  },
];
