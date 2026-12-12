/* Time Window stories 1–10. Each stage: [title, year, picture, mood, Sunny says, how hard, sound].
   Pictures: "have:x" = already in prototype/img/x.jpg; otherwise a public-domain or CC0 photo still to find. */
window.BOOKS = ["Talking and Learning", "On the Move", "Home and Town", "Making and Creating", "Science and Health"];
window.STORIES = (window.STORIES || []).concat([
{
  n: 1, book: 1, title: "Sending a message", q: "How did people send a message to someone far away?",
  tn: ["Weeks", "1 second"], obj: "An old letter with a stamp",
  st: [
    ["Runners and riders", "Long ago", "A dak runner with a spear and bells (old print)", "wow", "Long, long ago, runners and riders carried messages, passing them on from village to village. In India, dak runners rang bells as they ran!", "Weeks · many runners", "Footsteps and bells"],
    ["Letters and the post", "1840", "have:postman_bike", "happy", "Then came post offices and stamps. A postman collected your letter, and trains carried it far away.", "Days · postman, sorter, train crew", "Stamp thump, train whistle"],
    ["The telegraph", "1844", "A telegraph key", "excited", "Then the telegraph sent dots and dashes along wires. Click, click! But only short words, tapped by an operator.", "Minutes · 2 operators", "Telegraph clicks"],
    ["Email", "1971", "have:computer_woman", "excited", "Then computers sent email. Type, press send, and it arrives anywhere in one second!", "1 second · just you", "Whoosh"],
    ["Now, with AI", "Today", "have:phones", "love", "Now AI helps too! It moves junk mail away by itself, suggests quick replies, types what you say, and translates your message into Grandma's language.", "1 second · you, with an AI helper", "Sparkle chime"]
  ],
  ben: [["Automatic", "Nearly half of all emails are junk. AI spots them and moves them away for you."], ["Easier", "Can't type yet? Speak, and AI writes your words."], ["Smarter", "AI suggests a quick reply, like “See you soon!”"], ["Faster", "AI translates your message in a second."]],
  last: "AI helps you write. You choose the words that sound like you.",
  dig: [["About 2,500 years ago, Persian riders passed messages from station to station, with a fresh horse at each one.", "Encyclopaedia Britannica"], ["India's first telegraph line opened in 1851, near Kolkata.", "Department of Posts / BSNL history"], ["In 1971 Ray Tomlinson sent the first email between computers and chose the @ sign.", "Computer History Museum"]],
  quiz: [["order_sequence", "Put them in order, oldest first", "runner → letter → telegraph → email"], ["choose_one", "What does AI do with junk email?", "Moves it away by itself"], ["match_pairs", "Match each way to its time", "runner ↔ weeks · letter ↔ days · email ↔ 1 second"]]
},
{
  n: 2, book: 1, title: "Talking far away", q: "How did people talk to someone in another town, or another country?",
  tn: ["Shouting and drums", "Talk in any language, face to face"], obj: "An old telephone",
  st: [
    ["Drums and smoke", "Long ago", "Talking drums or a hilltop signal fire (old print)", "wow", "Long ago, people sent signals with drums, horns and smoke from hilltops. Only simple messages could travel.", "Simple signals only", "Drum beats"],
    ["The telephone", "1876", "An old wall telephone with a handle", "excited", "Then the telephone carried real voices along wires! An operator connected every call by hand.", "Minutes to connect · an operator", "Old phone bell ringing"],
    ["Mobile phones", "1973", "An early brick-shaped mobile phone", "happy", "Then phones lost their wires. You could call from the street, a bus, anywhere!", "Seconds · just you", "Ring-ring tone"],
    ["Video calls", "2000s", "have:phones", "love", "Then video calls showed faces. Grandma could see you wave!", "Seconds · see and hear", "Video call pop"],
    ["Now, with AI", "Today", "A phone showing two languages side by side", "excited", "Now AI can translate while you talk, so friends who speak different languages understand each other. It can write captions for people who can't hear, and voice helpers call family when you ask.", "Instant · any language", "Sparkle chime"]
  ],
  ben: [["Smarter", "AI translates your words into another language as you speak."], ["Easier", "Say “Call Grandma”, and the phone does it."], ["Automatic", "Live captions appear by themselves for people who cannot hear."], ["Faster", "No operator, no waiting: talk in a second."]],
  last: "AI can mishear words, so friends ask again kindly.",
  dig: [["In 1876 Alexander Graham Bell made the first telephone call: “Mr. Watson, come here, I want to see you.”", "Library of Congress"], ["In 1973 Martin Cooper made the first call from a handheld mobile phone.", "Computer History Museum"]],
  quiz: [["order_sequence", "Oldest first", "drums → telephone → mobile phone → AI translation"], ["choose_one", "Who connected early telephone calls?", "An operator, by hand"], ["choose_one", "How can AI help two friends who speak different languages?", "It translates as they talk"]]
},
{
  n: 3, book: 1, title: "Finding an answer", q: "Why does the Moon change shape? How did people find answers?",
  tn: ["A trip to the library", "An answer in seconds, then check it"], obj: "An old encyclopedia volume",
  st: [
    ["Asking elders", "Long ago", "Elders telling stories under a tree (painting)", "happy", "Long ago, children asked grandparents and wise people. Answers lived in people's memories.", "Only what people remembered", "Birds and wind"],
    ["Libraries", "Over 2,000 years ago", "have:library", "wow", "Then people built libraries full of books. You walked there and searched shelf by shelf.", "Hours · walk, search, read", "Pages turning"],
    ["Encyclopedias", "1768", "A row of old encyclopedia books", "think", "Then encyclopedias put facts from A to Z in big books at home. Heavy, but handy!", "Minutes · look up the letter", "Heavy book thud"],
    ["Web search", "1990s", "have:typing", "excited", "Then search on the internet found millions of pages in a second. But you still had to read many to find your answer.", "Seconds to search · minutes to read", "Keyboard clicks"],
    ["Now, with AI", "Today", "A phone explaining the Moon with a picture", "love", "Now AI can explain the answer in simple words, with a picture: the Sun lights half the Moon, and we see more or less of it as it goes around Earth. And we check it in a good book!", "Seconds · ask, then check", "Sparkle chime"]
  ],
  ben: [["Faster", "One clear answer in seconds instead of hours of searching."], ["Easier", "Ask in your own words, even by speaking."], ["Smarter", "AI explains step by step, at your level."], ["Automatic", "It can sum up a long page into three short lines."]],
  last: "AI can be wrong, so good finders check in a book or ask a grown-up.",
  dig: [["The Encyclopaedia Britannica was first published in Edinburgh in 1768.", "Encyclopaedia Britannica"], ["The Sun always lights half of the Moon; as the Moon goes around Earth we see different amounts of the sunny half.", "NASA"]],
  quiz: [["order_sequence", "Oldest first", "elders → library → encyclopedia → web search → AI"], ["choose_one", "What lights up the Moon?", "The Sun"], ["choose_one", "After AI answers, what do good finders do?", "Check it"]]
},
{
  n: 4, book: 1, title: "Going to school", q: "How did children learn long ago, and how does AI help now?",
  tn: ["One teacher for everyone", "Practice made just for you"], obj: "A school slate",
  st: [
    ["Verandah schools", "Long ago", "A village verandah (thinnai) school (old print)", "happy", "Long ago in Tamil Nadu, children learned on the verandah of a house, called a thinnai school. They wrote letters in sand!", "One teacher · many children", "Children reciting"],
    ["Slates and chalk", "1800s", "have:classroom", "wow", "Then classrooms had slates and chalk. The teacher checked every slate by hand.", "Hours of checking", "Chalk squeak"],
    ["Machines check tests", "1937", "A bubble answer sheet and pencil", "excited", "Then machines learned to read pencil marks on answer sheets. Piles of tests were checked fast!", "Minutes to check a pile", "Machine whirr"],
    ["Computers in class", "1990s", "have:computer_woman", "think", "Then computers came to schools. Children could type, draw and find facts.", "One lesson for the whole class", "Computer startup chime"],
    ["Now, with AI", "Today", "A tablet giving a picture hint", "love", "Now AI can give each child practice at their own level. Too easy? A harder one. Stuck? A hint. The teacher sees who needs help!", "Practice just for you", "Sparkle chime"]
  ],
  ben: [["Smarter", "Practice changes to fit each child: not too easy, not too hard."], ["Faster", "Answers are checked instantly, so you learn from mistakes right away."], ["Easier", "AI can read a lesson aloud or explain it another way."], ["Automatic", "Teachers see who needs help, without checking every page."]],
  last: "AI helps you practise. Learning happens in your own head, and teachers still help.",
  dig: [["Thinnai schools were small village schools held on the raised verandah of a house in South India.", "Tamil Nadu school history (State Council of Educational Research and Training)"], ["In 1937 IBM began selling the 805 Test Scoring Machine, based on an idea by a teacher, Reynold Johnson.", "IBM History"]],
  quiz: [["order_sequence", "Oldest first", "verandah school → slate → test machine → AI practice"], ["choose_one", "What can AI do when a question is too hard?", "Give a hint or an easier question"], ["choose_one", "Where does learning happen?", "In your head"]]
},
{
  n: 5, book: 1, title: "Reading and writing for everyone", q: "How can people who cannot see or hear well read and talk?",
  tn: ["Waiting for someone to read to you", "Your phone reads and describes the world"], obj: "A Braille book",
  st: [
    ["Someone reads to you", "Long ago", "A person reading aloud (painting)", "think", "Long ago, a person who could not see had to wait for someone to read to them.", "Always need a helper", "Quiet room"],
    ["Braille", "1824", "Braille dots on paper (close-up)", "wow", "Then Louis Braille, who was blind, invented raised dots you read with your fingers. He was only 15!", "Read alone · special books", "Paper rustle"],
    ["Talking books", "1930s", "An old record player playing a talking book", "happy", "Then talking books recorded people reading whole stories aloud.", "Only recorded books", "Record crackle"],
    ["Screen readers", "1990s", "A computer reading text aloud with headphones", "excited", "Then computers read the words on a screen out loud.", "Only typed words", "Robot-like voice beep"],
    ["Now, with AI", "Today", "A phone camera pointed at a street sign", "love", "Now AI can look through a phone camera and say what it sees: a bus number, a menu, a friend's smile. It writes live captions for people who can't hear, and turns speech into text.", "Instant · anywhere", "Sparkle chime"]
  ],
  ben: [["Easier", "Point the phone at a sign, and AI reads it aloud."], ["Smarter", "AI can describe a photo: “Two children playing football.”"], ["Automatic", "Captions appear on videos by themselves."], ["Faster", "No waiting for a helper: read anything, anytime."]],
  last: "AI opens doors for everyone. People check that it describes things correctly.",
  dig: [["Louis Braille published his raised-dot system in 1829, after starting work on it as a teenager in 1824.", "Royal National Institute of Blind People"], ["Talking books for blind readers began in the 1930s on long-playing records.", "American Foundation for the Blind"]],
  quiz: [["choose_one", "How old was Louis Braille when he invented his dots?", "15"], ["order_sequence", "Oldest first", "Braille → talking book → screen reader → AI camera"], ["choose_one", "What can AI do through a phone camera?", "Say what it sees"]]
},
{
  n: 6, book: 2, title: "Finding the way", q: "How did travellers know which way to go?",
  tn: ["Stars and guesses", "A map that knows where you are"], obj: "An old compass",
  st: [
    ["The stars", "Long ago", "A starry night sky (NASA)", "wow", "Long ago, sailors and travellers followed the stars at night. The North Star always showed the way.", "Only on clear nights", "Waves and wind"],
    ["The compass", "Over 900 years ago", "An old magnetic compass", "happy", "Then the compass pointed north, day or night, even in clouds!", "Any weather · still need a map", "Needle spin"],
    ["Paper maps", "1500s", "An old paper map", "think", "Then paper maps showed roads, rivers and towns. You had to find yourself on it!", "Easy to get lost", "Paper unfolding"],
    ["GPS", "1995", "A satellite above Earth (NASA)", "excited", "Then satellites in space helped devices know exactly where you are, anywhere on Earth.", "A dot on the map", "Satellite beep"],
    ["Now, with AI", "Today", "A map app showing a faster road around traffic", "love", "Now AI looks at traffic from millions of trips and finds a faster road around jams. It tells you when you'll arrive!", "Best road · on time", "Sparkle chime"]
  ],
  ben: [["Smarter", "AI finds a faster road around traffic jams."], ["Faster", "It tells you exactly when you'll arrive."], ["Easier", "Spoken directions: “Turn left in 100 metres.”"], ["Safer", "It warns about closed roads and accidents ahead."]],
  last: "AI picks a road. People still read signs and watch where they go.",
  dig: [["GPS uses about 30 satellites; your phone listens to at least 4 of them to find where you are.", "GPS.gov"], ["Sailors in China used magnetic compasses at sea more than 900 years ago.", "Smithsonian"]],
  quiz: [["order_sequence", "Oldest first", "stars → compass → paper map → GPS → AI routes"], ["choose_one", "How many satellites does a phone need to find you?", "At least 4"], ["choose_one", "How does AI find a faster road?", "It looks at traffic from many trips"]]
},
{
  n: 7, book: 2, title: "Driving", q: "How did people travel to the next town?",
  tn: ["A whole day on a cart", "Under an hour, in a car that helps keep you safe"], obj: "A toy bullock cart",
  st: [
    ["Walking and carts", "Long ago", "A bullock cart on a village road", "happy", "Long ago, people walked or rode in carts pulled by bullocks and horses. Slow and bumpy!", "A whole day to the next town", "Cart wheels, bullock bells"],
    ["The first cars", "1886", "Carl Benz's first motor car", "wow", "Then Carl Benz built a car with an engine! No animals needed. But roads were few, and you started it by hand.", "As fast as a bicycle · very few cars", "Put-put engine"],
    ["Cars for everyone", "1908", "A Ford Model T and a factory line", "excited", "Then factories made cars quickly, so many families could buy one. Traffic lights kept roads safe.", "Much faster · millions of cars", "Factory clank, car horn"],
    ["Computers in cars", "1990s", "A car dashboard with a map screen", "think", "Then small computers went inside cars. They helped brakes stop safely and showed maps.", "Driver does everything, with helpers", "Beep beep"],
    ["Now, with AI", "Today", "A car with cameras and sensors", "love", "Now AI watches the road with cameras. It can brake by itself if something is suddenly in front, keep the car in its lane, and park. In some cities, taxis even drive themselves!", "Driver helped by AI", "Sparkle chime"]
  ],
  ben: [["Safer", "If someone steps onto the road, the car can brake by itself, faster than a person can react."], ["Automatic", "The car can park itself and keep a safe gap."], ["Easier", "Long drives are less tiring with AI helping steer."], ["Smarter", "AI finds a road around traffic jams."]],
  last: "AI helps drive. Grown-ups stay in charge of the car and keep watching.",
  dig: [["Carl Benz built the first car with a petrol engine in 1886, in Germany.", "Mercedes-Benz Museum"], ["Henry Ford's moving assembly line (1913) cut the time to build a Model T from about 12 hours to about 90 minutes.", "The Henry Ford"]],
  quiz: [["order_sequence", "Oldest first", "bullock cart → first car → cars for everyone → car with AI"], ["choose_one", "What can a car with AI do by itself?", "Brake if something is suddenly in front"], ["sort_groups", "AI can help / People decide", "braking, parking / where to go, being careful"]]
},
{
  n: 8, book: 2, title: "Travelling by train", q: "How did people catch a train and know when it would come?",
  tn: ["Long queues and paper tickets", "Book on a phone, know exactly when the train comes"], obj: "An old cardboard train ticket",
  st: [
    ["The first trains", "1853", "An early steam train (old print)", "wow", "In 1853, India's first passenger train ran from Bombay to Thane. Choo choo! Steam engines pulled the carriages.", "A new adventure", "Steam whistle"],
    ["Flags and signals", "1800s", "A station master with a flag and lamp", "happy", "Station masters waved flags and lamps, and telegraph messages told the next station a train was coming.", "People watched every train", "Bell and flag flap"],
    ["Paper tickets and queues", "1900s", "A busy ticket counter (old photo)", "think", "You stood in a long line, and a clerk wrote your seat in a big book by hand.", "Hours in the queue", "Crowd murmur"],
    ["Computer tickets", "1986", "A printed computer train ticket", "excited", "In 1986, Indian Railways began booking seats by computer. Later you could book on the internet from home!", "Minutes · from home", "Printer buzz"],
    ["Now, with AI", "Today", "A phone app showing a live train position", "love", "Now AI helps predict when your train will arrive, spots parts that need fixing before they break, and some metro trains drive themselves!", "Live times · safer trains", "Sparkle chime"]
  ],
  ben: [["Safer", "AI listens to wheels and tracks and warns engineers before a part breaks."], ["Smarter", "It predicts delays, so you know when your train will really come."], ["Automatic", "Some metro lines run without a driver, guided by computers."], ["Easier", "Book a ticket on a phone in a minute."]],
  last: "AI helps trains run safely. Engineers and staff check and decide.",
  dig: [["India's first passenger train ran from Bombay (Mumbai) to Thane on 16 April 1853.", "Indian Railways"], ["Computerised seat booking began at New Delhi in 1986.", "Press Information Bureau, Government of India"]],
  quiz: [["order_sequence", "Oldest first", "steam train → paper ticket → computer ticket → AI train times"], ["choose_one", "How does AI keep trains safe?", "It spots parts that need fixing early"], ["choose_one", "Where did India's first passenger train run?", "Bombay to Thane"]]
},
{
  n: 9, book: 2, title: "Flying", q: "How did people learn to fly, and how does AI help planes today?",
  tn: ["Dreaming like birds", "Safe flights planned around storms"], obj: "A model aeroplane",
  st: [
    ["Dreams and kites", "Long ago", "Kites in the sky; a bird in flight", "think", "Long ago, people watched birds and flew kites, dreaming of flying too.", "Only dreams", "Wind whoosh"],
    ["The first plane", "1903", "The Wright brothers' first flight (old photo)", "wow", "In 1903, the Wright brothers flew the first powered plane. It flew for 12 seconds!", "12 seconds · 1 pilot", "Propeller buzz"],
    ["Autopilot", "1914", "An old aeroplane cockpit", "excited", "Then inventors made an autopilot that kept the plane steady, so pilots could rest their hands.", "Pilots watch everything", "Engine hum"],
    ["Jet airliners", "1950s", "A jet airliner taking off", "happy", "Then jet airliners carried hundreds of people across the world in hours.", "Hours, not weeks", "Jet roar"],
    ["Now, with AI", "Today", "A plane on a weather map avoiding a storm", "love", "Now AI helps plan routes around storms, saves fuel, and spots engine parts that need checking. Pilots are always in charge!", "Safer, greener flights", "Sparkle chime"]
  ],
  ben: [["Safer", "AI watches engine data and tells engineers what to check before a flight."], ["Smarter", "It plans routes around storms and strong winds."], ["Greener", "Better routes use less fuel and make less pollution."], ["Automatic", "Autopilot keeps the plane steady on long flights."]],
  last: "AI helps fly. Pilots and air traffic controllers decide.",
  dig: [["On 17 December 1903 the Wright brothers made the first powered, controlled flight. It lasted 12 seconds.", "Smithsonian National Air and Space Museum"], ["In 1914 Lawrence Sperry showed an autopilot in Paris by flying with his hands in the air.", "Smithsonian National Air and Space Museum"]],
  quiz: [["choose_one", "How long was the first powered flight?", "12 seconds"], ["order_sequence", "Oldest first", "kites → Wright plane → jet airliner → AI flight plans"], ["choose_one", "Who is in charge of the plane?", "The pilots"]]
},
{
  n: 10, book: 2, title: "Delivering parcels", q: "How did a parcel get from one city to another?",
  tn: ["Weeks on horseback", "Tomorrow, tracked to your door"], obj: "An old parcel tag",
  st: [
    ["Horses and riders", "1860", "Pony Express rider (old print)", "wow", "Long ago, riders on fast horses carried mail across wild land, swapping horses at every station.", "About 10 days across a country", "Galloping hooves"],
    ["Trains and trucks", "1900s", "have:mail_train", "happy", "Then trains and trucks carried mountains of parcels. People sorted every one by hand.", "Days · lots of sorting", "Truck engine"],
    ["Barcodes and tracking", "1990s", "A parcel with a barcode label", "excited", "Then every parcel got a barcode. Beep! Computers knew where it was at every step.", "You could track it", "Scanner beep"],
    ["Online orders", "2000s", "A delivery van at a door", "think", "Then people ordered online, and parcels came to the door. Warehouses got very busy!", "A few days", "Doorbell"],
    ["Now, with AI", "Today", "Warehouse robots carrying shelves", "love", "Now robots carry shelves to packers, AI plans the fastest delivery route, and in some places drones fly small parcels!", "Next day · tracked live", "Sparkle chime"]
  ],
  ben: [["Faster", "AI plans the shortest route for every van, so parcels arrive sooner."], ["Automatic", "Warehouse robots bring shelves to people, so no one walks miles."], ["Smarter", "AI guesses what people will order and keeps it ready nearby."], ["Greener", "Shorter routes use less fuel."]],
  last: "AI plans the trip. Delivery people bring it with a smile.",
  dig: [["The Pony Express (1860–1861) carried mail about 3,000 km across the USA in about 10 days.", "Smithsonian National Postal Museum"], ["Barcodes on parcels let computers track every step of a delivery.", "Smithsonian National Postal Museum"]],
  quiz: [["order_sequence", "Oldest first", "horse rider → truck → barcode → warehouse robot"], ["choose_one", "What does AI plan for delivery vans?", "The fastest route"], ["choose_one", "What tells computers where a parcel is?", "Its barcode"]]
}
]);
