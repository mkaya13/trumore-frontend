export type Scenario = 'excellent' | 'damage' | 'maintenance' | 'mileage' | 'battery' | 'limited';
export type Vehicle = { vin:string; model:string; trim:string; year:number; km:number; scenario:Scenario; score:number; services:number; repairs:number; battery:number; value:number; color:string };
export const vehicles: Vehicle[] = [
 {vin:'NLMVA1A26P1000001',model:'T10X',trim:'V2 RWD Long Range',year:2025,km:47320,scenario:'excellent',score:95,services:6,repairs:0,battery:96,value:1765000,color:'Gemlik'},
 {vin:'NLMVA1A26P1000002',model:'T10X',trim:'V2 RWD Long Range',year:2025,km:38940,scenario:'damage',score:84,services:5,repairs:1,battery:94,value:1680000,color:'Anadolu'},
 {vin:'NLMVA1A26P1000003',model:'T10F',trim:'V1 RWD',year:2025,km:51200,scenario:'maintenance',score:68,services:3,repairs:0,battery:91,value:1495000,color:'Oltu'},
 {vin:'NLMVA1A26P1000004',model:'T10X',trim:'V1 RWD Standard',year:2024,km:62100,scenario:'mileage',score:55,services:4,repairs:2,battery:88,value:1310000,color:'Kapadokya'},
 {vin:'NLMVA1A26P1000005',model:'T10F',trim:'V2 RWD Long Range',year:2025,km:44780,scenario:'battery',score:62,services:5,repairs:0,battery:78,value:1530000,color:'Kula'},
 {vin:'NLMVA1A26P1000006',model:'T10X',trim:'V2 RWD Long Range',year:2026,km:8200,scenario:'limited',score:77,services:1,repairs:0,battery:99,value:1820000,color:'Gemlik'},
 {vin:'NLMVA1A26P1000007',model:'T10X',trim:'V2 AWD',year:2024,km:70400,scenario:'excellent',score:91,services:8,repairs:0,battery:92,value:1610000,color:'Anadolu'},
 {vin:'NLMVA1A26P1000008',model:'T10F',trim:'V1 RWD',year:2025,km:29800,scenario:'damage',score:82,services:4,repairs:1,battery:95,value:1615000,color:'Oltu'},
 {vin:'NLMVA1A26P1000009',model:'T10X',trim:'V1 RWD Standard',year:2024,km:55900,scenario:'maintenance',score:71,services:3,repairs:0,battery:89,value:1420000,color:'Kapadokya'},
 {vin:'NLMVA1A26P1000010',model:'T10F',trim:'V2 RWD Long Range',year:2026,km:11200,scenario:'excellent',score:94,services:2,repairs:0,battery:99,value:1890000,color:'Kula'}
];
export const getVehicle = (vin:string) => vehicles.find(v => v.vin === vin.trim().toUpperCase());
export const demoLabel = (v:Vehicle) => ({excellent:'Mükemmel geçmiş',damage:'Küçük hasar kaydı',maintenance:'Bakım düzensizliği',mileage:'Kilometre uyarısı',battery:'Batarya uyarısı',limited:'Sınırlı geçmiş'}[v.scenario]);
