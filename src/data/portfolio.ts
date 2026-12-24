export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  technologies: string[];
  category: 'design' | 'analysis' | 'manufacturing' | 'research';
  image: string;
  duration: string;
  highlights: string[];
  learnings?: string[]; // "What I Learned" bullet points
  demo?: { src: string; caption: string }; // Featured video shown at the top of the project page (muted, looping)
  figures?: { src: string; caption: string }[]; // Full-width graphs, photos or videos
  figuresTitle?: string; // Heading for the figures section (default: "Results")
  captions?: Record<string, string>; // Optional gallery captions, keyed by image/video path
  images?: string[]; // Array of project images to display
  videos?: string[]; // Array of project videos to display
  pdfs?: string[]; // Array of project PDF documents to display
  link?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  employmentType?: 'Full-time' | 'Part-time'; // Shown next to the company name
  duration: string;
  location: string;
  description: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  gpa?: string;
  achievements: string[];
}

export interface SkillItem {
  name: string;
  logo?: string; // Path to logo image or icon identifier
  level?: number; // Skill level percentage
}

export interface Skill {
  category: string;
  items: SkillItem[];
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Teleoperated 6-Axis Robotic Arms',
    description: 'A leader arm wirelessly controls a rail-mounted follower arm in real time, so an operator can harvest and tend plants remotely.',
    detailedDescription: 'Cities have room to grow food, but not always someone nearby to look after the plants. For UC Berkeley\'s ME102B (Mechatronics), our team of four built a pair of robotic arms that lets a person do that work remotely. The operator moves a leader arm by hand, and a follower arm copies the motion wirelessly with a delay of about 0.1 seconds. The long-term goal is to train the system to do these tasks on its own.\n\n• Arms: each arm has six servo motors, giving the follower five degrees of freedom plus a gripper. The structure is 3D printed in PETG, and an ambidextrous trigger on the leader arm opens and closes the gripper.\n\n• Wireless control: an ESP32 on the leader arm reads all six joint positions and sends them over ESP-NOW about every 40 ms to a second ESP32, which drives the follower. If the signal drops for half a second, the follower stops tracking and releases its servos.\n\n• Linear rail: the follower rides on a two-foot rail, so it can work along a row of plants. A 12 V brushed DC motor turns a lead screw through a pair of 60-tooth gears, and the operator moves the carriage left or right with buttons.\n\n• Homing and safety: a homing button finds both ends of the rail using limit switches. After that, closed-loop control uses the motor encoder to move the carriage to position, and hitting a limit switch stops the motor.\n\nThe finished system can pull carrots out of a pot, grip plant stems, and travel along the rail between tasks.',
    technologies: ['SolidWorks', 'ESP32', 'C++', 'Arduino', 'ESP-NOW Wireless', 'Closed-Loop Control', 'Mechatronics', '3D Printing', 'Circuit Design'],
    category: 'design',
    image: '/projects/robotic-arm/leader-arm-labeled.jpg',
    duration: '6 months',
    highlights: [
      'Achieved wireless leader-follower control with a delay of about 0.1 seconds',
      'Harvested carrots from a pot by remote control, using a trigger-operated gripper',
      'Extended the arm\'s reach with a two-foot motorized rail that homes itself using limit switches',
      'Sized the rail drive for a fully extended arm carrying a vegetable, with a calculated safety factor of 3.2 on motor torque',
      'Built in protection for lost signal, homing timeouts, and end-of-rail contact'
    ],
    learnings: [
      'Integrate early. We spent too long perfecting separate subsystems and hoping they would come together at the end. Next time I would test the whole system much sooner.',
      'Design for where the loads go. Thrust bearings and a clamping collar carry the lead screw\'s axial load, so it never reaches the motor shaft.',
      'Plan for failure in the code. A robot that moves on remote commands needs to know what to do when the signal drops, homing fails, or it reaches the end of its travel.',
      'Regular work sessions keep a project moving. Meeting every week, even with nothing due, kept our momentum up and let us learn from each other\'s strengths.'
    ],
    demo: {
      src: '/projects/robotic-arm/demo-highlights.mp4',
      caption: 'The operator (left) moves the leader arm, and the follower arm copies the motion to pull carrots from a pot. The clip also shows the arm on its rail and the gears that drive it.'
    },
    figuresTitle: 'How It Works',
    figures: [
      {
        src: '/projects/robotic-arm/leader-arm-labeled.jpg',
        caption: 'Leader arm. The operator holds the handle and moves the arm, and the trigger controls the follower\'s gripper.'
      },
      {
        src: '/projects/robotic-arm/follower-arm-and-rail-drive.jpg',
        caption: 'Left: the follower arm on its rail. Right: the rail drive, where a DC motor turns the lead screw through two 60-tooth gears.'
      },
      {
        src: '/projects/robotic-arm/cad-full-rail.jpg',
        caption: 'CAD model of the follower arm and full rail assembly.'
      },
      {
        src: '/projects/robotic-arm/follower-circuit.png',
        caption: 'Follower circuit. One ESP32 receives the wireless commands and controls six servos, the rail motor, and the limit switches.'
      },
      {
        src: '/projects/robotic-arm/state-diagram.png',
        caption: 'State diagram. The rail only moves after homing succeeds, and hitting a limit switch means it must be homed again.'
      },
      {
        src: '/projects/robotic-arm/full-demo.mp4',
        caption: 'Full 3-minute demo video.'
      }
    ],
    images: [
      '/projects/robotic-arm/cad-gear-motor.jpg',
      '/projects/robotic-arm/cad-arm-adapter.jpg',
      '/projects/robotic-arm/leader-circuit.png'
    ],
    captions: {
      '/projects/robotic-arm/cad-gear-motor.jpg': 'CAD: gears and motor',
      '/projects/robotic-arm/cad-arm-adapter.jpg': 'CAD: rail-to-arm adapter',
      '/projects/robotic-arm/leader-circuit.png': 'Leader arm circuit'
    }
  },
  {
    id: '2',
    title: 'Automated Lab System Incubator',
    description: 'Automated laboratory incubation system for biological cell culture applications.',
    detailedDescription: 'Created an enclosed system to grow and nurture neuron brain cells by exchanging media and building a microscope to observe them.\n\nConverted a 3D printer and repurposed its end effector to control a micropipette to exchange media and microscope for observation. The end effector will change based on which tool is needed.\n\nCreated a rocking system to tilt old media liquid to ensure proper exchange of new media. Created a microscope with remote control capabilities to zoom in and out for precise observation of the neurons. Created a pipetting system to exchange media and pipette tips to reduce contamination. This project tested my understanding of precision manufacturing.',
    technologies: ['Python', 'CFD', 'Heat Transfer Analysis', 'SolidWorks FEA', 'CAD'],
    category: 'research',
    image: '/projects/heat-exchanger.jpg',
    duration: '4 months',
    highlights: [
      'Improved heat transfer efficiency by 25%',
      'Reduced pressure drop by 15%',
      'Validated results with experimental data',
      'Published findings in peer-reviewed journal'
    ],
    images: [
      '/projects/incubator/assembly-1.png',
      '/projects/incubator/cad-model.jpg',
      '/projects/incubator/cone-piece.png',
      '/projects/incubator/print-detail.jpg',
      '/projects/incubator/motor-assembly.jpg',
      '/projects/incubator/electronics.jpg',
      '/projects/incubator/housing-1.jpg',
      '/projects/incubator/cad-screen.jpg',
      '/projects/incubator/housing-2.jpg',
      '/projects/incubator/IMG_9906.jpeg',
      '/projects/incubator/IMG_9907.jpeg',
      '/projects/incubator/IMG_9908.jpeg'
    ],
    videos: [
      '/projects/incubator/system-demo.mov',
      '/projects/incubator/IMG_8168.mov'
    ]
  },
  {
    id: '3',
    title: 'Additive Manufacturing: Prusa MK3s Construction',
    description: 'Custom Construction and Improvements of Prusa MK3s.',
    detailedDescription: 'This comprehensive additive manufacturing project involved the complete assembly, calibration, and optimization of a Prusa MK3s 3D printer for high-precision prototyping applications.\n\n• The project began with mechanical assembly from kit components, followed by extensive calibration procedures to achieve optimal print quality.\n\n• I developed custom printing profiles for various materials including PLA, PETG, ABS, and specialty engineering plastics.\n\n• The focus extended to process optimization through systematic parameter studies examining layer height, print speed, infill patterns, and temperature settings.\n\n• Quality control protocols were established including dimensional accuracy testing, surface finish analysis, and mechanical property validation.\n\n• The project also involved developing post-processing techniques for improved part quality and implementing automated bed leveling systems for consistent first-layer adhesion. Also, Enhancing its capabilities by building an enclosure & a smaller nozzle size.\n\n• The final system achieved dimensional tolerances within ±0.05mm for small components and enabled rapid prototyping capabilities for various engineering applications.',
    technologies: ['3D Printing', 'Material Science', 'Quality Control', 'Metallurgy'],
    category: 'manufacturing',
    image: '/projects/3d-printing.jpg',
    duration: '8 months',
    highlights: [
      'Achieved 99.5% density in printed parts',
      'Reduced material waste by 40%',
      'Established quality control protocols',
      'Certified for aerospace applications'
    ],
    images: [
      '/projects/prusa-mk3s/cad-holder.png'
    ],
    pdfs: [
      '/projects/prusa-mk3s/measurements.pdf'
    ]
  },
  {
    id: '4',
    title: 'Wind Turbine Blade Aerodynamics Generator',
    description: 'Research project on optimizing wind turbine blade design for maximum energy efficiency.',
    detailedDescription: 'This advanced research project focused on aerodynamic optimization of wind turbine blade designs to maximize energy extraction efficiency while minimizing noise generation and structural loads. The project employed computational fluid dynamics (CFD) analysis using ANSYS Fluent to investigate complex flow phenomena around various blade geometries. Multiple airfoil profiles were analyzed, including NACA series and custom-designed sections optimized for specific wind conditions. The research involved parametric studies of blade twist distribution, chord length variation, and tip design modifications. Wind tunnel testing was conducted on scaled models to validate CFD predictions and gather experimental data for boundary layer behavior and wake characteristics. Data analysis techniques included statistical correlation analysis, sensitivity studies, and multi-objective optimization algorithms. The project resulted in novel blade design concepts that demonstrated significant improvements in energy capture efficiency while contributing to more environmentally friendly wind energy systems. Additionally, we constructed the base of the Windmill tower with two 3D printed parts. Tested and printed with many materials like ASA, ABS, PETG, PLA, etc. Tested ASA filament for windmill blades for low-density qualities, large temperature changes, strength, and stiffness.',
    technologies: ['CFD', 'ANSYS', 'Wind Tunnel Testing', 'Data Analysis', 'SolidWorks FEA', 'CAD'],
    category: 'analysis',
    image: '/projects/wind-turbine.jpg',
    duration: '12 months',
    highlights: [
      'Increased energy output by 18%',
      'Solidworks FEA practice',
      'Validated with wind tunnel experiments'
    ],
    images: [
      '/projects/wind-turbine/analysis-1.png',
      '/projects/wind-turbine/analysis-2.png',
      '/projects/wind-turbine/analysis-3.png',
      '/projects/wind-turbine/analysis-4.png',
      '/projects/wind-turbine/analysis-5.png'
    ]
  },
  {
    id: '5',
    title: 'SEB: Tracking Project',
    description: 'Space Enterprise at Berkeley satellite tracking system for real-time orbital monitoring.',
    detailedDescription: 'This project involved developing a comprehensive satellite tracking system for Space Enterprise at Berkeley (SEB) to monitor and predict satellite positions in real-time. The system integrates GPS data, orbital mechanics calculations, and telemetry processing to provide accurate location tracking and communication window predictions. The project required extensive work with coordinate system transformations, orbital propagation algorithms, and ground station communication protocols. Python was used for data processing and analysis, while MATLAB handled complex orbital mechanics simulations.',
    technologies: ['Python', 'MATLAB', 'GPS', 'Orbital Mechanics', 'Data Analysis', 'Systems Engineering'],
    category: 'analysis',
    image: '/projects/satellite-tracking.jpg',
    duration: '5 months',
    highlights: [
      'Real-time satellite position tracking',
      'Automated communication window predictions',
      'Integration with ground station systems',
      'Reduced tracking errors by 40%'
    ],
    images: [
      '/projects/satellite-tracking/tracking-1.jpg',
      '/projects/satellite-tracking/tracking-2.jpg',
      '/projects/satellite-tracking/tracking-3.jpg',
      '/projects/satellite-tracking/tracking-4.jpg',
      '/projects/satellite-tracking/tracking-5.png',
      '/projects/satellite-tracking/tracking-1.gif',
      '/projects/satellite-tracking/tracking-2.gif'
    ],
    videos: [
      '/projects/satellite-tracking/tracking-video-1.mov',
      '/projects/satellite-tracking/tracking-video-2.mov'
    ]
  },
  {
    id: '6',
    title: 'Portable Microscope',
    description: 'Custom-designed portable microscope system for field research and educational applications.',
    detailedDescription: 'This manufacturing and design project focused on creating a portable microscope system that combines precision optics with robust mechanical design for field use. The project tested my skills in manufacturing design, mechanical assembly, and technical communication. The portable microscope was designed to be lightweight, durable, and easy to transport while maintaining high optical quality for biological and material sample examination.\n\nThe project encompassed:\n• Complete mechanical design and CAD modeling of the microscope structure and adjustment mechanisms\n• Selection and integration of optical components including objective lenses and illumination systems\n• Design for manufacturability with consideration for 3D printing and precision machining\n• Development of technical documentation and user guides for operation and maintenance\n• Prototype fabrication and iterative testing to optimize performance and usability\n• Focus on ergonomic design for extended field use\n\nThis project demonstrated comprehensive understanding of precision manufacturing, optical systems integration, and effective technical communication through detailed documentation and presentation materials.',
    technologies: ['CAD', 'SolidWorks', '3D Printing', 'Optical Design', 'Manufacturing', 'Technical Communication'],
    category: 'manufacturing',
    image: '/projects/portable-microscope.jpg',
    duration: '3 months',
    highlights: [
      'Designed portable system with 400x magnification capability',
      'Achieved weight reduction of 60% compared to traditional microscopes',
      'Developed comprehensive technical documentation',
      'Successfully fabricated and tested working prototype'
    ],
    images: [
      '/projects/portable-microscope/microscope-1.png',
      '/projects/portable-microscope/microscope-2.png',
      '/projects/portable-microscope/microscope-3.png'
    ],
    videos: [
      '/projects/portable-microscope/microscope-demo.mov'
    ],
    pdfs: [
      '/projects/portable-microscope/box-top.pdf',
      '/projects/portable-microscope/camera-cover.pdf',
      '/projects/portable-microscope/camera-mount.pdf',
      '/projects/portable-microscope/drawer.pdf',
      '/projects/portable-microscope/lid.pdf',
      '/projects/portable-microscope/pin.pdf',
      '/projects/portable-microscope/specimen-holder.pdf'
    ]
  },
  {
    id: '7',
    title: 'Self Balancing Cube',
    description: '',
    detailedDescription: '',
    technologies: [],
    category: 'design',
    image: '',
    duration: '',
    highlights: []
  },
  {
    id: '8',
    title: 'DIY Gimbal',
    description: '',
    detailedDescription: '',
    technologies: [],
    category: 'design',
    image: '',
    duration: '',
    highlights: []
  },
  {
    id: '9',
    title: 'Plant Growing Hydroponic System',
    description: '',
    detailedDescription: '',
    technologies: [],
    category: 'design',
    image: '',
    duration: '',
    highlights: []
  },
  {
    id: '10',
    title: 'Prosthetic Arm',
    description: 'Custom carbon fiber prosthetic attachment built to let an amputee perform pull-ups and curls in the gym.',
    detailedDescription: 'The purpose of this project was to gain a deeper understanding of engineering for the human body. Designing around a living person introduces constraints that a typical mechanical assembly does not have: the device has to be comfortable over long periods, stay securely attached under heavy dynamic loading, and adapt to a body that is never perfectly symmetric or static.\n\nThe goal was to help a friend perform two specific gym movements that were otherwise inaccessible to him: a pull-up and a bicep curl. Rather than building one general-purpose limb, we focused the design around these movements so the attachment could be optimized for the loads and grip geometry each exercise demands.\n\n• Used a Creaform 3D scanner to capture the geometry of the residual limb, giving us an accurate digital reference to design against instead of relying on manual measurements. This was the key to achieving a socket that fit securely without pressure points.\n\n• Modeled the socket, coupling, and gym attachment in CAD, iterating on the fit and load paths across multiple prototype revisions based on direct feedback from our subject.\n\n• Fabricated the structural components out of carbon fiber for a high strength-to-weight ratio, keeping the prosthetic light enough for comfortable extended wear while still handling full bodyweight during pull-ups.\n\n• Integrated a load cell into the assembly to measure the force running through the prosthetic in real time, allowing us to detect when the device was being taken beyond its safe operating load and flag it before failure.\n\nThis project tested my skills in design for the human body, precision fitting, composite manufacturing, and sensor integration.',
    technologies: ['Carbon Fiber', 'CAD', 'Load Cell', 'Creaform 3D Scanner', 'Manufacturing', 'SolidWorks'],
    category: 'manufacturing',
    image: '/projects/prosthetic-arm/IMG_0429.jpeg',
    duration: '4 months',
    highlights: [
      'Successfully enabled our friend to complete a bicep curl using the prosthetic',
      'Designed a prosthetic that stayed secure and comfortable for our subject under load',
      'First hands-on experience designing and fabricating with carbon fiber',
      'Integrated a load cell to detect when the prosthetic was under excessive load'
    ],
    images: [
      '/projects/prosthetic-arm/IMG_0429.jpeg',
      '/projects/prosthetic-arm/IMG_0430.jpeg',
      '/projects/prosthetic-arm/IMG_0431.jpeg',
      '/projects/prosthetic-arm/IMG_0432.jpeg',
      '/projects/prosthetic-arm/IMG_6474.jpeg',
      '/projects/prosthetic-arm/IMG_6475.jpeg',
      '/projects/prosthetic-arm/IMG_6476.jpeg',
      '/projects/prosthetic-arm/IMG_6477.jpeg',
      '/projects/prosthetic-arm/IMG_6478.jpeg',
      '/projects/prosthetic-arm/IMG_6479.jpeg',
      '/projects/prosthetic-arm/IMG_8687.jpeg'
    ],
    videos: [
      '/projects/prosthetic-arm/IMG_8692.mov'
    ]
  },
  {
    id: '11',
    title: 'Roller Bot',
    description: '',
    detailedDescription: '',
    technologies: [],
    category: 'design',
    image: '',
    duration: '',
    highlights: []
  },
  {
    id: '12',
    title: 'Validation of a Peristaltic Pump',
    description: 'Measured how the flow rate of a low-cost 12 V peristaltic pump changes with fluid viscosity and 12 days of continuous use.',
    detailedDescription: 'Low-cost peristaltic pumps usually have no flow sensor, so if the output drifts, the pump keeps running and the user can get the wrong volume without knowing. For a pump that doses a reagent or feeds a cell culture, that changes the experiment. Our four-person team tested how far a 12 V dosing pump (rated 0 to 100 mL/min) can be trusted over time, for UC Berkeley\'s ME103: Measurement and Instrumentation.\n\nWe asked three questions: how does flow rate depend on the fluid, how much does it change after 12 days of use, and is that change larger than the normal run-to-run variation?\n\n• Pumped water, a 50% glycerol-water mix, and pure glycerol onto a 0.001 g resolution balance for 60 seconds per run. We filmed the display, read the mass every 5 seconds, and took the slope of a linear fit as the flow rate.\n\n• Recorded 29 runs across Day 0 and Day 12, with the pump running nonstop on water in between, then compared the two days using Welch t-tests and 95% confidence intervals.\n\n• Ran 33 follow-up tests comparing the used pump with an unused pump of the same model and a new tube, using water and olive oil, plus 3D-printed inlet tips that blocked 50% and 75% of the tube diameter.\n\nAll three fluids flowed more slowly on Day 12. Water and the 50% mix dropped by 5% to 7%, while glycerol dropped by 37.9%. Since we tested one pump on two days, we cannot say whether the tube, the motor, or a change in setup caused the drop. The next step is to swap tubes between the two pumps while filming the rotor, which would separate a slower motor from a worn tube.\n\nMy role: I prepared the glycerol and 50% glycerol fluids, ran pump tests, planned the back-pressure experiments and consulted course staff on the test plan, defined the figure plan for the paper, researched and checked the literature, sourced the pump displacement model used in our analysis, and organized team meetings.',
    technologies: ['Experimental Design', 'Fluid Mechanics', 'Statistical Analysis', 'Linear Regression', 'Uncertainty Analysis', 'Data Visualization', 'Literature Review', 'Technical Writing'],
    category: 'research',
    image: '/projects/peristaltic-pump/setup-labeled.jpg',
    duration: '3 months',
    highlights: [
      'Measured a 37.9% drop in glycerol flow after 12 days, compared with 5% to 7% for water and the 50% mix',
      'Completed 62 pump runs: 29 across Day 0 and Day 12, plus 33 follow-up tests',
      'Found that an unused pump with a new tube moved 54% more water and 69% more olive oil than the used pump',
      'Showed that a model where every fluid loses the same fraction of flow does not fit glycerol, which fell about 11 mL/min further than it predicts',
      'Presented the results and co-authored an 8-page final paper'
    ],
    learnings: [
      'Calibrate with the fluid you will actually pump, and check it again over time. A water calibration would have badly overestimated glycerol flow.',
      'A small p-value shows that a difference is real, not what caused it. Our design could not separate tube wear from motor slowdown or setup changes, so we listed each possible cause with a test for it.',
      'Do not drop an outlier just because it looks wrong. One water run was borderline (it passed the Grubbs test but not Chauvenet\'s criterion), so we kept it and reported the result both ways.',
      'Fitting a slope is more robust than using start and end readings, because a constant timing or taring error shifts the line without changing the flow rate.',
      'Measure the variable that separates your hypotheses. Filming the rotor to get pump speed would have told us whether the motor slowed down or the tube moved less fluid per turn.',
      'Plans have to adapt. Our planned outlet back-pressure tests became inlet-tip tests, which only changed the pressure by about 1 kPa, so the back-pressure question is still open.'
    ],
    figures: [
      {
        src: '/projects/peristaltic-pump/flow-rate-day0-vs-day12.png',
        caption: 'Every fluid flowed more slowly after 12 days, and glycerol dropped the most. Each dot is one 60-second run (4 to 6 per condition).'
      },
      {
        src: '/projects/peristaltic-pump/volume-vs-time.png',
        caption: 'Flow stayed steady within each run, so the drop is a lower overall rate rather than the pump fading partway through. Solid lines are Day 0 and dashed lines are Day 12.'
      },
      {
        src: '/projects/peristaltic-pump/used-vs-unused-pump.png',
        caption: 'An unused pump with a new tube moved 54% more water and 69% more olive oil than our used pump. These runs used a different scale, so they are only compared with each other.'
      },
      {
        src: '/projects/peristaltic-pump/example-run-fit.png',
        caption: 'Each flow rate is the slope of balance mass against time. The first 5 seconds are left out to reduce the effect of the pump starting up.'
      }
    ],
    images: [
      '/projects/peristaltic-pump/setup-labeled.jpg',
      '/projects/peristaltic-pump/setup-running.jpg',
      '/projects/peristaltic-pump/pump-3d-printed-mount.jpg',
      '/projects/peristaltic-pump/lab-bench.jpg'
    ],
    videos: [
      '/projects/peristaltic-pump/water-run.mp4',
      '/projects/peristaltic-pump/glycerol-run.mp4',
      '/projects/peristaltic-pump/olive-oil-used-pump.mp4',
      '/projects/peristaltic-pump/olive-oil-unused-pump.mp4'
    ],
    pdfs: [
      '/projects/peristaltic-pump/final-paper.pdf'
    ],
    captions: {
      '/projects/peristaltic-pump/setup-labeled.jpg': 'Labeled test setup',
      '/projects/peristaltic-pump/setup-running.jpg': 'Reading mass on the balance',
      '/projects/peristaltic-pump/pump-3d-printed-mount.jpg': 'Pump in its 3D-printed mount',
      '/projects/peristaltic-pump/lab-bench.jpg': 'Lab bench',
      '/projects/peristaltic-pump/water-run.mp4': 'Water, Day 12 (20 s clip)',
      '/projects/peristaltic-pump/glycerol-run.mp4': 'Glycerol, Day 12 (20 s clip)',
      '/projects/peristaltic-pump/olive-oil-used-pump.mp4': 'Olive oil, used pump (20 s clip)',
      '/projects/peristaltic-pump/olive-oil-unused-pump.mp4': 'Olive oil, unused pump (20 s clip)'
    }
  },
  {
    id: '13',
    title: 'Phased-Array Focused Ultrasound Device',
    description: 'Ongoing Neurotech@Berkeley project to build a low-cost focused ultrasound platform for non-invasive neuromodulation research.',
    detailedDescription: 'This project is in progress, and I will add a fuller update as the work develops.\n\nTranscranial focused ultrasound (tFUS) uses sound waves to reach deep areas of the brain without surgery. Most existing devices are expensive or closed source, so our team in the Devices Division of Neurotech@Berkeley is developing a low-cost, scalable version, testing each part as we go.\n\n• So far: we built an early prototype that uses a 3D printer to move an ultrasonic microphone and map the sound field of a single transducer. We have also chosen higher-frequency transducers and built an acrylic water tank for testing them.\n\n• Next: validate a four-channel system, finish the circuit board, and test the transducers in water.',
    technologies: ['Ultrasound', 'FPGA', 'Python', 'PCB Design', '3D Printer Gantry', 'Test & Validation'],
    category: 'research',
    image: '/projects/focused-ultrasound/validation-setup.jpg',
    duration: 'In progress',
    highlights: [
      'Built a low-cost prototype that maps an ultrasound field using a 3D printer and microphone',
      'Built a water tank test setup for the next round of transducer testing',
      'Created a research poster on the design and early validation work'
    ],
    images: [
      '/projects/focused-ultrasound/validation-setup.jpg',
      '/projects/focused-ultrasound/low-fidelity-prototype.jpg',
      '/projects/focused-ultrasound/transducers.jpg'
    ],
    captions: {
      '/projects/focused-ultrasound/validation-setup.jpg': 'Water tank test setup',
      '/projects/focused-ultrasound/low-fidelity-prototype.jpg': 'Early sound-mapping prototype',
      '/projects/focused-ultrasound/transducers.jpg': 'Ultrasound transducers'
    }
  }
];

// Soldering projects shown in the "Bonus Soldering Projects" subfolder.
// Add new soldering projects here as they are completed.
export const solderingProjects: Project[] = [];

export const experience: Experience[] = [
  {
    id: '5',
    company: 'iRhythm Technologies',
    position: 'Mechanical Engineer Co-op',
    employmentType: 'Full-time',
    duration: 'Jan 2027 - Present',
    location: 'San Francisco, CA',
    description: [
      'Design parts and fixtures in SolidWorks and build them with rapid methods like 3D printing, helping the Product Development team turn early wearable cardiac technology concepts into testable prototypes.',
      'Draft technical drawings, specifications, and test protocols that support regulatory compliance, manufacturing handoffs, and root cause failure analysis.',
      'Collaborate with electrical, systems, quality, and manufacturing engineers on sensor integration and verification.'
    ],
    technologies: ['SolidWorks', 'CAD', '3D Printing', 'Rapid Prototyping', 'Technical Drawings', 'Test Protocols', 'Medical Devices']
  },
  {
    id: '1',
    company: 'Edulis Labs',
    position: 'Rapid Prototyping Mechanical Engineer',
    employmentType: 'Part-time',
    duration: 'Aug 2026 - Present',
    location: 'San Francisco, CA',
    description: [
      'Design and fabricate enclosures, mounts, and mechanical assemblies in CAD for LightSync, a high power LED photochemical device that selectively lightens hair without the damage of conventional bleach chemistry.',
      'Iterate on panel form factor and prototype geometry to meet optical, thermal, and electronic integration requirements, including liquid cooled LED panels and heat sink contact that is critical to treatment performance.',
      'Translate stylist and customer feedback into revised prototypes alongside the Chief Commercial Officer, and maintain documentation of design versions, fabrication settings, and iteration notes.'
    ],
    technologies: ['SolidWorks', 'CAD', 'Rapid Prototyping', '3D Printing', 'Thermal Management', 'Design Documentation']
  },
  {
    id: '2',
    company: 'iRhythm Technologies',
    position: 'Tools & Fixtures System Mechanical Engineer',
    employmentType: 'Full-time',
    duration: 'Jan 2026 - Aug 2026',
    location: 'San Francisco, CA',
    description: [
      'Designed, assembled & validated manufacturing test fixtures. Took ownership of smaller subsystems like the Paircheck and Packaging stations. Conducted root cause analysis on recurring failures like increasing DC gain with a Functional Circuit Tester (FCT) fixture.',
      'Conducted data analysis and converted production data from Splunk UI to Snowflake UI for faster live updates and intuitive filtering.',
      'Updated requirements, design documentation, and test protocols, plus running verification testing + data analysis to ensure fixtures meet performance and compliance needs.'
    ],
    technologies: ['SolidWorks', 'CAD', 'Data Analysis', 'Splunk', 'Snowflake', 'Test Fixtures', 'Manufacturing']
  },
  {
    id: '3',
    company: 'Tsao Lab: NeuroVision',
    position: 'Mechanical Design Engineer',
    employmentType: 'Part-time',
    duration: 'Aug 2025 - Dec 2025',
    location: 'Berkeley, CA',
    description: [
      'Design specific experimental apparatuses, like an interactive screen that helps current experiments on the psychology of monkeys',
      'Collaborated with PHD students to design a seat and an experimental cage to ensure no harm and cooperation with the animals.',
      'Designed a custom imaging scope tool to test ultrasonic neuromodulation in mice and discovered cortical activity patterns consistent with auditory pathways stimulation rather than direct neuromodulation.'
    ],
    technologies: ['SolidWorks', 'CAD', 'Experimental Design', 'Neuroscience Equipment']
  },
  {
    id: '4',
    company: 'Advanced Manufacturing Solutions',
    position: 'Taiwan Semiconductor Manufacturing Company ( TSMC ): Epitaxy Equipement Engineer Intern',
    employmentType: 'Full-time',
    duration: 'May 2025 - Aug 2025',
    location: 'Phoenix, AZ',
    description: [
      'Experimented with Spot Lamp positionings to ensure an ideal thickness and thickness profile of a silicon wafer.',
      'Collaborated with ASM to analyze different heating positions & tuning temperature inputs to ensure uniform wafer thickness profiles',
      'Implement lean manufacturing principles to optimize production efficiency',
      'Analyzed FDC alarms & SPC charts and conducted root cause analysis on recurring failures and tool problems',
      'Performed preventative maintenance and supported continuous improvement of maintenance procedures'
    ],
    technologies: ['SolidWorks', 'AutoCAD', 'ANSYS', 'Python', 'PLC Programming']
  }
];

export const education: Education[] = [
  {
    id: '1',
    institution: 'Massachusetts Institute of Technology',
    degree: 'Master of Science',
    field: 'Mechanical Engineering',
    duration: '2016 - 2018',
    gpa: '3.9/4.0',
    achievements: [
      'Thesis: "Advanced Control Systems for Robotic Applications"',
      'Graduate Research Assistant',
      'Dean\'s List (4 semesters)',
      'Outstanding Graduate Student Award'
    ]
  },
  {
    id: '2',
    institution: 'University of California, Berkeley',
    degree: 'Bachelor of Science',
    field: 'Mechanical Engineering',
    duration: '2012 - 2016',
    gpa: '3.8/4.0',
    achievements: [
      'Neurotech at Berkeley (NT@B)',
      'Space Enterprise at Berkeley (SEB)',
      'Jacob\'s Design Innovation',
      'Research on culturing brain cells'
    ]
  }
];

export const skills: Skill[] = [
  {
    category: 'CAD/Design Software',
    items: [
      { name: 'SolidWorks', logo: '/logos/solidworks.svg', level: 95 },
      { name: 'AutoCAD', logo: '/logos/autocad.svg', level: 90 },
      { name: 'Fusion 360', logo: '/logos/fusion360.svg', level: 88 },
      { name: 'Onshape', logo: '/logos/onshape.svg', level: 85 }
    ]
  },
  {
    category: 'Validation & Analysis',
    items: [
      { name: 'ANSYS (Mechanical, Fluent, CFX)', logo: '/logos/ansys.svg', level: 95 },
      { name: 'SolidWorks FEA', logo: '/logos/solidworks-fea.svg', level: 90 },
      { name: 'MATLAB/Simulink', logo: '/logos/matlab.svg', level: 92 }
    ]
  },
  {
    category: 'Controls & Automation',
    items: [
      { name: 'Python', logo: '/logos/python.svg', level: 92 },
      { name: 'C++', logo: '/logos/cpp.svg', level: 85 },
      { name: 'MATLAB', logo: '/logos/matlab.svg', level: 90 },
      { name: 'Javascript', logo: '/logos/javascript.svg', level: 83 },
      { name: 'Java', logo: '/logos/java.svg', level: 87 },
      { name: 'Arduino', logo: '/logos/arduino.svg', level: 89 }
    ]
  },
  {
    category: 'Manufacturing & Processes',
    items: [
      { name: 'CNC Machining', logo: '/logos/cnc.svg', level: 88 },
      { name: '3D Printing', logo: '/logos/3d-printing.svg', level: 91 },
      { name: 'Injection Molding', logo: '/logos/injection-molding.svg', level: 85 },
      { name: 'Welding', logo: '/logos/welding.svg', level: 82 },
      { name: 'Sheet Metal', logo: '/logos/sheet-metal.svg', level: 86 },
      { name: 'Assembly', logo: '/logos/assembly.svg', level: 89 },
      { name: 'Soldering', logo: '/logos/soldering.svg', level: 85 }
    ]
  },
  {
    category: 'Biotech & Medtech',
    items: [
      { name: 'Thermodynamics', logo: '/logos/thermodynamics.svg', level: 93 },
      { name: 'Fluid Mechanics', logo: '/logos/fluid-mechanics.svg', level: 91 },
      { name: 'Heat Transfer', logo: '/logos/heat-transfer.svg', level: 89 },
      { name: 'Materials Science', logo: '/logos/materials.svg', level: 87 },
      { name: 'Control Systems', logo: '/logos/control-systems.svg', level: 90 },
      { name: 'Vibrations', logo: '/logos/vibrations.svg', level: 85 }
    ]
  },
  {
    category: 'Robotics',
    items: [
      { name: 'Arduino', logo: '/logos/arduino.svg', level: 89 },
      { name: 'PID Control', logo: '/logos/control-systems.svg', level: 85 },
      { name: 'C++', logo: '/logos/cpp.svg', level: 85 },
      { name: 'MATLAB', logo: '/logos/matlab.svg', level: 90 },
      { name: 'SolidWorks', logo: '/logos/solidworks.svg', level: 95 }
    ]
  }
];

export const personalInfo = {
  name: 'Aaron Lee',
  title: 'B.S. Mechanical Engineer',
  email: 'oisaaronlee@gmail.com',
  phone: '+1 (925) 885-9137',
  location: 'San Francisco, CA',
  linkedin: 'https://www.linkedin.com/in/aaronlee5702/',
  github: 'https://github.com/aaronlee5702-dot',
  website: 'https://aaronlee.dev',
  summary: 'Third-year undergraduate studying mechanical engineering with a focus on materials, manufacturing, and robotics. Additionally, I researched in the field of biotech with a focus on automating the culturing of brain cells.'
}; 