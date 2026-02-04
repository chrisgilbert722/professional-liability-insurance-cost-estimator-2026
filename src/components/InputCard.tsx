import { ProfessionalLiabilityInput } from '../logic/professionalLiabilityCalculations';
interface Props { inputs: ProfessionalLiabilityInput; setInputs: React.Dispatch<React.SetStateAction<ProfessionalLiabilityInput>>; }
export default function InputCard({ inputs, setInputs }: Props) {
    const update = <K extends keyof ProfessionalLiabilityInput>(key: K, value: ProfessionalLiabilityInput[K]) => setInputs(prev => ({ ...prev, [key]: value }));
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Profession Category</label><select value={inputs.professionCategory} onChange={e => update('professionCategory', e.target.value as ProfessionalLiabilityInput['professionCategory'])}><option value="consultant">Consultant</option><option value="technology">Technology/IT</option><option value="healthcare">Healthcare</option><option value="financial">Financial Services</option><option value="legal">Legal</option></select></div>
                <div className="input-group"><label>Years in Business</label><select value={inputs.yearsInBusiness} onChange={e => update('yearsInBusiness', e.target.value as ProfessionalLiabilityInput['yearsInBusiness'])}><option value="new">New (under 3 years)</option><option value="established">Established (3-10 years)</option><option value="veteran">Veteran (10+ years)</option></select></div>
                <div className="input-group"><label>Revenue Range</label><select value={inputs.revenueRange} onChange={e => update('revenueRange', e.target.value as ProfessionalLiabilityInput['revenueRange'])}><option value="low">Low (under $250K)</option><option value="medium">Medium ($250K-$1M)</option><option value="high">High (over $1M)</option></select></div>
                <div className="input-group"><label>Client Exposure Level</label><select value={inputs.clientExposure} onChange={e => update('clientExposure', e.target.value as ProfessionalLiabilityInput['clientExposure'])}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></div>
                <div className="input-group"><label>Coverage Limit Tier</label><select value={inputs.coverageLimitTier} onChange={e => update('coverageLimitTier', e.target.value as ProfessionalLiabilityInput['coverageLimitTier'])}><option value="standard">Standard ($1M)</option><option value="enhanced">Enhanced ($2M)</option><option value="premium">Premium ($5M)</option></select></div>
            </div>
        </div>
    );
}
