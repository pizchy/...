import { GolfHole } from '../types/golf';

export const GOLF_HOLES: GolfHole[] = [
  {
    "id": "alpine-hole-1",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Fairway & Greenside Bunkers",
    "teeElevationFeet": 20,
    "holeNumber": 1,
    "holeName": "Clubhouse Opener",
    "par": 4,
    "yardage": 406,
    "handicap": 17,
    "description": "A classic parkland opener heading north from the clubhouse past sculpted fairway mounds and four flanking bunkers.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Smooth mid-iron or fairway wood off the tee sets up a crisp wedge to an elevated front-to-back green.",
    "elevationChangeYards": 1,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 20,
        "label": "Hole 1 Tee Box"
      },
      {
        "distanceYards": 142,
        "elevationFeet": 18,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 285,
        "elevationFeet": 21,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 406,
        "elevationFeet": 23,
        "label": "Hole 1 Green Pin"
      }
    ],
    "defaultHeading": 358,
    "defaultCenter": {
      "lat": 14.111098,
      "lng": 100.710723
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.109609,
      "lng": 100.710778
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.109609,
          "lng": 100.710778
        },
        "yardageToPin": 406
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.109766,
          "lng": 100.710772
        },
        "yardageToPin": 382
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.109924,
          "lng": 100.710766
        },
        "yardageToPin": 334
      }
    ],
    "pinPosition": {
      "lat": 14.112473,
      "lng": 100.710673
    },
    "fairwayWaypoints": [
      {
        "id": "alp1-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.11237,
          "lng": 100.710677
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp1-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.112244,
          "lng": 100.710681
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp1-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.110548,
          "lng": 100.71072
        },
        "description": "Water hazard bordering Hole 1 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "s`cuAccueRCJ@HFHFFPDDFTNJAL?H@HDJFN?HCL@R@H?PELG@CHQHGNEP@HDFEFAFA?DB?FBDCBE@GCIK@IBICKEGIEMCIKKSIKGGKCI@MEOAOB[BQIIQKQBSJARDFFJDV?JIRMNIJG@EFG@IAI@KHOFQFIDM@ICIF"
      },
      {
        "id": "alp1-bunker-1",
        "name": "Fairway Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.111816,
          "lng": 100.710642
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 1.",
        "dangerLevel": "medium",
        "polyline": "_fcuA}`ueR@AB@@@?BAB?@B@@AB?BB???DCDABC?ECCAECCAAE?C@CBADC"
      },
      {
        "id": "alp1-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.112397,
          "lng": 100.710536
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 1.",
        "dangerLevel": "medium",
        "polyline": "yicuAo_ueRCAAC?E?ABA@?B@@?BA?A@CBC@?B?@B@@?@C@A@?@@B?BA@A@CAAAC?A?A?ABA?"
      },
      {
        "id": "alp1-bunker-3",
        "name": "Fairway Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.111517,
          "lng": 100.710568
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 1.",
        "dangerLevel": "medium",
        "polyline": "qdcuA_`ueR?CBCD?BA@CB?BD@@B?F?@BAFE?A@CACCC@E?C@E?AE"
      },
      {
        "id": "alp1-bunker-4",
        "name": "Greenside Bunker #4",
        "type": "bunker",
        "position": {
          "lat": 14.112587,
          "lng": 100.710532
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 1.",
        "dangerLevel": "medium",
        "polyline": "ujcuA}_ueRCGC?EB?D@BF@BDB@DA@C?C?CAAE?C?"
      }
    ],
    "polylines": [
      {
        "id": "alp1-green-poly",
        "name": "Hole 1 Putting Green",
        "encoded": "micuAeaueRBD?FADEFGFI@ICGEAG@GBEDCDEHAF?DD",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 28,
      "widthYards": 26,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 178,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.11237,
      "lng": 100.710677
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Smooth mid-iron or fairway wood off the tee sets up a crisp wedge to an elevated front-to-back green.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #1",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.11237,
              "lng": 100.710677
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #1 Pin",
            "targetPosition": {
              "lat": 14.112473,
              "lng": 100.710673
            },
            "estimatedYards": 93,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #1: hit to the widest turf zone (336y), then play a controlled approach (13y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.11237,
          "lng": 100.710677
        },
        "layupPresets": [
          {
            "id": "alp1-layup-primary",
            "name": "Optimal Layup Zone (336y)",
            "position": {
              "lat": 14.11237,
              "lng": 100.710677
            },
            "description": "Safest landing zone leaving 13 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "336-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.11237,
              "lng": 100.710677
            },
            "estimatedYards": 336,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "13-Yard Scoring Shot",
            "targetName": "Hole #1 Green",
            "targetPosition": {
              "lat": 14.112473,
              "lng": 100.710673
            },
            "estimatedYards": 13,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.112473,
              "lng": 100.710673
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-2",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Right Water & Bunkers",
    "teeElevationFeet": 22,
    "holeNumber": 2,
    "holeName": "Eastern Ridge",
    "par": 4,
    "yardage": 434,
    "handicap": 3,
    "description": "Plays straight east along the northern boundary with subtle fairway undulations and a narrow water-guarded approach.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Favor the left-center fairway to open the best angle into a well-bunkered green complex.",
    "elevationChangeYards": 1,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 22,
        "label": "Hole 2 Tee Box"
      },
      {
        "distanceYards": 152,
        "elevationFeet": 20,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 303,
        "elevationFeet": 23,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 434,
        "elevationFeet": 25,
        "label": "Hole 2 Green Pin"
      }
    ],
    "defaultHeading": 93,
    "defaultCenter": {
      "lat": 14.112534,
      "lng": 100.713632
    },
    "defaultZoom": 17,
    "teeBox": {
      "lat": 14.112617,
      "lng": 100.711921
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.112617,
          "lng": 100.711921
        },
        "yardageToPin": 434
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.112608,
          "lng": 100.712102
        },
        "yardageToPin": 399
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.112599,
          "lng": 100.712283
        },
        "yardageToPin": 374
      }
    ],
    "pinPosition": {
      "lat": 14.112458,
      "lng": 100.715211
    },
    "fairwayWaypoints": [
      {
        "id": "alp2-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.112527,
          "lng": 100.713782
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp2-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.112471,
          "lng": 100.714948
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp2-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.112421,
          "lng": 100.714327
        },
        "description": "Water hazard bordering Hole 2 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "{fcuAkuueROUKQECIC]AC?IK?GBKFOBK?IEO?GDGFKDAFEFQCMCM?IBUCIEMECGWCIIEEEAG?SBQAGGIGMCG?IBKBK@EAGCMCKCG?E?UAKAOBKBGHIFKJAFCHCHMJKJGHCBOAe@E[EMEKMIICY?MCKKKICCBQAOCICKAEBGDK?C?IEEEGIIAG?M@MBK?G?GCC?GBGBEDIHOFM@?F?HIHKFGLKBGFGDAHABAN?HADGAI?EDEFABC?GDOCCECBE@IBG@@FAFADGLALBHP@PU\\[b@O^U`@Sh@Eh@E~@@fAFf@JLLbAFdAHjAL^JZDR?RDXEROVYNMRC@CV@JDRDN?PCXGTKTCJAL@V@H@HBHBHFJDBHJFFDFDFBF@F?BCDCDEFGBE@EACC"
      },
      {
        "id": "alp2-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.112598,
          "lng": 100.71518
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 2.",
        "dangerLevel": "medium",
        "polyline": "ekcuAc}ueR?CBAB??BBB@@@?D@B@B@@D?BC@A?EAAAACC?ECCAAC?C"
      },
      {
        "id": "alp2-bunker-2",
        "name": "Fairway Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.112249,
          "lng": 100.713891
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 2.",
        "dangerLevel": "medium",
        "polyline": "uhcuAwtueRA@EAAC?C@C@?B@BABA@@D?@D@D?D@BE@C?ACACAAAAA?"
      }
    ],
    "polylines": [
      {
        "id": "alp2-green-poly",
        "name": "Hole 2 Putting Green",
        "encoded": "ejcuAa}ueRCAE?EAAE@EDCBCD?FBBB@B@B@@B@BBD@@FABAFE@E?EAEEAECI",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 31,
      "widthYards": 28,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 273,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.112527,
      "lng": 100.713782
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Favor the left-center fairway to open the best angle into a well-bunkered green complex.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #2",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.112527,
              "lng": 100.713782
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #2 Pin",
            "targetPosition": {
              "lat": 14.112458,
              "lng": 100.715211
            },
            "estimatedYards": 134,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #2: hit to the widest turf zone (220y), then play a controlled approach (169y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.112527,
          "lng": 100.713782
        },
        "layupPresets": [
          {
            "id": "alp2-layup-primary",
            "name": "Optimal Layup Zone (220y)",
            "position": {
              "lat": 14.112527,
              "lng": 100.713782
            },
            "description": "Safest landing zone leaving 169 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "220-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.112527,
              "lng": 100.713782
            },
            "estimatedYards": 220,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "169-Yard Scoring Shot",
            "targetName": "Hole #2 Green",
            "targetPosition": {
              "lat": 14.112458,
              "lng": 100.715211
            },
            "estimatedYards": 169,
            "recommendedClub": "Fairway Wood / Hybrid",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.112458,
              "lng": 100.715211
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-3",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "3 Greenside Sand Traps",
    "teeElevationFeet": 24,
    "holeNumber": 3,
    "holeName": "Northern Carry",
    "par": 3,
    "yardage": 207,
    "handicap": 13,
    "description": "A demanding 179-yard Par 3 over sculpted terrain and sand traps guarding the left and back edges of the green.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Commit to a smooth 6-Iron or 7-Iron toward the center bowl; avoid missing long into the rear bunker.",
    "elevationChangeYards": -2,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 24,
        "label": "Hole 3 Tee Box"
      },
      {
        "distanceYards": 73,
        "elevationFeet": 22,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 145,
        "elevationFeet": 19,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 207,
        "elevationFeet": 17,
        "label": "Hole 3 Green Pin"
      }
    ],
    "defaultHeading": 97,
    "defaultCenter": {
      "lat": 14.112415,
      "lng": 100.716584
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.112509,
      "lng": 100.715802
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.112509,
          "lng": 100.715802
        },
        "yardageToPin": 207
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.112496,
          "lng": 100.715907
        },
        "yardageToPin": 185
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.112484,
          "lng": 100.716012
        },
        "yardageToPin": 165
      }
    ],
    "pinPosition": {
      "lat": 14.112327,
      "lng": 100.717305
    },
    "fairwayWaypoints": [
      {
        "id": "alp3-green-center",
        "name": "Green Center Pad",
        "position": {
          "lat": 14.112327,
          "lng": 100.717305
        },
        "recommendedClub": "7-Iron / 6-Iron",
        "notes": "Target the center of the green away from greenside bunker ridges."
      },
      {
        "id": "alp3-front-bailout",
        "name": "Front Apron Bailout",
        "position": {
          "lat": 14.112349,
          "lng": 100.717125
        },
        "recommendedClub": "8-Iron / Pitching Wedge",
        "notes": "Safe turf entry short of the pin in windy conditions."
      }
    ],
    "hazards": [
      {
        "id": "alp3-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.112384,
          "lng": 100.716937
        },
        "description": "Water hazard bordering Hole 3 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "{fcuAkuueROUKQECIC]AC?IK?GBKFOBK?IEO?GDGFKDAFEFQCMCM?IBUCIEMECGWCIIEEEAG?SBQAGGIGMCG?IBKBK@EAGCMCKCG?E?UAKAOBKBGHIFKJAFCHCHMJKJGHCBOAe@E[EMEKMIICY?MCKKKICCBQAOCICKAEBGDK?C?IEEEGIIAG?M@MBK?G?GCC?GBGBEDIHOFM@?F?HIHKFGLKBGFGDAHABAN?HADGAI?EDEFABC?GDOCCECBE@IBG@@FAFADGLALBHP@PU\\[b@O^U`@Sh@Eh@E~@@fAFf@JLLbAFdAHjAL^JZDR?RDXEROVYNMRC@CV@JDRDN?PCXGTKTCJAL@V@H@HBHBHFJDBHJFFDFDFBF@F?BCDCDEFGBE@EACC"
      },
      {
        "id": "alp3-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.112275,
          "lng": 100.717174
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 3.",
        "dangerLevel": "medium",
        "polyline": "{gcuA}jveR?CBABAB@@L@NAP?DOHIDIHGJIFMBG@GHC@GEAGBGDCFADGBIBEDCDCDG@ATCDABG@I?ECC@G"
      },
      {
        "id": "alp3-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.112356,
          "lng": 100.717449
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 3.",
        "dangerLevel": "medium",
        "polyline": "oicuAyjveRC?CC?E?CBAB?F?J@D@B@?BE@A?E?CAC@C?CB"
      },
      {
        "id": "alp3-bunker-3",
        "name": "Greenside Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.112526,
          "lng": 100.717313
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 3.",
        "dangerLevel": "medium",
        "polyline": "kjcuAgjveRACAC?C@AB@B@@@@?BAB@?BCBA@C@?BAJC@E?CCAC?C@ABABA?A?A"
      }
    ],
    "polylines": [
      {
        "id": "alp3-green-poly",
        "name": "Hole 3 Putting Green",
        "encoded": "qicuAmiveRAAAG@E@G@A?C@C@CBAD?B@D?F?D?@@@@@B?BCDCDC@EAG@EBCDCBEA",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 30,
      "widthYards": 24,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 277,
      "slopePercent": 2.1,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.112349,
      "lng": 100.717125
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Commit to a smooth 6-Iron or 7-Iron toward the center bowl; avoid missing long into the rear bunker.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #3",
            "subtitle": "179-Yard Primary Line",
            "targetName": "Green Center",
            "targetPosition": {
              "lat": 14.112327,
              "lng": 100.717305
            },
            "estimatedYards": 179,
            "recommendedClub": "6-Iron / 7-Iron",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #3 Pin",
            "targetPosition": {
              "lat": 14.112327,
              "lng": 100.717305
            },
            "estimatedYards": 4,
            "recommendedClub": "Tour Putter",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #3: hit to the widest turf zone (157y), then play a controlled approach (21y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.112349,
          "lng": 100.717125
        },
        "layupPresets": [
          {
            "id": "alp3-layup-primary",
            "name": "Optimal Layup Zone (157y)",
            "position": {
              "lat": 14.112349,
              "lng": 100.717125
            },
            "description": "Safest landing zone leaving 21 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "157-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.112349,
              "lng": 100.717125
            },
            "estimatedYards": 157,
            "recommendedClub": "8-Iron / 9-Iron",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "21-Yard Scoring Shot",
            "targetName": "Hole #3 Green",
            "targetPosition": {
              "lat": 14.112327,
              "lng": 100.717305
            },
            "estimatedYards": 21,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.112327,
              "lng": 100.717305
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-4",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Dogleg Right & Bunkers",
    "teeElevationFeet": 18,
    "holeNumber": 4,
    "holeName": "The Winding Dogleg",
    "par": 4,
    "yardage": 376,
    "handicap": 15,
    "description": "A strategic right-bending Par 4 weaving between fairway bunkers and lakeside mounds toward the eastern corner.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Position your tee shot at the dogleg corner ~210 yards out; aggressive lines must clear the inner fairway bunkers.",
    "elevationChangeYards": 0,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 18,
        "label": "Hole 4 Tee Box"
      },
      {
        "distanceYards": 131,
        "elevationFeet": 16,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 263,
        "elevationFeet": 17,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 376,
        "elevationFeet": 19,
        "label": "Hole 4 Green Pin"
      }
    ],
    "defaultHeading": 112,
    "defaultCenter": {
      "lat": 14.112155,
      "lng": 100.71923
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.11265,
      "lng": 100.717968
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.11265,
          "lng": 100.717968
        },
        "yardageToPin": 376
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.112598,
          "lng": 100.718102
        },
        "yardageToPin": 357
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.112546,
          "lng": 100.718235
        },
        "yardageToPin": 334
      }
    ],
    "pinPosition": {
      "lat": 14.111698,
      "lng": 100.720394
    },
    "fairwayWaypoints": [
      {
        "id": "alp4-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.11178,
          "lng": 100.720184
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp4-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.111774,
          "lng": 100.7202
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp4-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.11205,
          "lng": 100.719497
        },
        "description": "Water hazard bordering Hole 4 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "{fcuAkuueROUKQECIC]AC?IK?GBKFOBK?IEO?GDGFKDAFEFQCMCM?IBUCIEMECGWCIIEEEAG?SBQAGGIGMCG?IBKBK@EAGCMCKCG?E?UAKAOBKBGHIFKJAFCHCHMJKJGHCBOAe@E[EMEKMIICY?MCKKKICCBQAOCICKAEBGDK?C?IEEEGIIAG?M@MBK?G?GCC?GBGBEDIHOFM@?F?HIHKFGLKBGFGDAHABAN?HADGAI?EDEFABC?GDOCCECBE@IBG@@FAFADGLALBHP@PU\\[b@O^U`@Sh@Eh@E~@@fAFf@JLLbAFdAHjAL^JZDR?RDXEROVYNMRC@CV@JDRDN?PCXGTKTCJAL@V@H@HBHBHFJDBHJFFDFDFBF@F?BCDCDEFGBE@EACC"
      },
      {
        "id": "alp4-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.111702,
          "lng": 100.720283
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 4.",
        "dangerLevel": "medium",
        "polyline": "eecuAu|veRC@AC@CBAD?DBABE?C?"
      },
      {
        "id": "alp4-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.111842,
          "lng": 100.720147
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 4.",
        "dangerLevel": "medium",
        "polyline": "gfcuAs{veRAC@CBE?EDCD@BDABCBC@?DC@EA"
      },
      {
        "id": "alp4-bunker-3",
        "name": "Fairway Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.111973,
          "lng": 100.719827
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 4.",
        "dangerLevel": "medium",
        "polyline": "ufcuAuyveRADCBECCE@G@EBGDCD@@DCDCBABBB"
      },
      {
        "id": "alp4-bunker-4",
        "name": "Greenside Bunker #4",
        "type": "bunker",
        "position": {
          "lat": 14.111717,
          "lng": 100.720201
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 4.",
        "dangerLevel": "medium",
        "polyline": "mecuAm|veR?F?FB?DABC@EACEAC?C@"
      },
      {
        "id": "alp4-bunker-5",
        "name": "Greenside Bunker #5",
        "type": "bunker",
        "position": {
          "lat": 14.111775,
          "lng": 100.720054
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 4.",
        "dangerLevel": "medium",
        "polyline": "yecuA}zveREE?GBCD?@ABEDABD?DCBADC@CBE?"
      },
      {
        "id": "alp4-bunker-6",
        "name": "Fairway Bunker #6",
        "type": "bunker",
        "position": {
          "lat": 14.112074,
          "lng": 100.71963
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 4.",
        "dangerLevel": "medium",
        "polyline": "sgcuAmxveR?C@E@E@ED@@DAFCDE@AA"
      }
    ],
    "polylines": [
      {
        "id": "alp4-green-poly",
        "name": "Hole 4 Putting Green",
        "encoded": "{ecuA_}veRBBB?DAFCB?D@F?D?BGAGEEEGAGCCC?ADCFCDEDGBAB?B?B",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 30,
      "widthYards": 27,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 292,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.11178,
      "lng": 100.720184
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Position your tee shot at the dogleg corner ~210 yards out; aggressive lines must clear the inner fairway bunkers.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #4",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.11178,
              "lng": 100.720184
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #4 Pin",
            "targetPosition": {
              "lat": 14.111698,
              "lng": 100.720394
            },
            "estimatedYards": 54,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #4: hit to the widest turf zone (282y), then play a controlled approach (27y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.11178,
          "lng": 100.720184
        },
        "layupPresets": [
          {
            "id": "alp4-layup-primary",
            "name": "Optimal Layup Zone (282y)",
            "position": {
              "lat": 14.11178,
              "lng": 100.720184
            },
            "description": "Safest landing zone leaving 27 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "282-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.11178,
              "lng": 100.720184
            },
            "estimatedYards": 282,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "27-Yard Scoring Shot",
            "targetName": "Hole #4 Green",
            "targetPosition": {
              "lat": 14.111698,
              "lng": 100.720394
            },
            "estimatedYards": 27,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.111698,
              "lng": 100.720394
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-5",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "520y Corridor & Water",
    "teeElevationFeet": 20,
    "holeNumber": 5,
    "holeName": "Lakeside Reach",
    "par": 5,
    "yardage": 569,
    "handicap": 5,
    "description": "Sweeping 519-yard Par 5 heading straight south down the eastern corridor with water guarding the inside edge.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Drive firmly down the left-center fairway, lay up short of the cross bunkers, and attack with a short wedge.",
    "elevationChangeYards": 0,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 20,
        "label": "Hole 5 Tee Box"
      },
      {
        "distanceYards": 200,
        "elevationFeet": 18,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 398,
        "elevationFeet": 19,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 569,
        "elevationFeet": 21,
        "label": "Hole 5 Green Pin"
      }
    ],
    "defaultHeading": 180,
    "defaultCenter": {
      "lat": 14.108771,
      "lng": 100.720433
    },
    "defaultZoom": 17,
    "teeBox": {
      "lat": 14.11099,
      "lng": 100.720423
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.11099,
          "lng": 100.720423
        },
        "yardageToPin": 569
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.110755,
          "lng": 100.720424
        },
        "yardageToPin": 528
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.110521,
          "lng": 100.720425
        },
        "yardageToPin": 506
      }
    ],
    "pinPosition": {
      "lat": 14.106723,
      "lng": 100.720442
    },
    "fairwayWaypoints": [
      {
        "id": "alp5-drive-zone",
        "name": "Fairway Drive Corridor",
        "position": {
          "lat": 14.107154,
          "lng": 100.72044
        },
        "recommendedClub": "Driver (10.5°)",
        "notes": "Primary tee shot corridor keeping bunkers and lakes out of play."
      },
      {
        "id": "alp5-wedge-zone",
        "name": "100-Yard Wedge Staging",
        "position": {
          "lat": 14.106818,
          "lng": 100.720442
        },
        "recommendedClub": "5-Iron / 4-Hybrid",
        "notes": "Ideal layup zone leaving a full Gap Wedge into the pin."
      }
    ],
    "hazards": [
      {
        "id": "alp5-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.110838,
          "lng": 100.720423
        },
        "description": "Water hazard bordering Hole 5 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "}`cuAe|veRJMJSLKPKVBFBJANK\\EZBPHVNTPLFT@FCNATJH@PFTJLBPAR?PNRJTARQLGT?RJVBXCLARLNLTJN?PELFJLARGLMJOFSNCP@LAJGLSDMHEHCRMNQ?IEAS@YC[OWwAw@{A_@cB_@qACkB]eADQMCG"
      },
      {
        "id": "alp5-bunker-1",
        "name": "Fairway Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.107151,
          "lng": 100.720471
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 5.",
        "dangerLevel": "medium",
        "polyline": "{hbuA{}veR?C@A@AB?BB@BCBC?EC"
      },
      {
        "id": "alp5-bunker-2",
        "name": "Fairway Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.107061,
          "lng": 100.720321
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 5.",
        "dangerLevel": "medium",
        "polyline": "_hbuAe}veR@DABCBCAAC?C@CB?B?"
      },
      {
        "id": "alp5-bunker-3",
        "name": "Greenside Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.106617,
          "lng": 100.72055
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 5.",
        "dangerLevel": "medium",
        "polyline": "qebuAg~veRAGAEBADABBDD@B?BEDEAEC"
      },
      {
        "id": "alp5-bunker-4",
        "name": "Greenside Bunker #4",
        "type": "bunker",
        "position": {
          "lat": 14.106825,
          "lng": 100.720597
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 5.",
        "dangerLevel": "medium",
        "polyline": "}fbuAw~veR@ABCBADBBB?BC@G@GA?E"
      },
      {
        "id": "alp5-bunker-5",
        "name": "Greenside Bunker #5",
        "type": "bunker",
        "position": {
          "lat": 14.106958,
          "lng": 100.720197
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 5.",
        "dangerLevel": "medium",
        "polyline": "ghbuAg|veRE@AD?DADED@BD@DAD?HAD?FCDEHGDABE?GCAAEFC@C@EAEEEEACD?F?DADEBGACFBHCDEDI@AG?GCA"
      }
    ],
    "polylines": [
      {
        "id": "alp5-green-poly",
        "name": "Hole 5 Putting Green",
        "encoded": "mfbuAq}veREEAC@G@ADCD?D@@@FDB@DBBB?D?BEDC@E?EAICACCC",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 28,
      "widthYards": 22,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 0,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.107154,
      "lng": 100.72044
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Eagle Reach)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Eagle (-2)",
        "shotsCount": 2,
        "caddieAdvice": "Drive firmly down the left-center fairway, lay up short of the cross bunkers, and attack with a short wedge.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #5",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.107154,
              "lng": 100.72044
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #5 Pin",
            "targetPosition": {
              "lat": 14.106723,
              "lng": 100.720442
            },
            "estimatedYards": 264,
            "recommendedClub": "3-Wood / Hybrid",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #5: hit to the widest turf zone (466y), then play a controlled approach (52y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.107154,
          "lng": 100.72044
        },
        "layupPresets": [
          {
            "id": "alp5-layup-primary",
            "name": "Optimal Layup Zone (466y)",
            "position": {
              "lat": 14.107154,
              "lng": 100.72044
            },
            "description": "Safest landing zone leaving 52 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "466-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.107154,
              "lng": 100.72044
            },
            "estimatedYards": 466,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "52-Yard Scoring Shot",
            "targetName": "Hole #5 Green",
            "targetPosition": {
              "lat": 14.106723,
              "lng": 100.720442
            },
            "estimatedYards": 52,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.106723,
              "lng": 100.720442
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-6",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "199y Water & Sand Carry",
    "teeElevationFeet": 22,
    "holeNumber": 6,
    "holeName": "South Corner Par 3",
    "par": 3,
    "yardage": 238,
    "handicap": 7,
    "description": "The signature 199-yard championship Par 3 at Alpine's southeastern corner, demanding precision over water and sand.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "A 4-Hybrid or 5-Iron aimed at the middle-right tier keeps the water and left bunker out of play.",
    "elevationChangeYards": 0,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 22,
        "label": "Hole 6 Tee Box"
      },
      {
        "distanceYards": 84,
        "elevationFeet": 20,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 166,
        "elevationFeet": 21,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 238,
        "elevationFeet": 23,
        "label": "Hole 6 Green Pin"
      }
    ],
    "defaultHeading": 188,
    "defaultCenter": {
      "lat": 14.105165,
      "lng": 100.720443
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.106009,
      "lng": 100.720562
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.106009,
          "lng": 100.720562
        },
        "yardageToPin": 238
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.105895,
          "lng": 100.720546
        },
        "yardageToPin": 210
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.105782,
          "lng": 100.72053
        },
        "yardageToPin": 190
      }
    ],
    "pinPosition": {
      "lat": 14.104385,
      "lng": 100.720332
    },
    "fairwayWaypoints": [
      {
        "id": "alp6-green-center",
        "name": "Green Center Pad",
        "position": {
          "lat": 14.104385,
          "lng": 100.720332
        },
        "recommendedClub": "7-Iron / 6-Iron",
        "notes": "Target the center of the green away from greenside bunker ridges."
      },
      {
        "id": "alp6-front-bailout",
        "name": "Front Apron Bailout",
        "position": {
          "lat": 14.10458,
          "lng": 100.72036
        },
        "recommendedClub": "8-Iron / Pitching Wedge",
        "notes": "Safe turf entry short of the pin in windy conditions."
      }
    ],
    "hazards": [
      {
        "id": "alp6-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.105232,
          "lng": 100.720461
        },
        "description": "Water hazard bordering Hole 6 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "_}auAg}veR?GBEDEHCJAHADCFED@D@DHBH@JDDFDJ?H?JFHLHFLBHDFDLPBP?RANEFMHQAKEIISIIIMSOGOCIAKGU[MSAQ"
      },
      {
        "id": "alp6-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.104411,
          "lng": 100.720455
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 6.",
        "dangerLevel": "medium",
        "polyline": "axauAs}veR@BB?D?DCDADA@C?EAECAE@CBABA@E@CBAB"
      },
      {
        "id": "alp6-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.10439,
          "lng": 100.720187
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 6.",
        "dangerLevel": "medium",
        "polyline": "}wauAe|veR@E@A@A@?B@BDB?BABA@@?D@FABC?CCEAGACACC"
      }
    ],
    "polylines": [
      {
        "id": "alp6-green-poly",
        "name": "Hole 6 Putting Green",
        "encoded": "oxauAw|veR?CDCDALEFEFCFC@CBEB?B?DB@@?DABABCB?DABABCBG@K?E?G@E@E@CACAAA?C",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 42,
      "widthYards": 29,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 8,
      "slopePercent": 2.1,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.10458,
      "lng": 100.72036
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "A 4-Hybrid or 5-Iron aimed at the middle-right tier keeps the water and left bunker out of play.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #6",
            "subtitle": "199-Yard Primary Line",
            "targetName": "Green Center",
            "targetPosition": {
              "lat": 14.104385,
              "lng": 100.720332
            },
            "estimatedYards": 199,
            "recommendedClub": "6-Iron / 7-Iron",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #6 Pin",
            "targetPosition": {
              "lat": 14.104385,
              "lng": 100.720332
            },
            "estimatedYards": 4,
            "recommendedClub": "Tour Putter",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #6: hit to the widest turf zone (175y), then play a controlled approach (24y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.10458,
          "lng": 100.72036
        },
        "layupPresets": [
          {
            "id": "alp6-layup-primary",
            "name": "Optimal Layup Zone (175y)",
            "position": {
              "lat": 14.10458,
              "lng": 100.72036
            },
            "description": "Safest landing zone leaving 24 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "175-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.10458,
              "lng": 100.72036
            },
            "estimatedYards": 175,
            "recommendedClub": "8-Iron / 9-Iron",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "24-Yard Scoring Shot",
            "targetName": "Hole #6 Green",
            "targetPosition": {
              "lat": 14.104385,
              "lng": 100.720332
            },
            "estimatedYards": 24,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.104385,
              "lng": 100.720332
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-7",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Twin Lake Dogleg",
    "teeElevationFeet": 24,
    "holeNumber": 7,
    "holeName": "Serpent Fairway",
    "par": 5,
    "yardage": 555,
    "handicap": 9,
    "description": "A technical 490-yard Par 5 curving westward past twin lakes and strategic fairway traps along the southern stretch.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Thread your drive between the water edge and right rough, then advance cleanly into the 100-yard scoring zone.",
    "elevationChangeYards": 0,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 24,
        "label": "Hole 7 Tee Box"
      },
      {
        "distanceYards": 195,
        "elevationFeet": 22,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 389,
        "elevationFeet": 23,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 555,
        "elevationFeet": 25,
        "label": "Hole 7 Green Pin"
      }
    ],
    "defaultHeading": 275,
    "defaultCenter": {
      "lat": 14.104349,
      "lng": 100.717428
    },
    "defaultZoom": 17,
    "teeBox": {
      "lat": 14.104163,
      "lng": 100.71958
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.104163,
          "lng": 100.71958
        },
        "yardageToPin": 555
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.104183,
          "lng": 100.719352
        },
        "yardageToPin": 507
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.104202,
          "lng": 100.719125
        },
        "yardageToPin": 471
      }
    ],
    "pinPosition": {
      "lat": 14.10452,
      "lng": 100.715441
    },
    "fairwayWaypoints": [
      {
        "id": "alp7-drive-zone",
        "name": "Fairway Drive Corridor",
        "position": {
          "lat": 14.104263,
          "lng": 100.718418
        },
        "recommendedClub": "Driver (10.5°)",
        "notes": "Primary tee shot corridor keeping bunkers and lakes out of play."
      },
      {
        "id": "alp7-wedge-zone",
        "name": "100-Yard Wedge Staging",
        "position": {
          "lat": 14.104506,
          "lng": 100.7156
        },
        "recommendedClub": "5-Iron / 4-Hybrid",
        "notes": "Ideal layup zone leaving a full Gap Wedge into the pin."
      }
    ],
    "hazards": [
      {
        "id": "alp7-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.104297,
          "lng": 100.719723
        },
        "description": "Water hazard bordering Hole 7 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "_}auAg}veR?GBEDEHCJAHADCFED@D@DHBH@JDDFDJ?H?JFHLHFLBHDFDLPBP?RANEFMHQAKEIISIIIMSOGOCIAKGU[MSAQ"
      },
      {
        "id": "alp7-water-2",
        "name": "Secondary Pond Hazard",
        "type": "water",
        "position": {
          "lat": 14.104482,
          "lng": 100.715683
        },
        "description": "Water hazard bordering Hole 7 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "uvauAq`veRKMIIMGKGKWGOQSMWOIC@C@C?ECEAGDEBC@GB?@AFCFELADEDGFAFCNAFAJCBEFMDIHCJ?NDPBL?HDFBJCP?LDLFJJJHFDJDPFHHDHBH@JFFL@FPNLN@JANELKJCFCNARGRGJCFCFIDCDCH@J?JGJELCN?NBPFNHFLLFN?HDLNBJAFCCc@G[Ma@IKPUHMJMDE?I?ODOFOFILGBE@KBMFGLEFAHGBGBIAIGIIGAK?CBK@E?IEIGGGQGUIQEK?IBIBAHGFGDC@?@?GIACE@CBGDI@I?ICMGIGECKJKLKBK@OCWGECCEMKGI?K@GDKDGNCJ@H?JAH?D?FFFFDBD?D?B?BKDIFIJEJCD@FDFHHDDBFH@L@J?JEDA@JJB?BIBI?Q?IC[EU?G"
      },
      {
        "id": "alp7-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.10459,
          "lng": 100.715605
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 7.",
        "dangerLevel": "medium",
        "polyline": "cxauAs_veR?GCECAE@C?GBGDCDABB@D?@?@B?B?@D@@A@EACACBAB?BBB?@A@C"
      },
      {
        "id": "alp7-bunker-2",
        "name": "Fairway Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.104171,
          "lng": 100.718277
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 7.",
        "dangerLevel": "medium",
        "polyline": "mvauAqqveREB?HBFBBAJ@HFDBB@DAHCDADBDFADCDE?IAKAICIECEGCC?G@E?ECCE@"
      }
    ],
    "polylines": [
      {
        "id": "alp7-green-poly",
        "name": "Hole 7 Putting Green",
        "encoded": "swauAe_veRGCC@EBCBEBC@IAEAE@CB?D@BB@DBB?DBBDBBBDD?BABE@C@E@C@C@ABC?C?CAC?CAA",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 38,
      "widthYards": 31,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 95,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.104263,
      "lng": 100.718418
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Eagle Reach)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Eagle (-2)",
        "shotsCount": 2,
        "caddieAdvice": "Thread your drive between the water edge and right rough, then advance cleanly into the 100-yard scoring zone.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #7",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.104263,
              "lng": 100.718418
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #7 Pin",
            "targetPosition": {
              "lat": 14.10452,
              "lng": 100.715441
            },
            "estimatedYards": 235,
            "recommendedClub": "3-Wood / Hybrid",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #7: hit to the widest turf zone (138y), then play a controlled approach (352y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.104263,
          "lng": 100.718418
        },
        "layupPresets": [
          {
            "id": "alp7-layup-primary",
            "name": "Optimal Layup Zone (138y)",
            "position": {
              "lat": 14.104263,
              "lng": 100.718418
            },
            "description": "Safest landing zone leaving 352 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "138-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.104263,
              "lng": 100.718418
            },
            "estimatedYards": 138,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "352-Yard Scoring Shot",
            "targetName": "Hole #7 Green",
            "targetPosition": {
              "lat": 14.10452,
              "lng": 100.715441
            },
            "estimatedYards": 352,
            "recommendedClub": "Fairway Wood / Hybrid",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.10452,
              "lng": 100.715441
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-8",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "5 Fairway & Green Bunkers",
    "teeElevationFeet": 18,
    "holeNumber": 8,
    "holeName": "Southern Stretch",
    "par": 4,
    "yardage": 441,
    "handicap": 1,
    "description": "Challenging 372-yard Par 4 playing west toward the central spine with five bunkers framing the fairway and green.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Keep the tee shot on the right-center plateau to avoid the fairway traps and earn a clean wedge approach.",
    "elevationChangeYards": 0,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 18,
        "label": "Hole 8 Tee Box"
      },
      {
        "distanceYards": 154,
        "elevationFeet": 16,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 308,
        "elevationFeet": 17,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 441,
        "elevationFeet": 17,
        "label": "Hole 8 Green Pin"
      }
    ],
    "defaultHeading": 273,
    "defaultCenter": {
      "lat": 14.104268,
      "lng": 100.712843
    },
    "defaultZoom": 17,
    "teeBox": {
      "lat": 14.104183,
      "lng": 100.714481
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.104183,
          "lng": 100.714481
        },
        "yardageToPin": 441
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.104192,
          "lng": 100.714308
        },
        "yardageToPin": 425
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.104201,
          "lng": 100.714134
        },
        "yardageToPin": 370
      }
    ],
    "pinPosition": {
      "lat": 14.104347,
      "lng": 100.711332
    },
    "fairwayWaypoints": [
      {
        "id": "alp8-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.104345,
          "lng": 100.711377
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp8-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.104334,
          "lng": 100.711584
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp8-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.104199,
          "lng": 100.714146
        },
        "description": "Water hazard bordering Hole 8 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "uvauAq`veRKMIIMGKGKWGOQSMWOIC@C@C?ECEAGDEBC@GB?@AFCFELADEDGFAFCNAFAJCBEFMDIHCJ?NDPBL?HDFBJCP?LDLFJJJHFDJDPFHHDHBH@JFFL@FPNLN@JANELKJCFCNARGRGJCFCFIDCDCH@J?JGJELCN?NBPFNHFLLFN?HDLNBJAFCCc@G[Ma@IKPUHMJMDE?I?ODOFOFILGBE@KBMFGLEFAHGBGBIAIGIIGAK?CBK@E?IEIGGGQGUIQEK?IBIBAHGFGDC@?@?GIACE@CBGDI@I?ICMGIGECKJKLKBK@OCWGECCEMKGI?K@GDKDGNCJ@H?JAH?D?FFFFDBD?D?B?BKDIFIJEJCD@FDFHHDDBFH@L@J?JEDA@JJB?BIBI?Q?IC[EU?G"
      },
      {
        "id": "alp8-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.104283,
          "lng": 100.711483
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 8.",
        "dangerLevel": "medium",
        "polyline": "_wauAueueR@E@CD?B@@B?DEBEACC"
      },
      {
        "id": "alp8-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.10424,
          "lng": 100.711586
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 8.",
        "dangerLevel": "medium",
        "polyline": "{vauAkfueR@E@AD?B?BCB@BHA@CBE?A?A@CAEE"
      },
      {
        "id": "alp8-bunker-3",
        "name": "Greenside Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.104176,
          "lng": 100.711457
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 8.",
        "dangerLevel": "medium",
        "polyline": "gvauAafueRCB@B@FAF@DDDBA@E@G?CEI?ECAC@"
      },
      {
        "id": "alp8-bunker-4",
        "name": "Greenside Bunker #4",
        "type": "bunker",
        "position": {
          "lat": 14.104114,
          "lng": 100.71158
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 8.",
        "dangerLevel": "medium",
        "polyline": "_vauA}fueRB?@BB@B@BFBF?FADCDEAEG?I?ECEAG@C"
      },
      {
        "id": "alp8-bunker-5",
        "name": "Greenside Bunker #5",
        "type": "bunker",
        "position": {
          "lat": 14.104114,
          "lng": 100.711267
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 8.",
        "dangerLevel": "medium",
        "polyline": "{uauAodueRAE@CFCB@DFADAHADGBEEAEBE@AAA"
      }
    ],
    "polylines": [
      {
        "id": "alp8-green-poly",
        "name": "Hole 8 Putting Green",
        "encoded": "swauAwdueRECAC?E@E@AB?B@B@DB@@B@B?D@B@BB@D?BABA@CBC?C?AACCEEECEA",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 29,
      "widthYards": 24,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 93,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.104345,
      "lng": 100.711377
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Keep the tee shot on the right-center plateau to avoid the fairway traps and earn a clean wedge approach.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #8",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.104345,
              "lng": 100.711377
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #8 Pin",
            "targetPosition": {
              "lat": 14.104347,
              "lng": 100.711332
            },
            "estimatedYards": 117,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #8: hit to the widest turf zone (367y), then play a controlled approach (12y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.104345,
          "lng": 100.711377
        },
        "layupPresets": [
          {
            "id": "alp8-layup-primary",
            "name": "Optimal Layup Zone (367y)",
            "position": {
              "lat": 14.104345,
              "lng": 100.711377
            },
            "description": "Safest landing zone leaving 12 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "367-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.104345,
              "lng": 100.711377
            },
            "estimatedYards": 367,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "12-Yard Scoring Shot",
            "targetName": "Hole #8 Green",
            "targetPosition": {
              "lat": 14.104347,
              "lng": 100.711332
            },
            "estimatedYards": 12,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.104347,
              "lng": 100.711332
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-9",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Twin Pond Turnaround",
    "teeElevationFeet": 20,
    "holeNumber": 9,
    "holeName": "Turn Toward Home",
    "par": 4,
    "yardage": 380,
    "handicap": 11,
    "description": "Returns north toward the clubhouse turn over rolling Ron Garl terrain with water lurking on both flanks.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "A controlled 220-yard tee ball opens up a mid-iron or wedge approach into the sloping 9th green.",
    "elevationChangeYards": 0,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 20,
        "label": "Hole 9 Tee Box"
      },
      {
        "distanceYards": 133,
        "elevationFeet": 18,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 266,
        "elevationFeet": 19,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 380,
        "elevationFeet": 19,
        "label": "Hole 9 Green Pin"
      }
    ],
    "defaultHeading": 350,
    "defaultCenter": {
      "lat": 14.106797,
      "lng": 100.711576
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.105308,
      "lng": 100.711836
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.105308,
          "lng": 100.711836
        },
        "yardageToPin": 380
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.105466,
          "lng": 100.711809
        },
        "yardageToPin": 361
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.105623,
          "lng": 100.711781
        },
        "yardageToPin": 344
      }
    ],
    "pinPosition": {
      "lat": 14.108172,
      "lng": 100.711336
    },
    "fairwayWaypoints": [
      {
        "id": "alp9-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.108028,
          "lng": 100.711361
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp9-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.107943,
          "lng": 100.711376
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp9-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.108034,
          "lng": 100.711521
        },
        "description": "Water hazard bordering Hole 9 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "ipbuAcgueRFDP?HBHHFHDDF?FCHEFIHMHIFGBI@K?OGMQGu@@]BYHAb@BNDF"
      },
      {
        "id": "alp9-water-2",
        "name": "Secondary Pond Hazard",
        "type": "water",
        "position": {
          "lat": 14.105562,
          "lng": 100.711721
        },
        "description": "Water hazard bordering Hole 9 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "k|auA{eueRPO@QKEQDKBS?Q?GEGGGF?HAFCHA@KDGCCCECCGGGIAE@I?CBSDGF?BAF@JAH@DD?FCFIHELAHBJFFFDDDBF?DAHE?I???E?C@E@CHABAHABBB@BFBBH?DAFA@AHE"
      },
      {
        "id": "alp9-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.107993,
          "lng": 100.711244
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 9.",
        "dangerLevel": "medium",
        "polyline": "umbuAudueRA?C?ADADEBCBAB?BD@@CBC@ABCBEBCACAA"
      },
      {
        "id": "alp9-bunker-2",
        "name": "Fairway Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.10659,
          "lng": 100.711466
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 9.",
        "dangerLevel": "medium",
        "polyline": "}~auAigueRCQMCQAGMKCOBMF_@EODENDHAJIGY@SHGJEJOBO?QNMBQGMMYGUFCHEHCBODGNGREJ@NLJLFJDHCJIHCHGHMJGPCLEJGN@L@LDNBPILIPEHDJBFS@]CI^GLCV@HPV@FSB[AF"
      },
      {
        "id": "alp9-bunker-3",
        "name": "Greenside Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.108175,
          "lng": 100.711175
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 9.",
        "dangerLevel": "medium",
        "polyline": "onbuAocueR?ECECAEAEEECE?A@AD?D?BB?DCB@BBBBBBB@DC"
      },
      {
        "id": "alp9-bunker-4",
        "name": "Greenside Bunker #4",
        "type": "bunker",
        "position": {
          "lat": 14.10834,
          "lng": 100.711275
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 9.",
        "dangerLevel": "medium",
        "polyline": "wobuAgdueRCBGAACEAEE?GBAB@BB?BD@B@@@@B"
      },
      {
        "id": "alp9-bunker-5",
        "name": "Greenside Bunker #5",
        "type": "bunker",
        "position": {
          "lat": 14.108279,
          "lng": 100.711487
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 9.",
        "dangerLevel": "medium",
        "polyline": "cobuA_fueREBG?GFCDCFC@EC?EBKFIHGBDFAD@?D"
      }
    ],
    "polylines": [
      {
        "id": "alp9-green-poly",
        "name": "Hole 9 Putting Green",
        "encoded": "cnbuAsdueR?DCBE@E?CACCCAEAECE@AACCAE@C@CBABAD@@@DDB?DAB?D?B@@@@B?F",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 33,
      "widthYards": 21,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 170,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.108028,
      "lng": 100.711361
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "A controlled 220-yard tee ball opens up a mid-iron or wedge approach into the sloping 9th green.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #9",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.108028,
              "lng": 100.711361
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #9 Pin",
            "targetPosition": {
              "lat": 14.108172,
              "lng": 100.711336
            },
            "estimatedYards": 98,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #9: hit to the widest turf zone (335y), then play a controlled approach (18y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.108028,
          "lng": 100.711361
        },
        "layupPresets": [
          {
            "id": "alp9-layup-primary",
            "name": "Optimal Layup Zone (335y)",
            "position": {
              "lat": 14.108028,
              "lng": 100.711361
            },
            "description": "Safest landing zone leaving 18 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "335-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.108028,
              "lng": 100.711361
            },
            "estimatedYards": 335,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "18-Yard Scoring Shot",
            "targetName": "Hole #9 Green",
            "targetPosition": {
              "lat": 14.108172,
              "lng": 100.711336
            },
            "estimatedYards": 18,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.108172,
              "lng": 100.711336
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-10",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Western Lake Flank",
    "teeElevationFeet": 22,
    "holeNumber": 10,
    "holeName": "Back Nine Gate",
    "par": 4,
    "yardage": 433,
    "handicap": 2,
    "description": "Starts the inward nine heading south along the western lake corridor toward a receptive championship green.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Favor the center-left fairway away from the right-hand water hazard for a straightforward second shot.",
    "elevationChangeYards": 0,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 22,
        "label": "Hole 10 Tee Box"
      },
      {
        "distanceYards": 152,
        "elevationFeet": 20,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 303,
        "elevationFeet": 21,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 433,
        "elevationFeet": 21,
        "label": "Hole 10 Green Pin"
      }
    ],
    "defaultHeading": 173,
    "defaultCenter": {
      "lat": 14.106503,
      "lng": 100.710976
    },
    "defaultZoom": 17,
    "teeBox": {
      "lat": 14.108052,
      "lng": 100.710792
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.108052,
          "lng": 100.710792
        },
        "yardageToPin": 433
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.107888,
          "lng": 100.710812
        },
        "yardageToPin": 417
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.107724,
          "lng": 100.710831
        },
        "yardageToPin": 378
      }
    ],
    "pinPosition": {
      "lat": 14.105072,
      "lng": 100.711146
    },
    "fairwayWaypoints": [
      {
        "id": "alp10-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.106256,
          "lng": 100.711005
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp10-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.105311,
          "lng": 100.711118
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp10-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.105665,
          "lng": 100.711309
        },
        "description": "Water hazard bordering Hole 10 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "k|auA{eueRPO@QKEQDKBS?Q?GEGGGF?HAFCHA@KDGCCCECCGGGIAE@I?CBSDGF?BAF@JAH@DD?FCFIHELAHBJFFFDDDBF?DAHE?I???E?C@E@CHABAHABBB@BFBBH?DAFA@AHE"
      },
      {
        "id": "alp10-bunker-1",
        "name": "Fairway Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.105355,
          "lng": 100.711365
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 10.",
        "dangerLevel": "medium",
        "polyline": "{~auAgeueR@FAFCB?BB?JBFFDFF@L?HCFGHKDEHAHCBGDG?MCEIBQ@IDIBKBGEGIQ?KDAH?D??"
      }
    ],
    "polylines": [
      {
        "id": "alp10-green-poly",
        "name": "Hole 10 Putting Green",
        "encoded": "o|auAkcueR?C@E@CDEFCDCFAD?B@@@@D?F?BABCBC@CBEBG?G@CCACCC",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 28,
      "widthYards": 25,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 353,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.106256,
      "lng": 100.711005
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Favor the center-left fairway away from the right-hand water hazard for a straightforward second shot.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #10",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.106256,
              "lng": 100.711005
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #10 Pin",
            "targetPosition": {
              "lat": 14.105072,
              "lng": 100.711146
            },
            "estimatedYards": 110,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #10: hit to the widest turf zone (220y), then play a controlled approach (145y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.106256,
          "lng": 100.711005
        },
        "layupPresets": [
          {
            "id": "alp10-layup-primary",
            "name": "Optimal Layup Zone (220y)",
            "position": {
              "lat": 14.106256,
              "lng": 100.711005
            },
            "description": "Safest landing zone leaving 145 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "220-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.106256,
              "lng": 100.711005
            },
            "estimatedYards": 220,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "145-Yard Scoring Shot",
            "targetName": "Hole #10 Green",
            "targetPosition": {
              "lat": 14.105072,
              "lng": 100.711146
            },
            "estimatedYards": 145,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.105072,
              "lng": 100.711146
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-11",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Valley Approach & Pond",
    "teeElevationFeet": 24,
    "holeNumber": 11,
    "holeName": "Emerald Alley",
    "par": 4,
    "yardage": 412,
    "handicap": 6,
    "description": "Straight 367-yard Par 4 running east across the lower parkland valley toward an elevated, tightly guarded green.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Play a confident driver or 3-wood down the middle ridge to set up a 9-iron or pitching wedge approach.",
    "elevationChangeYards": 0,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 24,
        "label": "Hole 11 Tee Box"
      },
      {
        "distanceYards": 144,
        "elevationFeet": 22,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 289,
        "elevationFeet": 23,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 412,
        "elevationFeet": 23,
        "label": "Hole 11 Green Pin"
      }
    ],
    "defaultHeading": 86,
    "defaultCenter": {
      "lat": 14.105001,
      "lng": 100.713868
    },
    "defaultZoom": 17,
    "teeBox": {
      "lat": 14.104896,
      "lng": 100.712253
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.104896,
          "lng": 100.712253
        },
        "yardageToPin": 412
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.104907,
          "lng": 100.712423
        },
        "yardageToPin": 387
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.104919,
          "lng": 100.712594
        },
        "yardageToPin": 349
      }
    ],
    "pinPosition": {
      "lat": 14.105098,
      "lng": 100.715359
    },
    "fairwayWaypoints": [
      {
        "id": "alp11-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.105017,
          "lng": 100.714115
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp11-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.105082,
          "lng": 100.71511
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp11-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.105074,
          "lng": 100.715187
        },
        "description": "Water hazard bordering Hole 11 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "uvauAq`veRKMIIMGKGKWGOQSMWOIC@C@C?ECEAGDEBC@GB?@AFCFELADEDGFAFCNAFAJCBEFMDIHCJ?NDPBL?HDFBJCP?LDLFJJJHFDJDPFHHDHBH@JFFL@FPNLN@JANELKJCFCNARGRGJCFCFIDCDCH@J?JGJELCN?NBPFNHFLLFN?HDLNBJAFCCc@G[Ma@IKPUHMJMDE?I?ODOFOFILGBE@KBMFGLEFAHGBGBIAIGIIGAK?CBK@E?IEIGGGQGUIQEK?IBIBAHGFGDC@?@?GIACE@CBGDI@I?ICMGIGECKJKLKBK@OCWGECCEMKGI?K@GDKDGNCJ@H?JAH?D?FFFFDBD?D?B?BKDIFIJEJCD@FDFHHDDBFH@L@J?JEDA@JJB?BIBI?Q?IC[EU?G"
      },
      {
        "id": "alp11-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.104973,
          "lng": 100.715261
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 11.",
        "dangerLevel": "medium",
        "polyline": "m{auAk}ueRAB@@BBD?FABABG?CCEIACB?BB@B@@@CBE@ACACC@"
      }
    ],
    "polylines": [
      {
        "id": "alp11-green-poly",
        "name": "Hole 11 Putting Green",
        "encoded": "o|auAu}ueRCEAE?EDCDCF?D?BADCDAD?DB@D?DADE@CBCDABEBGAIACACA",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 34,
      "widthYards": 25,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 266,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.105017,
      "lng": 100.714115
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Play a confident driver or 3-wood down the middle ridge to set up a 9-iron or pitching wedge approach.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #11",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.105017,
              "lng": 100.714115
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #11 Pin",
            "targetPosition": {
              "lat": 14.105098,
              "lng": 100.715359
            },
            "estimatedYards": 112,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #11: hit to the widest turf zone (220y), then play a controlled approach (147y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.105017,
          "lng": 100.714115
        },
        "layupPresets": [
          {
            "id": "alp11-layup-primary",
            "name": "Optimal Layup Zone (220y)",
            "position": {
              "lat": 14.105017,
              "lng": 100.714115
            },
            "description": "Safest landing zone leaving 147 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "220-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.105017,
              "lng": 100.714115
            },
            "estimatedYards": 220,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "147-Yard Scoring Shot",
            "targetName": "Hole #11 Green",
            "targetPosition": {
              "lat": 14.105098,
              "lng": 100.715359
            },
            "estimatedYards": 147,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.105098,
              "lng": 100.715359
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-12",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "163y Elevated Green",
    "teeElevationFeet": 18,
    "holeNumber": 12,
    "holeName": "Island Shelf Par 3",
    "par": 3,
    "yardage": 200,
    "handicap": 14,
    "description": "Scenic 163-yard Par 3 angling southeast toward a contoured green protected by sand and nearby water.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Take enough club to clear the front apron; trust an 8-Iron or 7-Iron straight at the center flagstick.",
    "elevationChangeYards": 2,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 18,
        "label": "Hole 12 Tee Box"
      },
      {
        "distanceYards": 70,
        "elevationFeet": 16,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 140,
        "elevationFeet": 21,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 200,
        "elevationFeet": 25,
        "label": "Hole 12 Green Pin"
      }
    ],
    "defaultHeading": 117,
    "defaultCenter": {
      "lat": 14.105241,
      "lng": 100.716207
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.105556,
      "lng": 100.715567
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.105556,
          "lng": 100.715567
        },
        "yardageToPin": 200
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.105514,
          "lng": 100.715653
        },
        "yardageToPin": 173
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.105471,
          "lng": 100.715739
        },
        "yardageToPin": 157
      }
    ],
    "pinPosition": {
      "lat": 14.10495,
      "lng": 100.716797
    },
    "fairwayWaypoints": [
      {
        "id": "alp12-green-center",
        "name": "Green Center Pad",
        "position": {
          "lat": 14.10495,
          "lng": 100.716797
        },
        "recommendedClub": "8-Iron / 9-Iron",
        "notes": "Target the center of the green away from greenside bunker ridges."
      },
      {
        "id": "alp12-front-bailout",
        "name": "Front Apron Bailout",
        "position": {
          "lat": 14.105023,
          "lng": 100.71665
        },
        "recommendedClub": "8-Iron / Pitching Wedge",
        "notes": "Safe turf entry short of the pin in windy conditions."
      }
    ],
    "hazards": [
      {
        "id": "alp12-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.105459,
          "lng": 100.715754
        },
        "description": "Water hazard bordering Hole 12 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "uvauAq`veRKMIIMGKGKWGOQSMWOIC@C@C?ECEAGDEBC@GB?@AFCFELADEDGFAFCNAFAJCBEFMDIHCJ?NDPBL?HDFBJCP?LDLFJJJHFDJDPFHHDHBH@JFFL@FPNLN@JANELKJCFCNARGRGJCFCFIDCDCH@J?JGJELCN?NBPFNHFLLFN?HDLNBJAFCCc@G[Ma@IKPUHMJMDE?I?ODOFOFILGBE@KBMFGLEFAHGBGBIAIGIIGAK?CBK@E?IEIGGGQGUIQEK?IBIBAHGFGDC@?@?GIACE@CBGDI@I?ICMGIGECKJKLKBK@OCWGECCEMKGI?K@GDKDGNCJ@H?JAH?D?FFFFDBD?D?B?BKDIFIJEJCD@FDFHHDDBFH@L@J?JEDA@JJB?BIBI?Q?IC[EU?G"
      },
      {
        "id": "alp12-bunker-1",
        "name": "Fairway Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.105055,
          "lng": 100.716408
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 12.",
        "dangerLevel": "medium",
        "polyline": "yyauA}dveRBIBMHKDIAKECGBCHCJCDE?KMC?CD?LEFE?ECAGGCA@C@GACDAD@H?HCBMDIBCHCH?H@JGFAF?JCH@NAH?DB?JGDODWHOFKHU@GFEHELCDBFAJCFC"
      }
    ],
    "polylines": [
      {
        "id": "alp12-green-poly",
        "name": "Hole 12 Putting Green",
        "encoded": "k{auAmfveRCCCG@I@GBCD@D?D@D?H?D@BD?DCDCBI?G?EBCBGA",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 31,
      "widthYards": 21,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 297,
      "slopePercent": 2.1,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.105023,
      "lng": 100.71665
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Take enough club to clear the front apron; trust an 8-Iron or 7-Iron straight at the center flagstick.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #12",
            "subtitle": "163-Yard Primary Line",
            "targetName": "Green Center",
            "targetPosition": {
              "lat": 14.10495,
              "lng": 100.716797
            },
            "estimatedYards": 163,
            "recommendedClub": "8-Iron",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #12 Pin",
            "targetPosition": {
              "lat": 14.10495,
              "lng": 100.716797
            },
            "estimatedYards": 4,
            "recommendedClub": "Tour Putter",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #12: hit to the widest turf zone (143y), then play a controlled approach (19y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.105023,
          "lng": 100.71665
        },
        "layupPresets": [
          {
            "id": "alp12-layup-primary",
            "name": "Optimal Layup Zone (143y)",
            "position": {
              "lat": 14.105023,
              "lng": 100.71665
            },
            "description": "Safest landing zone leaving 19 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "143-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.105023,
              "lng": 100.71665
            },
            "estimatedYards": 143,
            "recommendedClub": "8-Iron / 9-Iron",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "19-Yard Scoring Shot",
            "targetName": "Hole #12 Green",
            "targetPosition": {
              "lat": 14.10495,
              "lng": 100.716797
            },
            "estimatedYards": 19,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.10495,
              "lng": 100.716797
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-13",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Short Par 4 Sand Gauntlet",
    "teeElevationFeet": 20,
    "holeNumber": 13,
    "holeName": "Risk & Reward",
    "par": 4,
    "yardage": 367,
    "handicap": 16,
    "description": "A tempting 294-yard short Par 4 framed by eight bunkers and water flanking the right-front landing zone.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Either lay up smoothly with a 4-Hybrid to 95 yards or challenge the green neck with a controlled fade.",
    "elevationChangeYards": -1,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 20,
        "label": "Hole 13 Tee Box"
      },
      {
        "distanceYards": 129,
        "elevationFeet": 18,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 257,
        "elevationFeet": 17,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 367,
        "elevationFeet": 17,
        "label": "Hole 13 Green Pin"
      }
    ],
    "defaultHeading": 83,
    "defaultCenter": {
      "lat": 14.105331,
      "lng": 100.718834
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.105176,
      "lng": 100.717546
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.105176,
          "lng": 100.717546
        },
        "yardageToPin": 367
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.105193,
          "lng": 100.717682
        },
        "yardageToPin": 345
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.105209,
          "lng": 100.717818
        },
        "yardageToPin": 325
      }
    ],
    "pinPosition": {
      "lat": 14.105474,
      "lng": 100.720022
    },
    "fairwayWaypoints": [
      {
        "id": "alp13-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.105379,
          "lng": 100.71923
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp13-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.10545,
          "lng": 100.719824
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp13-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.105205,
          "lng": 100.720175
        },
        "description": "Water hazard bordering Hole 13 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "_}auAg}veR?GBEDEHCJAHADCFED@D@DHBH@JDDFDJ?H?JFHLHFLBHDFDLPBP?RANEFMHQAKEIISIIIMSOGOCIAKGU[MSAQ"
      },
      {
        "id": "alp13-water-2",
        "name": "Secondary Pond Hazard",
        "type": "water",
        "position": {
          "lat": 14.105415,
          "lng": 100.719698
        },
        "description": "Water hazard bordering Hole 13 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "o|auAmpveRH?FADG@K?KCKKKCI@S@O@ICGQSEK?MBU?ECGKKCGAM@K?G?EGKCAI?QDE?OCGIKSIOIGICGBIJGDQBKDMJEBKAOKKAG?GBMLIFMDCJ@H@F?JIPQHEH?N?LBLBHHDtD[rC|C"
      },
      {
        "id": "alp13-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.105406,
          "lng": 100.719843
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 13.",
        "dangerLevel": "medium",
        "polyline": "}}auAyyveRAE@GDAB@@DADC@E?"
      },
      {
        "id": "alp13-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.105526,
          "lng": 100.719807
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 13.",
        "dangerLevel": "medium",
        "polyline": "s~auAsyveREEBEBCFD?FCBEA"
      },
      {
        "id": "alp13-bunker-3",
        "name": "Greenside Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.105596,
          "lng": 100.719971
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 13.",
        "dangerLevel": "medium",
        "polyline": "c_buAszveRAG@ED?DB@DEDGA"
      },
      {
        "id": "alp13-bunker-4",
        "name": "Fairway Bunker #4",
        "type": "bunker",
        "position": {
          "lat": 14.105201,
          "lng": 100.719124
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 13.",
        "dangerLevel": "medium",
        "polyline": "q|auAiuveRCE?EBCB@BD?BCBC?"
      },
      {
        "id": "alp13-bunker-5",
        "name": "Fairway Bunker #5",
        "type": "bunker",
        "position": {
          "lat": 14.105219,
          "lng": 100.719487
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 13.",
        "dangerLevel": "medium",
        "polyline": "m|auAuwveRCBEACC?EDCBBBB?B"
      },
      {
        "id": "alp13-bunker-6",
        "name": "Fairway Bunker #6",
        "type": "bunker",
        "position": {
          "lat": 14.105149,
          "lng": 100.719204
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 13.",
        "dangerLevel": "medium",
        "polyline": "k|auA_vveR@EDCB@@DCDCBCCAC"
      }
    ],
    "polylines": [
      {
        "id": "alp13-green-poly",
        "name": "Hole 13 Putting Green",
        "encoded": "q}auAa{veR@BABADC@C@EAEACAAECIEEEC?E@E@CD?DBBFBBD@D@BBBD",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 29,
      "widthYards": 28,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 263,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.105379,
      "lng": 100.71923
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Either lay up smoothly with a 4-Hybrid to 95 yards or challenge the green neck with a controlled fade.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #13",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.105379,
              "lng": 100.71923
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #13 Pin",
            "targetPosition": {
              "lat": 14.105474,
              "lng": 100.720022
            },
            "estimatedYards": 39,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #13: hit to the widest turf zone (200y), then play a controlled approach (94y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.105379,
          "lng": 100.71923
        },
        "layupPresets": [
          {
            "id": "alp13-layup-primary",
            "name": "Optimal Layup Zone (200y)",
            "position": {
              "lat": 14.105379,
              "lng": 100.71923
            },
            "description": "Safest landing zone leaving 94 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "200-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.105379,
              "lng": 100.71923
            },
            "estimatedYards": 200,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "94-Yard Scoring Shot",
            "targetName": "Hole #13 Green",
            "targetPosition": {
              "lat": 14.105474,
              "lng": 100.720022
            },
            "estimatedYards": 94,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.105474,
              "lng": 100.720022
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-14",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Dogleg Left Par 5",
    "teeElevationFeet": 22,
    "holeNumber": 14,
    "holeName": "Siam Amphitheater",
    "par": 5,
    "yardage": 546,
    "handicap": 8,
    "description": "Sweeping 448-yard Par 5 bending northwest through sculpted mounds toward a dramatic bunker-ringed green.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Drive over the corner mounding, advance down the wide corridor, and spin a wedge onto the upper shelf.",
    "elevationChangeYards": -1,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 22,
        "label": "Hole 14 Tee Box"
      },
      {
        "distanceYards": 191,
        "elevationFeet": 20,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 383,
        "elevationFeet": 19,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 546,
        "elevationFeet": 19,
        "label": "Hole 14 Green Pin"
      }
    ],
    "defaultHeading": 308,
    "defaultCenter": {
      "lat": 14.107486,
      "lng": 100.718483
    },
    "defaultZoom": 17,
    "teeBox": {
      "lat": 14.106308,
      "lng": 100.720043
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.106308,
          "lng": 100.720043
        },
        "yardageToPin": 546
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.106433,
          "lng": 100.719878
        },
        "yardageToPin": 493
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.106558,
          "lng": 100.719713
        },
        "yardageToPin": 469
      }
    ],
    "pinPosition": {
      "lat": 14.108574,
      "lng": 100.717044
    },
    "fairwayWaypoints": [
      {
        "id": "alp14-drive-zone",
        "name": "Fairway Drive Corridor",
        "position": {
          "lat": 14.107253,
          "lng": 100.718792
        },
        "recommendedClub": "Driver (10.5°)",
        "notes": "Primary tee shot corridor keeping bunkers and lakes out of play."
      },
      {
        "id": "alp14-wedge-zone",
        "name": "100-Yard Wedge Staging",
        "position": {
          "lat": 14.108052,
          "lng": 100.717736
        },
        "recommendedClub": "5-Iron / 4-Hybrid",
        "notes": "Ideal layup zone leaving a full Gap Wedge into the pin."
      }
    ],
    "hazards": [
      {
        "id": "alp14-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.106815,
          "lng": 100.719363
        },
        "description": "Water hazard bordering Hole 14 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "o|auAmpveRH?FADG@K?KCKKKCI@S@O@ICGQSEK?MBU?ECGKKCGAM@K?G?EGKCAI?QDE?OCGIKSIOIGICGBIJGDQBKDMJEBKAOKKAG?GBMLIFMDCJ@H@F?JIPQHEH?N?LBLBHHDtD[rC|C"
      },
      {
        "id": "alp14-bunker-1",
        "name": "Fairway Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.107566,
          "lng": 100.718387
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 14.",
        "dangerLevel": "medium",
        "polyline": "{kbuAopveRDABEFGBIBEHGDBABCPOLKHGA?G"
      },
      {
        "id": "alp14-bunker-2",
        "name": "Fairway Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.107311,
          "lng": 100.718701
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 14.",
        "dangerLevel": "medium",
        "polyline": "_jbuAmrveREC@GFCBEDIF?BF?FG@E?ADCFE?"
      },
      {
        "id": "alp14-bunker-3",
        "name": "Fairway Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.107963,
          "lng": 100.717879
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 14.",
        "dangerLevel": "medium",
        "polyline": "}mbuAumveR?OBGFADF?HAJGHGDEA?EDK"
      },
      {
        "id": "alp14-bunker-4",
        "name": "Fairway Bunker #4",
        "type": "bunker",
        "position": {
          "lat": 14.106988,
          "lng": 100.719056
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 14.",
        "dangerLevel": "medium",
        "polyline": "}gbuAauveRAIAE@KFODABB?F?X@JDFFFGDE?ACI?CBICAEDGBG"
      },
      {
        "id": "alp14-bunker-5",
        "name": "Fairway Bunker #5",
        "type": "bunker",
        "position": {
          "lat": 14.108029,
          "lng": 100.717661
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 14.",
        "dangerLevel": "medium",
        "polyline": "unbuAelveRBEFOD?H@@F@DEHG@G?IE"
      },
      {
        "id": "alp14-bunker-6",
        "name": "Fairway Bunker #6",
        "type": "bunker",
        "position": {
          "lat": 14.107825,
          "lng": 100.718142
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 14.",
        "dangerLevel": "medium",
        "polyline": "olbuAkoveRIDIDEFE?AGBGFEF?BC@KFEDB@JGF"
      }
    ],
    "polylines": [
      {
        "id": "alp14-green-poly",
        "name": "Hole 14 Putting Green",
        "encoded": "}pbuA_hveRGBIAKAGICGAG@EDE@AB?B@B?DBBBBBD@@DBBAD?BAB",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 28,
      "widthYards": 25,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 128,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.107253,
      "lng": 100.718792
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Eagle Reach)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Eagle (-2)",
        "shotsCount": 2,
        "caddieAdvice": "Drive over the corner mounding, advance down the wide corridor, and spin a wedge onto the upper shelf.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #14",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.107253,
              "lng": 100.718792
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #14 Pin",
            "targetPosition": {
              "lat": 14.108574,
              "lng": 100.717044
            },
            "estimatedYards": 193,
            "recommendedClub": "3-Wood / Hybrid",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #14: hit to the widest turf zone (187y), then play a controlled approach (261y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.107253,
          "lng": 100.718792
        },
        "layupPresets": [
          {
            "id": "alp14-layup-primary",
            "name": "Optimal Layup Zone (187y)",
            "position": {
              "lat": 14.107253,
              "lng": 100.718792
            },
            "description": "Safest landing zone leaving 261 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "187-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.107253,
              "lng": 100.718792
            },
            "estimatedYards": 187,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "261-Yard Scoring Shot",
            "targetName": "Hole #14 Green",
            "targetPosition": {
              "lat": 14.108574,
              "lng": 100.717044
            },
            "estimatedYards": 261,
            "recommendedClub": "Fairway Wood / Hybrid",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.108574,
              "lng": 100.717044
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-15",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Twin Guarding Bunkers",
    "teeElevationFeet": 24,
    "holeNumber": 15,
    "holeName": "Timber Pond Par 3",
    "par": 3,
    "yardage": 202,
    "handicap": 12,
    "description": "Precision 168-yard Par 3 playing southwest over undulating parkland turf with bunkers guarding front and side.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Aim for the heart of the putting surface and let the subtle back-to-front slope feed toward the cup.",
    "elevationChangeYards": -1,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 24,
        "label": "Hole 15 Tee Box"
      },
      {
        "distanceYards": 71,
        "elevationFeet": 22,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 142,
        "elevationFeet": 21,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 202,
        "elevationFeet": 21,
        "label": "Hole 15 Green Pin"
      }
    ],
    "defaultHeading": 241,
    "defaultCenter": {
      "lat": 14.108726,
      "lng": 100.716345
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.109074,
      "lng": 100.716994
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.109074,
          "lng": 100.716994
        },
        "yardageToPin": 202
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.109027,
          "lng": 100.716906
        },
        "yardageToPin": 179
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.10898,
          "lng": 100.716819
        },
        "yardageToPin": 160
      }
    ],
    "pinPosition": {
      "lat": 14.108405,
      "lng": 100.715747
    },
    "fairwayWaypoints": [
      {
        "id": "alp15-green-center",
        "name": "Green Center Pad",
        "position": {
          "lat": 14.108405,
          "lng": 100.715747
        },
        "recommendedClub": "7-Iron / 6-Iron",
        "notes": "Target the center of the green away from greenside bunker ridges."
      },
      {
        "id": "alp15-front-bailout",
        "name": "Front Apron Bailout",
        "position": {
          "lat": 14.108485,
          "lng": 100.715897
        },
        "recommendedClub": "8-Iron / Pitching Wedge",
        "notes": "Safe turf entry short of the pin in windy conditions."
      }
    ],
    "hazards": [
      {
        "id": "alp15-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.108683,
          "lng": 100.716284
        },
        "description": "Water hazard bordering Hole 15 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "wtbuAggveRFFFFBFFDJDH@H@DDDF?JBFBBB@DB@F@DCDCBEBGBAD?DAFEFMDGFMXCJKDICK?IAEECM@IBIBO@SAUGWGQOQMKMMU[QGO?QFSPIFIBGAGEEOACCI?CAG?CCIAACCAACCKEK@IBKLOLED]k@RO`@WNEb@JHNXP^Hb@BZITBTRJFHBJDDBHJFH"
      },
      {
        "id": "alp15-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.10853,
          "lng": 100.715903
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 15.",
        "dangerLevel": "medium",
        "polyline": "oqbuAkaveRE?AEBCB?@?@CBCB@?F@BD@@DABC@CCA?ABCBC?CC@E@C??"
      },
      {
        "id": "alp15-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.10822,
          "lng": 100.715763
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 15.",
        "dangerLevel": "medium",
        "polyline": "sobuAc`veRAGAK?GBCFCDBBDADAD@B@D?DADIACCAA"
      }
    ],
    "polylines": [
      {
        "id": "alp15-green-poly",
        "name": "Hole 15 Putting Green",
        "encoded": "gqbuA{`veRBCD?F?B?F@D?@BDD@B?DAFABEDE?E?EAECEECEAEAE?A@C",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 30,
      "widthYards": 24,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 61,
      "slopePercent": 2.1,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.108485,
      "lng": 100.715897
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Aim for the heart of the putting surface and let the subtle back-to-front slope feed toward the cup.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #15",
            "subtitle": "168-Yard Primary Line",
            "targetName": "Green Center",
            "targetPosition": {
              "lat": 14.108405,
              "lng": 100.715747
            },
            "estimatedYards": 168,
            "recommendedClub": "6-Iron / 7-Iron",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #15 Pin",
            "targetPosition": {
              "lat": 14.108405,
              "lng": 100.715747
            },
            "estimatedYards": 4,
            "recommendedClub": "Tour Putter",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #15: hit to the widest turf zone (148y), then play a controlled approach (20y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.108485,
          "lng": 100.715897
        },
        "layupPresets": [
          {
            "id": "alp15-layup-primary",
            "name": "Optimal Layup Zone (148y)",
            "position": {
              "lat": 14.108485,
              "lng": 100.715897
            },
            "description": "Safest landing zone leaving 20 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "148-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.108485,
              "lng": 100.715897
            },
            "estimatedYards": 148,
            "recommendedClub": "8-Iron / 9-Iron",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "20-Yard Scoring Shot",
            "targetName": "Hole #15 Green",
            "targetPosition": {
              "lat": 14.108405,
              "lng": 100.715747
            },
            "estimatedYards": 20,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.108405,
              "lng": 100.715747
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-16",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Tiered Green & Pond",
    "teeElevationFeet": 18,
    "holeNumber": 16,
    "holeName": "Clubhouse Approach",
    "par": 4,
    "yardage": 355,
    "handicap": 18,
    "description": "Short tactical Par 4 climbing northeast toward a steep, multi-tiered green framed by water and hillside turf.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Position a hybrid at 180 yards to leave a crisp full sand wedge below the fast putting slope.",
    "elevationChangeYards": 2,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 18,
        "label": "Hole 16 Tee Box"
      },
      {
        "distanceYards": 124,
        "elevationFeet": 16,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 249,
        "elevationFeet": 19,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 355,
        "elevationFeet": 23,
        "label": "Hole 16 Green Pin"
      }
    ],
    "defaultHeading": 44,
    "defaultCenter": {
      "lat": 14.109675,
      "lng": 100.716193
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.108891,
      "lng": 100.715418
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.108891,
          "lng": 100.715418
        },
        "yardageToPin": 355
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.108974,
          "lng": 100.7155
        },
        "yardageToPin": 311
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.109057,
          "lng": 100.715582
        },
        "yardageToPin": 272
      }
    ],
    "pinPosition": {
      "lat": 14.110399,
      "lng": 100.716908
    },
    "fairwayWaypoints": [
      {
        "id": "alp16-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.109916,
          "lng": 100.716431
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp16-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.110278,
          "lng": 100.716789
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp16-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.109223,
          "lng": 100.715891
        },
        "description": "Water hazard bordering Hole 16 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "wtbuAggveRFFFFBFFDJDH@H@DDDF?JBFBBB@DB@F@DCDCBEBGBAD?DAFEFMDGFMXCJKDICK?IAEECM@IBIBO@SAUGWGQOQMKMMU[QGO?QFSPIFIBGAGEEOACCI?CAG?CCIAACCAACCKEK@IBKLOLED]k@RO`@WNEb@JHNXP^Hb@BZITBTRJFHBJDDBHJFH"
      },
      {
        "id": "alp16-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.110281,
          "lng": 100.717014
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 16.",
        "dangerLevel": "medium",
        "polyline": "o|buAkhveRECEC?GDABB@D@@BA??CE@EDA@@DDBL@JBH?FA@GACCAC?CECCE?CAC"
      }
    ],
    "polylines": [
      {
        "id": "alp16-green-poly",
        "name": "Hole 16 Putting Green",
        "encoded": "c|buAcgveRCBE?G?GCECEAGCEGAE@C@CDCFAD?F@DBDFDHBD?F",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 33,
      "widthYards": 25,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 224,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.109916,
      "lng": 100.716431
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Position a hybrid at 180 yards to leave a crisp full sand wedge below the fast putting slope.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #16",
            "subtitle": "254-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.109916,
              "lng": 100.716431
            },
            "estimatedYards": 254,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #16 Pin",
            "targetPosition": {
              "lat": 14.110399,
              "lng": 100.716908
            },
            "estimatedYards": 3,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #16: hit to the widest turf zone (173y), then play a controlled approach (81y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.109916,
          "lng": 100.716431
        },
        "layupPresets": [
          {
            "id": "alp16-layup-primary",
            "name": "Optimal Layup Zone (173y)",
            "position": {
              "lat": 14.109916,
              "lng": 100.716431
            },
            "description": "Safest landing zone leaving 81 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "173-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.109916,
              "lng": 100.716431
            },
            "estimatedYards": 173,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "81-Yard Scoring Shot",
            "targetName": "Hole #16 Green",
            "targetPosition": {
              "lat": 14.110399,
              "lng": 100.716908
            },
            "estimatedYards": 81,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.110399,
              "lng": 100.716908
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-17",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "551y Monster Par 5",
    "teeElevationFeet": 20,
    "holeNumber": 17,
    "holeName": "Championship Long",
    "par": 5,
    "yardage": 577,
    "handicap": 4,
    "description": "Alpine's longest hole—a 551-yard Par 5 marching straight west between six bunkers and winding lakes.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Two solid woods down the centerline leave a short scoring wedge into one of Thailand's finest greens.",
    "elevationChangeYards": 2,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 20,
        "label": "Hole 17 Tee Box"
      },
      {
        "distanceYards": 202,
        "elevationFeet": 18,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 404,
        "elevationFeet": 21,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 577,
        "elevationFeet": 25,
        "label": "Hole 17 Green Pin"
      }
    ],
    "defaultHeading": 272,
    "defaultCenter": {
      "lat": 14.111813,
      "lng": 100.714338
    },
    "defaultZoom": 17,
    "teeBox": {
      "lat": 14.111734,
      "lng": 100.716764
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.111734,
          "lng": 100.716764
        },
        "yardageToPin": 577
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.111743,
          "lng": 100.716508
        },
        "yardageToPin": 555
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.111751,
          "lng": 100.716251
        },
        "yardageToPin": 521
      }
    ],
    "pinPosition": {
      "lat": 14.111887,
      "lng": 100.712098
    },
    "fairwayWaypoints": [
      {
        "id": "alp17-drive-zone",
        "name": "Fairway Drive Corridor",
        "position": {
          "lat": 14.111805,
          "lng": 100.714605
        },
        "recommendedClub": "Driver (10.5°)",
        "notes": "Primary tee shot corridor keeping bunkers and lakes out of play."
      },
      {
        "id": "alp17-wedge-zone",
        "name": "100-Yard Wedge Staging",
        "position": {
          "lat": 14.111858,
          "lng": 100.712987
        },
        "recommendedClub": "5-Iron / 4-Hybrid",
        "notes": "Ideal layup zone leaving a full Gap Wedge into the pin."
      }
    ],
    "hazards": [
      {
        "id": "alp17-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.111815,
          "lng": 100.714183
        },
        "description": "Water hazard bordering Hole 17 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "{fcuAkuueROUKQECIC]AC?IK?GBKFOBK?IEO?GDGFKDAFEFQCMCM?IBUCIEMECGWCIIEEEAG?SBQAGGIGMCG?IBKBK@EAGCMCKCG?E?UAKAOBKBGHIFKJAFCHCHMJKJGHCBOAe@E[EMEKMIICY?MCKKKICCBQAOCICKAEBGDK?C?IEEEGIIAG?M@MBK?G?GCC?GBGBEDIHOFM@?F?HIHKFGLKBGFGDAHABAN?HADGAI?EDEFABC?GDOCCECBE@IBG@@FAFADGLALBHP@PU\\[b@O^U`@Sh@Eh@E~@@fAFf@JLLbAFdAHjAL^JZDR?RDXEROVYNMRC@CV@JDRDN?PCXGTKTCJAL@V@H@HBHBHFJDBHJFFDFDFBF@F?BCDCDEFGBE@EACC"
      },
      {
        "id": "alp17-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.111841,
          "lng": 100.712238
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 17.",
        "dangerLevel": "medium",
        "polyline": "efcuAujueREBAB@B@@B@@A@@DBDA@C?CCCAC@C?CCCCBCBA@"
      },
      {
        "id": "alp17-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.111703,
          "lng": 100.712149
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 17.",
        "dangerLevel": "medium",
        "polyline": "mecuAyiueR?K?CBCD?DBAD?BBB@DABABG?ECAG"
      },
      {
        "id": "alp17-bunker-3",
        "name": "Greenside Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.11171,
          "lng": 100.711997
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 17.",
        "dangerLevel": "medium",
        "polyline": "_ecuAiiueRG?EB?F@DBBF?BACS"
      },
      {
        "id": "alp17-bunker-4",
        "name": "Fairway Bunker #4",
        "type": "bunker",
        "position": {
          "lat": 14.111625,
          "lng": 100.712883
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 17.",
        "dangerLevel": "medium",
        "polyline": "ydcuA_oueRBCB@BD@FDB?DABE?E?EDC?CE?EDCBAAE?G"
      },
      {
        "id": "alp17-bunker-5",
        "name": "Greenside Bunker #5",
        "type": "bunker",
        "position": {
          "lat": 14.111741,
          "lng": 100.711858
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 17.",
        "dangerLevel": "medium",
        "polyline": "iecuAqhueRJD@F?DGFIBGAEIACDCD@D@B?CCCEDE??"
      },
      {
        "id": "alp17-bunker-6",
        "name": "Greenside Bunker #6",
        "type": "bunker",
        "position": {
          "lat": 14.111614,
          "lng": 100.711987
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 17.",
        "dangerLevel": "medium",
        "polyline": "qdcuAmiueREBCFDB@@ABAFBBDA@EBIGIAE"
      }
    ],
    "polylines": [
      {
        "id": "alp17-green-poly",
        "name": "Hole 17 Putting Green",
        "encoded": "uecuA{hueRE@ICIGEEGGCE?GBGBAD@BBBDB@D@D@BBBH?FAF",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 29,
      "widthYards": 27,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 92,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.111805,
      "lng": 100.714605
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Eagle Reach)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Eagle (-2)",
        "shotsCount": 2,
        "caddieAdvice": "Two solid woods down the centerline leave a short scoring wedge into one of Thailand's finest greens.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #17",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.111805,
              "lng": 100.714605
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #17 Pin",
            "targetPosition": {
              "lat": 14.111887,
              "lng": 100.712098
            },
            "estimatedYards": 296,
            "recommendedClub": "3-Wood / Hybrid",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #17: hit to the widest turf zone (255y), then play a controlled approach (296y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.111805,
          "lng": 100.714605
        },
        "layupPresets": [
          {
            "id": "alp17-layup-primary",
            "name": "Optimal Layup Zone (255y)",
            "position": {
              "lat": 14.111805,
              "lng": 100.714605
            },
            "description": "Safest landing zone leaving 296 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "255-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.111805,
              "lng": 100.714605
            },
            "estimatedYards": 255,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "296-Yard Scoring Shot",
            "targetName": "Hole #17 Green",
            "targetPosition": {
              "lat": 14.111887,
              "lng": 100.712098
            },
            "estimatedYards": 296,
            "recommendedClub": "Fairway Wood / Hybrid",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.111887,
              "lng": 100.712098
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  },
  {
    "id": "alpine-hole-18",
    "courseName": "Alpine Golf Club",
    "location": "Pathum Thani, Thailand",
    "surroundingFeature": "Clubhouse Pond & 4 Bunkers",
    "teeElevationFeet": 22,
    "holeNumber": 18,
    "holeName": "Champion's Challenge",
    "par": 4,
    "yardage": 402,
    "handicap": 10,
    "description": "The iconic closing Par 4 where Tiger Woods won the 2000 Johnnie Walker Classic—heading south over the guarding pond to the clubhouse.",
    "history": "Designed by Ron M. Garl in Pathum Thani, Alpine Golf Club is consistently ranked among Asia's top championship parkland layouts and famously hosted Tiger Woods' 2000 Johnnie Walker Classic victory.",
    "caddieNotes": "Hit a 215-yard 3-wood short of the approach pond, leaving a crisp pitching wedge onto the two-tier clubhouse green.",
    "elevationChangeYards": -2,
    "elevationProfile": [
      {
        "distanceYards": 0,
        "elevationFeet": 22,
        "label": "Hole 18 Tee Box"
      },
      {
        "distanceYards": 140,
        "elevationFeet": 20,
        "label": "Fairway Transition"
      },
      {
        "distanceYards": 282,
        "elevationFeet": 19,
        "label": "Approach Corridor"
      },
      {
        "distanceYards": 402,
        "elevationFeet": 17,
        "label": "Hole 18 Green Pin"
      }
    ],
    "defaultHeading": 183,
    "defaultCenter": {
      "lat": 14.110795,
      "lng": 100.711328
    },
    "defaultZoom": 18,
    "teeBox": {
      "lat": 14.112265,
      "lng": 100.711413
    },
    "teeOptions": [
      {
        "name": "Black (Championship)",
        "color": "#111827",
        "position": {
          "lat": 14.112265,
          "lng": 100.711413
        },
        "yardageToPin": 402
      },
      {
        "name": "Blue (Regular)",
        "color": "#2563EB",
        "position": {
          "lat": 14.11211,
          "lng": 100.711404
        },
        "yardageToPin": 365
      },
      {
        "name": "White (Member)",
        "color": "#64748B",
        "position": {
          "lat": 14.111954,
          "lng": 100.711395
        },
        "yardageToPin": 329
      }
    ],
    "pinPosition": {
      "lat": 14.109438,
      "lng": 100.71125
    },
    "fairwayWaypoints": [
      {
        "id": "alp18-fairway-layup",
        "name": "Fairway Drive Zone",
        "position": {
          "lat": 14.110457,
          "lng": 100.711309
        },
        "recommendedClub": "3-Wood / 4-Hybrid",
        "notes": "Optimal tee landing plateau opening a clean wedge into the green."
      },
      {
        "id": "alp18-front-apron",
        "name": "Front Green Apron",
        "position": {
          "lat": 14.109664,
          "lng": 100.711263
        },
        "recommendedClub": "Pitching Wedge (46°)",
        "notes": "Safe approach entrance avoiding flanking bunkers."
      }
    ],
    "hazards": [
      {
        "id": "alp18-water-1",
        "name": "Course Lake Hazard",
        "type": "water",
        "position": {
          "lat": 14.110358,
          "lng": 100.711297
        },
        "description": "Water hazard bordering Hole 18 at Alpine Golf Club.",
        "dangerLevel": "high",
        "polyline": "s`cuAccueRCJ@HFHFFPDDFTNJAL?H@HDJFN?HCL@R@H?PELG@CHQHGNEP@HDFEFAFA?DB?FBDCBE@GCIK@IBICKEGIEMCIKKSIKGGKCI@MEOAOB[BQIIQKQBSJARDFFJDV?JIRMNIJG@EFG@IAI@KHOFQFIDM@ICIF"
      },
      {
        "id": "alp18-bunker-1",
        "name": "Greenside Bunker #1",
        "type": "bunker",
        "position": {
          "lat": 14.109434,
          "lng": 100.711416
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 18.",
        "dangerLevel": "medium",
        "polyline": "mwbuAceueR?EAC@CB?D?HABABC@AB@BBAFEFCDE??EAEE@AB?B?@E@CA?C"
      },
      {
        "id": "alp18-bunker-2",
        "name": "Greenside Bunker #2",
        "type": "bunker",
        "position": {
          "lat": 14.109469,
          "lng": 100.711081
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 18.",
        "dangerLevel": "medium",
        "polyline": "wwbuAocueR@CBAF@@DBDB?H?B@?FABEBEGCEGACCACEA"
      },
      {
        "id": "alp18-bunker-3",
        "name": "Greenside Bunker #3",
        "type": "bunker",
        "position": {
          "lat": 14.10926,
          "lng": 100.711242
        },
        "description": "Sculpted Ron Garl sand trap guarding Hole 18.",
        "dangerLevel": "medium",
        "polyline": "_vbuAcdueR@G@ED??FCFE@?C"
      }
    ],
    "polylines": [
      {
        "id": "alp18-green-poly",
        "name": "Hole 18 Putting Green",
        "encoded": "wwbuAmdueR@C@ABCDAF@D?D?DBBB@D?F?DCBE@G?CECCE?E?ECAE?C",
        "strokeColor": "#8FB062",
        "fillColor": "#4ADE80"
      }
    ],
    "greenDimensions": {
      "depthYards": 29,
      "widthYards": 21,
      "slope": "Fast undulating Bermuda green with subtle multi-tier contour."
    },
    "greenContour": {
      "fallLineHeading": 3,
      "slopePercent": 2.4,
      "fallLineDirection": "Back to Front (toward Fairway Approach)",
      "stimpRating": 11.8,
      "highSide": "Back Upper Shelf",
      "lowSide": "Front Apron",
      "ridgeDescription": "Signature Alpine green contour rewards approaches kept below the pin for an uphill birdie putt.",
      "tiers": [
        "Back Upper Shelf (+8″)",
        "Center Cup Bowl (Level 0″)",
        "Front Apron (-6″)"
      ]
    },
    "keyWindDirection": "Warm Pathum Thani breeze from South-Southwest",
    "defaultLayupPosition": {
      "lat": 14.110457,
      "lng": 100.711309
    },
    "strategies": {
      "twoShot": {
        "type": "2-shot",
        "name": "2-Shot Run (Aggressive Birdie)",
        "subtitle": "Direct Attack Line + Putt",
        "targetScore": "Birdie (-1)",
        "shotsCount": 2,
        "caddieAdvice": "Hit a 215-yard 3-wood short of the approach pond, leaving a crisp pitching wedge onto the two-tier clubhouse green.",
        "idealConditions": "Calm morning air or following tailwind.",
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Tee Shot on Hole #18",
            "subtitle": "255-Yard Primary Line",
            "targetName": "Forward Fairway / Green",
            "targetPosition": {
              "lat": 14.110457,
              "lng": 100.711309
            },
            "estimatedYards": 255,
            "recommendedClub": "Driver (10.5°)",
            "technique": "Committed full swing on target line",
            "risk": "Moderate-to-High: Watch nearby bunkers and lake margins.",
            "notes": "Favor the center of the corridor away from sand traps."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Approach / Birdie Putt",
            "subtitle": "Finish on Fast Alpine Greens",
            "targetName": "Hole #18 Pin",
            "targetPosition": {
              "lat": 14.109438,
              "lng": 100.71125
            },
            "estimatedYards": 89,
            "recommendedClub": "Pitching Wedge",
            "technique": "Smooth tempo matching Stimp 11.8 speed",
            "risk": "Low-to-Moderate.",
            "notes": "Keep putts below the hole where possible."
          }
        ]
      },
      "threeShot": {
        "type": "3-shot",
        "name": "3-Shot Run (Tactical Par Blueprint)",
        "subtitle": "Smart Placement + Controlled Approach + Putt",
        "targetScore": "Par / Birdie",
        "shotsCount": 3,
        "caddieAdvice": "Smart tournament course management on Alpine #18: hit to the widest turf zone (220y), then play a controlled approach (124y) toward the heart of the green.",
        "idealConditions": "Afternoon gusts or tournament pins.",
        "recommendedLayup": {
          "lat": 14.110457,
          "lng": 100.711309
        },
        "layupPresets": [
          {
            "id": "alp18-layup-primary",
            "name": "Optimal Layup Zone (220y)",
            "position": {
              "lat": 14.110457,
              "lng": 100.711309
            },
            "description": "Safest landing zone leaving 124 yards to the green."
          }
        ],
        "shots": [
          {
            "shotNumber": 1,
            "title": "Shot 1: Positional Placement",
            "subtitle": "220-Yard Safe Zone",
            "targetName": "Primary Layup Zone",
            "targetPosition": {
              "lat": 14.110457,
              "lng": 100.711309
            },
            "estimatedYards": 220,
            "recommendedClub": "3-Wood / 4-Hybrid",
            "technique": "Smooth 85% swing avoiding water and bunkers",
            "risk": "Low: Wide margin away from hazards.",
            "notes": "Prioritize fairway or front apron lie."
          },
          {
            "shotNumber": 2,
            "title": "Shot 2: Controlled Approach to Pin",
            "subtitle": "124-Yard Scoring Shot",
            "targetName": "Hole #18 Green",
            "targetPosition": {
              "lat": 14.109438,
              "lng": 100.71125
            },
            "estimatedYards": 124,
            "recommendedClub": "Wedge / Short Iron",
            "technique": "Crisp high trajectory holding the green",
            "risk": "Low-to-Moderate.",
            "notes": "Aim for the center bowl of the putting surface."
          },
          {
            "shotNumber": 3,
            "title": "Shot 3: Putt for Score",
            "subtitle": "Alpine Bermuda Greens",
            "targetName": "Hole Flag Cup",
            "targetPosition": {
              "lat": 14.109438,
              "lng": 100.71125
            },
            "estimatedYards": 3,
            "recommendedClub": "Tour Putter",
            "technique": "True pendulum roll",
            "risk": "Low.",
            "notes": "Read the subtle grain toward the surrounding lake."
          }
        ]
      }
    }
  }
];
