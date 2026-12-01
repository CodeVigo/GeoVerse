export const coasts = [
  {name:"Gujarat coast", parts:["Gujarat"], color:"#fbbf24", location:"Kachchh, Saurashtra and the Gujarat mainland", feature:"Find the Saurashtra (Kathiawar) peninsula between two gulfs. The Gulf of Kachchh lies to its northwest and the Gulf of Khambhat to its east. The Narmada and Tapi reach the latter through estuaries.", recall:"Deendayal (Kandla) belongs to the Gulf of Kachchh. A question about the Narmada estuary points to the Gulf of Khambhat."},
  {name:"Konkan coast",parts:["Maharashtra","Goa"],color:"#fb923c",location:"Western mainland, centred on Mumbai to Goa",feature:"The Western Ghats run close to the Arabian Sea. Short west-flowing rivers dissect a narrow lowland. Mumbai Harbour and the Mandovi and Zuari estuaries make useful map anchors.",recall:"Travelling south from Mumbai, you reach Goa before the Karnataka coast. Mumbai and Jawaharlal Nehru are separate major ports."},
  {name:"Kannad plain / Kanara",parts:["Karnataka"],color:"#34d399",location:"Karavali, between Goa and Kerala",feature:"Learn Karnataka’s three coastal districts in north-to-south order: Uttara Kannada, Udupi, Dakshina Kannada. Match them with Karwar, Malpe and New Mangalore respectively.",recall:"New Mangalore at Panambur is Karnataka’s operational major port. Old Mangalore is a separate non-major entry. Karwar lies by the Kali estuary."},
  {name:"Malabar coast",parts:["Kerala"],color:"#22d3ee",location:"Southwestern mainland, centred on Kerala",feature:"Barrier spits and narrow openings to the sea create backwaters, locally called kayals. Vembanad and the Kochi harbour system are useful examples. A lagoon is separated from the open sea by a barrier.",recall:"Match Vembanad with Kerala and Chilika with Odisha. Both are coastal water bodies, on opposite sides of the peninsula."},
  {name:"Southern Tamil coast",parts:["Southern Tamil coast"],color:"#f472b6",location:"Kanyakumari towards Point Calimere",feature:"Follow the southern tip east to the Gulf of Mannar and the Pamban–Rameswaram area. Palk Bay lies on the other side of the island chain. Thoothukudi faces the Gulf of Mannar.",recall:"A Tamil Nadu port can face the Gulf of Mannar. The whole state coast is too broad an answer when the question asks for a specific water body."},
  {name:"Coromandel coast",parts:["Tamil Nadu"],color:"#c084fc",location:"Southeastern mainland around Nagapattinam, Puducherry and Chennai",feature:"The Kaveri builds a delta on the southeastern plain. Retreating or northeast monsoon winds bring important October–December rainfall to coastal Tamil Nadu. The historical coastal name can extend into southern Andhra Pradesh.",recall:"Pair Chennai with Coromandel and autumn rainfall. Pair the Kaveri with a delta flowing into the Bay of Bengal."},
  {name:"Andhra coast / Northern Circars",parts:["Andhra Pradesh"],color:"#60a5fa",location:"East coast around the Krishna and Godavari deltas",feature:"Large rivers deposit sediment across a broad, low plain. Kolleru is a freshwater lake between the Krishna and Godavari deltas. Visakhapatnam lies farther north on the same side of India.",recall:"NCERT broadly divides the eastern plain into Northern Circar and Coromandel. Historical Northern Circars and modern Andhra Pradesh have different limits."},
  {name:"Utkal coast",parts:["Odisha"],color:"#e879f9",location:"Odisha, around Chilika and the Mahanadi delta",feature:"The Mahanadi branches across a delta before entering the Bay of Bengal. Chilika is a brackish lagoon southwest of the delta. Paradip lies by the Mahanadi mouth.",recall:"From north to south on the east coast, the great peninsular deltas are Mahanadi, Godavari, Krishna and Kaveri."},
  {name:"Bengal delta coast",parts:["West Bengal"],color:"#a3e635",location:"Hooghly estuary and the Indian Sundarbans",feature:"Tidal channels and mangrove islands occupy the seaward fringe of the Ganga–Brahmaputra delta. A ship can travel inland along the Hooghly to Kolkata. Haldia is its downstream dock complex.",recall:"Identify Kolkata as a riverine port and the Sundarbans as a tidal mangrove landscape. The map highlights a representative mainland stretch."}
];

export const majorPorts = [
  {name:"Deendayal",alias:"Kandla",state:"Gujarat",lng:70.22,lat:23.03,fact:"Tidal port on Kandla Creek, opening to the Gulf of Kachchh. Distinguish it from nearby Mundra."},
  {name:"Mumbai",alias:"Bombay",state:"Maharashtra",lng:72.85,lat:18.95,fact:"A sheltered natural harbour. Across Mumbai Harbour lies the separate Jawaharlal Nehru container port."},
  {name:"Jawaharlal Nehru",alias:"Nhava Sheva / JNPA",state:"Maharashtra",lng:72.95,lat:18.95,fact:"A container gateway on the eastern side of Mumbai Harbour. Nhava Sheva is its familiar exam name."},
  {name:"Mormugao",alias:"Marmagao",state:"Goa",lng:73.8,lat:15.41,fact:"At the mouth of the Zuari estuary. Historically associated with iron-ore exports from Goa."},
  {name:"New Mangalore",alias:"Panambur / Mangaluru",state:"Karnataka",lng:74.81,lat:12.92,fact:"At Panambur in Dakshina Kannada. Karnataka’s major port is distinct from Old Mangalore in the non-major register."},
  {name:"Cochin",alias:"Kochi",state:"Kerala",lng:76.26,lat:9.97,fact:"Natural harbour linked to the Vembanad backwater system. Vallarpadam is its container terminal."},
  {name:"V.O. Chidambaranar",alias:"Tuticorin / Thoothukudi",state:"Tamil Nadu",lng:78.21,lat:8.75,fact:"Faces the Gulf of Mannar on the southeast coast. Older exam maps often use Tuticorin."},
  {name:"Chennai",alias:"Madras",state:"Tamil Nadu",lng:80.3,lat:13.09,fact:"An artificial harbour on the Coromandel coast. Breakwaters shelter it from the open Bay of Bengal."},
  {name:"Kamarajar",alias:"Ennore",state:"Tamil Nadu",lng:80.33,lat:13.25,fact:"North of Chennai. The non-major register also lists an Ennore Minor Port, a separate entry."},
  {name:"Visakhapatnam",alias:"Vizag",state:"Andhra Pradesh",lng:83.29,lat:17.69,fact:"A natural harbour on the Bay of Bengal, sheltered by Dolphin’s Nose. Gangavaram is a separate non-major port nearby."},
  {name:"Paradip",alias:"Paradeep",state:"Odisha",lng:86.69,lat:20.27,fact:"Near the Mahanadi mouth. Compare it with Odisha’s non-major ports of Dhamra and Gopalpur."},
  {name:"Syama Prasad Mookerjee",alias:"Kolkata / Haldia",state:"West Bengal",lng:88.31,lat:22.54,fact:"Riverine major port on the Hooghly. Kolkata Dock System and Haldia Dock Complex belong to one major port."},
  {name:"Vadhavan",alias:"Vadhvan / Wadhwan",state:"Maharashtra",lng:72.68,lat:19.93,fact:"Newly notified major port project near Dahanu in Palghar district. Planned as a deep-draft greenfield port.",project:true},
  {name:"Galathea Bay",alias:"Great Nicobar",state:"Andaman and Nicobar Islands",lng:93.85,lat:6.82,fact:"Newly notified major port project on Great Nicobar for container transshipment. Locate it south of Sri Vijaya Puram (Port Blair).",project:true}
];

export const practice = [
 ["Which coast connects Karwar, Malpe and Mangaluru?","The Kanara coast of Karnataka. The three towns run north to south through Uttara Kannada, Udupi and Dakshina Kannada."],
 ["From north to south, where do the Mahanadi, Krishna, Kaveri and Godavari reach the sea?","Mahanadi, Godavari, Krishna, Kaveri. Each builds a delta on the Bay of Bengal side."],
 ["Which lies between two deltas: Kolleru or Chilika?","Kolleru lies between the Krishna and Godavari deltas. Chilika is a brackish lagoon in Odisha."],
 ["Does Haldia add another port to the major-port count?","No. Haldia Dock Complex and Kolkata Dock System are components of Syama Prasad Mookerjee Port."],
 ["Which coast receives important rainfall in the retreating monsoon?","The Coromandel coast. Northeast monsoon winds pick up moisture over the Bay of Bengal."],
 ["Does a very busy port automatically qualify as a major port?","No. Legal and administrative status decides the category. Mundra appears in the non-major directory and also received the separate mega-port designation in September 2026."],
 ["How did the official coastline increase without India gaining that much land?","Finer survey data and GIS traced more bends in the high-water line. The revised length includes mainland and island coasts."],
 ["Where are the two additional major-port projects in the February 2026 parliamentary answer?","Vadhavan in Maharashtra and Galathea Bay on Great Nicobar. The same answer lists twelve operational major ports."]
];

export const studyPorts = [
  {name:"Mundra",state:"Gujarat",lng:69.72,lat:22.74,fact:"Container gateway on the Gulf of Kachchh. Look for GAPL in the directory and distinguish the separate Mundra (Old) entry."},
  {name:"Alang",state:"Gujarat",lng:72.2,lat:21.4,fact:"Ship-recycling centre on the Gulf of Khambhat side of the Saurashtra peninsula."},
  {name:"Karwar",state:"Karnataka",lng:74.12,lat:14.82,fact:"Uttara Kannada district, near the Kali estuary. Locate it just south of Goa."},
  {name:"Malpe",state:"Karnataka",lng:74.7,lat:13.35,fact:"Fishing harbour in Udupi district. St Mary’s Islands lie offshore."},
  {name:"Old Mangalore",state:"Karnataka",lng:74.84,lat:12.85,fact:"By the Netravati–Gurupura estuary. New Mangalore at Panambur lies farther north."},
  {name:"Vizhinjam",state:"Kerala",lng:76.99,lat:8.38,fact:"Deep-water container transshipment port near Thiruvananthapuram. Transshipment transfers containers between ships."},
  {name:"Karaikal",state:"Puducherry",lng:79.84,lat:10.83,fact:"In the Karaikal enclave of Puducherry on the Tamil coastal plain. Identify the union territory when a question asks for jurisdiction."},
  {name:"Krishnapatnam",state:"Andhra Pradesh",lng:80.13,lat:14.25,fact:"On the Andhra coast near Nellore, south of the Krishna delta."},
  {name:"Gangavaram",state:"Andhra Pradesh",lng:83.23,lat:17.62,fact:"Deep-water port near Visakhapatnam. Only Visakhapatnam appears in the operational major-port list."},
  {name:"Dhamra",state:"Odisha",lng:86.96,lat:20.82,fact:"On the northern Odisha coast near the Brahmani–Baitarani estuarine system. It lies north of Paradip."},
  {name:"Sri Vijaya Puram",state:"Andaman and Nicobar Islands",lng:92.74,lat:11.67,fact:"Formerly Port Blair, on South Andaman. Galathea Bay is on a different island, Great Nicobar."}
];
