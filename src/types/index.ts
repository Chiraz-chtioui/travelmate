export type Lang='fr'|'en'
export type Item={a:string;m:string;p:string;q:string;n:string;d:string}
export type Pred={a:string;k:string;v:string}
export type Cap={name:string;items:Item[];preds:Pred[];sealed:boolean;frag:number[];opened:boolean}
export type Journey={id:number;name:string;from:string;to:string;date:string;dur:number;trav:number;type:string;notes:string}
export type Hist={id:number;j:Journey;cap:Cap;ended:number}
export type Prog={det:number;detScore:number;riddles:number[];mem:Record<string,number>;fam:number[]}
export type State={j:Journey|null;cap:Cap;step:number;ended:boolean;hist:Hist[];prog:Prog}
