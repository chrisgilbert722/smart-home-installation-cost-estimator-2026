import { SmartHomeResult } from '../logic/smartHomeCalculations';

interface BreakdownTableProps {
    result: SmartHomeResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Device Hardware</td>
                        <td>{formatCurrency(result.deviceCostLow)}</td>
                        <td>{formatCurrency(result.deviceCostHigh)}</td>
                    </tr>
                    <tr>
                        <td>Installation Labor</td>
                        <td>{formatCurrency(result.laborLow)}</td>
                        <td>{formatCurrency(result.laborHigh)}</td>
                    </tr>
                    {(result.wiringLow > 0 || result.wiringHigh > 0) && (
                        <tr>
                            <td>Wiring & Materials</td>
                            <td>{formatCurrency(result.wiringLow)}</td>
                            <td>{formatCurrency(result.wiringHigh)}</td>
                        </tr>
                    )}
                    {(result.integrationLow > 0 || result.integrationHigh > 0) && (
                        <tr>
                            <td>System Integration</td>
                            <td>{formatCurrency(result.integrationLow)}</td>
                            <td>{formatCurrency(result.integrationHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Estimated Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
