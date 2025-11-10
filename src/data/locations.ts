export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  category: string;
}

export const campusLocations: Location[] = [
  {
    id: "main-gate",
    name: "MITADT Main Gate",
    lat: 18.49006662696374,
    lng: 74.02550690380983,
    category: "entrance"
  },
  {
    id: "manet-college",
    name: "MANET College",
    lat: 18.490913300523097,
    lng: 74.0246534465567,
    category: "academic"
  },
  {
    id: "manet-hostel",
    name: "MANET Boys Hostel",
    lat: 18.492255764497592,
    lng: 74.02310204058624,
    category: "hostel"
  },
  {
    id: "tuck-shop",
    name: "Tuck Shop (Canteen)",
    lat: 18.49351925041819,
    lng: 74.0227952653095,
    category: "food"
  },
  {
    id: "architecture-fashion",
    name: "MIT Institute of Architecture and Fashion",
    lat: 18.494637261424874,
    lng: 74.0220020323546,
    category: "academic"
  },
  {
    id: "design-institute",
    name: "MIT Institute of Design",
    lat: 18.494766102371138,
    lng: 74.0214279245411,
    category: "academic"
  },
  {
    id: "makers-space",
    name: "Makers Space and Urmila Tai Auditorium",
    lat: 18.49510690699399,
    lng: 74.02067851660459,
    category: "facility"
  },
  {
    id: "nsq-hostel",
    name: "NSQ Girls Hostel",
    lat: 18.496694548857967,
    lng: 74.01984584109493,
    category: "hostel"
  },
  {
    id: "engineering-college",
    name: "MIT College of Engineering, IT and Management",
    lat: 18.49390980703568,
    lng: 74.01963933053695,
    category: "academic"
  },
  {
    id: "film-theatre",
    name: "MIT College of Film and Theatre",
    lat: 18.495171473957704,
    lng: 74.02227862408236,
    category: "academic"
  },
  {
    id: "music-academy",
    name: "Vishwashanti Sangeet Kala Academy",
    lat: 18.494184525627663,
    lng: 74.02344806720755,
    category: "academic"
  },
  {
    id: "education-research",
    name: "MIT School of Education and Research",
    lat: 18.49377753495531,
    lng: 74.02569575825079,
    category: "academic"
  },
  {
    id: "boat-club-hostel",
    name: "MIT-ADT Boat Club Girls Hostel",
    lat: 18.494357496347284,
    lng: 74.02581913985435,
    category: "hostel"
  },
  {
    id: "raj-srm-mess",
    name: "RAJ SRM Mess",
    lat: 18.49436767109102,
    lng: 74.02614636932465,
    category: "food"
  },
  {
    id: "geeta-bhavan",
    name: "Shri Geeta Bhavan",
    lat: 18.493156872331603,
    lng: 74.02640922584634,
    category: "facility"
  },
  {
    id: "peace-dome",
    name: "MIT World Peace Dome",
    lat: 18.49221061188046,
    lng: 74.02765377078474,
    category: "facility"
  },
  {
    id: "ib-school-gate",
    name: "MIT IB School Gate",
    lat: 18.492083425938826,
    lng: 74.02769132170755,
    category: "entrance"
  },
  {
    id: "sports-complex",
    name: "Sports Complex",
    lat: 18.491900278000177,
    lng: 74.02854426429819,
    category: "sports"
  },
  {
    id: "gurukul-school",
    name: "MIT Vishwashanti Gurukul School",
    lat: 18.491961327329204,
    lng: 74.02910216372298,
    category: "academic"
  },
  {
    id: "junior-college",
    name: "MIT Junior College",
    lat: 18.491528894113173,
    lng: 74.02977808033378,
    category: "academic"
  }
];

export const MAIN_GATE_COORDS = {
  lat: 18.49006662696374,
  lng: 74.02550690380983
};
