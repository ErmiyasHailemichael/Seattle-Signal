export type Landmark = {
  id: string;
  name: string;
  category: 'viewpoint' | 'park' | 'historic' | 'food' | 'landmark';
  coordinates: { lat: number; lng: number };
  address: string;
  photo?: string; // optional — falls back to a placeholder until I have my own photos
  description: string;
  localTip?: string;
  practicalInfo?: string;
};

export const landmarks: Landmark[] = [
  {
    id: 'underground-tour',
    name: "Bill Speidel's Underground Tour",
    category: 'historic',
    coordinates: { lat: 47.6015, lng: -122.3328 },
    address: '614 1st Ave, Seattle, WA 98104',
    description:
      "After the Great Seattle Fire of 1889, the city rebuilt its streets one to two stories higher than before — leaving the original ground-floor storefronts buried underneath. This tour walks you through those sealed-off passages, the literal foundation of old Seattle, still intact beneath the current street level.",
    localTip:
      "A passenger once told me the Space Needle felt overrated, but this tour stuck with them way more — it's less about the view and more about a piece of the city's history most visitors never know exists.",
    practicalInfo: 'Tours run on the hour; book ahead, it sells out. ~75 minutes.',
  },
  {
    id: 'sky-view-observatory',
    name: 'Sky View Observatory',
    category: 'viewpoint',
    coordinates: { lat: 47.605, lng: -122.3301 },
    address: '700 4th Ave, 73rd Floor, Seattle, WA 98104',
    description:
      'Located on the 73rd floor of Columbia Center, the tallest building in the Pacific Northwest. 360-degree views stretching from the Olympics to the Cascades, well above the Space Needle\'s observation deck.',
    localTip:
      'A passenger recommended this over the Space Needle after being unimpressed there — said the extra height alone makes the view genuinely better.',
    practicalInfo: 'Indoor observatory, open regardless of weather.',
  },
  {
    id: 'kerry-park',
    name: 'Kerry Park',
    category: 'park',
    coordinates: { lat: 47.6295, lng: -122.3598 },
    address: '211 W Highland Dr, Seattle, WA 98119',
    description:
      'A small park on Queen Anne Hill with the classic postcard view of the Seattle skyline, Space Needle included, Mt. Rainier visible on a clear day.',
    localTip: 'Free, and arguably the single best skyline photo spot in the city — go near sunset.',
    practicalInfo: 'Open 6am–10pm. Free. Street parking nearby can be tight on weekends.',
  },
    {
    id: 'pike-place-market',
    name: 'Pike Place Market',
    category: 'landmark',
    coordinates: { lat: 47.6094076, lng: -122.34183580000001 },
    address: '85 Pike St, Seattle, WA 98101, USA',
    description:
      "Landmark daily market with famed fish-throwing seafood vendors, produce stalls & other shops.",
  },
  {
    id: 'fremont-troll',
    name: 'Fremont Troll',
    category: 'landmark',
    coordinates: { lat: 47.6510628, lng: -122.34749880000001 },
    address: 'North 36th Street, Troll Ave N, Seattle, WA 98103, USA',
    description:
      "Troll Under the Bridge is an interactive, 6.5-ton, mixed media statue made in 1990 by local artists.",
  },
  {
    id: 'fremont-rocket',
    name: 'The Fremont Rocket',
    category: 'landmark',
    coordinates: { lat: 47.6505556, lng: -122.35111110000001 },
    address: '3420 Evanston Ave N, Seattle, WA 98103, USA',
    description:
      "Eccentric, 53-foot neighborhood landmark, constructed from a Cold War–era rocket.",
  },
  {
    id: 'center-of-the-universe-signpost',
    name: 'Center of the Universe Signpost',
    category: 'landmark',
    coordinates: { lat: 47.650500799999996, lng: -122.3500757 },
    address: '3427 Fremont Pl N, Seattle, WA 98103, USA',
    description:
      "A signpost in Fremont's traffic triangle marking the neighborhood's tongue-in-cheek claim to being the \"Center of the Universe\" — a joke that started among Fremont's artists and residents and stuck. Arrows point to nearby landmarks like the Troll and the Rocket, plus a few cosmic ones: the Milky Way, Atlantis, the North Pole.",
  },
  {
    id: 'wallingford-ladybug',
    name: 'The Wallingford Ladybug',
    category: 'landmark',
    coordinates: { lat: 47.664259099999995, lng: -122.33515799999999 },
    address: '4820 Burke Ave N, Seattle, WA 98103, USA',
    description:
      "A ladybug painted across a residential street intersection in Wallingford, one of several neighborhood street murals in the area. Neighbors hold a painting party every so often to refresh the colors.",
  },
  {
    id: 'gas-works-park',
    name: 'Gas Works Park',
    category: 'park',
    coordinates: { lat: 47.6456308, lng: -122.33435320000001 },
    address: '2101 N Northlake Way, Seattle, WA 98103, USA',
    description:
      "Former site of an oil plant is now a 20-acre park with picnic facilities & dramatic city views.",
  },
  {
    id: 'pioneer-square',
    name: 'Pioneer Square',
    category: 'historic',
    coordinates: { lat: 47.6020338, lng: -122.33388599999999 },
    address: '100 Yesler Wy, Seattle, WA 98104, USA',
    description:
      "Small, historic park with turn-of-the-century streetlamps, a totem pole & a bust of Chief Seattle.",
  },
  {
    id: 'ballard-locks',
    name: 'Ballard (Hiram M. Chittenden) Locks',
    category: 'landmark',
    coordinates: { lat: 47.665504299999995, lng: -122.39718379999998 },
    address: '3015 NW 54th St, Seattle, WA 98107, USA',
    description:
      "Waterway with opportunities for viewing salmon during the summer & park with unusual shrubs & trees.",
  },
    {
    id: 'space-needle',
    name: 'Space Needle',
    category: 'landmark',
    coordinates: { lat: 47.6205063, lng: -122.3492774 },
    address: '400 Broad St, Seattle, WA 98109, USA',
    description:
      'Iconic, 605-ft-tall spire at the Seattle Center, with an observation deck & a rotating restaurant.',
  },
  {
    id: 'chihuly-garden-and-glass',
    name: 'Chihuly Garden and Glass',
    category: 'landmark',
    coordinates: { lat: 47.620559899999996, lng: -122.3504476 },
    address: '305 Harrison St, Seattle, WA 98109, USA',
    description:
      "Art museum & sculpture garden showcasing Dale Chihuly's large, colorful glass works.",
  },
  {
    id: 'seattle-aquarium',
    name: 'Seattle Aquarium',
    category: 'landmark',
    coordinates: { lat: 47.6074002, lng: -122.34295589999998 },
    address: '1483 Alaskan Way Pier 59, Seattle, WA 98101, USA',
    description:
      'Popular waterfront aquarium with interactive exhibits, a cafe & virtual reality shows.',
  },
  {
    id: 'seattle-central-library',
    name: 'Seattle Public Library - Central Library',
    category: 'landmark',
    coordinates: { lat: 47.6067659, lng: -122.3326439 },
    address: '1000 4th Ave, Seattle, WA 98104, USA',
    description:
      'Dramatic, view-filled facility lending books, films & music, plus numerous public computers.',
  },
  {
    id: 'mopop',
    name: 'Museum of Pop Culture',
    category: 'landmark',
    coordinates: { lat: 47.6214824, lng: -122.3481245 },
    address: '325 5th Ave N, Seattle, WA 98109, USA',
    description:
      'Inspired by Jimi Hendrix, the museum includes items from icons ranging from Bo Diddley to Bob Dylan.',
  },
  {
    id: 'seattle-center',
    name: 'Seattle Center',
    category: 'landmark',
    coordinates: { lat: 47.620597599999996, lng: -122.3505055 },
    address: '305 Harrison St, Seattle, WA 98109, USA',
    description:
      'Huge community events complex with museums, theaters, restaurants & shops, plus the Space Needle.',
  },
  {
    id: 'seattle-art-museum',
    name: 'Seattle Art Museum',
    category: 'landmark',
    coordinates: { lat: 47.6075253, lng: -122.3379599 },
    address: '1300 1st Ave, Seattle, WA 98101, USA',
    description:
      'This roomy space hosts special exhibits & a permanent collection of both current & classic artworks.',
  },
  {
    id: 'olympic-sculpture-park',
    name: 'Olympic Sculpture Park',
    category: 'park',
    coordinates: { lat: 47.616602799999995, lng: -122.35531669999999 },
    address: '2901 Western Ave, Seattle, WA 98121, USA',
    description:
      'An offshoot of the Seattle Art Museum, this park features numerous sculptures spread over 9 acres.',
  },
  {
    id: 'gum-wall',
    name: 'The Gum Wall',
    category: 'landmark',
    coordinates: { lat: 47.6083607, lng: -122.34033819999998 },
    address: '1428 Post Alley, Seattle, WA 98101, USA',
    description:
      'Iconic brick wall covered with chewed-up gum in an alley under Pike Place Market.',
  },
  {
    id: 'pacific-science-center',
    name: 'Pacific Science Center',
    category: 'landmark',
    coordinates: { lat: 47.6200033, lng: -122.3515819 },
    address: '200 Sue Bird Ct N, Seattle, WA 98109, USA',
    description:
      'Rotating science exhibits plus laser light shows, a tropical butterfly house & IMAX movie theaters.',
  },
  {
    id: 'great-wheel',
    name: 'The Seattle Great Wheel',
    category: 'landmark',
    coordinates: { lat: 47.6061342, lng: -122.34252459999999 },
    address: '1301 Alaskan Wy, Seattle, WA 98101, USA',
    description:
      "Giant Ferris wheel offering climate-controlled gondolas & a bird's-eye view of the city's landmarks.",
  },
  {
    id: 'cal-anderson-park',
    name: 'Cal Anderson Park',
    category: 'park',
    coordinates: { lat: 47.6170185, lng: -122.31912700000001 },
    address: '1635 11th Ave, Seattle, WA 98122, USA',
    description:
      'This historic recreational area hosts special events & has a jogging path, ball field & wading pool.',
  },
  {
    id: 'volunteer-park',
    name: 'Volunteer Park',
    category: 'park',
    coordinates: { lat: 47.6310836, lng: -122.3163794 },
    address: '1247 15th Ave E, Seattle, WA 98112, USA',
    description:
      "Designated landmark includes a conservatory, a children's play area & the Seattle Asian Art Museum.",
  },
  {
    id: 'mohai',
    name: 'Museum of History & Industry (MOHAI)',
    category: 'historic',
    coordinates: { lat: 47.6275834, lng: -122.3369027 },
    address: '860 Terry Ave N, Seattle, WA 98109, USA',
    description:
      "Iconic artifacts & diverse collections spotlighting Seattle's history in a lakefront park building.",
  },
  {
    id: 'waterfront-park',
    name: 'Waterfront Park',
    category: 'park',
    coordinates: { lat: 47.60704, lng: -122.34182759999999 },
    address: '1401 Alaskan Wy, Seattle, WA 98101, USA',
    description:
      'Public park with a boardwalk & a pair of sculptures, plus views of the skyline & ships in drydock.',
  },
  {
    id: 'lenin-statue',
    name: 'Statue of Lenin',
    category: 'landmark',
    coordinates: { lat: 47.6512744, lng: -122.35074429999999 },
    address: '3526 Fremont Pl N, Seattle, WA 98103, USA',
    description:
      '7-ton, 16-foot-tall bronze sculpture of Russian communist revolutionary Vladimir Lenin.',
  },
  {
    id: 'golden-gardens-park',
    name: 'Golden Gardens Park',
    category: 'park',
    coordinates: { lat: 47.6917517, lng: -122.40309119999999 },
    address: '8498 Seaview Pl NW, Seattle, WA 98117, USA',
    description:
      'City park draws outdoor lovers for Puget Sound & mountain views, trails & a dog off-leash area.',
  },
  {
    id: 'discovery-park',
    name: 'Discovery Park',
    category: 'park',
    coordinates: { lat: 47.6613197, lng: -122.41714130000001 },
    address: 'Seattle, WA 98199, USA',
    description:
      "Seattle's largest green space features miles of rugged trails & beaches, plus views of the Sound.",
  },
  {
    id: 'smith-tower',
    name: 'Smith Tower',
    category: 'historic',
    coordinates: { lat: 47.601852799999996, lng: -122.33185829999998 },
    address: '506 2nd Ave, Seattle, WA 98104, USA',
    description:
      'Iconic 1914 office tower featuring a speakeasy-style cocktail bar & a 35th-floor observatory.',
  },
  {
    id: 'chinatown-id-gate',
    name: 'Historic Chinatown Gate',
    category: 'landmark',
    coordinates: { lat: 47.5983847, lng: -122.3273644 },
    address: '504 5th Ave S, Seattle, WA 98104, USA',
    description:
      'A 45-foot paifang archway spanning South King Street, marking the western entrance to the Chinatown-International District — a neighborhood that\'s also home to Japantown and Little Saigon. Dedicated in 2008 after the local Chinese community spent decades planning it.',
  },
  {
    id: 'alki-beach',
    name: 'Alki Beach',
    category: 'park',
    coordinates: { lat: 47.5814993, lng: -122.40570079999999 },
    address: 'Alki Beach, Seattle, WA 98116, USA',
    description:
      'Popular beach with views of Puget Sound, plus a walking path, volleyball courts & restaurants.',
  },
  {
    id: 'washington-park-arboretum',
    name: 'Washington Park Arboretum',
    category: 'park',
    coordinates: { lat: 47.6364162, lng: -122.2958146 },
    address: '2300 Arboretum Dr E, Seattle, WA 98112, USA',
    description:
      'On the shores of Lake Washington, this 230-acre preserve features rare trees & a Japanese garden.',
  },
  {
    id: 'original-starbucks',
    name: 'Starbucks Original Store',
    category: 'food',
    coordinates: { lat: 47.61004, lng: -122.34259000000002 },
    address: '1912 Pike Pl, Seattle, WA 98101, USA',
    description:
      "The original Starbucks location, opened in 1971 — the only store still using the chain's original brown siren logo. A real working coffee shop that's also become a popular, often-crowded tourist stop.",
  },
    {
    id: 'woodland-park-zoo',
    name: 'Woodland Park Zoo',
    category: 'landmark',
    coordinates: { lat: 47.668436, lng: -122.3508786 },
    address: 'Seattle, WA 98103, USA',
    description:
      '92-acre zoo with nearly 300 species, a vintage carousel, summer concerts & an indoor play space.',
  },
  {
    id: 'waiting-for-the-interurban',
    name: 'Waiting For The Interurban',
    category: 'landmark',
    coordinates: { lat: 47.6494669, lng: -122.3494884 },
    address: '601 N 34th St suite b, Seattle, WA 98103, USA',
    description:
      "A cast-aluminum sculpture of five people, a baby, and a dog waiting for a long-gone streetcar line, made by Richard Beyer in 1978 to mark Fremont's centennial. Locals regularly dress the figures up for holidays and events — it's become one of the most recognizable pieces of public art in the Northwest.",
  },
  {
    id: 'hat-n-boots',
    name: 'Hat & Boots Park',
    category: 'landmark',
    coordinates: { lat: 47.5451051, lng: -122.3216995 },
    address: '6427 Carleton Ave S, Seattle, WA 98108, USA',
    description:
      'A giant pair of cowboy boots & a hat are the focus of this grassy area with paths & a playground.',
  },
  {
    id: 'kurt-cobain-bench',
    name: 'Kurt Cobain Memorial Bench',
    category: 'landmark',
    coordinates: { lat: 47.6192199, lng: -122.2820428 },
    address: 'Viretta Park, 151 E Lk Washington Blvd, Seattle, WA 98112, USA',
    description:
      "An unofficial memorial at Viretta Park, just downhill from the house where Kurt Cobain died in 1994. There's no plaque — just park benches where Nirvana fans have left notes and tributes for decades, especially around the anniversary of his death each April.",
  },
  {
    id: 'jimi-hendrix-statue',
    name: 'Jimi Hendrix Statue',
    category: 'landmark',
    coordinates: { lat: 47.615510799999996, lng: -122.3207065 },
    address: '1604 Broadway, Seattle, WA 98122, USA',
    description:
      'Legendary guitar player & singer, Jimi Hendrix was born in Seattle & remembered by this statue.',
  },
  {
    id: 'dicks-drive-in',
    name: "Dick's Drive-In",
    category: 'food',
    coordinates: { lat: 47.6610617, lng: -122.32777730000001 },
    address: '111 NE 45th St, Seattle, WA 98105, USA',
    description:
      'Part of an old-school chain of fast-food spots offering burgers, fries & hand-dipped shakes.',
  },
  {
    id: 'hing-hay-park',
    name: 'Hing Hay Park',
    category: 'park',
    coordinates: { lat: 47.5985466, lng: -122.32573950000001 },
    address: '423 Maynard Ave S, Seattle, WA 98104, USA',
    description:
      'This urban park is a popular lunch spot & features a brick square with a pavilion built in Taiwan.',
  },
  {
    id: 'burke-museum',
    name: 'Burke Museum of Natural History and Culture',
    category: 'landmark',
    coordinates: { lat: 47.660614699999996, lng: -122.31159869999999 },
    address: '4303 Memorial Way Northeast, Seattle, WA 98195, USA',
    description:
      'University of Washington museum explores Northwest history from dinosaurs to Native American life.',
  },
  {
    id: 'suzzallo-library',
    name: 'Suzzallo and Allen Libraries',
    category: 'landmark',
    coordinates: { lat: 47.655883499999995, lng: -122.3084354 },
    address: '4000 15th Ave NE, Seattle, WA 98195, USA',
    description:
      "The University of Washington's central library, built in Collegiate Gothic style, with guided tours.",
  },
  {
    id: 'drumheller-fountain',
    name: 'Drumheller Fountain',
    category: 'viewpoint',
    coordinates: { lat: 47.653825399999995, lng: -122.30780569999999 },
    address: 'Seattle, WA 98195, USA',
    description:
      'Built on the site of the Olmsted Brothers\' "Geyser Basin," the centerpiece of the 1909 Alaska-Yukon-Pacific Exposition held on this campus. Long nicknamed "Frosh Pond," it got its current fountain and name in the early 1960s, a donation honoring the university\'s centennial.',
  },
  {
    id: 'green-lake-park',
    name: 'Green Lake Park',
    category: 'park',
    coordinates: { lat: 47.680214299999996, lng: -122.32840209999999 },
    address: '7201 East Green Lake Dr N, Seattle, WA 98115, USA',
    description:
      'Recreation area with trails, beach & boathouse, plus tennis courts, baseball fields & indoor pool.',
  },
  {
    id: 'magnuson-park',
    name: 'Warren G. Magnuson Park',
    category: 'park',
    coordinates: { lat: 47.6797687, lng: -122.25360219999999 },
    address: '7400 Sand Point Way NE, Seattle, WA 98115, USA',
    description:
      'Leafy city park along the shores of Lake Washington, with historic art deco homes, wetlands & art.',
  },
    {
    id: 'the-spheres',
    name: 'The Spheres',
    category: 'landmark',
    coordinates: { lat: 47.615728, lng: -122.33951039999998 },
    address: '2111 7th Ave, Seattle, WA 98121, USA',
    description:
      'Ultramodern office building with lush botanical gardens, open for public tours by appointment.',
  },
  {
    id: 'lake-view-cemetery',
    name: 'Lake View Cemetery',
    category: 'historic',
    coordinates: { lat: 47.63341450000001, lng: -122.31721730000001 },
    address: '1554 15th Ave E, Seattle, WA 98102, USA',
    description:
      "Seattle's oldest cemetery, founded in 1872, best known as the final resting place of Bruce Lee and his son Brandon, buried side by side. Fans still leave flowers and tributes at both graves year-round.",
  },
  {
    id: 'giant-shoe-museum',
    name: 'World Famous Giant Shoe Museum',
    category: 'landmark',
    coordinates: { lat: 47.608627399999996, lng: -122.34073689999998 },
    address: '1501 Pike Pl #424, Seattle, WA 98101, USA',
    description:
      "A tiny, coin-operated museum tucked into Pike Place Market's lower level, displaying real giant novelty shoes from the early 1900s through the 1950s — drop in a quarter and a window lights up to show one off.",
  },
  {
    id: 'alki-point-lighthouse',
    name: 'Alki Point Lighthouse',
    category: 'landmark',
    coordinates: { lat: 47.5762955, lng: -122.4205701 },
    address: '3201 Alki Ave SW, Seattle, WA 98116, USA',
    description:
      '1913 lighthouse & active Coast Guard navigational aid, with free tours offered in summer.',
  },
  {
    id: 'lincoln-park',
    name: 'Lincoln Park',
    category: 'park',
    coordinates: { lat: 47.530570999999995, lng: -122.39599199999999 },
    address: '8011 Fauntleroy Wy SW, Seattle, WA 98136, USA',
    description:
      'Rocky coastline adorned with playgrounds, BBQs, hiking & biking trails & a heated saltwater pool.',
  },
  {
    id: 'seward-park',
    name: 'Seward Park',
    category: 'park',
    coordinates: { lat: 47.551116199999996, lng: -122.2658656 },
    address: 'Seward Park, Seattle, WA 98118, USA',
    description:
      "A peninsula park on Lake Washington holding one of the last old-growth forests left in Seattle, saved from logging in part thanks to landscape architect John Olmsted's early-1900s push to preserve it.",
  },
  {
    id: 'carkeek-park',
    name: 'Carkeek Park',
    category: 'park',
    coordinates: { lat: 47.7115955, lng: -122.36820049999999 },
    address: '950 NW Carkeek Park Rd, Seattle, WA 98177, USA',
    description:
      '220 acres of forests, meadows, wetlands, creeks & beaches, with Puget Sound & mountain views.',
  },
  {
    id: 'columbia-city-theater',
    name: 'Columbia City Theater',
    category: 'historic',
    coordinates: { lat: 47.5573286, lng: -122.2846045 },
    address: '4916 Rainier Ave S, Seattle, WA 98118, USA',
    description:
      'Built in 1917, this ex-vaudeville theater hosts acts from a range of genres.',
  },
  {
    id: 'georgetown-trailer-park-mall',
    name: 'Georgetown Trailer Park Mall',
    category: 'landmark',
    coordinates: { lat: 47.5504165, lng: -122.3184466 },
    address: '5805 Airport Wy S, Seattle, WA 98108, USA',
    description:
      "A cluster of vintage trailers converted into small shops and a wedding chapel, parked under the flight path of Boeing Field — expect to hear planes roar overhead while you browse.",
  },
  {
    id: 'uwajimaya',
    name: 'Uwajimaya Seattle',
    category: 'food',
    coordinates: { lat: 47.5968404, lng: -122.3267453 },
    address: '600 5th Ave S, Seattle, WA 98104, USA',
    description:
      'Perennial Asian grocery stocking meats, produce & prepared foods, plus gifts & home goods.',
  },
  {
    id: 't-mobile-park',
    name: 'T-Mobile Park',
    category: 'landmark',
    coordinates: { lat: 47.591471999999996, lng: -122.33258319999997 },
    address: '1250 1st Ave S, Seattle, WA 98134, USA',
    description:
      "Seattle Mariners' ballpark with city skyline views, lots of stadium eats & a retractable roof.",
  },
  {
    id: 'lumen-field',
    name: 'Lumen Field',
    category: 'landmark',
    coordinates: { lat: 47.5951518, lng: -122.33163940000001 },
    address: '800 Occidental Ave S, Seattle, WA 98134, USA',
    description:
      'Home of the Seahawks & Sounders, this 68,740-seat multipurpose stadium features skyline views.',
  },
    {
    id: 'nordic-museum',
    name: 'National Nordic Museum',
    category: 'landmark',
    coordinates: { lat: 47.6684157, lng: -122.39250899999999 },
    address: '2655 NW Market St, Seattle, WA 98107, USA',
    description:
      'Neighborhood museum covering Scandinavian immigration, culture, art & history.',
  },
  {
    id: 'wing-luke-museum',
    name: 'Wing Luke Museum',
    category: 'historic',
    coordinates: { lat: 47.598220999999995, lng: -122.322914 },
    address: '719 S King St, Seattle, WA 98104, USA',
    description:
      'An exploration of the way Asian cultures have shaped the settlement & development of the Northwest.',
  },
  {
    id: 'panama-hotel',
    name: 'Panama Hotel and Tea House',
    category: 'historic',
    coordinates: { lat: 47.5998923, lng: -122.325902 },
    address: '605 South Main St, Seattle, WA 98104, USA',
    description:
      "A 1910 hotel in the Chinatown-International District, designed by Seattle's first Japanese American architect. When Japanese American families were forced into incarceration camps in 1942, the owner let them store their belongings in the basement — many never returned to claim them, and those possessions remain there today. It's also home to one of the last intact traditional Japanese bathhouses (sento) in the U.S.",
  },
  {
    id: 'westlake-park',
    name: 'Westlake Park',
    category: 'park',
    coordinates: { lat: 47.6109571, lng: -122.33701459999999 },
    address: '401 Pine St, Seattle, WA 98101, USA',
    description:
      'Centrally located shopping district sitting spot & town square with a play area & fountain.',
  },
  {
    id: 'ravenna-park',
    name: 'Ravenna Park',
    category: 'park',
    coordinates: { lat: 47.668731, lng: -122.3037237 },
    address: '5520 Ravenna Ave NE, Seattle, WA 98105, USA',
    description:
      'Wooded park with features such as tennis courts, hiking trails, athletic fields & a playground.',
  },
  {
    id: 'matthews-beach-park',
    name: 'Matthews Beach Park',
    category: 'park',
    coordinates: { lat: 47.696507999999994, lng: -122.27377619999999 },
    address: '5100 NE 93rd St, Seattle, WA 98115, USA',
    description:
      'Lakefront beach park with lifeguards, a boat launch & facilities, plus hiking paths.',
  },
  {
    id: 'jefferson-park',
    name: 'Jefferson Park',
    category: 'park',
    coordinates: { lat: 47.5687958, lng: -122.3103102 },
    address: '3801 Beacon Ave S, Seattle, WA 98108, USA',
    description:
      'The sprawling site with river & mountain views includes a golf course, community center & skatepark.',
  },
  {
    id: 'log-house-museum',
    name: 'Log House Museum',
    category: 'historic',
    coordinates: { lat: 47.577581699999996, lng: -122.4109352 },
    address: '3003 61st Ave SW, Seattle, WA 98116, USA',
    description:
      'Built in the early 1900s, this log house now has collections & exhibits about the local area.',
  },
  {
    id: 'duwamish-head',
    name: 'Duwamish Head',
    category: 'viewpoint',
    coordinates: { lat: 47.595579099999995, lng: -122.38683700000001 },
    address: 'Duwamish Head, Seattle, WA 98116, USA',
    description:
      "The northernmost point of West Seattle, a traditional Duwamish fishing site long before it became a bustling beach resort in the early 1900s once streetcars connected it to downtown. Now marked by Anchor Park's 5,000-pound anchor, right where Alki Beach begins.",
  },
  {
    id: 'madison-park-beach',
    name: 'Madison Park Beach',
    category: 'park',
    coordinates: { lat: 47.6355817, lng: -122.27671629999999 },
    address: '1900 43rd Ave E, Seattle, WA 98112, USA',
    description:
      "Seasonal swimming beach offers sunbathing, swimming raft, diving boards & children's play area.",
  },
  {
    id: 'leschi-park',
    name: 'Leschi Park',
    category: 'park',
    coordinates: { lat: 47.600774699999995, lng: -122.28806849999998 },
    address: '201 Lakeside Ave S, Seattle, WA 98122, USA',
    description:
      'Historic, hilly park offering a boat launch, tennis court & facilities plus exotic plantings.',
  },
  {
    id: 'montlake-cut',
    name: 'Montlake Cut',
    category: 'landmark',
    coordinates: { lat: 47.6475031, lng: -122.3051365 },
    address: 'Montlake Cut, Seattle, WA, USA',
    description:
      "A half-mile channel connecting Lake Union to Lake Washington, dug by hand starting in 1909 and completed in 1916 — lowering Lake Washington's level by 9 feet in the process. It's crossed by the historic Montlake Bridge and is the site of Seattle's Opening Day boat parade each May.",
  },
    {
    id: 'jose-rizal-park',
    name: 'Dr. Jose Rizal Park',
    category: 'viewpoint',
    coordinates: { lat: 47.592312899999996, lng: -122.31784590000001 },
    address: '1007 12th Ave S, Seattle, WA 98144, USA',
    description:
      'Public green space with views of the bay & downtown plus a small playground & dog off-leash area.',
  },
  {
    id: 'el-centro-de-la-raza',
    name: 'El Centro de la Raza (The Center of People of All Races)',
    category: 'historic',
    coordinates: { lat: 47.580286, lng: -122.311447 },
    address: '2524 16th Ave S, Seattle, WA 98144, USA',
    description:
      "Housed in the former Beacon Hill Elementary School, which Latino and Chicano activists occupied in 1972 to demand it be used for community services rather than left vacant. The three-month occupation, led by Roberto Maestas, ended with the city leasing them the building for $1 a year — it's been a hub for the community ever since.",
  },
  {
    id: 'kubota-garden',
    name: 'Kubota Garden',
    category: 'park',
    coordinates: { lat: 47.5129555, lng: -122.2661745 },
    address: '9817 55th Ave S, Seattle, WA 98118, USA',
    description:
      'Hilly 20-acre Japanese-style garden dating to 1927, with flowers, ponds, waterfalls & a moon bridge.',
  },
  {
    id: 'camp-long',
    name: 'Camp Long',
    category: 'park',
    coordinates: { lat: 47.5556468, lng: -122.37513100000001 },
    address: '5200 35th Ave SW Dawson, Seattle, WA 98126, USA',
    description:
      'Forested ropes course facility featuring both low & high platforms, bridges, swings & wobbly steps.',
  },
  {
    id: 'luna-park',
    name: 'Luna Park',
    category: 'landmark',
    coordinates: { lat: 47.5952493, lng: -122.38746560000001 },
    address: 'Alki Ave SW &, Harbor Ave SW, Seattle, WA 98116, USA',
    description:
      'The only visible remnant of Luna Park, a 12-acre amusement park built on pilings over Elliott Bay in 1907 and nicknamed the "Coney Island of the West." The park closed in 1913 amid scandal and competition, though its saltwater natatorium building stood until burning down in 1931. At low tide, you can still spot the old wooden pilings that once held it up.',
  },
  {
    id: 'hiawatha-park',
    name: 'Hiawatha Playfield',
    category: 'park',
    coordinates: { lat: 47.578077, lng: -122.38531299999998 },
    address: '2700 California Ave SW, Seattle, WA 98116, USA',
    description:
      'Green space featuring a community center, wading pool & several playing fields & courts.',
  },
  {
    id: 'laurelhurst-park',
    name: 'Laurelhurst Park',
    category: 'park',
    coordinates: { lat: 47.6601159, lng: -122.2779859 },
    address: '4544 NE 41st St, Seattle, WA 98105, USA',
    description:
      "A neighborhood park on a peninsula jutting into Union Bay, acquired by Seattle's Parks Department in 1927. The adjacent Laurelhurst Beach Club, open only to neighborhood residents, dates back even earlier, to 1923.",
  },
  {
    id: 'maple-leaf-reservoir-park',
    name: 'Maple Leaf Reservoir Park',
    category: 'park',
    coordinates: { lat: 47.6898896, lng: -122.31519619999999 },
    address: '1020 NE 82nd St, Seattle, WA 98115, USA',
    description:
      'This 16-acre neighborhood park offers a unique play area, plus pathways & athletic fields & courts.',
  },
  {
    id: 'northgate-mall',
    name: 'The District at Northgate',
    category: 'landmark',
    coordinates: { lat: 47.706122699999995, lng: -122.32586490000001 },
    address: '401 NE Northgate Way, Seattle, WA 98125, USA',
    description:
      'Indoor shopping mall with department stores, a play area & a couple dozen eateries.',
  },
  {
    id: 'south-park-bridge',
    name: 'South Park Bridge',
    category: 'landmark',
    coordinates: { lat: 47.5294652, lng: -122.3143904 },
    address: '16th Ave S, Seattle, WA 98108, USA',
    description:
      "A drawbridge over the Duwamish Waterway connecting South Park to Georgetown. The original 1931 bridge was closed in 2010 due to its deteriorating condition, cutting the neighborhood off and causing real hardship for residents, until a replacement — built using salvaged pieces of the old bridge — opened in 2014.",
  },
  {
    id: 'genesee-park',
    name: 'Genesee Park and Playfield',
    category: 'park',
    coordinates: { lat: 47.5655918, lng: -122.2785452 },
    address: '4316 S Genesee St, Seattle, WA 98118, USA',
    description:
      'An expansive, grassy park with soccer fields, walking trails, picnic sites, dog area & playground.',
  },
  {
    id: 'commodore-park',
    name: 'Commodore Park',
    category: 'park',
    coordinates: { lat: 47.665324899999995, lng: -122.4001468 },
    address: '3330 W Commodore Way, Seattle, WA 98107, USA',
    description:
      'Petite city park with grassy hills, benches & a waterfront promenade with scenic canal views.',
  },
    {
    id: 'frye-art-museum',
    name: 'Frye Art Museum',
    category: 'landmark',
    coordinates: { lat: 47.6071992, lng: -122.32414700000001 },
    address: '704 Terry Ave, Seattle, WA 98104, USA',
    description:
      '19th- & 20th-century works by American & European painters plus a range of rotating exhibitions.',
  },
  {
    id: 'volunteer-park-conservatory',
    name: 'Volunteer Park Conservatory',
    category: 'landmark',
    coordinates: { lat: 47.632123, lng: -122.31572800000001 },
    address: '1400 E Galer St, Seattle, WA 98112, USA',
    description:
      'Historic Victorian-style greenhouse featuring unique plants, a gift shop & special events.',
  },
  {
    id: 'ballard-avenue-historic-district',
    name: 'Ballard Avenue Historic District',
    category: 'historic',
    coordinates: { lat: 47.6689593, lng: -122.38552980000001 },
    address: '2208 NW Market St, Seattle, WA 98107, USA',
    description:
      "A four-block stretch of Ballard's original Main Street, designated in 1976 as Seattle's first historic district outside Pioneer Square. The brick buildings date mostly from 1890–1930 and reflect the neighborhood's Scandinavian industrial roots.",
  },
  {
    id: 'madrona-park',
    name: 'Madrona Park',
    category: 'park',
    coordinates: { lat: 47.6102275, lng: -122.28343419999999 },
    address: '853 Lake Washington Blvd, Seattle, WA 98122, USA',
    description:
      'A wooded hillside slopes down to a swimming beach at this Lake Washington park with a jogging trail.',
  },
  {
    id: 'university-bridge',
    name: 'University Bridge',
    category: 'landmark',
    coordinates: { lat: 47.6530136, lng: -122.3201849 },
    address: 'Roosevelt Way NE, Seattle, WA 98105, USA',
    description:
      "A double-leaf bascule bridge carrying traffic across the Ship Canal since 1919, connecting Eastlake to the University District. It's one of the few movable bridges in the Western Hemisphere still crossed by trolleybuses, and on hot days it gets doused with water to keep its steel from expanding and jamming.",
  },
  {
    id: 'good-shepherd-center',
    name: 'Good Shepherd Center',
    category: 'historic',
    coordinates: { lat: 47.664096799999996, lng: -122.33116909999998 },
    address: '4649 Sunnyside Ave N, Seattle, WA 98103, USA',
    description:
      "Built in 1907 as a Catholic home for girls, run by the Sisters of the Good Shepherd until it closed in 1973. Neighbors fought off a plan to turn it into a shopping center, and the city bought the building instead — today it's a community hub with artist housing, a performance space in the old chapel, and the Wallingford Senior Center.",
  },
  {
    id: 'licton-springs-park',
    name: 'Licton Springs Park',
    category: 'park',
    coordinates: { lat: 47.698540099999995, lng: -122.3385591 },
    address: '9536 Ashworth Ave N, Seattle, WA 98103, USA',
    description:
      "A small park marking 'liq'təd' ('painted waters'), a Duwamish healing site where people built sweat lodges and bathed in the mineral springs long before Seattle existed. The city later ran a spa here from the 1930s to the 1960s; in 2019, the spring became Seattle's first landmark designated specifically for its Native cultural significance.",
  },
  {
    id: 'schmitz-preserve-park',
    name: 'Schmitz Preserve Park',
    category: 'park',
    coordinates: { lat: 47.574560899999994, lng: -122.4005692 },
    address: '5551 SW Admiral Wy, Seattle, WA 98116, USA',
    description:
      'Tranquil, 53.1-acre park with hiking paths & nature watching among old-growth forest.',
  },
  {
    id: 'daybreak-star-cultural-center',
    name: 'Daybreak Star Indian Cultural Center',
    category: 'historic',
    coordinates: { lat: 47.668018499999995, lng: -122.41808189999999 },
    address: '5011 Bernie Whitebear Way, Seattle, WA 98199, USA',
    description:
      "Built inside Discovery Park after Native American activists, led by Bernie Whitebear, occupied the former Fort Lawton site in 1970 to reclaim land for their community. It opened in 1977 — the first time Seattle had officially dedicated public land for Native use since its founding — and still hosts pow wows, art, and community programs today.",
  },
  {
    id: 'fauntleroy-ferry-terminal',
    name: 'Fauntleroy Terminal',
    category: 'landmark',
    coordinates: { lat: 47.523199999999996, lng: -122.39547999999998 },
    address: '4829 SW Barton St, Seattle, WA 98136, USA',
    description:
      "A 1950s-era ferry dock serving the 'Triangle Route' between West Seattle, Southworth, and Vashon Island — nearly 3 million riders a year pass through here. It's the smallest, oldest terminal in the Washington State Ferries system and is currently slated for replacement.",
  },
  {
    id: 'me-kwa-mooks-park',
    name: 'Me-Kwa-Mooks Park',
    category: 'park',
    coordinates: { lat: 47.5637293, lng: -122.40589279999999 },
    address: '4430 Beach Dr SW, Seattle, WA 98116, USA',
    description:
      'Minimally developed park with views of Puget Sound, trails & a variety of birds & other wildlife.',
  },
  {
    id: 'the-showbox',
    name: 'The Showbox',
    category: 'historic',
    coordinates: { lat: 47.6085565, lng: -122.33932689999999 },
    address: '1426 1st Ave, Seattle, WA 98101, USA',
    description:
      "Opened in 1939 near Pike Place Market as a jazz-era dance hall, the Showbox has hosted iconic acts across nearly every genre for over 80 years, from the jazz era through grunge. In 2018, a developer's plan to demolish it for a tower sparked a 'Save the Showbox' campaign that drew 90,000 petition signatures, and the building was officially landmarked in 2019.",
  },
];