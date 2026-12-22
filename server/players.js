// Combined player database (100% with verified real Sportmonks portraits):
// - Live ICC Men's ranked stars from https://iccrankings.in/ (Test, ODI & T20I)
// - Curated all-time Legends & fan favorites with calibrated ratings
// - Real player cutout photos & country flags matched from players_data_with_all_info.csv (Sportmonks CDN)
// Note: iccRatings, baseRating, formatModifiers, and source are stripped server-side during DRAFTING & TACTICAL.

export const PLAYERS = [
  {
    "id": "harry-brook",
    "name": "Harry Brook",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": -2,
      "ODI": -68,
      "Test": 70
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/3734.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 6,
          "points": 783
        },
        "ODI": {
          "rank": null,
          "points": 634
        },
        "Test": {
          "rank": 1,
          "points": 861
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "joe-root",
    "name": "Joe Root",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 884,
    "formatModifiers": {
      "T20": -89,
      "ODI": -47,
      "Test": 46
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/10/138.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 11,
          "points": 645
        },
        "Test": {
          "rank": 2,
          "points": 816
        }
      },
      "bowling": {},
      "allrounder": {
        "Test": {
          "rank": 13,
          "points": 200
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "temba-bavuma",
    "name": "Temba Bavuma",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 829,
    "formatModifiers": {
      "T20": -47,
      "ODI": -88,
      "Test": 88
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/651.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 42,
          "points": 534
        },
        "Test": {
          "rank": 3,
          "points": 799
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "steve-smith",
    "name": "Steve Smith",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 898,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/0/768.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 4,
          "points": 775
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "travis-head",
    "name": "Travis Head",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 827,
    "formatModifiers": {
      "T20": -27,
      "ODI": -37,
      "Test": 64
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/26/26.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 16,
          "points": 646
        },
        "ODI": {
          "rank": 21,
          "points": 591
        },
        "Test": {
          "rank": 5,
          "points": 766
        }
      },
      "bowling": {},
      "allrounder": {
        "Test": {
          "rank": 47,
          "points": 88
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "rishabh-pant",
    "name": "Rishabh Pant",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 867,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/21/53.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 6,
          "points": 735
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "shubman-gill",
    "name": "Shubman Gill",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 909,
    "formatModifiers": {
      "T20": -79,
      "ODI": 56,
      "Test": -57
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/2/3362.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 1,
          "points": 794
        },
        "Test": {
          "rank": 7,
          "points": 716
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "rahmat-shah",
    "name": "Rahmat Shah",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 809,
    "formatModifiers": {
      "T20": -95,
      "ODI": -40,
      "Test": 40
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/296.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 32,
          "points": 566
        },
        "Test": {
          "rank": 8,
          "points": 712
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "rachin-ravindra",
    "name": "Rachin Ravindra",
    "country": "NZ",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 784,
    "formatModifiers": {
      "T20": -32,
      "ODI": -33,
      "Test": 64
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/26/5594.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 37,
          "points": 545
        },
        "Test": {
          "rank": 9,
          "points": 711
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 35,
          "points": 117
        },
        "ODI": {
          "rank": null,
          "points": 131
        },
        "Test": {
          "rank": null,
          "points": 123
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "daryl-mitchell",
    "name": "Daryl Mitchell",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 900,
    "formatModifiers": {
      "T20": -84,
      "ODI": 51,
      "Test": -52
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/5678.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": null,
          "points": 778
        },
        "Test": {
          "rank": 10,
          "points": 710
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "glenn-phillips",
    "name": "Glenn Phillips",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 791,
    "formatModifiers": {
      "T20": -7,
      "ODI": -47,
      "Test": 53
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/216.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 22,
          "points": 623
        },
        "ODI": {
          "rank": 40,
          "points": 537
        },
        "Test": {
          "rank": 11,
          "points": 706
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 46,
          "points": 97
        },
        "Test": {
          "rank": 12,
          "points": 202
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "saud-shakeel",
    "name": "Saud Shakeel",
    "country": "PAK",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 840,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/0/1472.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 12,
          "points": 700
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "yashasvi-jaiswal",
    "name": "Yashasvi Jaiswal",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 825,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/6820.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 13,
          "points": 681
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "aiden-markram",
    "name": "Aiden Markram",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 773,
    "formatModifiers": {
      "T20": -18,
      "ODI": -32,
      "Test": 51
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/2/66.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": null,
          "points": 580
        },
        "ODI": {
          "rank": 43,
          "points": 533
        },
        "Test": {
          "rank": null,
          "points": 680
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 39,
          "points": 109
        },
        "ODI": {
          "rank": 40,
          "points": 133
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "devon-conway",
    "name": "Devon Conway",
    "country": "NZ",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Opener 1",
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 824,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/17/4817.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": null,
          "points": 680
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "kamindu-mendis",
    "name": "Kamindu Mendis",
    "country": "SL",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 818,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/914.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 16,
          "points": 672
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "wiaan-mulder",
    "name": "Wiaan Mulder",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 922,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/27/6107.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 17,
          "points": 669
        }
      },
      "bowling": {
        "Test": {
          "rank": null,
          "points": 612
        }
      },
      "allrounder": {
        "Test": {
          "rank": 2,
          "points": 409
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "cameron-green",
    "name": "Cameron Green",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 781,
    "formatModifiers": {
      "T20": -32,
      "ODI": -103,
      "Test": 32
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/630.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 43,
          "points": 543
        },
        "Test": {
          "rank": 18,
          "points": 666
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 36,
          "points": 114
        },
        "Test": {
          "rank": 21,
          "points": 159
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "babar-azam",
    "name": "Babar Azam",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 794,
    "formatModifiers": {
      "T20": -74,
      "ODI": 57,
      "Test": 17
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/8.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 50,
          "points": 528
        },
        "ODI": {
          "rank": 9,
          "points": 661
        },
        "Test": {
          "rank": 19,
          "points": 663
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "kl-rahul",
    "name": "KL Rahul",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 819,
    "formatModifiers": {
      "T20": -126,
      "ODI": 9,
      "Test": -10
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/47.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 12,
          "points": 635
        },
        "Test": {
          "rank": null,
          "points": 661
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "alex-carey",
    "name": "Alex Carey",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 808,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/5/37.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": null,
          "points": 659
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "jamie-smith",
    "name": "Jamie Smith",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 808,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/7/3815.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": null,
          "points": 659
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "ryan-rickelton",
    "name": "Ryan Rickelton",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Opener 1",
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 785,
    "formatModifiers": {
      "T20": -22,
      "ODI": -114,
      "Test": 21
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/662.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 29,
          "points": 591
        },
        "Test": {
          "rank": 24,
          "points": 657
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "towhid-hridoy",
    "name": "Towhid Hridoy",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 774,
    "formatModifiers": {
      "T20": -24,
      "ODI": -1,
      "Test": 25
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/7/1127.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 33,
          "points": 572
        },
        "ODI": {
          "rank": null,
          "points": 571
        },
        "Test": {
          "rank": 25,
          "points": 648
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "dhananjaya-de-silva",
    "name": "Dhananjaya de Silva",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 795,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/171.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 26,
          "points": 642
        }
      },
      "bowling": {},
      "allrounder": {
        "Test": {
          "rank": null,
          "points": 142
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "dinesh-chandimal",
    "name": "Dinesh Chandimal",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 793,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/20/180.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 27,
          "points": 640
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "henry-nicholls",
    "name": "Henry Nicholls",
    "country": "NZ",
    "handedness": "LHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 792,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/206.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 28,
          "points": 639
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "ben-duckett",
    "name": "Ben Duckett",
    "country": "ENG",
    "handedness": "LHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 858,
    "formatModifiers": {
      "T20": -62,
      "ODI": 73,
      "Test": -73
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/30/670.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 4,
          "points": 754
        },
        "Test": {
          "rank": 29,
          "points": 630
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "litton-das",
    "name": "Litton Das",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 784,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/253.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 30,
          "points": 628
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "mushfiqur-rahim",
    "name": "Mushfiqur Rahim",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 781,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/0/256.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 31,
          "points": 624
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "devdutt-padikkal",
    "name": "Devdutt Padikkal",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 773,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/3/4931.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 32,
          "points": 614
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "pathum-nissanka",
    "name": "Pathum Nissanka",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 799,
    "formatModifiers": {
      "T20": 51,
      "ODI": -23,
      "Test": -28
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/3/6403.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 11,
          "points": 720
        },
        "ODI": {
          "rank": 27,
          "points": 574
        },
        "Test": {
          "rank": 33,
          "points": 611
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "ravindra-jadeja",
    "name": "Ravindra Jadeja",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 832,
    "formatModifiers": {
      "T20": -47,
      "ODI": -89,
      "Test": 88
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/55.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 34,
          "points": 608
        }
      },
      "bowling": {
        "Test": {
          "rank": 19,
          "points": 668
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 27,
          "points": 147
        },
        "Test": {
          "rank": 3,
          "points": 406
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "kusal-mendis",
    "name": "Kusal Mendis",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 801,
    "formatModifiers": {
      "T20": -16,
      "ODI": 61,
      "Test": -44
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/166.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 21,
          "points": 624
        },
        "ODI": {
          "rank": 8,
          "points": 674
        },
        "Test": {
          "rank": 35,
          "points": 594
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "mohammad-rizwan",
    "name": "Mohammad Rizwan",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 744,
    "formatModifiers": {
      "T20": -132,
      "ODI": -4,
      "Test": 3
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/20/20.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 44,
          "points": 532
        },
        "Test": {
          "rank": 36,
          "points": 581
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "shan-masood",
    "name": "Shan Masood",
    "country": "PAK",
    "handedness": "LHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 742,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/797.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 38,
          "points": 574
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "tom-blundell",
    "name": "Tom Blundell",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 739,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/211.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 39,
          "points": 571
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "justin-greaves",
    "name": "Justin Greaves",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 812,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/26/730.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 40,
          "points": 563
        }
      },
      "bowling": {},
      "allrounder": {
        "Test": {
          "rank": 9,
          "points": 229
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "tom-latham",
    "name": "Tom Latham",
    "country": "NZ",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Opener 1",
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 732,
    "formatModifiers": {
      "T20": -132,
      "ODI": -132,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/205.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 41,
          "points": 561
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "david-bedingham",
    "name": "David Bedingham",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 730,
    "formatModifiers": {
      "T20": -130,
      "ODI": -130,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/28/6044.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 42,
          "points": 559
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "dhruv-jurel",
    "name": "Dhruv Jurel",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 729,
    "formatModifiers": {
      "T20": -129,
      "ODI": -129,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/7/8391.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 43,
          "points": 558
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "ollie-pope",
    "name": "Ollie Pope",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 729,
    "formatModifiers": {
      "T20": -129,
      "ODI": -129,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/147.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 44,
          "points": 557
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "shai-hope",
    "name": "Shai Hope",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 832,
    "formatModifiers": {
      "T20": 45,
      "ODI": 61,
      "Test": -105
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/109.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 8,
          "points": 759
        },
        "ODI": {
          "rank": 7,
          "points": 710
        },
        "Test": {
          "rank": null,
          "points": 555
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "marnus-labuschagne",
    "name": "Marnus Labuschagne",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 727,
    "formatModifiers": {
      "T20": -127,
      "ODI": -127,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/29.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": null,
          "points": 555
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "tony-de-zorzi",
    "name": "Tony de Zorzi",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 725,
    "formatModifiers": {
      "T20": -125,
      "ODI": -125,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/691.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": null,
          "points": 553
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "marques-ackerman",
    "name": "Marques Ackerman",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 725,
    "formatModifiers": {
      "T20": -125,
      "ODI": -125,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/6191.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": null,
          "points": 553
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "craig-ervine",
    "name": "Craig Ervine",
    "country": "ZIM",
    "handedness": "LHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 720,
    "formatModifiers": {
      "T20": -120,
      "ODI": -120,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/21/85.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "Test": {
          "rank": 50,
          "points": 546
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/zw.png"
  },
  {
    "id": "virat-kohli",
    "name": "Virat Kohli",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 951,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/46.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": null,
          "points": 778
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "ibrahim-zadran",
    "name": "Ibrahim Zadran",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 864,
    "formatModifiers": {
      "T20": -66,
      "ODI": 65,
      "Test": -70
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/375.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 17,
          "points": 643
        },
        "ODI": {
          "rank": 5,
          "points": 752
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "rohit-sharma",
    "name": "Rohit Sharma",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 923,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/278.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 6,
          "points": 745
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "tom-banton",
    "name": "Tom Banton",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 780,
    "formatModifiers": {
      "T20": -48,
      "ODI": 47,
      "Test": -88
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/9/3497.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 41,
          "points": 546
        },
        "ODI": {
          "rank": null,
          "points": 634
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "rahmanullah-gurbaz",
    "name": "Rahmanullah Gurbaz",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Opener 1",
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 794,
    "formatModifiers": {
      "T20": -21,
      "ODI": 20,
      "Test": -115
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/344.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 26,
          "points": 606
        },
        "ODI": {
          "rank": 17,
          "points": 618
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "quinton-de-kock",
    "name": "Quinton de Kock",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Opener 1",
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 767,
    "formatModifiers": {
      "T20": -46,
      "ODI": 46,
      "Test": -89
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/77.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 49,
          "points": 529
        },
        "ODI": {
          "rank": 18,
          "points": 617
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "sikandar-raza",
    "name": "Sikandar Raza",
    "country": "ZIM",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 920,
    "formatModifiers": {
      "T20": 35,
      "ODI": -36,
      "Test": -100
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/30/350.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 38,
          "points": 552
        },
        "ODI": {
          "rank": 19,
          "points": 603
        }
      },
      "bowling": {
        "T20": {
          "rank": 29,
          "points": 600
        }
      },
      "allrounder": {
        "T20": {
          "rank": 1,
          "points": 331
        },
        "ODI": {
          "rank": 2,
          "points": 288
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/zw.png"
  },
  {
    "id": "harry-tector",
    "name": "Harry Tector",
    "country": "IRE",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 770,
    "formatModifiers": {
      "T20": -31,
      "ODI": 30,
      "Test": -105
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/9/5705.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 20,
          "points": 602
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 41,
          "points": 104
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/.png"
  },
  {
    "id": "shreyas-iyer",
    "name": "Shreyas Iyer",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 839,
    "formatModifiers": {
      "T20": 50,
      "ODI": -50,
      "Test": -85
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/2813.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 7,
          "points": 777
        },
        "ODI": {
          "rank": null,
          "points": 589
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "azmatullah-omarzai",
    "name": "Azmatullah Omarzai",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 931,
    "formatModifiers": {
      "T20": -25,
      "ODI": 24,
      "Test": -111
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/343.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": null,
          "points": 589
        }
      },
      "bowling": {
        "T20": {
          "rank": 48,
          "points": 549
        },
        "ODI": {
          "rank": null,
          "points": 610
        }
      },
      "allrounder": {
        "T20": {
          "rank": 3,
          "points": 279
        },
        "ODI": {
          "rank": 1,
          "points": 359
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "charith-asalanka",
    "name": "Charith Asalanka",
    "country": "SL",
    "handedness": "LHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 789,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/21945.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": null,
          "points": 589
        }
      },
      "bowling": {},
      "allrounder": {
        "ODI": {
          "rank": 24,
          "points": 155
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "matthew-breetzke",
    "name": "Matthew Breetzke",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 784,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/6071.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 25,
          "points": 583
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "will-young",
    "name": "Will Young",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 773,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/4631.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": null,
          "points": 571
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "tanzid-hasan",
    "name": "Tanzid Hasan",
    "country": "BAN",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 788,
    "formatModifiers": {
      "T20": 17,
      "ODI": -17,
      "Test": -118
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/8427.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 14,
          "points": 653
        },
        "ODI": {
          "rank": null,
          "points": 568
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "paul-stirling",
    "name": "Paul Stirling",
    "country": "IRE",
    "handedness": "RHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 768,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/360.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 33,
          "points": 565
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/.png"
  },
  {
    "id": "curtis-campher",
    "name": "Curtis Campher",
    "country": "IRE",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 791,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/16326.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 35,
          "points": 554
        }
      },
      "bowling": {},
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 195
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/.png"
  },
  {
    "id": "fakhar-zaman",
    "name": "Fakhar Zaman",
    "country": "PAK",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 754,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/6.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 36,
          "points": 548
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "scott-edwards",
    "name": "Scott Edwards",
    "country": "NED",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 750,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/5693.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 38,
          "points": 544
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nl.png"
  },
  {
    "id": "mitchell-marsh",
    "name": "Mitchell Marsh",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 828,
    "formatModifiers": {
      "T20": 79,
      "ODI": -80,
      "Test": -56
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/31.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 5,
          "points": 804
        },
        "ODI": {
          "rank": 39,
          "points": 541
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 48,
          "points": 90
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "josh-inglis",
    "name": "Josh Inglis",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Finisher",
      "Middle Order"
    ],
    "baseRating": 738,
    "formatModifiers": {
      "T20": -6,
      "ODI": 5,
      "Test": -130
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/623.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 42,
          "points": 545
        },
        "ODI": {
          "rank": 41,
          "points": 536
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "david-miller",
    "name": "David Miller",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 733,
    "formatModifiers": {
      "T20": -133,
      "ODI": 0,
      "Test": -133
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/79.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 45,
          "points": 524
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "will-jacks",
    "name": "Will Jacks",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 826,
    "formatModifiers": {
      "T20": 42,
      "ODI": -43,
      "Test": -93
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/30/3806.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 46,
          "points": 521
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 7,
          "points": 239
        },
        "ODI": {
          "rank": 14,
          "points": 187
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "gerhard-erasmus",
    "name": "Gerhard Erasmus",
    "country": "NAM",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 805,
    "formatModifiers": {
      "T20": 38,
      "ODI": -39,
      "Test": -97
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/8697.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": null,
          "points": 518
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 8,
          "points": 213
        },
        "ODI": {
          "rank": 19,
          "points": 170
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/na.png"
  },
  {
    "id": "milind-kumar",
    "name": "Milind Kumar",
    "country": "USA",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 787,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/9/4937.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": null,
          "points": 518
        }
      },
      "bowling": {},
      "allrounder": {
        "ODI": {
          "rank": 12,
          "points": 191
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "jos-buttler",
    "name": "Jos Buttler",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 798,
    "formatModifiers": {
      "T20": 73,
      "ODI": -73,
      "Test": -62
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/143.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 9,
          "points": 750
        },
        "ODI": {
          "rank": 49,
          "points": 515
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "hashmatullah-shahidi",
    "name": "Hashmatullah Shahidi",
    "country": "AFG",
    "handedness": "LHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 720,
    "formatModifiers": {
      "T20": -120,
      "ODI": 0,
      "Test": -120
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/301.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "ODI": {
          "rank": 50,
          "points": 509
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "abhishek-sharma",
    "name": "Abhishek Sharma",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 965,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/10/3338.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 1,
          "points": 889
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 18,
          "points": 164
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "sahibzada-farhan",
    "name": "Sahibzada Farhan",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 961,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/270.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 2,
          "points": 883
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "ishan-kishan",
    "name": "Ishan Kishan",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 947,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/3122.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 3,
          "points": 862
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "dewald-brevis",
    "name": "Dewald Brevis",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 922,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/35309.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 4,
          "points": 826
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "phil-salt",
    "name": "Phil Salt",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Opener 1",
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 865,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/7/3431.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 10,
          "points": 741
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "tilak-varma",
    "name": "Tilak Varma",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 844,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/8370.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 12,
          "points": 710
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "tim-seifert",
    "name": "Tim Seifert",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Opener 1",
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 837,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/16/208.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 13,
          "points": 701
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "sherfane-rutherford",
    "name": "Sherfane Rutherford",
    "country": "WI",
    "handedness": "LHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 792,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/0/128.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 18,
          "points": 634
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "george-munsey",
    "name": "George Munsey",
    "country": "SCO",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 791,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/2519.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 19,
          "points": 633
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/scotland.png"
  },
  {
    "id": "finn-allen",
    "name": "Finn Allen",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 781,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/10623.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 24,
          "points": 618
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "sanju-samson",
    "name": "Sanju Samson",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 778,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/20/2900.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 25,
          "points": 613
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "tim-david",
    "name": "Tim David",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 767,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/9/617.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 28,
          "points": 597
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "saif-hassan",
    "name": "Saif Hassan",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 757,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/9330.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 30,
          "points": 583
        }
      },
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 45,
          "points": 99
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "shimron-hetmyer",
    "name": "Shimron Hetmyer",
    "country": "WI",
    "handedness": "LHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 744,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/12/108.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 34,
          "points": 563
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "rovman-powell",
    "name": "Rovman Powell",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 739,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/118.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": null,
          "points": 556
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "suryakumar-yadav",
    "name": "Suryakumar Yadav",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "Top Order"
    ],
    "baseRating": 739,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/2879.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": null,
          "points": 556
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "kamil-mishara",
    "name": "Kamil Mishara",
    "country": "SL",
    "handedness": "LHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 737,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/8307.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 37,
          "points": 553
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "muhammad-waseem",
    "name": "Muhammad Waseem",
    "country": "UAE",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 736,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/2/15810.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 39,
          "points": 551
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/ae.png"
  },
  {
    "id": "richie-berrington",
    "name": "Richie Berrington",
    "country": "SCO",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 721,
    "formatModifiers": {
      "T20": 0,
      "ODI": -121,
      "Test": -121
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/2303.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {
        "T20": {
          "rank": 48,
          "points": 530
        }
      },
      "bowling": {},
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/scotland.png"
  },
  {
    "id": "mitchell-starc",
    "name": "Mitchell Starc",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 965,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/36.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 1,
          "points": 876
        }
      },
      "allrounder": {
        "Test": {
          "rank": 6,
          "points": 249
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "marco-jansen",
    "name": "Marco Jansen",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 824,
    "formatModifiers": {
      "T20": -79,
      "ODI": -54,
      "Test": 132
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/6478.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 2,
          "points": 859
        }
      },
      "allrounder": {
        "T20": {
          "rank": 38,
          "points": 110
        },
        "ODI": {
          "rank": 17,
          "points": 174
        },
        "Test": {
          "rank": 1,
          "points": 464
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "ollie-robinson",
    "name": "Ollie Robinson",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 954,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/3428.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 3,
          "points": 856
        }
      },
      "allrounder": {
        "Test": {
          "rank": null,
          "points": 191
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "jasprit-bumrah",
    "name": "Jasprit Bumrah",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 825,
    "formatModifiers": {
      "T20": -35,
      "ODI": -87,
      "Test": 123
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/28/284.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": null,
          "points": 593
        },
        "ODI": {
          "rank": 43,
          "points": 511
        },
        "Test": {
          "rank": 4,
          "points": 845
        }
      },
      "allrounder": {
        "Test": {
          "rank": null,
          "points": 87
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "kagiso-rabada",
    "name": "Kagiso Rabada",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 947,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/70.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 5,
          "points": 843
        }
      },
      "allrounder": {
        "Test": {
          "rank": 10,
          "points": 221
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "simon-harmer",
    "name": "Simon Harmer",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 939,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/664.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 6,
          "points": 828
        }
      },
      "allrounder": {
        "Test": {
          "rank": 5,
          "points": 258
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "matt-henry",
    "name": "Matt Henry",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 821,
    "formatModifiers": {
      "T20": -101,
      "ODI": -10,
      "Test": 110
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/214.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 50,
          "points": 538
        },
        "ODI": {
          "rank": null,
          "points": 591
        },
        "Test": {
          "rank": 7,
          "points": 813
        }
      },
      "allrounder": {
        "Test": {
          "rank": 22,
          "points": 155
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "scott-boland",
    "name": "Scott Boland",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 928,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/10/458.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 8,
          "points": 808
        }
      },
      "allrounder": {
        "Test": {
          "rank": 39,
          "points": 109
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "josh-hazlewood",
    "name": "Josh Hazlewood",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 815,
    "formatModifiers": {
      "T20": -72,
      "ODI": -25,
      "Test": 97
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/191.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 45,
          "points": 556
        },
        "ODI": {
          "rank": 13,
          "points": 568
        },
        "Test": {
          "rank": 9,
          "points": 777
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 21,
          "points": 157
        },
        "Test": {
          "rank": null,
          "points": 108
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "pat-cummins",
    "name": "Pat Cummins",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 909,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/30/190.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 10,
          "points": 773
        }
      },
      "allrounder": {
        "Test": {
          "rank": 7,
          "points": 241
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "mohammad-abbas",
    "name": "Mohammad Abbas",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 893,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/15.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 12,
          "points": 743
        }
      },
      "allrounder": {
        "Test": {
          "rank": 44,
          "points": 98
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "josh-tongue",
    "name": "Josh Tongue",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 892,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/17/4145.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 13,
          "points": 741
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "asitha-fernando",
    "name": "Asitha Fernando",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 831,
    "formatModifiers": {
      "T20": -77,
      "ODI": -58,
      "Test": 58
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/17/6161.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": null,
          "points": 549
        },
        "Test": {
          "rank": 14,
          "points": 735
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 131
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "nathan-lyon",
    "name": "Nathan Lyon",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 872,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/30/30.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 15,
          "points": 703
        }
      },
      "allrounder": {
        "Test": {
          "rank": 18,
          "points": 179
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "blessing-muzarabani",
    "name": "Blessing Muzarabani",
    "country": "ZIM",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 799,
    "formatModifiers": {
      "T20": -24,
      "ODI": -45,
      "Test": 69
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/9/2537.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": null,
          "points": 581
        },
        "ODI": {
          "rank": 36,
          "points": 528
        },
        "Test": {
          "rank": 17,
          "points": 696
        }
      },
      "allrounder": {
        "Test": {
          "rank": null,
          "points": 123
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/zw.png"
  },
  {
    "id": "mohammed-siraj",
    "name": "Mohammed Siraj",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 800,
    "formatModifiers": {
      "T20": -75,
      "ODI": -60,
      "Test": 60
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/27/59.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 42,
          "points": 513
        },
        "Test": {
          "rank": 18,
          "points": 682
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "jomel-warrican",
    "name": "Jomel Warrican",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 851,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/114.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": null,
          "points": 665
        }
      },
      "allrounder": {
        "Test": {
          "rank": 31,
          "points": 131
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "kyle-jamieson",
    "name": "Kyle Jamieson",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 790,
    "formatModifiers": {
      "T20": -75,
      "ODI": -61,
      "Test": 60
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/4712.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": null,
          "points": 501
        },
        "Test": {
          "rank": 22,
          "points": 663
        }
      },
      "allrounder": {
        "Test": {
          "rank": null,
          "points": 191
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "kemar-roach",
    "name": "Kemar Roach",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 843,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/17/113.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 23,
          "points": 649
        }
      },
      "allrounder": {
        "Test": {
          "rank": null,
          "points": 127
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "kuldeep-yadav",
    "name": "Kuldeep Yadav",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 812,
    "formatModifiers": {
      "T20": -111,
      "ODI": -24,
      "Test": 24
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/56.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 15,
          "points": 566
        },
        "Test": {
          "rank": null,
          "points": 637
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 131
        },
        "Test": {
          "rank": null,
          "points": 87
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "prabath-jayasuriya",
    "name": "Prabath Jayasuriya",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 836,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/183.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": null,
          "points": 637
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "gus-atkinson",
    "name": "Gus Atkinson",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 803,
    "formatModifiers": {
      "T20": -102,
      "ODI": -34,
      "Test": 33
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/5177.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 26,
          "points": 545
        },
        "Test": {
          "rank": null,
          "points": 637
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 26,
          "points": 148
        },
        "Test": {
          "rank": 11,
          "points": 219
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "keshav-maharaj",
    "name": "Keshav Maharaj",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 847,
    "formatModifiers": {
      "T20": -116,
      "ODI": 19,
      "Test": -19
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/646.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 2,
          "points": 651
        },
        "Test": {
          "rank": null,
          "points": 622
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 25,
          "points": 149
        },
        "Test": {
          "rank": 20,
          "points": 168
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "jayden-seales",
    "name": "Jayden Seales",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 820,
    "formatModifiers": {
      "T20": -127,
      "ODI": -9,
      "Test": 8
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/9657.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": null,
          "points": 591
        },
        "Test": {
          "rank": null,
          "points": 622
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "mehidy-hasan-miraz",
    "name": "Mehidy Hasan Miraz",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 839,
    "formatModifiers": {
      "T20": -134,
      "ODI": 1,
      "Test": -1
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/235.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 14,
          "points": 567
        },
        "Test": {
          "rank": 29,
          "points": 619
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 5,
          "points": 244
        },
        "Test": {
          "rank": 4,
          "points": 271
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "hasan-mahmud",
    "name": "Hasan Mahmud",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 823,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/28/9372.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 30,
          "points": 613
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "taijul-islam",
    "name": "Taijul Islam",
    "country": "BAN",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 823,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/3/259.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": null,
          "points": 612
        }
      },
      "allrounder": {
        "Test": {
          "rank": null,
          "points": 108
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "brydon-carse",
    "name": "Brydon Carse",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 809,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/4061.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 33,
          "points": 586
        }
      },
      "allrounder": {
        "Test": {
          "rank": 29,
          "points": 139
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "ajaz-patel",
    "name": "Ajaz Patel",
    "country": "NZ",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 807,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/2/802.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 34,
          "points": 584
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "shaheen-afridi",
    "name": "Shaheen Afridi",
    "country": "PAK",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 802,
    "formatModifiers": {
      "T20": -39,
      "ODI": 36,
      "Test": 4
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/271.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 40,
          "points": 572
        },
        "ODI": {
          "rank": 4,
          "points": 621
        },
        "Test": {
          "rank": 35,
          "points": 581
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 16,
          "points": 175
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "anrich-nortje",
    "name": "Anrich Nortje",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 800,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/28/636.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 37,
          "points": 570
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "alzarri-joseph",
    "name": "Alzarri Joseph",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 764,
    "formatModifiers": {
      "T20": -115,
      "ODI": -20,
      "Test": 20
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/115.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 40,
          "points": 517
        },
        "Test": {
          "rank": 38,
          "points": 540
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 135
        },
        "Test": {
          "rank": 37,
          "points": 113
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "jofra-archer",
    "name": "Jofra Archer",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 798,
    "formatModifiers": {
      "T20": 8,
      "ODI": 13,
      "Test": -20
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/424.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 26,
          "points": 606
        },
        "ODI": {
          "rank": null,
          "points": 591
        },
        "Test": {
          "rank": 39,
          "points": 530
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 131
        },
        "Test": {
          "rank": 43,
          "points": 105
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "nathan-smith",
    "name": "Nathan Smith",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 778,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/4907.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 40,
          "points": 529
        }
      },
      "allrounder": {
        "Test": {
          "rank": 30,
          "points": 135
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "lahiru-kumara",
    "name": "Lahiru Kumara",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 775,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/174.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 41,
          "points": 524
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "mitchell-santner",
    "name": "Mitchell Santner",
    "country": "NZ",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 836,
    "formatModifiers": {
      "T20": 59,
      "ODI": 1,
      "Test": -59
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/3/227.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 6,
          "points": 676
        },
        "ODI": {
          "rank": null,
          "points": 610
        },
        "Test": {
          "rank": 42,
          "points": 478
        }
      },
      "allrounder": {
        "T20": {
          "rank": 10,
          "points": 200
        },
        "ODI": {
          "rank": 6,
          "points": 241
        },
        "Test": {
          "rank": 19,
          "points": 171
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "manav-suthar",
    "name": "Manav Suthar",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 749,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/16/9456.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 43,
          "points": 475
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "hasan-ali",
    "name": "Hasan Ali",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 747,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/16/16.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 44,
          "points": 472
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "nayeem-hasan",
    "name": "Nayeem Hasan",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 737,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/9/1001.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 45,
          "points": 453
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "washington-sundar",
    "name": "Washington Sundar",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 817,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/27/1211.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 47,
          "points": 443
        }
      },
      "allrounder": {
        "Test": {
          "rank": 8,
          "points": 238
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "prasidh-krishna",
    "name": "Prasidh Krishna",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 726,
    "formatModifiers": {
      "T20": -126,
      "ODI": -126,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/3374.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 48,
          "points": 434
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "axar-patel",
    "name": "Axar Patel",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 815,
    "formatModifiers": {
      "T20": 23,
      "ODI": 8,
      "Test": -32
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/815.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 12,
          "points": 631
        },
        "ODI": {
          "rank": null,
          "points": 561
        },
        "Test": {
          "rank": 49,
          "points": 423
        }
      },
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 142
        },
        "ODI": {
          "rank": 9,
          "points": 227
        },
        "Test": {
          "rank": 16,
          "points": 182
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "michael-neser",
    "name": "Michael Neser",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 720,
    "formatModifiers": {
      "T20": -120,
      "ODI": -120,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/1/33.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "Test": {
          "rank": 50,
          "points": 422
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "rashid-khan",
    "name": "Rashid Khan",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 965,
    "formatModifiers": {
      "T20": 0,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/306.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 1,
          "points": 731
        },
        "ODI": {
          "rank": 1,
          "points": 760
        }
      },
      "allrounder": {
        "T20": {
          "rank": 9,
          "points": 201
        },
        "ODI": {
          "rank": 4,
          "points": 245
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "bernard-scholtz",
    "name": "Bernard Scholtz",
    "country": "NAM",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 817,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/8715.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 7,
          "points": 598
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 130
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/na.png"
  },
  {
    "id": "maheesh-theekshana",
    "name": "Maheesh Theekshana",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 809,
    "formatModifiers": {
      "T20": 0,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/21942.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 25,
          "points": 608
        },
        "ODI": {
          "rank": 11,
          "points": 589
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 32,
          "points": 142
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "taskin-ahmed",
    "name": "Taskin Ahmed",
    "country": "BAN",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 786,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/26/250.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 16,
          "points": 564
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "nathan-ellis",
    "name": "Nathan Ellis",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 818,
    "formatModifiers": {
      "T20": 34,
      "ODI": -35,
      "Test": -101
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/9906.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 9,
          "points": 642
        },
        "ODI": {
          "rank": 19,
          "points": 560
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "arshdeep-singh",
    "name": "Arshdeep Singh",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 805,
    "formatModifiers": {
      "T20": 24,
      "ODI": -24,
      "Test": -111
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/16/4880.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": null,
          "points": 624
        },
        "ODI": {
          "rank": 20,
          "points": 558
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "jj-smit",
    "name": "JJ Smit",
    "country": "NAM",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 771,
    "formatModifiers": {
      "T20": -4,
      "ODI": 4,
      "Test": -131
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/26/7290.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 21,
          "points": 551
        }
      },
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 133
        },
        "ODI": {
          "rank": 18,
          "points": 171
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/na.png"
  },
  {
    "id": "sandeep-lamichhane",
    "name": "Sandeep Lamichhane",
    "country": "NEP",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 763,
    "formatModifiers": {
      "T20": -11,
      "ODI": 10,
      "Test": -125
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/20/372.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 43,
          "points": 563
        },
        "ODI": {
          "rank": null,
          "points": 549
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/np.png"
  },
  {
    "id": "dunith-wellalage",
    "name": "Dunith Wellalage",
    "country": "SL",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 785,
    "formatModifiers": {
      "T20": 12,
      "ODI": -12,
      "Test": -123
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/34703.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 30,
          "points": 599
        },
        "ODI": {
          "rank": null,
          "points": 549
        }
      },
      "allrounder": {
        "T20": {
          "rank": 40,
          "points": 108
        },
        "ODI": {
          "rank": 20,
          "points": 165
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "wanindu-hasaranga",
    "name": "Wanindu Hasaranga",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 801,
    "formatModifiers": {
      "T20": 28,
      "ODI": -29,
      "Test": -107
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/20/4916.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": null,
          "points": 624
        },
        "ODI": {
          "rank": 25,
          "points": 547
        }
      },
      "allrounder": {
        "T20": {
          "rank": 20,
          "points": 153
        },
        "ODI": {
          "rank": 15,
          "points": 176
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "shoriful-islam",
    "name": "Shoriful Islam",
    "country": "BAN",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 766,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/21/9045.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 27,
          "points": 542
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "haris-rauf",
    "name": "Haris Rauf",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 765,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/4328.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 28,
          "points": 540
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "mohammad-nabi",
    "name": "Mohammad Nabi",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 832,
    "formatModifiers": {
      "T20": -16,
      "ODI": 15,
      "Test": -120
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/303.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 29,
          "points": 538
        }
      },
      "allrounder": {
        "T20": {
          "rank": 12,
          "points": 185
        },
        "ODI": {
          "rank": 3,
          "points": 251
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "mark-adair",
    "name": "Mark Adair",
    "country": "IRE",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 759,
    "formatModifiers": {
      "T20": -6,
      "ODI": 2,
      "Test": 5
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/6502.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 31,
          "points": 536
        }
      },
      "allrounder": {
        "T20": {
          "rank": 34,
          "points": 118
        },
        "ODI": {
          "rank": null,
          "points": 144
        },
        "Test": {
          "rank": 23,
          "points": 150
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/.png"
  },
  {
    "id": "adil-rashid",
    "name": "Adil Rashid",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 856,
    "formatModifiers": {
      "T20": 96,
      "ODI": -96,
      "Test": -39
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/157.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 2,
          "points": 721
        },
        "ODI": {
          "rank": null,
          "points": 535
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 33,
          "points": 139
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "shakeel-ahmed",
    "name": "Shakeel Ahmed",
    "country": "OMA",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 760,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/27/2459.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": null,
          "points": 535
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/om.png"
  },
  {
    "id": "adam-zampa",
    "name": "Adam Zampa",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 834,
    "formatModifiers": {
      "T20": 75,
      "ODI": -76,
      "Test": -60
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/12/44.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 4,
          "points": 687
        },
        "ODI": {
          "rank": 34,
          "points": 533
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "dilshan-madushanka",
    "name": "Dilshan Madushanka",
    "country": "SL",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 756,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/8310.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 35,
          "points": 530
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 135
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "saurabh-netravalkar",
    "name": "Saurabh Netravalkar",
    "country": "USA",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 753,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/12/5228.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 37,
          "points": 527
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/us.png"
  },
  {
    "id": "aryan-dutt",
    "name": "Aryan Dutt",
    "country": "NED",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 762,
    "formatModifiers": {
      "T20": 13,
      "ODI": -14,
      "Test": -122
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/1/19617.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": null,
          "points": 581
        },
        "ODI": {
          "rank": 38,
          "points": 522
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nl.png"
  },
  {
    "id": "liam-dawson",
    "name": "Liam Dawson",
    "country": "ENG",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 814,
    "formatModifiers": {
      "T20": 66,
      "ODI": -67,
      "Test": -69
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/16/144.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 8,
          "points": 664
        },
        "ODI": {
          "rank": 39,
          "points": 521
        }
      },
      "allrounder": {
        "T20": {
          "rank": 47,
          "points": 96
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "richard-ngarava",
    "name": "Richard Ngarava",
    "country": "ZIM",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 743,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/28/92.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 41,
          "points": 516
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 131
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/zw.png"
  },
  {
    "id": "tanvir-islam",
    "name": "Tanvir Islam",
    "country": "BAN",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 737,
    "formatModifiers": {
      "T20": -135,
      "ODI": 0,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/989.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 44,
          "points": 510
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "michael-bracewell",
    "name": "Michael Bracewell",
    "country": "NZ",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 788,
    "formatModifiers": {
      "T20": -41,
      "ODI": 41,
      "Test": -94
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/4814.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 45,
          "points": 506
        }
      },
      "allrounder": {
        "T20": {
          "rank": 37,
          "points": 112
        },
        "ODI": {
          "rank": 8,
          "points": 233
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "mustafizur-rahman",
    "name": "Mustafizur Rahman",
    "country": "BAN",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 772,
    "formatModifiers": {
      "T20": 43,
      "ODI": -43,
      "Test": -92
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/237.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": null,
          "points": 613
        },
        "ODI": {
          "rank": null,
          "points": 501
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "lalit-rajbanshi",
    "name": "Lalit Rajbanshi",
    "country": "NEP",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 723,
    "formatModifiers": {
      "T20": -123,
      "ODI": 0,
      "Test": -123
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/16/5552.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "ODI": {
          "rank": 48,
          "points": 494
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/np.png"
  },
  {
    "id": "jacob-duffy",
    "name": "Jacob Duffy",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 766,
    "formatModifiers": {
      "T20": 45,
      "ODI": -45,
      "Test": -90
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/4799.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 23,
          "points": 610
        },
        "ODI": {
          "rank": 49,
          "points": 492
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png"
  },
  {
    "id": "lungi-ngidi",
    "name": "Lungi Ngidi",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 729,
    "formatModifiers": {
      "T20": 9,
      "ODI": -9,
      "Test": -126
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/68.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 46,
          "points": 552
        },
        "ODI": {
          "rank": 50,
          "points": 491
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "nasum-ahmed",
    "name": "Nasum Ahmed",
    "country": "BAN",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 904,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/9363.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 5,
          "points": 683
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "jamie-overton",
    "name": "Jamie Overton",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 815,
    "formatModifiers": {
      "T20": 74,
      "ODI": -75,
      "Test": -61
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/3/3491.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 7,
          "points": 671
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 144
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "mahedi-hasan",
    "name": "Mahedi Hasan",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 843,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/10/234.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": null,
          "points": 635
        }
      },
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 102
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "mohammad-nawaz",
    "name": "Mohammad Nawaz",
    "country": "PAK",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 832,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/269.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 13,
          "points": 626
        }
      },
      "allrounder": {
        "T20": {
          "rank": 13,
          "points": 184
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "mujeeb-ur-rahman",
    "name": "Mujeeb Ur Rahman",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 830,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/294.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 14,
          "points": 625
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "brad-evans",
    "name": "Brad Evans",
    "country": "ZIM",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 824,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/28/38012.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 17,
          "points": 620
        }
      },
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 133
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/zw.png"
  },
  {
    "id": "corbin-bosch",
    "name": "Corbin Bosch",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 773,
    "formatModifiers": {
      "T20": 49,
      "ODI": -34,
      "Test": -14
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/17/4337.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 19,
          "points": 618
        }
      },
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 143
        },
        "Test": {
          "rank": null,
          "points": 142
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "roston-chase",
    "name": "Roston Chase",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 799,
    "formatModifiers": {
      "T20": 87,
      "ODI": -47,
      "Test": -39
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/104.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": null,
          "points": 613
        }
      },
      "allrounder": {
        "T20": {
          "rank": 4,
          "points": 258
        },
        "ODI": {
          "rank": null,
          "points": 156
        },
        "Test": {
          "rank": 25,
          "points": 143
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "rishad-hossain",
    "name": "Rishad Hossain",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 814,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/9384.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 22,
          "points": 612
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png"
  },
  {
    "id": "akeal-hosein",
    "name": "Akeal Hosein",
    "country": "WI",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 804,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/7083.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 27,
          "points": 604
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "sam-curran",
    "name": "Sam Curran",
    "country": "ENG",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 804,
    "formatModifiers": {
      "T20": 73,
      "ODI": -73,
      "Test": -62
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/134.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 31,
          "points": 596
        }
      },
      "allrounder": {
        "T20": {
          "rank": 6,
          "points": 249
        },
        "ODI": {
          "rank": null,
          "points": 135
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png"
  },
  {
    "id": "harmeet-singh",
    "name": "Harmeet Singh",
    "country": "USA",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 760,
    "formatModifiers": {
      "T20": 29,
      "ODI": -30,
      "Test": -106
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/10854.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 34,
          "points": 592
        }
      },
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 89
        },
        "ODI": {
          "rank": 39,
          "points": 134
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "varun-chakaravarthy",
    "name": "Varun Chakaravarthy",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 783,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/4877.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 35,
          "points": 588
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "jason-holder",
    "name": "Jason Holder",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 820,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/100.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 38,
          "points": 580
        }
      },
      "allrounder": {
        "T20": {
          "rank": 11,
          "points": 189
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "fazalhaq-farooqi",
    "name": "Fazalhaq Farooqi",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 770,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/376.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 39,
          "points": 577
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "mark-watt",
    "name": "Mark Watt",
    "country": "SCO",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 745,
    "formatModifiers": {
      "T20": 12,
      "ODI": -13,
      "Test": -123
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/26/2522.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 41,
          "points": 567
        }
      },
      "allrounder": {
        "ODI": {
          "rank": 34,
          "points": 136
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/scotland.png"
  },
  {
    "id": "nuwan-thushara",
    "name": "Nuwan Thushara",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 744,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/21924.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 44,
          "points": 557
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "noor-ahmad",
    "name": "Noor Ahmad",
    "country": "AFG",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 737,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/10/8490.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 47,
          "points": 551
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/af.png"
  },
  {
    "id": "xavier-bartlett",
    "name": "Xavier Bartlett",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 721,
    "formatModifiers": {
      "T20": 0,
      "ODI": -121,
      "Test": -121
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/947.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {
        "T20": {
          "rank": 49,
          "points": 539
        }
      },
      "allrounder": {}
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "senuran-muthusamy",
    "name": "Senuran Muthusamy",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 762,
    "formatModifiers": {
      "T20": -135,
      "ODI": -135,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/6038.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "Test": {
          "rank": 24,
          "points": 147
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "andy-mcbrine",
    "name": "Andy McBrine",
    "country": "IRE",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 742,
    "formatModifiers": {
      "T20": -119,
      "ODI": -17,
      "Test": 16
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/3/1187.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 129
        },
        "Test": {
          "rank": 28,
          "points": 140
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/.png"
  },
  {
    "id": "graeme-cremer",
    "name": "Graeme Cremer",
    "country": "ZIM",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 731,
    "formatModifiers": {
      "T20": -131,
      "ODI": -131,
      "Test": 0
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/21/2165.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "Test": {
          "rank": null,
          "points": 96
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/zw.png"
  },
  {
    "id": "brandon-mcmullen",
    "name": "Brandon McMullen",
    "country": "SCO",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 794,
    "formatModifiers": {
      "T20": -40,
      "ODI": 40,
      "Test": -95
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/1/42689.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 119
        },
        "ODI": {
          "rank": 7,
          "points": 238
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/scotland.png"
  },
  {
    "id": "dipendra-singh-airee",
    "name": "Dipendra Singh Airee",
    "country": "NEP",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 818,
    "formatModifiers": {
      "T20": 65,
      "ODI": -66,
      "Test": -70
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/1/5537.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 5,
          "points": 255
        },
        "ODI": {
          "rank": null,
          "points": 156
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/np.png"
  },
  {
    "id": "harsh-thaker",
    "name": "Harsh Thaker",
    "country": "CAN",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 731,
    "formatModifiers": {
      "T20": -131,
      "ODI": 0,
      "Test": -131
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/28/7164.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 135
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/ca.png"
  },
  {
    "id": "naseem-shah",
    "name": "Naseem Shah",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 728,
    "formatModifiers": {
      "T20": -128,
      "ODI": 0,
      "Test": -128
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/4301.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "ODI": {
          "rank": 41,
          "points": 132
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "matt-renshaw",
    "name": "Matt Renshaw",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 726,
    "formatModifiers": {
      "T20": -126,
      "ODI": 0,
      "Test": -126
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/2/34.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "ODI": {
          "rank": null,
          "points": 130
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "dasun-shanaka",
    "name": "Dasun Shanaka",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 813,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/178.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 14,
          "points": 182
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "hardik-pandya",
    "name": "Hardik Pandya",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 809,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/281.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 15,
          "points": 177
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "romario-shepherd",
    "name": "Romario Shepherd",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 804,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/5222.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 172
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "benjamin-manenti",
    "name": "Benjamin Manenti",
    "country": "ITA",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 804,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/4952.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 172
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "kushal-bhurtel",
    "name": "Kushal Bhurtel",
    "country": "NEP",
    "handedness": "RHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 792,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/7/5735.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 19,
          "points": 160
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/np.png"
  },
  {
    "id": "marcus-stoinis",
    "name": "Marcus Stoinis",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 782,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/7/199.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 21,
          "points": 149
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "gareth-delany",
    "name": "Gareth Delany",
    "country": "IRE",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 777,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/0/7200.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 22,
          "points": 144
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/.png"
  },
  {
    "id": "bas-de-leede",
    "name": "Bas de Leede",
    "country": "NED",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 776,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/1/7137.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 23,
          "points": 143
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nl.png"
  },
  {
    "id": "shadab-khan",
    "name": "Shadab Khan",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 775,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/13.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 142
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "shivam-dube",
    "name": "Shivam Dube",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 770,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/12/4940.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 26,
          "points": 136
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "michael-leask",
    "name": "Michael Leask",
    "country": "SCO",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 769,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/17/2321.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 27,
          "points": 135
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/scotland.png"
  },
  {
    "id": "george-linde",
    "name": "George Linde",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 767,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/639.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 133
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "glenn-maxwell",
    "name": "Glenn Maxwell",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 755,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/40.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": 31,
          "points": 121
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "nitish-kumar-reddy",
    "name": "Nitish Kumar Reddy",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2",
      "Finisher"
    ],
    "baseRating": 754,
    "formatModifiers": {
      "T20": 0,
      "ODI": -135,
      "Test": -135
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/22134.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 119
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "george-dockrell",
    "name": "George Dockrell",
    "country": "IRE",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Spinner",
      "All-Rounder 1",
      "Middle Order"
    ],
    "baseRating": 725,
    "formatModifiers": {
      "T20": 0,
      "ODI": -125,
      "Test": -125
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/1181.png",
    "source": "iccrankings.in",
    "iccRatings": {
      "batting": {},
      "bowling": {},
      "allrounder": {
        "T20": {
          "rank": null,
          "points": 89
        }
      }
    },
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/.png"
  },
  {
    "id": "virender-sehwag",
    "name": "Virender Sehwag",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 930,
    "formatModifiers": {
      "T20": -10,
      "ODI": 15,
      "Test": 35
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/1751.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "matthew-hayden",
    "name": "Matthew Hayden",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2"
    ],
    "baseRating": 925,
    "formatModifiers": {
      "T20": -25,
      "ODI": 15,
      "Test": 30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/7/1511.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "sachin-tendulkar",
    "name": "Sachin Tendulkar",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order",
      "Middle Order"
    ],
    "baseRating": 985,
    "formatModifiers": {
      "T20": -35,
      "ODI": 5,
      "Test": 5
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/1757.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "sanath-jayasuriya",
    "name": "Sanath Jayasuriya",
    "country": "SL",
    "handedness": "LHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "All-Rounder 2"
    ],
    "baseRating": 900,
    "formatModifiers": {
      "T20": 15,
      "ODI": 25,
      "Test": -30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/1775.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "ricky-ponting",
    "name": "Ricky Ponting",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order"
    ],
    "baseRating": 960,
    "formatModifiers": {
      "T20": -35,
      "ODI": 15,
      "Test": 25
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/1496.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "kumar-sangakkara",
    "name": "Kumar Sangakkara",
    "country": "SL",
    "handedness": "LHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Wicket Keeper",
      "Middle Order"
    ],
    "baseRating": 945,
    "formatModifiers": {
      "T20": -25,
      "ODI": 20,
      "Test": 30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/1358.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "ab-de-villiers",
    "name": "AB de Villiers",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Finisher",
      "Wicket Keeper",
      "Top Order"
    ],
    "baseRating": 970,
    "formatModifiers": {
      "T20": 20,
      "ODI": 20,
      "Test": -10
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/6/614.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "brian-lara",
    "name": "Brian Lara",
    "country": "WI",
    "handedness": "LHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order"
    ],
    "baseRating": 955,
    "formatModifiers": {
      "T20": -40,
      "ODI": 5,
      "Test": 35
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/5/2021.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png"
  },
  {
    "id": "rahul-dravid",
    "name": "Rahul Dravid",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Wicket Keeper"
    ],
    "baseRating": 925,
    "formatModifiers": {
      "T20": -60,
      "ODI": 5,
      "Test": 45
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/28/1724.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "jacques-kallis",
    "name": "Jacques Kallis",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Top Order",
      "Middle Order",
      "All-Rounder 2"
    ],
    "baseRating": 970,
    "formatModifiers": {
      "T20": -35,
      "ODI": 10,
      "Test": 25
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/1625.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "imran-khan",
    "name": "Imran Khan",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "Fast Bowler 2",
      "All-Rounder 2"
    ],
    "baseRating": 945,
    "formatModifiers": {
      "T20": -35,
      "ODI": 10,
      "Test": 35
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/16/1328.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png"
  },
  {
    "id": "shaun-pollock",
    "name": "Shaun Pollock",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "Fast Bowler 1",
      "Fast Bowler 2"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": -10,
      "ODI": 20,
      "Test": 20
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/1643.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "yuvraj-singh",
    "name": "Yuvraj Singh",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order",
      "All-Rounder 2"
    ],
    "baseRating": 905,
    "formatModifiers": {
      "T20": 25,
      "ODI": 30,
      "Test": -55
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/1727.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "michael-bevan",
    "name": "Michael Bevan",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order"
    ],
    "baseRating": 880,
    "formatModifiers": {
      "T20": -25,
      "ODI": 45,
      "Test": -60
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/10776.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "ms-dhoni",
    "name": "MS Dhoni",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Finisher",
      "Middle Order"
    ],
    "baseRating": 960,
    "formatModifiers": {
      "T20": 10,
      "ODI": 25,
      "Test": -35
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/274.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "adam-gilchrist",
    "name": "Adam Gilchrist",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Opener 1",
      "Opener 2",
      "Finisher"
    ],
    "baseRating": 955,
    "formatModifiers": {
      "T20": 5,
      "ODI": 20,
      "Test": 25
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/1508.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "shane-warne",
    "name": "Shane Warne",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [],
    "baseRating": 980,
    "formatModifiers": {
      "T20": -10,
      "ODI": 0,
      "Test": 15
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/11058.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "muttiah-muralitharan",
    "name": "M. Muralitharan",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [],
    "baseRating": 980,
    "formatModifiers": {
      "T20": -20,
      "ODI": 10,
      "Test": 15
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/1784.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png"
  },
  {
    "id": "anil-kumble",
    "name": "Anil Kumble",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [],
    "baseRating": 910,
    "formatModifiers": {
      "T20": -35,
      "ODI": 5,
      "Test": 40
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/14/1742.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png"
  },
  {
    "id": "glenn-mcgrath",
    "name": "Glenn McGrath",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 965,
    "formatModifiers": {
      "T20": -30,
      "ODI": 15,
      "Test": 25
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/10/1514.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "dale-steyn",
    "name": "Dale Steyn",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 960,
    "formatModifiers": {
      "T20": 0,
      "ODI": 10,
      "Test": 30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/72.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png"
  },
  {
    "id": "brett-lee",
    "name": "Brett Lee",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 890,
    "formatModifiers": {
      "T20": 10,
      "ODI": 30,
      "Test": -10
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/2084.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png"
  },
  {
    "id": "suresh-raina",
    "name": "Suresh Raina",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 860,
    "formatModifiers": {
      "T20": 35,
      "ODI": 20,
      "Test": -85
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/21/277.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "gautam-gambhir",
    "name": "Gautam Gambhir",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Opener 2",
    "secondaryRoles": [
      "Opener 1",
      "Top Order"
    ],
    "baseRating": 880,
    "formatModifiers": {
      "T20": 20,
      "ODI": 15,
      "Test": 20
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/27/2267.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "harbhajan-singh",
    "name": "Harbhajan Singh",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 890,
    "formatModifiers": {
      "T20": -10,
      "ODI": 10,
      "Test": 25
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/1736.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "zaheer-khan",
    "name": "Zaheer Khan",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 905,
    "formatModifiers": {
      "T20": -15,
      "ODI": 15,
      "Test": 20
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/1739.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "shikhar-dhawan",
    "name": "Shikhar Dhawan",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 875,
    "formatModifiers": {
      "T20": -10,
      "ODI": 35,
      "Test": -20
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/285.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "lasith-malinga",
    "name": "Lasith Malinga",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 935,
    "formatModifiers": {
      "T20": 45,
      "ODI": 20,
      "Test": -90
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/175.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "chris-gayle",
    "name": "Chris Gayle",
    "country": "WI",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 930,
    "formatModifiers": {
      "T20": 55,
      "ODI": 10,
      "Test": -25
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/383.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "kieron-pollard",
    "name": "Kieron Pollard",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order"
    ],
    "baseRating": 875,
    "formatModifiers": {
      "T20": 50,
      "ODI": 10,
      "Test": -100
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/29/125.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "dwayne-bravo",
    "name": "Dwayne Bravo",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "All-Rounder 2",
      "Fast Bowler 2",
      "Finisher"
    ],
    "baseRating": 885,
    "formatModifiers": {
      "T20": 50,
      "ODI": 10,
      "Test": -70
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/23/439.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "sunil-narine",
    "name": "Sunil Narine",
    "country": "WI",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 890,
    "formatModifiers": {
      "T20": 60,
      "ODI": 0,
      "Test": -80
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/758.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "andre-russell",
    "name": "Andre Russell",
    "country": "WI",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "All-Rounder 2",
      "Fast Bowler 2",
      "Finisher"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": 65,
      "ODI": -10,
      "Test": -90
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/127.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "brendon-mccullum",
    "name": "Brendon McCullum",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 905,
    "formatModifiers": {
      "T20": 35,
      "ODI": 15,
      "Test": 10
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/5/357.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "ross-taylor",
    "name": "Ross Taylor",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": -25,
      "ODI": 25,
      "Test": 20
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/17/209.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "kevin-pietersen",
    "name": "Kevin Pietersen",
    "country": "ENG",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 910,
    "formatModifiers": {
      "T20": 25,
      "ODI": 15,
      "Test": 25
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/1337.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "james-anderson",
    "name": "James Anderson",
    "country": "ENG",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 930,
    "formatModifiers": {
      "T20": -85,
      "ODI": -10,
      "Test": 60
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/13/141.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "stuart-broad",
    "name": "Stuart Broad",
    "country": "ENG",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 900,
    "formatModifiers": {
      "T20": -40,
      "ODI": -15,
      "Test": 45
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/5/133.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "eoin-morgan",
    "name": "Eoin Morgan",
    "country": "ENG",
    "handedness": "LHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 875,
    "formatModifiers": {
      "T20": 25,
      "ODI": 35,
      "Test": -85
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/18/146.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/gb.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "michael-clarke",
    "name": "Michael Clarke",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": -45,
      "ODI": 20,
      "Test": 30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/1/1505.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "shane-watson",
    "name": "Shane Watson",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "All-Rounder 2",
      "Fast Bowler 2",
      "Finisher"
    ],
    "baseRating": 905,
    "formatModifiers": {
      "T20": 35,
      "ODI": 25,
      "Test": -20
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/787.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "mitchell-johnson",
    "name": "Mitchell Johnson",
    "country": "AUS",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 915,
    "formatModifiers": {
      "T20": -10,
      "ODI": 20,
      "Test": 30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/19/627.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "aaron-finch",
    "name": "Aaron Finch",
    "country": "AUS",
    "handedness": "RHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 870,
    "formatModifiers": {
      "T20": 40,
      "ODI": 20,
      "Test": -75
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/25.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/au.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "hashim-amla",
    "name": "Hashim Amla",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 925,
    "formatModifiers": {
      "T20": -20,
      "ODI": 35,
      "Test": 30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/5/613.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "graeme-smith",
    "name": "Graeme Smith",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 900,
    "formatModifiers": {
      "T20": -50,
      "ODI": 10,
      "Test": 40
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/10/1610.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "faf-du-plessis",
    "name": "Faf du Plessis",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Top Order",
    "secondaryRoles": [
      "Middle Order",
      "Opener 2"
    ],
    "baseRating": 890,
    "formatModifiers": {
      "T20": 25,
      "ODI": 20,
      "Test": 5
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/11/75.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "morne-morkel",
    "name": "Morne Morkel",
    "country": "SA",
    "handedness": "LHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": -20,
      "ODI": 15,
      "Test": 25
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/790.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "imran-tahir",
    "name": "Imran Tahir",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 890,
    "formatModifiers": {
      "T20": 45,
      "ODI": 25,
      "Test": -70
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/63.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "shahid-afridi",
    "name": "Shahid Afridi",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "All-Rounder 1",
      "Spinner",
      "Middle Order"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": 45,
      "ODI": 15,
      "Test": -60
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/27/347.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "shoaib-malik",
    "name": "Shoaib Malik",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 845,
    "formatModifiers": {
      "T20": 30,
      "ODI": 20,
      "Test": -65
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/8/264.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "younis-khan",
    "name": "Younis Khan",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": -45,
      "ODI": 5,
      "Test": 55
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/31/2015.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "misbah-ul-haq",
    "name": "Misbah-ul-Haq",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 875,
    "formatModifiers": {
      "T20": -20,
      "ODI": 15,
      "Test": 30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/1220.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "saeed-ajmal",
    "name": "Saeed Ajmal",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 900,
    "formatModifiers": {
      "T20": 20,
      "ODI": 30,
      "Test": 15
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/1241.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "mohammad-hafeez",
    "name": "Mohammad Hafeez",
    "country": "PAK",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 2",
    "secondaryRoles": [
      "All-Rounder 1",
      "Spinner",
      "Middle Order"
    ],
    "baseRating": 855,
    "formatModifiers": {
      "T20": 25,
      "ODI": 20,
      "Test": -35
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/21/21.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/pk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "mahela-jayawardene",
    "name": "Mahela Jayawardene",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Middle Order",
    "secondaryRoles": [
      "Top Order",
      "Finisher"
    ],
    "baseRating": 915,
    "formatModifiers": {
      "T20": -10,
      "ODI": 20,
      "Test": 30
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/1433.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "tillakaratne-dilshan",
    "name": "Tillakaratne Dilshan",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": 20,
      "ODI": 30,
      "Test": -10
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/20/1268.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "rangana-herath",
    "name": "Rangana Herath",
    "country": "SL",
    "handedness": "LHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": -60,
      "ODI": -10,
      "Test": 55
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/3/163.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "angelo-mathews",
    "name": "Angelo Mathews",
    "country": "SL",
    "handedness": "RHB",
    "primaryRole": "All-Rounder 1",
    "secondaryRoles": [
      "All-Rounder 2",
      "Fast Bowler 2",
      "Finisher"
    ],
    "baseRating": 855,
    "formatModifiers": {
      "T20": -25,
      "ODI": 15,
      "Test": 25
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/185.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/lk.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "bhuvneshwar-kumar",
    "name": "Bhuvneshwar Kumar",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 865,
    "formatModifiers": {
      "T20": 35,
      "ODI": 15,
      "Test": -25
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/24/280.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "yuzvendra-chahal",
    "name": "Yuzvendra Chahal",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Spinner",
    "secondaryRoles": [
      "All-Rounder 2"
    ],
    "baseRating": 870,
    "formatModifiers": {
      "T20": 35,
      "ODI": 15,
      "Test": -90
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/17/273.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "mohammed-shami",
    "name": "Mohammed Shami",
    "country": "IND",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 1",
    "secondaryRoles": [
      "Fast Bowler 2"
    ],
    "baseRating": 910,
    "formatModifiers": {
      "T20": -15,
      "ODI": 35,
      "Test": 25
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/25/57.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "rinku-singh",
    "name": "Rinku Singh",
    "country": "IND",
    "handedness": "LHB",
    "primaryRole": "Finisher",
    "secondaryRoles": [
      "Middle Order"
    ],
    "baseRating": 840,
    "formatModifiers": {
      "T20": 60,
      "ODI": -25,
      "Test": -110
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/15/3215.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/in.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "nicholas-pooran",
    "name": "Nicholas Pooran",
    "country": "WI",
    "handedness": "LHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Middle Order",
      "Finisher"
    ],
    "baseRating": 875,
    "formatModifiers": {
      "T20": 55,
      "ODI": 5,
      "Test": -95
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/0/736.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/westindies.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "heinrich-klaasen",
    "name": "Heinrich Klaasen",
    "country": "SA",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Middle Order",
      "Finisher"
    ],
    "baseRating": 895,
    "formatModifiers": {
      "T20": 45,
      "ODI": 30,
      "Test": -65
    },
    "era": "modern",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/1/65.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/za.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "tim-southee",
    "name": "Tim Southee",
    "country": "NZ",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 875,
    "formatModifiers": {
      "T20": 15,
      "ODI": 10,
      "Test": 20
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/4/228.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/nz.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "tamim-iqbal",
    "name": "Tamim Iqbal",
    "country": "BAN",
    "handedness": "LHB",
    "primaryRole": "Opener 1",
    "secondaryRoles": [
      "Opener 2",
      "Top Order"
    ],
    "baseRating": 865,
    "formatModifiers": {
      "T20": -10,
      "ODI": 30,
      "Test": 10
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/16/240.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "mashrafe-mortaza",
    "name": "Mashrafe Mortaza",
    "country": "BAN",
    "handedness": "RHB",
    "primaryRole": "Fast Bowler 2",
    "secondaryRoles": [
      "Fast Bowler 1"
    ],
    "baseRating": 820,
    "formatModifiers": {
      "T20": 0,
      "ODI": 30,
      "Test": -40
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/30/254.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/bd.png",
    "source": "sportmonks-csv"
  },
  {
    "id": "brendan-taylor",
    "name": "Brendan Taylor",
    "country": "ZIM",
    "handedness": "RHB",
    "primaryRole": "Wicket Keeper",
    "secondaryRoles": [
      "Middle Order",
      "Finisher"
    ],
    "baseRating": 840,
    "formatModifiers": {
      "T20": -10,
      "ODI": 25,
      "Test": 15
    },
    "era": "legend",
    "imageUrl": "https://cdn.sportmonks.com/images/cricket/players/22/86.png",
    "countryImageUrl": "https://cdn.sportmonks.com/images/countries/png/short/zw.png",
    "source": "sportmonks-csv"
  }
];
