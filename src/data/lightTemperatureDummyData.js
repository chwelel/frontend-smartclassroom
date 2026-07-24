export const normalTemperatureHistory = [
   { time: "08:00", value: 25.0 },
   { time: "08:30", value: 24.5 },
   { time: "09:00", value: 24.0 },
   { time: "09:30", value: 25.0 },
   { time: "10:00", value: 26.0 },
 ];

 export const normalLightHistory = [
   { time: "08:00", value: 280 },
   { time: "08:30", value: 290 },
   { time: "09:00", value: 300 },
   { time: "09:30", value: 310 },
   { time: "10:00", value: 320 },
 ];

 export const normalActivityHistory = [
   { time: "08:00", value: 80 },
   { time: "08:30", value: 82 },
   { time: "09:00", value: 84 },
   { time: "09:30", value: 83 },
   { time: "10:00", value: 85 },
 ];

 export const hotTemperatureHistory = [
   { time: "08:00", value: 26.0 },
   { time: "08:30", value: 26.5 },
   { time: "09:00", value: 27.0 },
   { time: "09:30", value: 27.5 },
   { time: "10:00", value: 28.0 },
 ];

 export const hotLightHistory = [
   { time: "08:00", value: 250 },
   { time: "08:30", value: 260 },
   { time: "09:00", value: 270 },
   { time: "09:30", value: 265 },
   { time: "10:00", value: 280 },
 ];

 export const hotActivityHistory = [
   { time: "08:00", value: 75 },
   { time: "08:30", value: 70 },
   { time: "09:00", value: 65 },
   { time: "09:30", value: 58 },
   { time: "10:00", value: 52 },
 ];

 export const dimTemperatureHistory = [
   { time: "08:00", value: 25.0 },
   { time: "08:30", value: 24.8 },
   { time: "09:00", value: 24.5 },
   { time: "09:30", value: 25.0 },
   { time: "10:00", value: 25.2 },
 ];

 export const dimLightHistory = [
   { time: "08:00", value: 95 },
   { time: "08:30", value: 90 },
   { time: "09:00", value: 85 },
   { time: "09:30", value: 82 },
   { time: "10:00", value: 78 },
 ];

 export const dimActivityHistory = [
   { time: "08:00", value: 70 },
   { time: "08:30", value: 65 },
   { time: "09:00", value: 60 },
   { time: "09:30", value: 55 },
   { time: "10:00", value: 50 },
 ];

 export const temperatureHistory = {
   normal: normalTemperatureHistory,
   hot: hotTemperatureHistory,
   dim: dimTemperatureHistory,
 };

 export const lightHistory = {
   normal: normalLightHistory,
   hot: hotLightHistory,
   dim: dimLightHistory,
 };

 export const activityHistory = {
   normal: normalActivityHistory,
   hot: hotActivityHistory,
   dim: dimActivityHistory,
 };

 export const historicalTableData = {
   normal: [
     {
       time: "08:00",
       temp: "25°C",
       light: "280 Lux",
       activity: "Aktif",
       focus: "Tinggi",
       physical: "Sehat",
       environment: "Optimal",
     },
     {
       time: "08:30",
       temp: "24.5°C",
       light: "290 Lux",
       activity: "Aktif",
       focus: "Tinggi",
       physical: "Sehat",
       environment: "Optimal",
     },
     {
       time: "09:00",
       temp: "24°C",
       light: "300 Lux",
       activity: "Sangat Aktif",
       focus: "Tinggi",
       physical: "Sehat",
       environment: "Optimal",
     },
     {
       time: "09:30",
       temp: "25°C",
       light: "310 Lux",
       activity: "Aktif",
       focus: "Tinggi",
       physical: "Sehat",
       environment: "Optimal",
     },
     {
       time: "10:00",
       temp: "26°C",
       light: "320 Lux",
       activity: "Sangat Aktif",
       focus: "Sangat Tinggi",
       physical: "Sehat",
       environment: "Optimal",
     },
   ],

   hot: [
     {
       time: "08:00",
       temp: "26°C",
       light: "250 Lux",
       activity: "Aktif",
       focus: "Sedang",
       physical: "Normal",
       environment: "Peringatan",
     },
     {
       time: "08:30",
       temp: "26.5°C",
       light: "260 Lux",
       activity: "Sedang",
       focus: "Sedang",
       physical: "Mulai Lelah",
       environment: "Peringatan",
     },
     {
       time: "09:00",
       temp: "27°C",
       light: "270 Lux",
       activity: "Sedang",
       focus: "Menurun",
       physical: "Lelah",
       environment: "Panas",
     },
     {
       time: "09:30",
       temp: "27.5°C",
       light: "265 Lux",
       activity: "Kurang Aktif",
       focus: "Menurun",
       physical: "Lelah",
       environment: "Panas",
     },
     {
       time: "10:00",
       temp: "28°C",
       light: "280 Lux",
       activity: "Kurang Aktif",
       focus: "Rendah",
       physical: "Kelelahan",
       environment: "Panas",
     },
   ],

   dim: [
     {
       time: "08:00",
       temp: "25°C",
       light: "95 Lux",
       activity: "Sedang",
       focus: "Sedang",
       physical: "Mata Tegang",
       environment: "Redup",
     },
     {
       time: "08:10",
       temp: "25.2°C",
       light: "90 Lux",
       activity: "Sedang",
       focus: "Menurun",
       physical: "Mata Tegang",
       environment: "Redup",
     },
     {
       time: "08:40",
       temp: "24.5°C",
       light: "85 Lux",
       activity: "Kurang Aktif",
       focus: "Menurun",
       physical: "Ketegangan Mata",
       environment: "Redup",
     },
     {
       time: "09:30",
       temp: "25°C",
       light: "82 Lux",
       activity: "Kurang Aktif",
       focus: "Rendah",
       physical: "Ketegangan Mata",
       environment: "Redup",
     },
     {
       time: "10:00",
       temp: "25.2°C",
       light: "78 Lux",
       activity: "Pasif",
       focus: "Rendah",
       physical: "Ketegangan Mata",
       environment: "Redup",
     },
   ],
 };