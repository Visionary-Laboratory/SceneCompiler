window.SceneCompilerCases = [
  {
    "id": 5728,
    "category": "Relative direction",
    "title": "Read orientation from a single view",
    "question": "If I am standing by the printer and facing the clothes drying rack, is the toilet to my front-left, front-right, back-left, or back-right?",
    "options": [
      "A. front-left",
      "B. back-left",
      "C. front-right",
      "D. back-right"
    ],
    "note": "The printer, drying rack, and toilet appear at different times. The overhead render brings all three into a common reference frame.",
    "inputFrameCount": 20,
    "direct": "C. front-right",
    "ours": "A. front-left",
    "truth": "A. front-left",
    "matches": true,
    "frames": [
      {
        "src": "assets/cases/5728/frame-1.webp",
        "time": 1.0,
        "objects": [
          "toilet"
        ]
      },
      {
        "src": "assets/cases/5728/frame-2.webp",
        "time": 3.0,
        "objects": [
          "toilet"
        ]
      },
      {
        "src": "assets/cases/5728/frame-3.webp",
        "time": 15.5,
        "objects": [
          "toilet"
        ]
      },
      {
        "src": "assets/cases/5728/frame-4.webp",
        "time": 82.0,
        "objects": [
          "printer"
        ]
      },
      {
        "src": "assets/cases/5728/frame-5.webp",
        "time": 94.0,
        "objects": [
          "clothes drying rack"
        ]
      },
      {
        "src": "assets/cases/5728/frame-6.webp",
        "time": 98.0,
        "objects": [
          "clothes drying rack"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/5728/top.webp",
        "selected": true
      },
      {
        "id": "oblique-045",
        "src": "assets/cases/5728/oblique-045.webp",
        "selected": false
      },
      {
        "id": "oblique-225",
        "src": "assets/cases/5728/oblique-225.webp",
        "selected": false
      }
    ],
    "steps": [
      {
        "step": 1,
        "view_ids": [
          "top"
        ],
        "needs_more": false
      }
    ]
  },
  {
    "id": 899,
    "category": "Object counting",
    "title": "Count distinct tables and chairs",
    "question": "How many table(s) and chair(s) are in the scene in total?",
    "options": [],
    "note": "The recorded selection includes an overhead layout and views from different directions. These expose table edges and chair groups that overlap in some of the source frames.",
    "inputFrameCount": 62,
    "direct": "14",
    "ours": "11",
    "truth": "11",
    "matches": true,
    "frames": [
      {
        "src": "assets/cases/899/frame-1.webp",
        "time": 52.5,
        "objects": [
          "table"
        ]
      },
      {
        "src": "assets/cases/899/frame-2.webp",
        "time": 53.5,
        "objects": [
          "chair"
        ]
      },
      {
        "src": "assets/cases/899/frame-3.webp",
        "time": 55.5,
        "objects": [
          "chair",
          "table"
        ]
      },
      {
        "src": "assets/cases/899/frame-4.webp",
        "time": 65.0,
        "objects": [
          "chair"
        ]
      },
      {
        "src": "assets/cases/899/frame-5.webp",
        "time": 82.5,
        "objects": [
          "chair"
        ]
      },
      {
        "src": "assets/cases/899/frame-6.webp",
        "time": 98.0,
        "objects": [
          "table"
        ]
      },
      {
        "src": "assets/cases/899/frame-7.webp",
        "time": 127.5,
        "objects": [
          "chair",
          "table"
        ]
      },
      {
        "src": "assets/cases/899/frame-8.webp",
        "time": 156.5,
        "objects": [
          "table"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/899/top.webp",
        "selected": true
      },
      {
        "id": "oblique-090",
        "src": "assets/cases/899/oblique-090.webp",
        "selected": true
      },
      {
        "id": "elevated-270",
        "src": "assets/cases/899/elevated-270.webp",
        "selected": true
      }
    ],
    "steps": []
  },
  {
    "id": 4556,
    "category": "Relative distance",
    "title": "Compare objects from a shared anchor",
    "question": "Measuring from the closest point of each object, which of these objects (apple, toaster, router, wall lamp) is the farthest from the cutting board?",
    "options": [
      "A. apple",
      "B. toaster",
      "C. router",
      "D. wall lamp"
    ],
    "note": "The archived QA trace requests more evidence from the overhead view, then answers after an oblique view is added.",
    "inputFrameCount": 30,
    "direct": "D. wall lamp",
    "ours": "C. router",
    "truth": "C. router",
    "matches": true,
    "frames": [
      {
        "src": "assets/cases/4556/frame-1.webp",
        "time": 28.0,
        "objects": [
          "wall lamp"
        ]
      },
      {
        "src": "assets/cases/4556/frame-2.webp",
        "time": 61.0,
        "objects": [
          "router"
        ]
      },
      {
        "src": "assets/cases/4556/frame-3.webp",
        "time": 95.0,
        "objects": [
          "apple"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/4556/top.webp",
        "selected": true
      },
      {
        "id": "oblique-135",
        "src": "assets/cases/4556/oblique-135.webp",
        "selected": true
      }
    ],
    "steps": [
      {
        "step": 1,
        "view_ids": [
          "top"
        ],
        "needs_more": true
      },
      {
        "step": 2,
        "view_ids": [
          "top",
          "oblique-135"
        ],
        "needs_more": false
      }
    ]
  },
  {
    "id": 2993,
    "category": "Absolute distance",
    "title": "Recover a distance across the room",
    "question": "Measuring from the closest point of each object, what is the direct distance between the knife holder and the surfboard (in meters)?",
    "options": [],
    "note": "This answer followed ten rounds of progressively adding views. The source panel shows three archived frames from a larger reconstruction packet.",
    "inputFrameCount": 40,
    "direct": "4.3 m",
    "ours": "5.6 m",
    "truth": "5.7 m",
    "matches": false,
    "frames": [
      {
        "src": "assets/cases/2993/frame-1.webp",
        "time": 38.5,
        "objects": [
          "bicycle"
        ]
      },
      {
        "src": "assets/cases/2993/frame-2.webp",
        "time": 89.0,
        "objects": [
          "scene context",
          "surfboard"
        ]
      },
      {
        "src": "assets/cases/2993/frame-3.webp",
        "time": 128.0,
        "objects": [
          "knife holder",
          "scene context"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/2993/top.webp",
        "selected": true
      },
      {
        "id": "oblique-180",
        "src": "assets/cases/2993/oblique-180.webp",
        "selected": true
      },
      {
        "id": "elevated-000",
        "src": "assets/cases/2993/elevated-000.webp",
        "selected": true
      },
      {
        "id": "oblique-000",
        "src": "assets/cases/2993/oblique-000.webp",
        "selected": true
      },
      {
        "id": "oblique-090",
        "src": "assets/cases/2993/oblique-090.webp",
        "selected": true
      },
      {
        "id": "oblique-045",
        "src": "assets/cases/2993/oblique-045.webp",
        "selected": true
      },
      {
        "id": "oblique-225",
        "src": "assets/cases/2993/oblique-225.webp",
        "selected": true
      },
      {
        "id": "oblique-315",
        "src": "assets/cases/2993/oblique-315.webp",
        "selected": true
      },
      {
        "id": "elevated-180",
        "src": "assets/cases/2993/elevated-180.webp",
        "selected": true
      },
      {
        "id": "oblique-135",
        "src": "assets/cases/2993/oblique-135.webp",
        "selected": true
      }
    ],
    "steps": [
      {
        "step": 1,
        "view_ids": [
          "top"
        ],
        "needs_more": true
      },
      {
        "step": 2,
        "view_ids": [
          "top",
          "oblique-180"
        ],
        "needs_more": true
      },
      {
        "step": 3,
        "view_ids": [
          "top",
          "oblique-180",
          "elevated-000"
        ],
        "needs_more": true
      },
      {
        "step": 4,
        "view_ids": [
          "top",
          "oblique-180",
          "elevated-000",
          "oblique-000"
        ],
        "needs_more": true
      },
      {
        "step": 5,
        "view_ids": [
          "top",
          "oblique-180",
          "elevated-000",
          "oblique-000",
          "oblique-090"
        ],
        "needs_more": true
      },
      {
        "step": 6,
        "view_ids": [
          "top",
          "oblique-180",
          "elevated-000",
          "oblique-000",
          "oblique-090",
          "oblique-045"
        ],
        "needs_more": true
      },
      {
        "step": 7,
        "view_ids": [
          "top",
          "oblique-180",
          "elevated-000",
          "oblique-000",
          "oblique-090",
          "oblique-045",
          "oblique-225"
        ],
        "needs_more": true
      },
      {
        "step": 8,
        "view_ids": [
          "top",
          "oblique-180",
          "elevated-000",
          "oblique-000",
          "oblique-090",
          "oblique-045",
          "oblique-225",
          "oblique-315"
        ],
        "needs_more": true
      },
      {
        "step": 9,
        "view_ids": [
          "top",
          "oblique-180",
          "elevated-000",
          "oblique-000",
          "oblique-090",
          "oblique-045",
          "oblique-225",
          "oblique-315",
          "elevated-180"
        ],
        "needs_more": true
      },
      {
        "step": 10,
        "view_ids": [
          "top",
          "oblique-180",
          "elevated-000",
          "oblique-000",
          "oblique-090",
          "oblique-045",
          "oblique-225",
          "oblique-315",
          "elevated-180",
          "oblique-135"
        ],
        "needs_more": false
      }
    ]
  },
  {
    "id": 6385,
    "category": "Route planning",
    "title": "Recover turns between rooms",
    "question": "You are a robot beginning at the middle of the bathtub and facing the toilet. You want to navigate to the round table. You will perform the following actions (Note: for each [please fill in], choose either 'turn back,' 'turn left,' or 'turn right.'): 1. [please fill in]. 2. Go forward until the couch. 3. [please fill in]. 4. Go forward until the round table. You have reached the final destination.",
    "options": [
      "A. Turn Left, Turn Right",
      "B. Turn Right, Turn Back",
      "C. Turn Back, Turn Left",
      "D. Turn Right, Turn Right"
    ],
    "note": "The overhead layout connects the starting bathroom, couch, and destination. The two other archived views help expose the room connections.",
    "inputFrameCount": 43,
    "direct": "D. Turn Right, Turn Right",
    "ours": "A. Turn Left, Turn Right",
    "truth": "A. Turn Left, Turn Right",
    "matches": true,
    "frames": [
      {
        "src": "assets/cases/6385/frame-1.webp",
        "time": 1.5,
        "objects": [
          "bathtub"
        ]
      },
      {
        "src": "assets/cases/6385/frame-2.webp",
        "time": 53.5,
        "objects": [
          "couch"
        ]
      },
      {
        "src": "assets/cases/6385/frame-3.webp",
        "time": 63.0,
        "objects": []
      },
      {
        "src": "assets/cases/6385/frame-4.webp",
        "time": 95.0,
        "objects": []
      },
      {
        "src": "assets/cases/6385/frame-5.webp",
        "time": 99.0,
        "objects": [
          "couch"
        ]
      },
      {
        "src": "assets/cases/6385/frame-6.webp",
        "time": 156.0,
        "objects": [
          "round table"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/6385/top.webp",
        "selected": true
      },
      {
        "id": "oblique-045",
        "src": "assets/cases/6385/oblique-045.webp",
        "selected": true
      },
      {
        "id": "elevated-180",
        "src": "assets/cases/6385/elevated-180.webp",
        "selected": true
      }
    ],
    "steps": []
  },
  {
    "id": 3141,
    "category": "Absolute distance",
    "title": "Add views to clarify the measurement",
    "question": "Measuring from the closest point of each object, what is the direct distance between the bookshelf and the water filter pitcher (in meters)?",
    "options": [],
    "note": "The model requests additional evidence twice. It answers after seeing the overhead view and two oblique views.",
    "inputFrameCount": 41,
    "direct": "1.8 m",
    "ours": "2.5 m",
    "truth": "2.4 m",
    "matches": false,
    "frames": [
      {
        "src": "assets/cases/3141/frame-1.webp",
        "time": 8.0,
        "objects": [
          "water filter pitcher"
        ]
      },
      {
        "src": "assets/cases/3141/frame-2.webp",
        "time": 18.0,
        "objects": [
          "bookshelf"
        ]
      },
      {
        "src": "assets/cases/3141/frame-3.webp",
        "time": 55.0,
        "objects": [
          "bookshelf"
        ]
      },
      {
        "src": "assets/cases/3141/frame-4.webp",
        "time": 64.5,
        "objects": [
          "keyboard"
        ]
      },
      {
        "src": "assets/cases/3141/frame-5.webp",
        "time": 139.0,
        "objects": [
          "keyboard"
        ]
      },
      {
        "src": "assets/cases/3141/frame-6.webp",
        "time": 182.5,
        "objects": [
          "water filter pitcher"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/3141/top.webp",
        "selected": true
      },
      {
        "id": "oblique-315",
        "src": "assets/cases/3141/oblique-315.webp",
        "selected": true
      },
      {
        "id": "oblique-270",
        "src": "assets/cases/3141/oblique-270.webp",
        "selected": true
      }
    ],
    "steps": [
      {
        "step": 1,
        "view_ids": [
          "top"
        ],
        "needs_more": true
      },
      {
        "step": 2,
        "view_ids": [
          "top",
          "oblique-315"
        ],
        "needs_more": true
      },
      {
        "step": 3,
        "view_ids": [
          "top",
          "oblique-315",
          "oblique-270"
        ],
        "needs_more": false
      }
    ]
  },
  {
    "id": 938,
    "category": "Object counting",
    "title": "Count in a crowded seating area",
    "question": "How many table(s) and chair(s) are in the scene in total?",
    "options": [],
    "note": "The model estimates 76 table and chair instances. The reference count is 73.",
    "inputFrameCount": 79,
    "direct": "49",
    "ours": "76",
    "truth": "73",
    "matches": false,
    "frames": [
      {
        "src": "assets/cases/938/frame-1.webp",
        "time": 52.5,
        "objects": [
          "chair"
        ]
      },
      {
        "src": "assets/cases/938/frame-2.webp",
        "time": 79.5,
        "objects": [
          "table"
        ]
      },
      {
        "src": "assets/cases/938/frame-3.webp",
        "time": 104.5,
        "objects": [
          "table"
        ]
      },
      {
        "src": "assets/cases/938/frame-4.webp",
        "time": 122.5,
        "objects": [
          "table"
        ]
      },
      {
        "src": "assets/cases/938/frame-5.webp",
        "time": 137.0,
        "objects": [
          "chair"
        ]
      },
      {
        "src": "assets/cases/938/frame-6.webp",
        "time": 171.0,
        "objects": [
          "table"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/938/top.webp",
        "selected": true
      }
    ],
    "steps": [
      {
        "step": 1,
        "view_ids": [
          "top"
        ],
        "needs_more": false
      }
    ]
  },
  {
    "id": 3940,
    "category": "Relative distance",
    "title": "Determine which object is closest",
    "question": "Measuring from the closest point of each object, which of these objects (headset, mop bucket, trash bin, computer mouse) is the closest to the couch?",
    "options": [
      "A. headset",
      "B. mop bucket",
      "C. trash bin",
      "D. computer mouse"
    ],
    "note": "An overhead view and two elevated views let the model compare the couch with nearby objects.",
    "inputFrameCount": 93,
    "direct": "C. trash bin",
    "ours": "D. computer mouse",
    "truth": "D. computer mouse",
    "matches": true,
    "frames": [
      {
        "src": "assets/cases/3940/frame-1.webp",
        "time": 30.0,
        "objects": [
          "trash bin"
        ]
      },
      {
        "src": "assets/cases/3940/frame-2.webp",
        "time": 99.0,
        "objects": [
          "couch"
        ]
      },
      {
        "src": "assets/cases/3940/frame-3.webp",
        "time": 151.5,
        "objects": [
          "mop bucket"
        ]
      },
      {
        "src": "assets/cases/3940/frame-4.webp",
        "time": 160.5,
        "objects": [
          "computer mouse"
        ]
      },
      {
        "src": "assets/cases/3940/frame-5.webp",
        "time": 176.0,
        "objects": [
          "computer mouse",
          "couch"
        ]
      },
      {
        "src": "assets/cases/3940/frame-6.webp",
        "time": 194.5,
        "objects": [
          "headset"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/3940/top.webp",
        "selected": true
      },
      {
        "id": "elevated-180",
        "src": "assets/cases/3940/elevated-180.webp",
        "selected": true
      },
      {
        "id": "elevated-270",
        "src": "assets/cases/3940/elevated-270.webp",
        "selected": true
      }
    ],
    "steps": []
  },
  {
    "id": 5021,
    "category": "Relative direction",
    "title": "Read an egocentric relation",
    "question": "If I am standing by the red bowl and facing the trash bin, is the coffee machine to my left, right, or back?\nAn object is to my back if I would have to turn at least 135 degrees in order to face it.",
    "options": [
      "A. left",
      "B. right",
      "C. back"
    ],
    "note": "The selected overhead view places the standing object, facing reference, and queried object in one frame.",
    "inputFrameCount": 20,
    "direct": "B. right",
    "ours": "A. left",
    "truth": "A. left",
    "matches": true,
    "frames": [
      {
        "src": "assets/cases/5021/frame-1.webp",
        "time": 12.0,
        "objects": [
          "coffee machine"
        ]
      },
      {
        "src": "assets/cases/5021/frame-2.webp",
        "time": 30.0,
        "objects": [
          "coffee machine"
        ]
      },
      {
        "src": "assets/cases/5021/frame-3.webp",
        "time": 125.0,
        "objects": [
          "red bowl"
        ]
      },
      {
        "src": "assets/cases/5021/frame-4.webp",
        "time": 264.0,
        "objects": [
          "trash bin"
        ]
      },
      {
        "src": "assets/cases/5021/frame-5.webp",
        "time": 288.0,
        "objects": [
          "trash bin"
        ]
      },
      {
        "src": "assets/cases/5021/frame-6.webp",
        "time": 340.5,
        "objects": [
          "coffee machine"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/5021/top.webp",
        "selected": true
      }
    ],
    "steps": [
      {
        "step": 1,
        "view_ids": [
          "top"
        ],
        "needs_more": false
      }
    ]
  },
  {
    "id": 332,
    "category": "Object counting",
    "title": "Find the same kind of object twice",
    "question": "How many floor lamp(s) are in the scene?",
    "options": [],
    "note": "One oblique view was enough to answer the question.",
    "inputFrameCount": 8,
    "direct": "3",
    "ours": "2",
    "truth": "2",
    "matches": true,
    "frames": [
      {
        "src": "assets/cases/332/frame-1.webp",
        "time": 19.5,
        "objects": [
          "floor lamp"
        ]
      },
      {
        "src": "assets/cases/332/frame-2.webp",
        "time": 29.0,
        "objects": [
          "floor lamp"
        ]
      },
      {
        "src": "assets/cases/332/frame-3.webp",
        "time": 39.5,
        "objects": [
          "floor lamp"
        ]
      },
      {
        "src": "assets/cases/332/frame-4.webp",
        "time": 69.5,
        "objects": [
          "floor lamp"
        ]
      },
      {
        "src": "assets/cases/332/frame-5.webp",
        "time": 135.5,
        "objects": [
          "floor lamp"
        ]
      },
      {
        "src": "assets/cases/332/frame-6.webp",
        "time": 177.0,
        "objects": [
          "floor lamp"
        ]
      }
    ],
    "views": [
      {
        "id": "oblique-180",
        "src": "assets/cases/332/oblique-180.webp",
        "selected": true
      }
    ],
    "steps": [
      {
        "step": 1,
        "view_ids": [
          "oblique-180"
        ],
        "needs_more": false
      }
    ]
  },
  {
    "id": 6359,
    "category": "Route planning",
    "title": "Follow a route with a change of heading",
    "question": "You are a robot beginning at the surfboard and facing the bicycle. You want to navigate to the suitcase. You will perform the following actions (Note: for each [please fill in], choose either 'turn back,' 'turn left,' or 'turn right.'): 1. [please fill in]. 2. Go forward until the L-shape sofa. 3. [please fill in]. 4. Go forward until the suitcase. You have reached the final destination.",
    "options": [
      "A. Turn Right, Turn Left",
      "B. Turn Left, Turn Left",
      "C. Turn Back, Turn Left",
      "D. Turn Right, Turn Back"
    ],
    "note": "The first selected overhead view was enough to answer the question.",
    "inputFrameCount": 42,
    "direct": "A. Turn Right, Turn Left",
    "ours": "C. Turn Back, Turn Left",
    "truth": "C. Turn Back, Turn Left",
    "matches": true,
    "frames": [
      {
        "src": "assets/cases/6359/frame-1.webp",
        "time": 2.0,
        "objects": [
          "suitcase"
        ]
      },
      {
        "src": "assets/cases/6359/frame-2.webp",
        "time": 32.0,
        "objects": [
          "l-shape sofa"
        ]
      },
      {
        "src": "assets/cases/6359/frame-3.webp",
        "time": 38.5,
        "objects": [
          "bicycle"
        ]
      }
    ],
    "views": [
      {
        "id": "top",
        "src": "assets/cases/6359/top.webp",
        "selected": true
      }
    ],
    "steps": [
      {
        "step": 1,
        "view_ids": [
          "top"
        ],
        "needs_more": false
      }
    ]
  }
];
