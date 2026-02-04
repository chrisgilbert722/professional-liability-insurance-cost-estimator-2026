export interface ProfessionalLiabilityInput {
    professionCategory: 'consultant' | 'technology' | 'healthcare' | 'financial' | 'legal';
    yearsInBusiness: 'new' | 'established' | 'veteran';
    revenueRange: 'low' | 'medium' | 'high';
    clientExposure: 'low' | 'medium' | 'high';
    coverageLimitTier: 'standard' | 'enhanced' | 'premium';
}

export interface ProfessionalLiabilityResult {
    annualCostLow: number;
    annualCostHigh: number;
    monthlyCostLow: number;
    monthlyCostHigh: number;
    coverageLimit: number;
    deductible: number;
    avgAnnualCost: number;
}

export function calculateProfessionalLiability(input: ProfessionalLiabilityInput): ProfessionalLiabilityResult {
    // Base annual costs by profession (E&O risks vary significantly)
    const professionBases: Record<string, number> = {
        consultant: 800,
        technology: 1200,
        healthcare: 2500,
        financial: 1800,
        legal: 3000
    };

    // Years in business (newer = higher risk)
    const yearsMultipliers: Record<string, number> = {
        new: 1.3,
        established: 1.0,
        veteran: 0.85
    };

    // Revenue multipliers
    const revenueMultipliers: Record<string, number> = {
        low: 0.8,
        medium: 1.0,
        high: 1.5
    };

    // Client exposure (higher exposure = more risk)
    const exposureMultipliers: Record<string, number> = {
        low: 0.85,
        medium: 1.0,
        high: 1.4
    };

    // Coverage limit tiers
    const coverageTiers: Record<string, { multiplier: number; limit: number; deductible: number }> = {
        standard: { multiplier: 1.0, limit: 1000000, deductible: 2500 },
        enhanced: { multiplier: 1.5, limit: 2000000, deductible: 5000 },
        premium: { multiplier: 2.2, limit: 5000000, deductible: 10000 }
    };

    const baseCost = professionBases[input.professionCategory];
    const yearsMult = yearsMultipliers[input.yearsInBusiness];
    const revMult = revenueMultipliers[input.revenueRange];
    const exposureMult = exposureMultipliers[input.clientExposure];
    const coverageTier = coverageTiers[input.coverageLimitTier];

    const baseAnnualCost = baseCost * yearsMult * revMult * exposureMult * coverageTier.multiplier;

    const annualCostLow = Math.round(baseAnnualCost * 0.85);
    const annualCostHigh = Math.round(baseAnnualCost * 1.15);

    return {
        annualCostLow,
        annualCostHigh,
        monthlyCostLow: Math.round(annualCostLow / 12),
        monthlyCostHigh: Math.round(annualCostHigh / 12),
        coverageLimit: coverageTier.limit,
        deductible: coverageTier.deductible,
        avgAnnualCost: Math.round((annualCostLow + annualCostHigh) / 2)
    };
}
