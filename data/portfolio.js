// AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.
// Edit data/portfolio.json and run `node scripts/sync-portfolio.mjs` instead.
window.PORTFOLIO_DATA = {
  "site": {
    "brandName": "Jiaxing Wang",
    "brandBadge": "ECE '27 @ BU",
    "footerTitle": "Jiaxing Wang",
    "footerSubtitle": "Computer Engineering",
    "footerMeta": "Boston University • Class of 2027",
    "lastUpdated": "Nov 28, 2026",
    "email": "jwang2351@gmail.com",
    "githubUrl": "https://github.com/ItsNotJiaching",
    "linkedinUrl": "https://www.linkedin.com/in/jiaxingwang1",
    "resumePath": "resumes/resume.pdf",
    "siteUrl": "https://itsnotjiaching.github.io",
    "author": "Jiaxing Wang",
    "assetVersion": "20261128-links2"
  },
  "skills": {
    "groups": [
      {
        "label": "Tools",
        "items": [
          {
            "id": "c-cpp",
            "label": "C/C++"
          },
          {
            "id": "cadence-virtuoso",
            "label": "Cadence Virtuoso"
          },
          {
            "id": "arduino",
            "label": "Arduino"
          },
          {
            "id": "cuda",
            "label": "CUDA"
          },
          {
            "id": "verilog",
            "label": "Verilog"
          },
          {
            "id": "kicad",
            "label": "KiCAD"
          },
          {
            "id": "js-html-css",
            "label": "JS/HTML/CSS"
          },
          {
            "id": "matlab",
            "label": "MATLAB"
          },
          {
            "id": "python-pytorch",
            "label": "Python/PyTorch"
          },
          {
            "id": "excel",
            "label": "Excel"
          }
        ]
      },
      {
        "label": "Subjects",
        "items": [
          {
            "id": "signal-processing",
            "label": "Signal Processing"
          },
          {
            "id": "hpc-ai",
            "label": "HPC & AI"
          },
          {
            "id": "energy-power-systems",
            "label": "Energy & Power Systems"
          },
          {
            "id": "hardware",
            "label": "Hardware"
          },
          {
            "id": "embedded-systems",
            "label": "Embedded Systems"
          },
          {
            "id": "vlsi-logic-design",
            "label": "VLSI & Logic Design"
          },
          {
            "id": "software",
            "label": "Software"
          },
          {
            "id": "teaching-education",
            "label": "Teaching & Education"
          },
          {
            "id": "project-management",
            "label": "Project Management"
          }
        ]
      }
    ],
    "subjectTagClasses": {
      "hardware": "tag-hardware",
      "hpc-ai": "tag-ai-hpc",
      "software": "tag-software",
      "signal-processing": "tag-signal-proc",
      "vlsi-logic-design": "tag-arch",
      "embedded-systems": "tag-embedded",
      "energy-power-systems": "tag-power",
      "teaching-education": "tag-teaching",
      "project-management": "tag-pm"
    }
  },
  "projects": [
    {
      "slug": "cam-sram",
      "title": "Configurable CAM/SRAM Memory Design",
      "date": "Mar 2026 – Apr 2026",
      "featured": 1,
      "subjects": [
        "VLSI & Logic Design"
      ],
      "tools": [
        "Cadence Virtuoso"
      ],
      "detailPage": "projects/cam-sram.html",
      "publishDetailLink": true,
      "detailTitleAttr": "View CAM/SRAM Memory Details",
      "thumbnail": "Images/thumbnails/cam_sram_example.webp",
      "fullImage": "Images/ec571/cam_sram_example.png",
      "thumbnailAlt": "Configurable CAM/SRAM hybrid memory architecture layout",
      "thumbnailWidth": 865,
      "thumbnailHeight": 654,
      "summary": "Implemented configurable memory in <strong>Cadence Virtuoso</strong> enabling content-addressable memory search and in-place logic operations using standard 6T SRAM memory cells.",
      "bullets": [
        "Built a 4-bit <strong>configurable CAM/SRAM memory</strong> layout consisting of a 4&times;4 6T SRAM array, sense amplifiers, and buffers.",
        "Simulated <strong>transistor-level memory</strong> circuits, debugging testbenches and analyzing how <strong>PMOS/NMOS strength ratios</strong> affect performance."
      ],
      "links": [
        {
          "label": "Project Details &rarr;",
          "url": "projects/cam-sram.html",
          "variant": "primary",
          "external": false
        },
        {
          "label": "Slides",
          "url": "https://github.com/ItsNotJiaching/ItsNotJiaching/tree/main/EC571%20Configurable%20CAM_SRAM",
          "variant": "outline",
          "icon": "github",
          "external": true
        }
      ]
    },
    {
      "slug": "fri-sampling",
      "title": "SEM Signal Modeling",
      "date": "Feb 2026 – Present",
      "featured": 2,
      "subjects": [
        "Signal Processing"
      ],
      "tools": [
        "MATLAB",
        "Python/PyTorch"
      ],
      "detailPage": "projects/fri-sampling.html",
      "publishDetailLink": true,
      "detailTitleAttr": "View STIR Lab SEM Signal Modeling Details",
      "thumbnail": "Images/thumbnails/synthetic_fri_recovery.webp",
      "fullImage": "Images/stir/synthetic_fri_recovery.png",
      "thumbnailAlt": "Synthetic sub-Nyquist FRI sampling and impulse recovery example",
      "thumbnailWidth": 960,
      "thumbnailHeight": 630,
      "summary": "Built MATLAB signal processing pipelines to analyze scanning electron microscopy (SEM) waveforms using finite rate of innovation (FRI) sampling and peak detection modeling.",
      "bullets": [
        "Implemented sub-Nyquist <strong>finite rate of innovation (FRI) reconstruction</strong> to model and recover Dirac-like signals.",
        "Tested LTI assumptions via peak detection and FWHM width diagnostics."
      ],
      "statusPill": "Active Research &bull; Code Private",
      "links": [
        {
          "label": "Project Details &rarr;",
          "url": "projects/fri-sampling.html",
          "variant": "primary",
          "external": false
        }
      ]
    },
    {
      "slug": "ac-power-flow",
      "title": "AC Power Flow Solver",
      "date": "Oct 2026",
      "featured": null,
      "subjects": [
        "Energy & Power Systems",
        "Software"
      ],
      "tools": [
        "MATLAB"
      ],
      "detailPage": "projects/ac-power-flow.html",
      "publishDetailLink": false,
      "thumbnail": null,
      "fullImage": null,
      "thumbnailAlt": "5-Bus electrical network topology diagram",
      "illustrationBadge": "Power Grid Simulation &bull; 5-Bus Network",
      "summary": "Implemented fixed-point and Newton-Raphson AC power flow solvers in MATLAB for a 5-bus network, building admittance matrices from &pi;-model line data in polar form.",
      "bullets": [
        "Constructed nodal admittance matrices from transmission line parameters in polar form for multi-bus electrical power networks.",
        "Benchmarked solver performance: <strong>Newton-Raphson converged in 4 iterations</strong> versus 12 for fixed-point to a 10<sup>&minus;8</sup> pu mismatch threshold."
      ],
      "links": []
    },
    {
      "slug": "dense-solver",
      "title": "Dense Systems of Linear Equations Solver",
      "date": "Apr 2026",
      "featured": null,
      "subjects": [
        "HPC & AI",
        "Software"
      ],
      "tools": [
        "C/C++",
        "CUDA"
      ],
      "detailPage": "projects/dense-solver.html",
      "publishDetailLink": false,
      "thumbnail": "Images/thumbnails/dense_sole_speedup.webp",
      "fullImage": "Images/dense_sole_speedup.png",
      "thumbnailAlt": "Dense LU solver GPU benchmark and speedup comparison",
      "thumbnailWidth": 960,
      "thumbnailHeight": 593,
      "summary": "Applied parallel computing principles to solve dense linear equation systems, combining multi-threading, GPU parallelism, and cache blocking to achieve computational gains.",
      "bullets": [
        "Applied multiple high performance programming principles: <strong>blocking, AVX vectorization, OpenMP CPU parallelism, NVIDIA CUDA GPU parallelism</strong>",
        "Implemented parallel matrix algorithms utilizing <strong>CUDA</strong> for high-throughput GPU kernel computation, delivering up to <strong>20&times; speedup</strong> over the serial baseline."
      ],
      "links": [
        {
          "label": "Code",
          "url": "https://github.com/ItsNotJiaching/DenseSoLE-EC527",
          "variant": "outline",
          "icon": "github",
          "external": true
        }
      ]
    },
    {
      "slug": "audio-denoising",
      "title": "Deep Learning Audio Denoising",
      "date": "Mar 2026 – Apr 2026",
      "featured": null,
      "subjects": [
        "HPC & AI",
        "Signal Processing",
        "Software"
      ],
      "tools": [
        "Python/PyTorch"
      ],
      "detailPage": "projects/audio-denoising.html",
      "publishDetailLink": false,
      "thumbnail": "Images/thumbnails/audio_denoising_waveform.webp",
      "fullImage": "Images/audio_denoising_waveform.png",
      "thumbnailAlt": "Deep learning speech denoising audio waveform and spectrogram comparison",
      "thumbnailWidth": 960,
      "thumbnailHeight": 590,
      "summary": "Engineered a hybrid deep learning model to separate background environmental noise from human speech in raw audio.",
      "bullets": [
        "Formulated a hybrid architecture fusing DeltaNet linear attention with self-attention layers to capture multi-scale acoustic features efficiently.",
        "<strong>Surpassed traditional DSP noise-cancellation baselines</strong> in perceptual speech quality, SNR, and clarity metrics."
      ],
      "links": [
        {
          "label": "Repo",
          "url": "https://github.com/tamerlanbaimurat/denoiseaudio-EC523",
          "variant": "outline",
          "icon": "github",
          "external": true
        }
      ]
    },
    {
      "slug": "fpga-pong",
      "title": "Playable FPGA Pong Game",
      "date": "Nov 2024 – Dec 2024",
      "featured": null,
      "subjects": [
        "VLSI & Logic Design"
      ],
      "tools": [
        "Verilog"
      ],
      "detailPage": "projects/fpga-pong.html",
      "publishDetailLink": false,
      "thumbnail": "Images/thumbnails/pong_preview.webp",
      "fullImage": "Images/pong_preview.png",
      "thumbnailAlt": "FPGA board connected to monitor running real-time Pong game over VGA",
      "thumbnailWidth": 960,
      "thumbnailHeight": 573,
      "summary": "Programmed a fully functional version of Pong from scratch in Verilog HDL, controlling core game state logic, paddle movements, and 60Hz VGA display outputs directly on FPGA hardware.",
      "bullets": [
        "Engineered <strong>ball trajectory reflection and paddle physics</strong> in Verilog.",
        "Synthesized pixel-clock synchronization timing for smooth VGA 640&times;480 video output and mapped tactile push-button user controls."
      ],
      "links": [
        {
          "label": "Demo",
          "url": "https://www.youtube.com/watch?v=2BDRZRhYs44",
          "variant": "secondary",
          "icon": "youtube",
          "external": true
        }
      ]
    },
    {
      "slug": "pixelshop",
      "title": "Pixelshop: Image Filter Web App",
      "date": "Nov 2024 – Dec 2024",
      "featured": null,
      "subjects": [
        "Software"
      ],
      "tools": [
        "JS/HTML/CSS"
      ],
      "detailPage": "projects/pixelshop.html",
      "publishDetailLink": false,
      "thumbnail": "Images/thumbnails/pixelshop_preview.webp",
      "fullImage": "Images/pixelshop_preview.png",
      "thumbnailAlt": "Pixelshop web application interface with image filtering canvas",
      "thumbnailWidth": 960,
      "thumbnailHeight": 448,
      "summary": "An interactive browser-based image editing tool providing fast pixel-level recoloring, scaling, and blurring built using vanilla web technologies.",
      "bullets": [
        "<strong>Led a team of six software engineers</strong>, driving feature planning, milestone scheduling, code reviews, and git branching.",
        "Implemented responsive canvas resizing and image filters such as <strong>grayscale matrix averaging</strong> and <strong>spatial neighborhood blurring</strong>."
      ],
      "links": [
        {
          "label": "GitLab",
          "url": "https://agile.bu.edu/gitlab/ec327-public-projects/2024/group-6",
          "variant": "outline",
          "external": true
        }
      ]
    },
    {
      "slug": "retro-doorbell",
      "title": "Retro Mechanical Doorbell",
      "date": "Sep 2024 – Dec 2024",
      "featured": null,
      "subjects": [
        "Embedded Systems",
        "Hardware"
      ],
      "tools": [
        "Arduino",
        "C/C++"
      ],
      "detailPage": "projects/retro-doorbell.html",
      "publishDetailLink": false,
      "thumbnail": "Images/thumbnails/doorbell_preview.webp",
      "fullImage": "Images/doorbell_preview.png",
      "thumbnailAlt": "Wireless sensor unit and striking chime mechanism for Retro Doorbell",
      "thumbnailWidth": 960,
      "thumbnailHeight": 868,
      "summary": "Engineered an electromechanical doorbell uniting contactless sensing with an automated servo striker and acoustic chime.",
      "bullets": [
        "Constructed a battery-powered <strong>wireless sensor unit</strong> equipped with proximity detection to register approaching visitors.",
        "Fabricated custom housing with laser-cut plywood &amp; acrylic.",
        "Programmed Arduino firmware to trigger an electromechanical striking mechanism."
      ],
      "links": [
        {
          "label": "Demo",
          "url": "https://www.youtube.com/watch?v=-Epjl-1ob7k",
          "variant": "secondary",
          "icon": "youtube",
          "external": true
        }
      ]
    },
    {
      "slug": "electric-car-latches",
      "title": "Electric Racecar Safety Latches",
      "date": "Sep 2023 – Dec 2024",
      "featured": null,
      "subjects": [
        "Hardware"
      ],
      "tools": [
        "KiCAD"
      ],
      "detailPage": "projects/electric-car-latches.html",
      "publishDetailLink": false,
      "thumbnail": "Images/thumbnails/latches_preview.webp",
      "fullImage": "Images/latches_preview.png",
      "thumbnailAlt": "KiCad PCB layout of electric racecar safety latch boards",
      "thumbnailWidth": 960,
      "thumbnailHeight": 376,
      "summary": "Designed and assembled two custom PCBs serving as electromechanical safety latches for the Ground Low-Voltage (GLV) system of Boston University's electric formula racecar.",
      "bullets": [
        "Benchmarked and engineered AMS/IMD latch boards compliant with strict <strong>Formula Hybrid+Electric rules</strong>.",
        "Routed 2-layer schematics in <strong>KiCad</strong>, oversaw manufacturing, and soldered/bench-tested boards to verify functionality."
      ],
      "links": [
        {
          "label": "KiCad",
          "url": "https://github.com/ItsNotJiaching/ItsNotJiaching/tree/main/AMS-IMD%20Latch%20Redesign%20F24",
          "variant": "outline",
          "icon": "github",
          "external": true
        }
      ]
    },
    {
      "slug": "truss-analysis",
      "title": "Truss Simulation & Stress Analysis",
      "date": "Apr 2024",
      "featured": null,
      "subjects": [
        "Software"
      ],
      "tools": [
        "MATLAB"
      ],
      "detailPage": "projects/truss-analysis.html",
      "publishDetailLink": false,
      "thumbnail": "Images/thumbnails/truss_preview.webp",
      "fullImage": "Images/truss_preview.png",
      "thumbnailAlt": "MATLAB plot of truss geometric configurations and member stress simulations",
      "thumbnailWidth": 960,
      "thumbnailHeight": 573,
      "summary": "Developed a custom MATLAB simulation program to model internal member stresses, compute critical buckling thresholds, and optimize the load-to-weight ratio of an acrylic truss.",
      "bullets": [
        "Formulated matrix equilibrium equations in <strong>MATLAB</strong> to simulate tensional forces and determine the critical buckling member.",
        "Optimized truss geometry and verified strength via physical fabrication, achieving a load capacity <strong>50% above requirement</strong>."
      ],
      "links": [
        {
          "label": "MATLAB",
          "url": "https://github.com/ItsNotJiaching/ItsNotJiaching/tree/main/EK301%20Truss%20Analysis%20Program",
          "variant": "outline",
          "external": true
        }
      ]
    }
  ],
  "experience": [
    {
      "id": "con-edison",
      "group": "work",
      "role": "Engineering Assistant",
      "company": "Con Edison &bull; B/Q Regional Engineering &bull; Brooklyn, NY",
      "date": "Jan 2023 – Present",
      "bullets": [
        "Designed a <strong>140MW electrical distribution grid load transfer strategy</strong> across 4kV and 27kV feeders by optimizing network boundary configurations, <strong>reducing projected capital costs by 60%</strong> through targeted feeder consolidation and routing analysis.",
        "Developed a cash-flow-driven <strong>material demand forecasting model</strong> in Excel with dynamic budget allocation, enabling Supply Chain and Construction Management to accurately allocate resources across multi-year capital procurement cycles.",
        "Maintained and cross-referenced distribution network documentation against live project schedules, identifying load transfer feasibility constraints and supporting engineering decision-making for capacity planning across the Brooklyn/Queens regional grid."
      ],
      "subjects": [
        "Energy & Power Systems"
      ],
      "tools": [
        "Excel"
      ],
      "links": []
    },
    {
      "id": "stir-lab",
      "group": "work",
      "role": "Undergraduate Student Researcher",
      "company": "Boston University STIR Lab &bull; Boston, MA",
      "date": "Feb 2026 – Present",
      "linkedProject": "fri-sampling",
      "bullets": [
        "Conducting SEM signal processing research in the Signal Transformation and Image Representation (STIR) Group under Prof. Vivek Goyal, building MATLAB sub-Nyquist finite rate of innovation (FRI) reconstruction and empirical LTI/FWHM diagnostics to guide peak-width and noise modeling."
      ],
      "links": [
        {
          "label": "SEM Signal Modeling Project &rarr;",
          "url": "projects/fri-sampling.html",
          "variant": "primary",
          "external": false
        }
      ]
    },
    {
      "id": "ej-electric",
      "group": "work",
      "role": "Project Management Intern, Signal",
      "company": "E-J Electric Installation Co. &bull; Queens, NY",
      "date": "Dec 2025 – Jan 2026",
      "bullets": [
        "Maintained real-time project tracking databases in <strong>Grist and Excel</strong>, monitoring <strong>1,000+ individual work items</strong> across concurrent subway signal installation projects to enforce scheduling accuracy and preserve data integrity.",
        "Managed high-volume documentation workflows, organizing and cataloging <strong>500+ installation confirmation forms and 190 test sheets</strong> to improve auditability and retrieval time."
      ],
      "subjects": [
        "Project Management"
      ],
      "tools": [
        "Excel"
      ],
      "links": []
    },
    {
      "id": "teaching-assistant",
      "group": "work",
      "role": "Undergraduate Teaching Assistant",
      "company": "Boston University &bull; Boston, MA",
      "date": "Sep 2024 – Present",
      "bullets": [
        "Supported four engineering courses: <strong>Statics</strong>, <strong>Probability &amp; Statistics</strong>, <strong>Computer Organization</strong>, and <strong>Algorithms</strong>.",
        "Served classes of up to <strong>150 students</strong> through weekly lecture office hours, laboratory demonstrations, exam review sessions, and homework code walkthroughs.",
        "Guided students toward <strong>first-principles understanding</strong> by applying Socratic questioning to probe conceptual gaps at the lowest level during weekly office hours.",
        "Conducted <strong>adaptive lab and code demo sessions</strong> by calibrating guidance depth to individual student comprehension."
      ],
      "subjects": [
        "Teaching & Education"
      ],
      "tools": [],
      "links": []
    },
    {
      "id": "mit-science-bowl",
      "group": "clubs",
      "role": "External Logistics Chair",
      "company": "MIT Science Bowl &bull; Cambridge, MA",
      "date": "Oct 2023 – Present",
      "bullets": [
        "Directed external communications for four annual science competitions, interfacing with <strong>100+ volunteers</strong> and <strong>400+ competitors</strong> per event.",
        "Served as the central coordination point for real-time logistics execution, tournament room scheduling, and dispute resolution during competition weekends.",
        "Led the livestreaming efforts for the 2025 and 2026 Invitational final matches! Watch them here: <a href=\"https://youtu.be/jP7vkDDnlts?si=J7JM7Np4XJC5HElu\" target=\"_blank\" rel=\"noopener noreferrer\">2025 Invitational Highlights</a> and <a href=\"https://www.youtube.com/live/HPb6YbFPh9E?si=WrbE7jA686QlnmUS\" target=\"_blank\" rel=\"noopener noreferrer\">2026 Invitational</a>."
      ],
      "subjects": [
        "Teaching & Education"
      ],
      "tools": [
        "Excel"
      ],
      "links": [
        {
          "label": "MIT Science Bowl &rarr;",
          "url": "https://www.mitsciencebowl.com/",
          "variant": "primary",
          "external": true
        }
      ]
    },
    {
      "id": "bu-terrier-motorsport",
      "group": "clubs",
      "role": "Electrical Hardware Engineer &bull; GLV Safety",
      "company": "BU Terrier Motorsport &bull; Boston, MA",
      "date": "Sep 2023 – Dec 2024",
      "linkedProject": "electric-car-latches",
      "bullets": [
        "Benchmarked, designed, routed in KiCad, SMD-assembled, and bench-tested custom <strong>AMS/IMD electromechanical safety latch PCBs</strong> to validate GLV fault isolation and reset loops for Formula Hybrid+Electric (FH+E) compliance."
      ],
      "links": [
        {
          "label": "Electric Racecar Safety Latches Project &rarr;",
          "url": "projects.html#electric-car-latches",
          "variant": "primary",
          "external": false
        }
      ]
    }
  ],
  "education": {
    "institution": "Boston University",
    "location": "College of Engineering • Boston, MA",
    "expectedGraduation": "Expected May 2027",
    "degree": "B.S. in Computer Engineering",
    "minor": "Minor in Electrical Engineering",
    "gpa": "GPA: 3.91 / 4.0",
    "clusters": [
      {
        "id": "hw",
        "title": "Hardware, Circuits & Power",
        "dotClass": "cluster-dot-hw",
        "courses": [
          {
            "name": "Digital VLSI Design",
            "code": "EC571",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-571/"
          },
          {
            "name": "Electric Energy Systems",
            "code": "EC417",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-417/"
          },
          {
            "name": "Electronics",
            "code": "EC410",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-410/"
          },
          {
            "name": "Digital Logic Design",
            "code": "EC311",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-311/"
          }
        ]
      },
      {
        "id": "sys",
        "title": "Computer Systems & Architecture",
        "dotClass": "cluster-dot-sys",
        "courses": [
          {
            "name": "High Performance Programming",
            "code": "EC527",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-527/"
          },
          {
            "name": "Operating Systems",
            "code": "EC440",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-440/"
          },
          {
            "name": "Computer Organization",
            "code": "EC413",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-413/"
          }
        ]
      },
      {
        "id": "sig",
        "title": "Signal Processing & Statistics",
        "dotClass": "cluster-dot-sig",
        "courses": [
          {
            "name": "Digital Signal Processing",
            "code": "EC516",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-516/"
          },
          {
            "name": "Signals & Systems",
            "code": "EC401",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-401/"
          },
          {
            "name": "Probability & Statistics",
            "code": "EK381",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ek-381/"
          }
        ]
      },
      {
        "id": "ai",
        "title": "Software & AI",
        "dotClass": "cluster-dot-ai",
        "courses": [
          {
            "name": "Deep Learning",
            "code": "EC523",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-523/"
          },
          {
            "name": "Data Structures & Algorithms",
            "code": "EC330",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-330/"
          },
          {
            "name": "Software Engineering",
            "code": "EC327",
            "bulletinUrl": "https://www.bu.edu/academics/eng/courses/eng-ec-327/"
          }
        ]
      }
    ]
  }
};
