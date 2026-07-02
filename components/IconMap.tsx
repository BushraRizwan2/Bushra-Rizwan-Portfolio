import React from 'react';
import * as Icons from '../constants';

// A type-safe mapping of icon names to components
const iconComponentMap: { [key: string]: React.ComponentType<any> } = {
    EducationIcon: Icons.EducationIcon,
    FunctionalTestIcon: Icons.FunctionalTestIcon,
    AutomationTestIcon: Icons.AutomationTestIcon,
    SecurityTestIcon: Icons.SecurityTestIcon,
    UsabilityTestIcon: Icons.UsabilityTestIcon,
    PerformanceTestIcon: Icons.PerformanceTestIcon,
    RegressionTestIcon: Icons.RegressionTestIcon,
    MobileTestIcon: Icons.MobileTestIcon,
    ProwessIcon: Icons.ProwessIcon,
    CollaborationIcon: Icons.CollaborationIcon,
    CostIcon: Icons.CostIcon,
    ClientCentricIcon: Icons.ClientCentricIcon,
    TrackRecordIcon: Icons.TrackRecordIcon,
    ReliabilityIcon: Icons.ReliabilityIcon,
    CodeAutomationIcon: Icons.CodeAutomationIcon,
    FreelanceIcon: Icons.FreelanceIcon,
};

interface IconMapProps {
    iconName: string;
}

const IconMap = ({ iconName }: IconMapProps) => {
    const IconComponent = iconComponentMap[iconName];

    if (!IconComponent) {
        // Fallback icon or null
        return <Icons.FunctionalTestIcon />;
    }

    return <IconComponent />;
};

export default IconMap;