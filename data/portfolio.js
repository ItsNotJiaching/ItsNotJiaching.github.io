// AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.
// Edit data/portfolio.json and run `node scripts/sync-portfolio.mjs` instead.
window.PORTFOLIO_DATA = {
  "site": {
    "brandName": "Jiaxing Wang",
    "brandBadge": "ECE '27 @ BU",
    "footerTitle": "Jiaxing Wang",
    "footerSubtitle": "Computer Engineering",
    "footerMeta": "Boston University • Class of 2027",
    "lastUpdated": "Dec 28, 2026",
    "email": "jwang2351@gmail.com",
    "githubUrl": "https://github.com/ItsNotJiaching",
    "linkedinUrl": "https://www.linkedin.com/in/jiaxingwang1",
    "resumePath": "resumes/resume.pdf",
    "siteUrl": "https://itsnotjiaching.github.io",
    "author": "Jiaxing Wang",
    "assetVersion": "20261129-clean-urls"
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
      "detailPage": "projects/cam-sram/",
      "publishDetailLink": true,
      "detailTitleAttr": "View CAM/SRAM Memory Details",
      "thumbnail": "images/thumbnails/cam_sram_example.webp",
      "fullImage": "images/ec571/cam_sram_example.png",
      "thumbnailAlt": "Configurable CAM/SRAM hybrid memory architecture layout",
      "thumbnailWidth": 1280,
      "thumbnailHeight": 720,
      "summary": "Implemented configurable memory in <strong>Cadence Virtuoso</strong> enabling content-addressable memory search and in-place logic operations using standard 6T SRAM memory cells.",
      "bullets": [
        "Built a <strong>schematic-level 4&times;4 configurable CAM/SRAM memory design</strong> consisting of a 4&times;4 6T SRAM array, sense amplifiers, and buffers.",
        "Simulated <strong>transistor-level memory</strong> circuits, debugging testbenches and analyzing how <strong>PMOS/NMOS strength ratios</strong> affect performance."
      ],
      "links": [
        {
          "label": "Project Details &rarr;",
          "url": "projects/cam-sram/",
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
        "MATLAB"
      ],
      "detailPage": "projects/fri-sampling/",
      "publishDetailLink": true,
      "detailTitleAttr": "View STIR Lab SEM Signal Modeling Details",
      "thumbnail": "images/thumbnails/kernel_modeling.webp",
      "fullImage": "images/stir/kernel_modeling.png",
      "thumbnailAlt": "Zoomed comparison of original SEM signal against Gaussian kernel and Gamma pulse-shape models",
      "thumbnailWidth": 1280,
      "thumbnailHeight": 720,
      "summary": "Built MATLAB signal processing pipelines to analyze scanning electron microscopy (SEM) waveforms using finite rate of innovation (FRI) sampling and peak detection modeling.",
      "bullets": [
        "Implemented sub-Nyquist <strong>finite rate of innovation (FRI) reconstruction</strong> to model and recover Dirac-like signals.",
        "Tested LTI assumptions via peak detection and FWHM width diagnostics."
      ],
      "statusPill": "Active Research &bull; Code Private",
      "links": [
        {
          "label": "Project Details &rarr;",
          "url": "projects/fri-sampling/",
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
      "detailPage": "projects/ac-power-flow/",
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
      "detailPage": "projects/dense-solver/",
      "publishDetailLink": false,
      "thumbnail": "images/thumbnails/dense_sole_speedup.webp",
      "fullImage": "images/dense_sole_speedup.png",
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
      "detailPage": "projects/audio-denoising/",
      "publishDetailLink": false,
      "thumbnail": "images/thumbnails/audio_denoising_waveform.webp",
      "fullImage": "images/audio_denoising_waveform.png",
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
      "detailPage": "projects/fpga-pong/",
      "publishDetailLink": false,
      "thumbnail": "images/thumbnails/pong_preview.webp",
      "fullImage": "images/pong_preview.png",
      "thumbnailAlt": "FPGA board connected to monitor running real-time Pong game over VGA",
      "thumbnailWidth": 960,
      "thumbnailHeight": 573,
      "summary": "Built a two-player Pong game on an Artix-7 FPGA in Verilog HDL in a team of 4. My contributions:",
      "bullets": [
        "Wrote Verilog <strong>ball-motion and collision modules</strong>, updating position at <strong>25 Hz</strong> on a 640&times;480 playfield and handling bounces off 4 surfaces (2 paddles, 2 walls).",
        "Devised bounding-box collision and scoring logic using <strong>6-bit signed velocities</strong>, increasing ball speed on paddle hits and re-centering the ball after each point."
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
      "detailPage": "projects/pixelshop/",
      "publishDetailLink": false,
      "thumbnail": "images/thumbnails/pixelshop_preview.webp",
      "fullImage": "images/pixelshop_preview.png",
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
      "detailPage": "projects/retro-doorbell/",
      "publishDetailLink": false,
      "thumbnail": "images/thumbnails/doorbell_preview.webp",
      "fullImage": "images/doorbell_preview.png",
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
      "detailPage": "projects/electric-car-latches/",
      "publishDetailLink": false,
      "thumbnail": "images/thumbnails/latches_preview.webp",
      "fullImage": "images/latches_preview.png",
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
      "detailPage": "projects/truss-analysis/",
      "publishDetailLink": false,
      "thumbnail": "images/thumbnails/truss_preview.webp",
      "fullImage": "images/truss_preview.png",
      "thumbnailAlt": "MATLAB plot of truss geometric configurations and member stress simulations",
      "thumbnailWidth": 960,
      "thumbnailHeight": 573,
      "summary": "Developed a custom MATLAB simulation program to model internal member stresses, compute critical buckling thresholds, and optimize the load-to-weight ratio of an acrylic truss.",
      "bullets": [
        "Formulated matrix equilibrium equations in <strong>MATLAB</strong> to simulate compressional forces and determine the critical buckling member.",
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
        "Developed a <strong>140 MW load transfer strategy</strong> across 4 kV and 27 kV feeders, <strong>cutting projected capital costs 60%</strong> through feeder consolidation and network boundary analysis.",
        "Modeled material demand for <strong>8 capital projects ($80M&ndash;$350M each) over 10 years</strong> in Excel, using cash-flow-driven forecasting with dynamic budget allocation, enabling Supply Chain and Construction to plan multi-year procurement."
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
        "Built a MATLAB peak detector that separates overlapping pulses in electron microscope detector signals, then fit a <strong>gamma-shaped pulse model</strong> to the extracted peaks, <strong>cutting waveform error 34.5%</strong> vs. a Gaussian baseline.",
        "Extending the pulse model with autocorrelation-based analysis to characterize detector noise; chose established peak detection over FRI sub-Nyquist sampling for pulse recovery after FRI proved unreliable on noisy lab data."
      ],
      "links": [
        {
          "label": "SEM Signal Modeling Project &rarr;",
          "url": "projects/fri-sampling/",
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
        "Assisted students across four engineering courses: <strong>Computer Organization</strong>, <strong>Algorithms</strong>, <strong>Probability &amp; Statistics</strong>, and <strong>Statics</strong>."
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
        "Directed communications and planning for <strong>three annual science competitions</strong>, coordinating <strong>80+ volunteers</strong> and <strong>150+ competitors</strong> per event and managing real-time logistics.",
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
          "url": "projects/#electric-car-latches",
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
    "gpa": "GPA: 3.93 / 4.0",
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
