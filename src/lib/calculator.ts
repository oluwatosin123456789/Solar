// ============================================================
// TYPES
// ============================================================
export type PropertyType = "residential" | "commercial" | "industrial";
export type BackupPreference = "full" | "partial" | "daytime";

export type CalculatorInputs = {
  monthlyElectricity: number;
  monthlyFuel: number;
  propertyType: PropertyType;
  backupPreference: BackupPreference;
};

export type CalculatorResults = {
  monthlySavings: number;
  annualSavings: number;
  fiveYearSavings: number;
  twentyFiveYearSavings: number;
  recommendedSystem: string;
  systemCost: number;
  paybackYears: number;
  breakdown: {
    panels: number;
    inverter: number;
    battery: number;
    installation: number;
    wiring: number;
    total: number;
  };
};

// ============================================================
// SYSTEM LOOKUP TABLE
// ============================================================
type SystemConfig = {
  name: string;
  panelsCost: number;
  inverterCost: number;
  batteryCost: number;
  installationCost: number;
  wiringCost: number;
};

function getSystemConfig(
  totalMonthlySpend: number,
  propertyType: PropertyType,
  _backup: BackupPreference
): SystemConfig {
  if (propertyType === "residential") {
    if (totalMonthlySpend < 80000) {
      return {
        name: "3.5kVA Hybrid + 5kWh Battery",
        panelsCost: 1200000,
        inverterCost: 600000,
        batteryCost: 800000,
        installationCost: 350000,
        wiringCost: 150000,
      };
    }
    if (totalMonthlySpend < 200000) {
      return {
        name: "5kVA Hybrid + 10kWh Battery",
        panelsCost: 2000000,
        inverterCost: 1000000,
        batteryCost: 1600000,
        installationCost: 500000,
        wiringCost: 200000,
      };
    }
    return {
      name: "10kVA Hybrid + 20kWh Battery",
      panelsCost: 3200000,
      inverterCost: 1500000,
      batteryCost: 2500000,
      installationCost: 800000,
      wiringCost: 300000,
    };
  }

  if (propertyType === "commercial") {
    if (totalMonthlySpend < 300000) {
      return {
        name: "10kVA Hybrid + 20kWh Battery",
        panelsCost: 3500000,
        inverterCost: 1800000,
        batteryCost: 2800000,
        installationCost: 1000000,
        wiringCost: 400000,
      };
    }
    return {
      name: "20kVA Hybrid + 40kWh Battery",
      panelsCost: 6000000,
      inverterCost: 3000000,
      batteryCost: 5000000,
      installationCost: 1500000,
      wiringCost: 600000,
    };
  }

  return {
    name: "50kVA+ Custom System",
    panelsCost: 12000000,
    inverterCost: 5000000,
    batteryCost: 8000000,
    installationCost: 3000000,
    wiringCost: 1000000,
  };
}

// ============================================================
// MAIN CALCULATION
// ============================================================
export function calculateSavings(inputs: CalculatorInputs): CalculatorResults {
  const { monthlyElectricity, monthlyFuel, propertyType, backupPreference } =
    inputs;

  const totalMonthlySpend = monthlyElectricity + monthlyFuel;

  const offsetMultiplier =
    backupPreference === "full"
      ? 0.85
      : backupPreference === "partial"
      ? 0.7
      : 0.55;

  const monthlySavings = Math.round(totalMonthlySpend * offsetMultiplier);
  const annualSavings = monthlySavings * 12;

  const system = getSystemConfig(totalMonthlySpend, propertyType, backupPreference);
  const systemCost =
    system.panelsCost +
    system.inverterCost +
    system.batteryCost +
    system.installationCost +
    system.wiringCost;

  const paybackYears =
    annualSavings > 0
      ? Math.round((systemCost / annualSavings) * 10) / 10
      : 0;

  const fiveYearSavings = monthlySavings * 60 - systemCost;
  const twentyFiveYearSavings = monthlySavings * 300;

  return {
    monthlySavings,
    annualSavings,
    fiveYearSavings: Math.max(0, fiveYearSavings),
    twentyFiveYearSavings,
    recommendedSystem: system.name,
    systemCost,
    paybackYears,
    breakdown: {
      panels: system.panelsCost,
      inverter: system.inverterCost,
      battery: system.batteryCost,
      installation: system.installationCost,
      wiring: system.wiringCost,
      total: systemCost,
    },
  };
}
