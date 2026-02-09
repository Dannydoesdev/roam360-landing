import { PageContent } from './types';

export const siteContent: Record<string, PageContent> = {
  home: {
    title: 'The All-In-One Solution for Total Fleet Control.',
    subtitle: 'Optimising routes. Enhancing Safety. Reducing Costs.',

    homeChallenges: [
      {
        title: 'Fragmented systems',
        description:
          'Disjointed platforms for tracking, telematics, route optimisation, and fleet management result in inefficiencies, data silos, and unnecessary complexity.',
      },
      {
        title: 'Real-Time Visibility',
        description:
          'Without a centralised system, optimising fleet performance, monitoring driver behaviour, and reducing operational costs becomes a challenge.',
      },
      {
        title: 'Costly Maintenance',
        description:
          'Expensive subscriptions, outdated systems, and ongoing maintenance demands drain resources and limit scalability.',
      },
    ],

    clickableFeatures: [
      {
        title: 'GPS Tracking',
        description:
          'Track your fleet’s real-time location and review historical routes to improve monitoring and operational efficiency.',
        icon: 'map-pinned',
        ctaText: 'Explore',
        ctaLink: '/features/gps-tracking',
      },
      {
        title: 'Video Playback',
        description:
          'Remotely access live video feeds or retrieve historical footage without disrupting vehicle operations for better visibility and security.',
        icon: 'video',
        ctaText: 'Explore',
        ctaLink: '/features/video-playback',
      },
      {
        title: 'Device Events',
        description:
          'Receive and monitor real-time alerts from devices, such as harsh braking, speed violations, or ignition status changes, to enhance safety and compliance.',
        icon: 'circle-alert',
        ctaText: 'Explore',
        ctaLink: '/features/device-events',
      },
      {
        title: 'Reporting',
        description:
          'Generate detailed reports on GPS data, mileage, and event history to gain insights into fleet performance and operational trends.',
        icon: 'clipboard-list',
        ctaText: 'Explore',
        ctaLink: '/features/reporting',
      },
      {
        title: 'AI Road Defect Mapping',
        description:
          'Analyse road defect data collected from vehicles to identify problematic areas and improve road safety and maintenance planning.',
        icon: 'radar',
        ctaText: 'Explore',
        ctaLink: '/features/ai-road-defect-mapping',
      },
    ],
    //         icon: 'construction',

    detailedFeatures: [
      {
        title: 'Real-time and Historical Tracking',
        description:
          'Gain full visibility over your fleet with real-time location tracking and historical route data, ensuring better oversight and efficiency.',
        icon: 'clipboard-clock',
      },
      {
        title: 'Seamless Video Retrieval and Live Monitoring',
        description:
          'Access live video feeds or retrieve historical footage without disrupting vehicle operations, enhancing safety and incident review capabilities.',
        icon: 'monitor-play',
      },
      // icon: 'van'
      {
        title: 'Event-Based Alerts and Reporting',
        description:
          'Stay informed with real-time alerts for critical events such as harsh braking, speed violations, and ignition status while generating insightful reports on mileage and event trends.',
        icon: 'octagon-alert',
      },
      {
        title: 'Comprehensive Fleet Management',
        description:
          'Track and manage your entire fleet effortlessly, including vehicles, assets, and road conditions, helping to identify and address road defects in problem areas.',
        icon: 'search-check',
      },
      // icon: 'scan-eye', text-search, search-check, binoculars, search-code radar, brick-wall-shield
      {
        title: 'Unified and Customisable System',
        description:
          'Integrate multiple tracking and fleet management systems—including DVRs, AI-driven road defect detection, route optimisation, and standalone trackers—into one cohesive platform, tailored to your business needs.',
        icon: 'layers-plus',
      },
      // cloud-sync, blocks, layers, layers-plus
      {
        title: 'User-Friendly for Both Managers and Drivers',
        description:
          'Fleet managers benefit from an advanced yet intuitive dashboard, while drivers enjoy an in-vehicle management system (IVMS) with job tracking, turn-by-turn navigation, checklists, and break tracking, ensuring smooth operations.',
        icon: 'user-round-check',
      },
    ],
  },

  // FEATURES (Pattern 1: Hero -> Intro -> Images with Text Sections)

  'gps-tracking': {
    title: 'GPS Tracking',
    heroImage: '/images/gps-hero.avif',
    subtitle: 'Real-Time & Historical Insights',
    introTitle: 'Real-Time Visibility',
    introDescription:
      'GPS tracking provides both real-time and historical location data, enabling you to monitor your fleet of vehicles or assets with precision.',
    introCta: 'Contact Us',
    introLink: '/contact',

    features: [
      {
        title: 'Real-Time Visibility',
        description:
          'Effortlessly monitor the real-time location of your vehicles with pinpoint accuracy. This immediate visibility empowers your team to make faster, more informed decisions.',
        imageSrc: '/images/gps-map.avif',
        orientation: 'left',
        badge: 'Live Map',
      },
      {
        title: 'Historical Data & Optimisation',
        description:
          'Gain detailed insights into previous travel routes. Identify inefficiencies, uncover opportunities for route optimisation, and make data-driven adjustments.',
        imageSrc: '/images/gps-chart.avif',
        orientation: 'right',
        badge: 'Analytics',
      },
    ],
  },
  'video-playback': {
    title: 'Video Playback',
    subtitle: 'Remote Video Access',
    introTitle: 'Remote Video Access',
    introDescription:
      'Video Playback allows you to remotely access and manage video footage with ease. Whether you need to watch live feeds or retrieve historical data, this feature ensures seamless monitoring.',
    introCta: 'Contact Us',
    introLink: '/contact',
    features: [
      {
        title: 'Real-Time & Remote Video Access',
        description:
          'Instantly access live video from vehicles or remote assets for real-time operational visibility. Retrieve historical footage without disrupting vehicle operations.',
        imageSrc: '/images/video-live.jpg',
        orientation: 'left',
        badge: 'Live Streaming',
      },
      {
        title: 'Efficient Incident Review',
        description:
          'Remote access to recorded footage simplifies investigations, verifies events, and secures evidence. This accelerates incident response and strengthens safety protocols.',
        imageSrc: '/images/video-review.jpg',
        orientation: 'right',
        badge: 'Evidence',
      },
    ],
  },

  'device-events': {
    title: 'Device Events',
    subtitle: 'Real-Time Smart Insight',
    introTitle: 'Real-Time Smart Insight',
    introDescription:
      'Device events provide real-time insights into platform or device-generated activities, allowing users to monitor key events such as harsh braking, speed alerts, and ignition status.',
    introCta: 'Contact Us',
    introLink: '/contact',
    features: [
      {
        title: 'Real-Time Monitoring & Safety Oversight',
        description:
          'Gain immediate visibility into critical driving behaviors such as harsh braking, speeding, and ignition changes. Empower your team to proactively address safety concerns.',
        imageSrc: '/images/events-map.jpg',
        orientation: 'left',
        badge: 'Safety',
      },
      {
        title: 'Optimised Operations & Actionable Insights',
        description:
          'Use detailed event data to uncover opportunities for improved efficiency and cost savings. Identify patterns in usage to enhance performance.',
        imageSrc: '/images/events-list.jpg',
        orientation: 'right',
        badge: 'Reporting',
      },
    ],
  },

  reporting: {
    title: 'Reporting',
    subtitle: 'Insight Driven Reporting',
    introTitle: 'Insight Driven Reporting',
    introDescription:
      'Reporting in the platform provides users with valuable insights by compiling key information such as events and GPS data into comprehensive reports.',
    introCta: 'Contact Us',
    introLink: '/contact',
    features: [
      {
        title: 'Comprehensive Insights',
        description:
          'Gain a centralised view of key metrics such as mileage, GPS tracking, and event history, all tailored to your specific operational needs.',
        imageSrc: '/images/report-graph.jpg',
        orientation: 'left',
        badge: 'Data',
      },
      {
        title: 'Automated Reporting',
        description:
          'Eliminate manual data collection with easy-to-generate reports that track trends and evaluate performance in just a few clicks.',
        imageSrc: '/images/report-dash.jpg',
        orientation: 'right',
        badge: 'Efficiency',
      },
    ],
  },

  'ai-road-defect-mapping': {
    title: 'AI Road Defect Mapping',
    subtitle: 'Intelligent Road Monitoring',
    introTitle: 'Intelligent Road Monitoring',
    introDescription:
      'AI Road Defect Mapping provides a comprehensive view of road defect data collected from vehicles, enabling AI-driven analysis of road conditions.',
    introCta: 'Contact Us',
    introLink: '/contact',
    features: [
      {
        title: 'Enhanced Road Safety & Navigation',
        description:
          'By detecting road hazards in real time, this feature improves driver safety and reduces vehicle wear and tear.',
        imageSrc: '/images/ai-map.jpg',
        orientation: 'left',
        badge: 'AI Detection',
      },
      {
        title: 'Optimized, Data Driven Maintenance',
        description:
          'Real-time analytics empower transportation agencies to identify and prioritize critical maintenance needs.',
        imageSrc: '/images/ai-data.jpg',
        orientation: 'right',
        badge: 'Maintenance',
      },
    ],
  },

  // INDUSTRIES (Pattern 2: Hero -> Intro -> Pale Grid -> Images with Text Sections)

  'waste-cleansing': {
    title: 'Waste & Cleansing',
    heroImage: '/images/waste-hero.avif',
    introTitle:
      'Optimise Routes, Reduce Costs, and Gain Full Fleet Visibility.',
    introDescription:
      'Managing a diverse fleet of waste collection trucks requires precise tracking and monitoring.',
    introCta: 'Contact us',
    introLink: '/contact',

    industryChallenges: [
      {
        title: 'Lack of Real-Time Visibility',
        description:
          'Fleet managers struggle to get real-time insights into vehicle performance, driver behaviour, and overall operational efficiency. The absence of a centralised system leads to higher operational costs and unplanned downtime.',
        icon: 'eye-off',
      },
      // hand-fist, eye-off, eye-closed, 'trash-2'
      {
        title: 'Inefficient Route Planning',
        description:
          'Waste collection and street sweeping operations suffer from suboptimal route planning, leading to excessive fuel consumption, increased labor costs, and inefficient time management',
        icon: 'route-off',
      },
      {
        title: 'Fragmented Fleet Management Systems',
        description:
          'Different vehicle types require separate systems for tracking, route planning, and fleet management. These siloed solutions do not integrate easily, making operations costly and complex.',
        icon: 'unlink',
      },
    ],

    features: [
      {
        title: 'Smarter Route Planning',
        description:
          'Real-time and historical GPS tracking helps waste collection fleets optimise routes.',
        imageSrc: '/images/waste-map.avif',
        orientation: 'left',
        badge: 'Optimisation',
        ctaText: 'Contact Us',
        ctaLink: '/contact',
      },
      {
        title: 'Incident Verification',
        description:
          'Access camera feeds from trucks without stopping operations to verify blocked access.',
        imageSrc: '/images/waste-cam.avif',
        orientation: 'right',
        badge: 'Video Evidence',
        ctaText: 'Contact Us',
        ctaLink: '/contact',
      },
    ],
  },
  'materials-handling': {
    title: 'Materials Handling',
    subtitle: 'Smarter, Safer Forklift Operations',
    introTitle: 'Unlock Peak Performance',
    introDescription:
      'The Materials Handling industry demands efficiency, safety, and seamless operations—yet outdated systems create costly inefficiencies.',
    industryChallenges: [
      {
        title: 'Lack of All-in-One',
        description:
          'Each forklift often has separate systems for cameras and tracking.',
        icon: 'check',
      },
      {
        title: 'Limited Visibility',
        description:
          'Many existing systems lack real-time monitoring and data analytics.',
        icon: 'video',
      },
      {
        title: 'Safety Concerns',
        description:
          'Poor fleet utilisation due to manual scheduling leads to increased idle time.',
        icon: 'alert',
      },
    ],
    features: [
      {
        title: 'Optimised Forklift Deployment',
        description:
          'Real-time GPS tracking ensures every forklift is in the right place at the right time.',
        imageSrc: '/images/forklift-map.jpg',
        orientation: 'left',
        badge: 'Tracking',
        ctaText: 'Contact Us',
        ctaLink: '/contact',
      },
      {
        title: 'Incident Verification',
        description:
          'Access camera feeds from forklifts without stopping operations, helping managers investigate accidents.',
        imageSrc: '/images/forklift-cam.jpg',
        orientation: 'right',
        badge: 'Safety',
        ctaText: 'Contact Us',
        ctaLink: '/contact',
      },
      {
        title: 'Instant Alerts for Unsafe Operations',
        description:
          'Receive real-time notifications about harsh movements, collisions, or unsafe driving practices.',
        imageSrc: '/images/forklift-alert.jpg',
        orientation: 'left',
        badge: 'Alerts',
        ctaText: 'Contact Us',
        ctaLink: '/contact',
      },
    ],
  },

  'light-vehicle-fleets': {
    title: 'Light Vehicle Fleets',
    subtitle: 'Light Vehicle Fleets',
    introTitle: 'Transforming Fleet Management',
    introDescription:
      'Seamless Tracking, Increased Visibility, and Cost-Effective Operations for utes, sedans, and light vehicles.',
    industryChallenges: [
      {
        title: 'Fragmented Tracking',
        description:
          'Fleet operators often struggle with multiple, disconnected solutions.',
        icon: 'map',
      },
      {
        title: 'Limited Visibility',
        description:
          'Without a unified platform, fleet managers lack real-time oversight.',
        icon: 'video',
      },
      {
        title: 'High Costs',
        description:
          'Managing multiple systems across a fleet increases costs.',
        icon: 'chart',
      },
    ],
    features: [
      {
        title: 'Fleet-Wide Optimisation',
        description:
          'Track utes, sedans, and light vehicles across urban or regional areas in real time.',
        imageSrc: '/images/light-fleet-map.jpg',
        orientation: 'left',
        badge: 'GPS',
        ctaText: 'Contact Us',
        ctaLink: '/contact',
      },
      {
        title: 'Remote Dashcam Access',
        description:
          'Instantly access dashcam footage to validate driver behaviour and verify accidents.',
        imageSrc: '/images/light-fleet-cam.jpg',
        orientation: 'right',
        badge: 'Dashcam',
        ctaText: 'Contact Us',
        ctaLink: '/contact',
      },
      {
        title: 'Immediate Risk Detection',
        description:
          'Real-time event alerts for speeding, harsh braking, and ignition changes.',
        imageSrc: '/images/light-fleet-alert.jpg',
        orientation: 'left',
        badge: 'Safety',
        ctaText: 'Contact Us',
        ctaLink: '/contact',
      },
    ],
  },
};
