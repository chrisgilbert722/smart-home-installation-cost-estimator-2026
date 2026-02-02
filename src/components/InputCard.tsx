import { SmartHomeInput } from '../logic/smartHomeCalculations';

interface InputCardProps {
    values: SmartHomeInput;
    onChange: (values: SmartHomeInput) => void;
}

const deviceOptions = [
    { id: 'smart-lighting', label: 'Smart Lighting' },
    { id: 'smart-thermostat', label: 'Smart Thermostat' },
    { id: 'smart-locks', label: 'Smart Door Locks' },
    { id: 'smart-cameras', label: 'Smart Security Cameras' },
    { id: 'smart-doorbell', label: 'Smart Doorbell' },
    { id: 'smart-speakers', label: 'Smart Speakers / Hubs' },
    { id: 'smart-blinds', label: 'Smart Blinds / Shades' }
];

export default function InputCard({ values, onChange }: InputCardProps) {
    const handleChange = (field: keyof SmartHomeInput, value: string | string[]) => {
        onChange({ ...values, [field]: value });
    };

    const handleDeviceToggle = (deviceId: string) => {
        const newDevices = values.devices.includes(deviceId)
            ? values.devices.filter(d => d !== deviceId)
            : [...values.devices, deviceId];
        onChange({ ...values, devices: newDevices });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="homeSize">Home Size</label>
                <select
                    id="homeSize"
                    value={values.homeSize}
                    onChange={(e) => handleChange('homeSize', e.target.value)}
                >
                    <option value="apartment">Apartment / Condo</option>
                    <option value="small">Small House</option>
                    <option value="medium">Medium House</option>
                    <option value="large">Large House</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="installationType">Installation Type</label>
                <select
                    id="installationType"
                    value={values.installationType}
                    onChange={(e) => handleChange('installationType', e.target.value)}
                >
                    <option value="diy">DIY / Partial Install</option>
                    <option value="professional">Professional Install</option>
                </select>
            </div>

            <div className="form-group">
                <label>Smart Devices (select all that apply)</label>
                <div className="checkbox-group">
                    {deviceOptions.map(device => (
                        <label key={device.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={values.devices.includes(device.id)}
                                onChange={() => handleDeviceToggle(device.id)}
                            />
                            {device.label}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="roomsCovered">Number of Rooms Covered</label>
                <select
                    id="roomsCovered"
                    value={values.roomsCovered}
                    onChange={(e) => handleChange('roomsCovered', e.target.value)}
                >
                    <option value="1-3">1–3 Rooms</option>
                    <option value="4-6">4–6 Rooms</option>
                    <option value="7-10">7–10 Rooms</option>
                    <option value="10+">10+ Rooms</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="wiringRequired">Wiring Required</label>
                <select
                    id="wiringRequired"
                    value={values.wiringRequired}
                    onChange={(e) => handleChange('wiringRequired', e.target.value)}
                >
                    <option value="wireless">Wireless Only</option>
                    <option value="minor">Minor Wiring</option>
                    <option value="extensive">Extensive Wiring</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="integrationLevel">Integration Level</label>
                <select
                    id="integrationLevel"
                    value={values.integrationLevel}
                    onChange={(e) => handleChange('integrationLevel', e.target.value)}
                >
                    <option value="basic">Basic (Standalone Devices)</option>
                    <option value="integrated">Integrated System (Single App)</option>
                    <option value="full">Full Automation (Scenes + Routines)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="brandTier">Brand Tier</label>
                <select
                    id="brandTier"
                    value={values.brandTier}
                    onChange={(e) => handleChange('brandTier', e.target.value)}
                >
                    <option value="budget">Budget</option>
                    <option value="mid-range">Mid-Range</option>
                    <option value="premium">Premium</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="region">Region / Labor Cost</label>
                <select
                    id="region"
                    value={values.region}
                    onChange={(e) => handleChange('region', e.target.value)}
                >
                    <option value="low">Low Cost Area</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High Cost Area</option>
                </select>
            </div>
        </div>
    );
}
