export interface EngineSpecs {
  type: string;
  horsepower: string;
  torque: string;
}

export interface Performance {
  zeroToSixty: string;
  topSpeed: string;
}

export interface WheelSpecs {
  tireSize: string;
  rimSize: string;
  boltPattern: string;
}

export interface CarDetails {
  year: number;
  make: string;
  model: string;
  summary: string;
  engineSpecs: EngineSpecs;
  performance: Performance;
  drivetrain: string;
  wheelSpecs: WheelSpecs;
  keyFeatures: string[];
  pros: string[];
  cons: string[];
}

export interface FeatureDetails {
  year: number;
  make: string;
  model: string;
  summary: string;
  exteriorFeatures: string[];
  interiorFeatures: string[];
  safetyFeatures: string[];
  infotainmentFeatures: string[];
}