import { ProfessionalLiabilityResult } from '../logic/professionalLiabilityCalculations';
interface Props { result: ProfessionalLiabilityResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const fmtLimit = (v: number) => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(v);
    return (
        <div className="results-panel">
            <h2>Estimated Annual E&O Insurance Cost</h2>
            <div className="hero-number">{fmt(result.annualCostLow)} – {fmt(result.annualCostHigh)}</div>
            <div className="hero-label">Informational estimate only – not a quote</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.monthlyCostHigh)}</div><div className="stat-label">Monthly (High)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmtLimit(result.coverageLimit)}</div><div className="stat-label">Coverage Limit</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.deductible)}</div><div className="stat-label">Deductible</div></div>
            </div>
        </div>
    );
}
