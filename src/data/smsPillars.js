export const smsPillars = [
  {
    id: 'policy',
    title: 'Safety Policy',
    subtitle: 'Regulatory Foundations for UAS Integration',
    icon: '📋',
    content: {
      overview: 'Your SMS safety policy must now account for an entirely new category of airspace participants. UAS operations introduce regulatory requirements that didn\'t exist when most SMS manuals were written.',
      sections: [
        {
          title: 'Part 107 Integration',
          text: 'Part 107 governs all commercial small UAS operations. Your safety policy should reference Part 107 compliance requirements, including pilot certification (Remote Pilot Certificate), operational limitations (400 ft AGL, VLOS, daylight/twilight), and waiver provisions for operations beyond standard rules.'
        },
        {
          title: 'Remote ID (Part 89)',
          text: 'As of March 2024, most UAS must broadcast Remote ID. Your policy should address how your organization verifies Remote ID compliance, handles RID-equipped vs. legacy drones in your airspace, and responds to drones broadcasting anomalous or absent RID signals.'
        },
        {
          title: 'UTM Framework',
          text: 'UAS Traffic Management provides cooperative airspace deconfliction below 400 ft. Your safety policy should address how your operations integrate with UTM service suppliers, share flight intent data, and manage airspace conflicts in the low-altitude environment.'
        },
        {
          title: 'LAANC Authorization',
          text: 'LAANC automates airspace authorization for Part 107 operators in controlled airspace. Your policy should define how LAANC-authorized operations interact with your facility\'s traffic flow, and establish procedures for when LAANC authorizations conflict with manned aircraft operations.'
        }
      ]
    }
  },
  {
    id: 'risk',
    title: 'Safety Risk Management',
    subtitle: 'UAS Hazard Identification & Risk Assessment',
    icon: '⚠️',
    content: {
      overview: 'Legacy SMS risk management processes were designed for manned aviation hazards. UAS operations introduce hazard categories that your existing risk register likely doesn\'t address — from rogue drone incursions to counter-drone system interference.',
      sections: [
        {
          title: 'New Hazard Categories',
          text: 'UAS operations create at least seven distinct hazard categories not found in traditional SMS: rogue incursions, C-UAS interference, BVLOS conflicts, autonomous behavior, mixed-equipage proximity, payload drops, and Remote ID spoofing. See the Hazard Taxonomy below for detailed analysis of each.'
        },
        {
          title: 'Risk Assessment Methodology',
          text: 'Apply your existing 5×5 severity/likelihood matrix to UAS-specific scenarios. The Interactive Risk Matrix tool below provides pre-assessed ratings for common UAS operational profiles. Use these as a starting point for your own organization\'s risk analysis.'
        },
        {
          title: 'Mitigation Controls',
          text: 'UAS risk mitigations differ from traditional aviation controls. They include geofencing, Remote ID monitoring, DAA systems, UTM coordination, and C-UAS detection — none of which exist in most legacy SMS control frameworks.'
        }
      ]
    }
  },
  {
    id: 'assurance',
    title: 'Safety Assurance',
    subtitle: 'Monitoring & Continuous Improvement for UAS',
    icon: '🔍',
    content: {
      overview: 'Safety assurance requires monitoring the effectiveness of your risk controls. UAS integration demands new monitoring targets, reporting categories, and performance indicators that legacy programs weren\'t designed to capture.',
      sections: [
        {
          title: 'C-UAS Event Monitoring',
          text: 'If counter-drone systems operate near your airspace, monitor for GPS/GNSS degradation events, RF interference reports, and any secondary effects on manned aircraft navigation systems. These events may not trigger traditional safety reports but represent genuine hazards.'
        },
        {
          title: 'Mixed-Equipage Reporting',
          text: 'Adapt voluntary safety reporting programs to capture UAS-specific events: near-miss incidents involving drones, airspace incursions, Remote ID anomalies, and UAS equipment failures. Standard reporting forms may need new fields for UAS-specific data.'
        },
        {
          title: 'Performance Indicators',
          text: 'Develop UAS-specific safety performance indicators (SPIs): unauthorized UAS detection rate, LAANC authorization compliance rate, Remote ID broadcast verification rate, UAS-related ASRS report trends, and response time to rogue drone events.'
        },
        {
          title: 'Data Sources',
          text: 'Leverage new data sources: FAA DroneZone registration data, UAS Facility Maps, LAANC authorization logs, Remote ID surveillance systems, and UTM flight plan archives. These supplement traditional data sources like ASRS, ASAP, and FOQA.'
        }
      ]
    }
  },
  {
    id: 'promotion',
    title: 'Safety Promotion',
    subtitle: 'Training & Culture for the UAS Era',
    icon: '📢',
    content: {
      overview: 'The most sophisticated UAS safety policies are worthless if your people don\'t understand them. Safety promotion must bridge the knowledge gap between traditional aviation safety culture and the rapidly evolving UAS landscape.',
      sections: [
        {
          title: 'Training Gaps',
          text: 'Most aviation safety professionals received no UAS training in their initial qualification. Key gaps include: UAS technology and capabilities, Part 107/89 regulatory framework, UTM concepts, C-UAS threat landscape, and UAS-specific emergency response procedures.'
        },
        {
          title: 'Culture Shift',
          text: 'UAS integration requires a cultural shift from treating drones as novelties or nuisances to recognizing them as legitimate airspace participants with their own operational requirements and risk profiles. Safety promotion must drive this shift at all organizational levels.'
        },
        {
          title: 'Communication Strategies',
          text: 'Use safety bulletins, toolbox talks, and scenario-based training to communicate UAS risks. Real-world incidents (airport drone sightings, C-UAS deployments, delivery drone incidents) provide concrete examples that resonate more than abstract policy updates.'
        },
        {
          title: 'Stakeholder Engagement',
          text: 'Engage with UAS operators in your area, local law enforcement drone units, airport authorities, and FAA UAS integration offices. Cross-stakeholder communication is essential because UAS operations often span multiple organizational boundaries.'
        }
      ]
    }
  }
];
