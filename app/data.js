// China in Figures — the atlas's own dataset.
// Figures are the published headline numbers of the National Bureau of
// Statistics of China (statistical communiqués), rounded for display.
// Nothing here is fetched: the site works fully offline.

// GDP, trillion yuan, as first published for each year.
const GDP = [
  [2000, 10.03], [2001, 11.09], [2002, 12.17], [2003, 13.82], [2004, 16.18],
  [2005, 18.73], [2006, 21.94], [2007, 27.02], [2008, 31.92], [2009, 34.99],
  [2010, 41.21], [2011, 48.79], [2012, 53.86], [2013, 59.30], [2014, 64.36],
  [2015, 68.89], [2016, 74.64], [2017, 83.20], [2018, 91.93], [2019, 98.65],
  [2020, 101.36], [2021, 114.92], [2022, 120.47], [2023, 126.06], [2024, 134.91],
];

// Real GDP growth, percent year on year.
const GDP_GROWTH = [
  [2000, 8.5], [2001, 8.3], [2002, 9.1], [2003, 10.0], [2004, 10.1],
  [2005, 11.4], [2006, 12.7], [2007, 14.2], [2008, 9.7], [2009, 9.4],
  [2010, 10.6], [2011, 9.6], [2012, 7.9], [2013, 7.8], [2014, 7.4],
  [2015, 7.0], [2016, 6.8], [2017, 6.9], [2018, 6.7], [2019, 6.0],
  [2020, 2.2], [2021, 8.4], [2022, 3.0], [2023, 5.2], [2024, 5.0],
];

// Year-end population, millions.
const POPULATION = [
  [2000, 1267.4], [2001, 1276.3], [2002, 1284.5], [2003, 1292.3], [2004, 1299.9],
  [2005, 1307.6], [2006, 1314.5], [2007, 1321.3], [2008, 1328.0], [2009, 1334.5],
  [2010, 1340.9], [2011, 1347.4], [2012, 1354.0], [2013, 1360.7], [2014, 1367.8],
  [2015, 1374.6], [2016, 1382.7], [2017, 1390.1], [2018, 1395.4], [2019, 1400.1],
  [2020, 1411.8], [2021, 1412.4], [2022, 1411.8], [2023, 1409.7], [2024, 1408.3],
];

// Urban share of population, percent.
const URBAN = [
  [2000, 36.2], [2005, 43.0], [2010, 50.0], [2015, 56.1],
  [2020, 63.9], [2021, 64.7], [2022, 65.2], [2023, 66.2], [2024, 67.0],
];

// 2024 age structure, percent of population (communiqué).
const AGE_2024 = [
  ['0–15', 17.1], ['16–59', 60.9], ['60 and over', 22.0], ['65 and over', 15.6],
];

// 2024 GDP by sector, percent.
const SECTORS_2024 = [
  ['Services', 56.7], ['Industry & construction', 36.5], ['Agriculture', 6.8],
];

// Births and deaths, millions.
const VITAL = [
  [2015, 16.55, 9.75], [2016, 17.86, 9.77], [2017, 17.23, 9.86], [2018, 15.23, 9.93],
  [2019, 14.65, 9.98], [2020, 12.02, 9.97], [2021, 10.62, 10.14], [2022, 9.56, 10.41],
  [2023, 9.02, 11.10], [2024, 9.54, 10.93],
];

// Provinces 2024: [name, GDP trillion yuan, population millions, GDP per capita thousand yuan]
const PROVINCES = [
  ['Guangdong', 14.16, 127.80, 110.8], ['Jiangsu', 13.70, 85.26, 160.7],
  ['Shandong', 9.86, 100.80, 97.8], ['Zhejiang', 9.01, 66.70, 135.2],
  ['Sichuan', 6.47, 83.64, 77.3], ['Henan', 6.36, 97.85, 65.0],
  ['Hubei', 6.00, 58.34, 102.9], ['Fujian', 5.78, 41.93, 137.9],
  ['Shanghai', 5.39, 24.80, 217.4], ['Hunan', 5.32, 65.39, 81.4],
  ['Anhui', 5.06, 61.23, 82.7], ['Beijing', 4.98, 21.83, 228.1],
  ['Hebei', 4.75, 73.78, 64.4], ['Shaanxi', 3.55, 39.53, 89.7],
  ['Jiangxi', 3.42, 45.02, 76.0], ['Liaoning', 3.26, 41.55, 78.5],
  ['Chongqing', 3.22, 31.99, 100.6], ['Yunnan', 3.15, 46.55, 67.7],
  ['Guangxi', 2.86, 50.13, 57.1], ['Inner Mongolia', 2.63, 23.88, 110.3],
  ['Shanxi', 2.55, 34.48, 73.9], ['Guizhou', 2.27, 38.65, 58.6],
  ['Xinjiang', 2.05, 26.23, 78.2], ['Tianjin', 1.80, 13.64, 132.2],
  ['Heilongjiang', 1.65, 30.29, 54.4], ['Jilin', 1.43, 23.17, 61.8],
  ['Gansu', 1.30, 24.53, 52.9], ['Hainan', 0.79, 10.48, 75.8],
  ['Ningxia', 0.55, 7.29, 75.5], ['Qinghai', 0.40, 5.93, 66.6],
  ['Tibet', 0.28, 3.70, 75.2],
];

// Headline indicators, latest published (2024 unless noted).
const HEADLINES = [
  { label: 'Population (2024)', value: '1,408.3 M', note: 'year-end, mainland' },
  { label: 'GDP (2024)', value: '¥134.91 T', note: '+5.0% in real terms' },
  { label: 'GDP per capita (2024)', value: '¥95,749', note: 'about US$13,300' },
  { label: 'Urbanisation (2024)', value: '67.0%', note: '943.7 M urban residents' },
  { label: 'Life expectancy (2023)', value: '78.6 yrs', note: 'up from 74.8 in 2010' },
  { label: 'Births (2024)', value: '9.54 M', note: 'first rise since 2016' },
];
