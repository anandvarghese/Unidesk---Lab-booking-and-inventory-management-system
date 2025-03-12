export interface Lab{
  id?:string;
  name:string;
  image:string;
}

export interface Computer{
  id?:string;
  name:string;
  labId:string;
  disabled?:boolean;
}

export interface Inventory{
  id?:string;
  labId:string;
  name:string;
  description:string;
}

export const labCollection='labs';
export const computerCollection='computers';
export const inventoryCollection='inventory';
