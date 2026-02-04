import { ProfessionalLiabilityResult, ProfessionalLiabilityInput } from '../logic/professionalLiabilityCalculations';
interface Props { result: ProfessionalLiabilityResult; inputs: ProfessionalLiabilityInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const fmtLimit = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }).format(v);
    const professionLabels: Record<string, string> = { consultant: 'Consultant', technology: 'Technology/IT', healthcare: 'Healthcare', financial: 'Financial Services', legal: 'Legal' };
    const yearsLabels: Record<string, string> = { new: 'New (under 3 years)', established: 'Established', veteran: 'Veteran (10+ years)' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Profession</td><td style={{ textAlign: 'right' }}>{professionLabels[inputs.professionCategory]}</td></tr>
                <tr><td>Experience</td><td style={{ textAlign: 'right' }}>{yearsLabels[inputs.yearsInBusiness]}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Coverage Limit</td><td style={{ textAlign: 'right' }}>{fmtLimit(result.coverageLimit)}</td></tr>
                <tr><td>Deductible</td><td style={{ textAlign: 'right' }}>{fmt(result.deductible)}</td></tr>
                <tr><td>Monthly Cost Range</td><td style={{ textAlign: 'right' }}>{fmt(result.monthlyCostLow)} – {fmt(result.monthlyCostHigh)}</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Annual Cost Range</td><td style={{ textAlign: 'right' }}>{fmt(result.annualCostLow)} – {fmt(result.annualCostHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
