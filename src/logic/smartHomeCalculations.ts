export interface SmartHomeInput {
    homeSize: 'apartment' | 'small' | 'medium' | 'large';
    installationType: 'diy' | 'professional';
    devices: string[];
    roomsCovered: '1-3' | '4-6' | '7-10' | '10+';
    wiringRequired: 'wireless' | 'minor' | 'extensive';
    integrationLevel: 'basic' | 'integrated' | 'full';
    brandTier: 'budget' | 'mid-range' | 'premium';
    region: 'low' | 'average' | 'high';
}

export interface SmartHomeResult {
    totalLow: number;
    totalHigh: number;
    deviceCostLow: number;
    deviceCostHigh: number;
    laborLow: number;
    laborHigh: number;
    wiringLow: number;
    wiringHigh: number;
    integrationLow: number;
    integrationHigh: number;
    installTimeline: string;
    maintenanceNote: string;
}

export const defaultValues: SmartHomeInput = {
    homeSize: 'medium',
    installationType: 'professional',
    devices: ['smart-lighting', 'smart-thermostat', 'smart-speakers'],
    roomsCovered: '4-6',
    wiringRequired: 'wireless',
    integrationLevel: 'integrated',
    brandTier: 'mid-range',
    region: 'average'
};

export function calculateSmartHomeCost(input: SmartHomeInput): SmartHomeResult {
    // Base device costs by brand tier
    const baseDeviceCosts: Record<string, { low: number; high: number }> = {
        'budget': { low: 500, high: 1200 },
        'mid-range': { low: 1200, high: 3000 },
        'premium': { low: 3000, high: 8000 }
    };

    // Device multipliers (each selected device adds to cost)
    const deviceMultipliers: Record<string, number> = {
        'smart-lighting': 0.20,
        'smart-thermostat': 0.15,
        'smart-locks': 0.15,
        'smart-cameras': 0.25,
        'smart-doorbell': 0.10,
        'smart-speakers': 0.10,
        'smart-blinds': 0.20
    };

    // Room multipliers
    const roomMultipliers: Record<string, number> = {
        '1-3': 1.0,
        '4-6': 1.2,
        '7-10': 1.4,
        '10+': 1.6
    };

    // Home size complexity (affects labor)
    const homeSizeFactors: Record<string, number> = {
        'apartment': 0.7,
        'small': 0.85,
        'medium': 1.0,
        'large': 1.3
    };

    // Installation labor costs
    const laborCosts: Record<string, Record<string, { low: number; high: number }>> = {
        'diy': {
            'apartment': { low: 0, high: 200 },
            'small': { low: 0, high: 300 },
            'medium': { low: 0, high: 400 },
            'large': { low: 0, high: 500 }
        },
        'professional': {
            'apartment': { low: 800, high: 2000 },
            'small': { low: 1200, high: 2500 },
            'medium': { low: 2000, high: 4500 },
            'large': { low: 4500, high: 8000 }
        }
    };

    // Wiring costs
    const wiringCosts: Record<string, { low: number; high: number }> = {
        'wireless': { low: 0, high: 0 },
        'minor': { low: 300, high: 1000 },
        'extensive': { low: 1000, high: 3500 }
    };

    // Integration costs
    const integrationCosts: Record<string, { low: number; high: number }> = {
        'basic': { low: 0, high: 0 },
        'integrated': { low: 500, high: 1500 },
        'full': { low: 1500, high: 4000 }
    };

    // Region multipliers
    const regionMultipliers: Record<string, number> = {
        'low': 1.0,
        'average': 1.15,
        'high': 1.30
    };

    // Calculate device multiplier based on selected devices
    let deviceMultiplier = 0;
    for (const device of input.devices) {
        deviceMultiplier += deviceMultipliers[device] || 0;
    }
    // Minimum multiplier if devices selected
    if (input.devices.length > 0 && deviceMultiplier < 0.3) {
        deviceMultiplier = 0.3;
    }
    // Scale based on number of devices (more devices = more cost)
    deviceMultiplier = Math.max(0.5, Math.min(deviceMultiplier * 1.5, 2.0));

    // Get base costs
    const baseCost = baseDeviceCosts[input.brandTier];
    const roomMult = roomMultipliers[input.roomsCovered];
    const homeFactor = homeSizeFactors[input.homeSize];
    const regionMult = regionMultipliers[input.region];

    // Calculate device costs
    let deviceCostLow = baseCost.low * deviceMultiplier * roomMult;
    let deviceCostHigh = baseCost.high * deviceMultiplier * roomMult;

    // Get labor costs
    const labor = laborCosts[input.installationType][input.homeSize];
    let laborLow = labor.low;
    let laborHigh = labor.high;

    // Adjust labor for complexity (more devices, more rooms)
    const laborComplexity = (input.devices.length / 7) * roomMult;
    laborLow *= Math.max(0.8, laborComplexity);
    laborHigh *= Math.max(0.8, laborComplexity);

    // Get wiring costs
    const wiring = wiringCosts[input.wiringRequired];
    let wiringLow = wiring.low * homeFactor;
    let wiringHigh = wiring.high * homeFactor;

    // Get integration costs
    const integration = integrationCosts[input.integrationLevel];
    let integrationLow = integration.low;
    let integrationHigh = integration.high;

    // Apply regional multiplier to labor and wiring
    laborLow *= regionMult;
    laborHigh *= regionMult;
    wiringLow *= regionMult;
    wiringHigh *= regionMult;
    integrationLow *= regionMult;
    integrationHigh *= regionMult;

    // Calculate totals
    const totalLow = Math.round(deviceCostLow + laborLow + wiringLow + integrationLow);
    const totalHigh = Math.round(deviceCostHigh + laborHigh + wiringHigh + integrationHigh);

    // Determine timeline
    let installTimeline: string;
    if (input.installationType === 'diy') {
        if (input.devices.length <= 3 && input.wiringRequired === 'wireless') {
            installTimeline = '1-2 days (DIY)';
        } else if (input.wiringRequired === 'extensive') {
            installTimeline = '1-2 weeks (DIY with electrician for wiring)';
        } else {
            installTimeline = '2-4 days (DIY)';
        }
    } else {
        if (input.homeSize === 'apartment' || input.homeSize === 'small') {
            installTimeline = input.wiringRequired === 'extensive' ? '2-4 days' : '1-2 days';
        } else if (input.homeSize === 'medium') {
            installTimeline = input.wiringRequired === 'extensive' ? '3-5 days' : '2-3 days';
        } else {
            installTimeline = input.wiringRequired === 'extensive' ? '5-7 days' : '3-5 days';
        }
    }

    // Maintenance note
    let maintenanceNote: string;
    if (input.integrationLevel === 'full') {
        maintenanceNote = 'Expect $200-$500/year for subscriptions, updates, and maintenance.';
    } else if (input.integrationLevel === 'integrated') {
        maintenanceNote = 'Expect $100-$300/year for subscriptions and occasional updates.';
    } else {
        maintenanceNote = 'Minimal ongoing costs; some devices may require subscriptions for full features.';
    }

    return {
        totalLow,
        totalHigh,
        deviceCostLow: Math.round(deviceCostLow),
        deviceCostHigh: Math.round(deviceCostHigh),
        laborLow: Math.round(laborLow),
        laborHigh: Math.round(laborHigh),
        wiringLow: Math.round(wiringLow),
        wiringHigh: Math.round(wiringHigh),
        integrationLow: Math.round(integrationLow),
        integrationHigh: Math.round(integrationHigh),
        installTimeline,
        maintenanceNote
    };
}
