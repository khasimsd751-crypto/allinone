// Comprehensive world data with countries, states/regions, and cities

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export const worldData = [
  {
    id: generateId(),
    name: 'India',
    states: [
      { id: generateId(), name: 'Karnataka', cities: ['Bangalore', 'Mysore', 'Mangalore', 'Belagavi'] },
      { id: generateId(), name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nashik', 'Aurangabad'] },
      { id: generateId(), name: 'Uttar Pradesh', cities: ['Lucknow', 'Agra', 'Kanpur', 'Varanasi'] },
      { id: generateId(), name: 'Delhi', cities: ['New Delhi', 'Old Delhi', 'South Delhi'] },
      { id: generateId(), name: 'Tamil Nadu', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Salem'] },
      { id: generateId(), name: 'Telangana', cities: ['Hyderabad', 'Warangal', 'Nizamabad'] },
      { id: generateId(), name: 'Kerala', cities: ['Kochi', 'Thiruvananthapuram', 'Kozhikode'] },
      { id: generateId(), name: 'Punjab', cities: ['Chandigarh', 'Amritsar', 'Ludhiana'] },
    ]
  },
  {
    id: generateId(),
    name: 'United States',
    states: [
      { id: generateId(), name: 'California', cities: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento'] },
      { id: generateId(), name: 'Texas', cities: ['Houston', 'Dallas', 'Austin', 'San Antonio'] },
      { id: generateId(), name: 'New York', cities: ['New York City', 'Buffalo', 'Rochester', 'Albany'] },
      { id: generateId(), name: 'Florida', cities: ['Miami', 'Orlando', 'Tampa', 'Jacksonville'] },
      { id: generateId(), name: 'Illinois', cities: ['Chicago', 'Springfield', 'Peoria'] },
      { id: generateId(), name: 'Pennsylvania', cities: ['Philadelphia', 'Pittsburgh', 'Allentown'] },
      { id: generateId(), name: 'Ohio', cities: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo'] },
      { id: generateId(), name: 'Georgia', cities: ['Atlanta', 'Savannah', 'Augusta'] },
      { id: generateId(), name: 'Washington', cities: ['Seattle', 'Spokane', 'Tacoma'] },
    ]
  },
  {
    id: generateId(),
    name: 'United Kingdom',
    states: [
      { id: generateId(), name: 'England', cities: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Liverpool'] },
      { id: generateId(), name: 'Scotland', cities: ['Edinburgh', 'Glasgow', 'Aberdeen', 'Dundee'] },
      { id: generateId(), name: 'Wales', cities: ['Cardiff', 'Swansea', 'Newport'] },
      { id: generateId(), name: 'Northern Ireland', cities: ['Belfast', 'Derry', 'Armagh'] },
    ]
  },
  {
    id: generateId(),
    name: 'Germany',
    states: [
      { id: generateId(), name: 'Bavaria', cities: ['Munich', 'Nuremberg', 'Augsburg'] },
      { id: generateId(), name: 'North Rhine-Westphalia', cities: ['Cologne', 'Dusseldorf', 'Dortmund'] },
      { id: generateId(), name: 'Berlin', cities: ['Berlin-Mitte', 'Charlottenburg', 'Spandau'] },
      { id: generateId(), name: 'Baden-Württemberg', cities: ['Stuttgart', 'Heidelberg', 'Mannheim'] },
    ]
  },
  {
    id: generateId(),
    name: 'France',
    states: [
      { id: generateId(), name: 'Ile-de-France', cities: ['Paris', 'Versailles', 'Boulogne-Billancourt'] },
      { id: generateId(), name: 'Provence', cities: ['Marseille', 'Aix-en-Provence', 'Toulon'] },
      { id: generateId(), name: 'Rhône-Alpes', cities: ['Lyon', 'Grenoble', 'Saint-Étienne'] },
      { id: generateId(), name: 'Nouvelle-Aquitaine', cities: ['Bordeaux', 'Limoges'] },
    ]
  },
  {
    id: generateId(),
    name: 'Japan',
    states: [
      { id: generateId(), name: 'Tokyo', cities: ['Shinjuku', 'Shibuya', 'Chiyoda', 'Minato'] },
      { id: generateId(), name: 'Osaka', cities: ['Osaka City', 'Kobe', 'Kyoto', 'Sakai'] },
      { id: generateId(), name: 'Kanagawa', cities: ['Yokohama', 'Kawasaki', 'Yokosuka'] },
      { id: generateId(), name: 'Saitama', cities: ['Saitama City', 'Kawagoe', 'Omiya'] },
    ]
  },
  {
    id: generateId(),
    name: 'China',
    states: [
      { id: generateId(), name: 'Beijing', cities: ['Beijing', 'Chaoyang', 'Haidian'] },
      { id: generateId(), name: 'Shanghai', cities: ['Shanghai', 'Pudong', 'Huangpu'] },
      { id: generateId(), name: 'Guangdong', cities: ['Guangzhou', 'Shenzhen', 'Foshan'] },
      { id: generateId(), name: 'Sichuan', cities: ['Chengdu', 'Mianyang', 'Leshan'] },
    ]
  },
  {
    id: generateId(),
    name: 'Canada',
    states: [
      { id: generateId(), name: 'Ontario', cities: ['Toronto', 'Ottawa', 'Hamilton', 'London'] },
      { id: generateId(), name: 'Quebec', cities: ['Montreal', 'Quebec City', 'Gatineau'] },
      { id: generateId(), name: 'British Columbia', cities: ['Vancouver', 'Victoria', 'Surrey'] },
      { id: generateId(), name: 'Alberta', cities: ['Calgary', 'Edmonton', 'Lethbridge'] },
    ]
  },
  {
    id: generateId(),
    name: 'Australia',
    states: [
      { id: generateId(), name: 'New South Wales', cities: ['Sydney', 'Newcastle', 'Wollongong'] },
      { id: generateId(), name: 'Victoria', cities: ['Melbourne', 'Geelong', 'Ballarat'] },
      { id: generateId(), name: 'Queensland', cities: ['Brisbane', 'Gold Coast', 'Cairns'] },
      { id: generateId(), name: 'Western Australia', cities: ['Perth', 'Fremantle', 'Bunbury'] },
    ]
  },
  {
    id: generateId(),
    name: 'Brazil',
    states: [
      { id: generateId(), name: 'São Paulo', cities: ['São Paulo', 'Campinas', 'Santos'] },
      { id: generateId(), name: 'Rio de Janeiro', cities: ['Rio de Janeiro', 'Niterói', 'Duque de Caxias'] },
      { id: generateId(), name: 'Minas Gerais', cities: ['Belo Horizonte', 'Uberlândia', 'Contagem'] },
      { id: generateId(), name: 'Bahia', cities: ['Salvador', 'Feira de Santana', 'Vitória da Conquista'] },
    ]
  },
  {
    id: generateId(),
    name: 'Mexico',
    states: [
      { id: generateId(), name: 'Mexico City', cities: ['Mexico City', 'Coyoacán', 'Benito Juárez'] },
      { id: generateId(), name: 'Jalisco', cities: ['Guadalajara', 'Zapopan', 'Tlaquepaque'] },
      { id: generateId(), name: 'State of Mexico', cities: ['Ecatepec', 'Netzahualcóyotl', 'Toluca'] },
      { id: generateId(), name: 'Veracruz', cities: ['Veracruz', 'Xalapa', 'Coatzacoalcos'] },
    ]
  },
  {
    id: generateId(),
    name: 'Russia',
    states: [
      { id: generateId(), name: 'Moscow Oblast', cities: ['Moscow', 'Mozhaysk', 'Podolsk'] },
      { id: generateId(), name: 'Saint Petersburg', cities: ['Saint Petersburg', 'Peterhof', 'Pushkin'] },
      { id: generateId(), name: 'Novosibirsk', cities: ['Novosibirsk', 'Berdsk', 'Iskitim'] },
      { id: generateId(), name: 'Sverdlovsk', cities: ['Yekaterinburg', 'Nizhny Tagil', 'Pervouralsk'] },
    ]
  },
  {
    id: generateId(),
    name: 'South Korea',
    states: [
      { id: generateId(), name: 'Seoul', cities: ['Seoul', 'Gangnam', 'Jongno'] },
      { id: generateId(), name: 'Busan', cities: ['Busan', 'Haeundae', 'Suyeong'] },
      { id: generateId(), name: 'Gyeonggi', cities: ['Suwon', 'Incheon', 'Goyang'] },
      { id: generateId(), name: 'Gyeongbuk', cities: ['Daegu', 'Gimcheon', 'Gumi'] },
    ]
  },
  {
    id: generateId(),
    name: 'Italy',
    states: [
      { id: generateId(), name: 'Lazio', cities: ['Rome', 'Frascati', 'Velletri'] },
      { id: generateId(), name: 'Lombardy', cities: ['Milan', 'Bergamo', 'Brescia'] },
      { id: generateId(), name: 'Tuscany', cities: ['Florence', 'Pisa', 'Siena'] },
      { id: generateId(), name: 'Campania', cities: ['Naples', 'Salerno', 'Caserta'] },
    ]
  },
  {
    id: generateId(),
    name: 'Spain',
    states: [
      { id: generateId(), name: 'Madrid', cities: ['Madrid', 'Getafe', 'Leganés'] },
      { id: generateId(), name: 'Catalonia', cities: ['Barcelona', 'Girona', 'Lleida'] },
      { id: generateId(), name: 'Andalusia', cities: ['Seville', 'Málaga', 'Granada'] },
      { id: generateId(), name: 'Valencia', cities: ['Valencia', 'Alicante', 'Castellón'] },
    ]
  },
  {
    id: generateId(),
    name: 'Netherlands',
    states: [
      { id: generateId(), name: 'North Holland', cities: ['Amsterdam', 'Haarlem', 'Zaanstad'] },
      { id: generateId(), name: 'South Holland', cities: ['Rotterdam', 'The Hague', 'Delft'] },
      { id: generateId(), name: 'Utrecht', cities: ['Utrecht', 'Amersfoort', 'Zeist'] },
    ]
  },
  {
    id: generateId(),
    name: 'Belgium',
    states: [
      { id: generateId(), name: 'Flanders', cities: ['Antwerp', 'Ghent', 'Bruges'] },
      { id: generateId(), name: 'Wallonia', cities: ['Liège', 'Charleroi', 'Namur'] },
      { id: generateId(), name: 'Brussels', cities: ['Brussels-City', 'Ixelles', 'Etterbeek'] },
    ]
  },
  {
    id: generateId(),
    name: 'Switzerland',
    states: [
      { id: generateId(), name: 'Zurich', cities: ['Zurich', 'Winterthur', 'Dübendorf'] },
      { id: generateId(), name: 'Geneva', cities: ['Geneva', 'Vernier', 'Lancy'] },
      { id: generateId(), name: 'Bern', cities: ['Bern', 'Thun', 'Burgdorf'] },
    ]
  },
  {
    id: generateId(),
    name: 'Sweden',
    states: [
      { id: generateId(), name: 'Stockholm', cities: ['Stockholm', 'Nacka', 'Sundbyberg'] },
      { id: generateId(), name: 'Skåne', cities: ['Malmö', 'Helsingborg', 'Lund'] },
      { id: generateId(), name: 'Västra Götaland', cities: ['Gothenburg', 'Borås', 'Trollhättan'] },
    ]
  },
  {
    id: generateId(),
    name: 'Norway',
    states: [
      { id: generateId(), name: 'Oslo', cities: ['Oslo', 'Bærum', 'Asker'] },
      { id: generateId(), name: 'Hordaland', cities: ['Bergen', 'Stavanger', 'Haugesund'] },
      { id: generateId(), name: 'Trøndelag', cities: ['Trondheim', 'Steinkjer'] },
    ]
  },
  {
    id: generateId(),
    name: 'Poland',
    states: [
      { id: generateId(), name: 'Masovian', cities: ['Warsaw', 'Piaseczno', 'Ostrołęka'] },
      { id: generateId(), name: 'Greater Poland', cities: ['Poznań', 'Kalisz', 'Konin'] },
      { id: generateId(), name: 'Silesian', cities: ['Wrocław', 'Katowice', 'Gliwice'] },
    ]
  },
  {
    id: generateId(),
    name: 'Greece',
    states: [
      { id: generateId(), name: 'Attica', cities: ['Athens', 'Piraeus', 'Glyfada'] },
      { id: generateId(), name: 'Central Macedonia', cities: ['Thessaloniki', 'Serres', 'Drama'] },
      { id: generateId(), name: 'Crete', cities: ['Heraklion', 'Chania', 'Rethymno'] },
    ]
  },
  {
    id: generateId(),
    name: 'Turkey',
    states: [
      { id: generateId(), name: 'Istanbul', cities: ['Istanbul', 'Beyoğlu', 'Fatih'] },
      { id: generateId(), name: 'Ankara', cities: ['Ankara', 'Keçiören', 'Çankaya'] },
      { id: generateId(), name: 'İzmir', cities: ['İzmir', 'Buca', 'Alsancak'] },
    ]
  },
  {
    id: generateId(),
    name: 'Egypt',
    states: [
      { id: generateId(), name: 'Cairo', cities: ['Cairo', 'Giza', 'Helwan'] },
      { id: generateId(), name: 'Alexandria', cities: ['Alexandria', 'Agami', 'Montaza'] },
      { id: generateId(), name: 'Giza', cities: ['Giza City', 'Sheikh Zayed', 'Dokki'] },
    ]
  },
  {
    id: generateId(),
    name: 'South Africa',
    states: [
      { id: generateId(), name: 'Gauteng', cities: ['Johannesburg', 'Pretoria', 'Sandton'] },
      { id: generateId(), name: 'Western Cape', cities: ['Cape Town', 'Stellenbosch', 'Paarl'] },
      { id: generateId(), name: 'KwaZulu-Natal', cities: ['Durban', 'Pietermaritzburg', 'Richards Bay'] },
    ]
  },
  {
    id: generateId(),
    name: 'Nigeria',
    states: [
      { id: generateId(), name: 'Lagos', cities: ['Lagos', 'Ikeja', 'Lekki'] },
      { id: generateId(), name: 'Federal Capital Territory', cities: ['Abuja', 'Garki', 'Wuse'] },
      { id: generateId(), name: 'Oyo', cities: ['Ibadan', 'Ogbomoso', 'Oyo'] },
    ]
  },
  {
    id: generateId(),
    name: 'Kenya',
    states: [
      { id: generateId(), name: 'Nairobi County', cities: ['Nairobi', 'Westlands', 'Karen'] },
      { id: generateId(), name: 'Mombasa County', cities: ['Mombasa', 'Diani', 'Nyali'] },
      { id: generateId(), name: 'Kisumu County', cities: ['Kisumu', 'Kericho', 'Eldoret'] },
    ]
  },
  {
    id: generateId(),
    name: 'Argentina',
    states: [
      { id: generateId(), name: 'Buenos Aires', cities: ['Buenos Aires', 'La Plata', 'Quilmes'] },
      { id: generateId(), name: 'Córdoba', cities: ['Córdoba', 'Villa Carlos Paz', 'Jesús María'] },
      { id: generateId(), name: 'Mendoza', cities: ['Mendoza', 'Godoy Cruz', 'Las Heras'] },
    ]
  },
  {
    id: generateId(),
    name: 'Chile',
    states: [
      { id: generateId(), name: 'Santiago Metropolitan', cities: ['Santiago', 'Puente Alto', 'Las Condes'] },
      { id: generateId(), name: 'Valparaíso', cities: ['Valparaíso', 'Viña del Mar', 'Quilpué'] },
      { id: generateId(), name: 'Bío Bío', cities: ['Concepción', 'Talcahuano', 'Los Ángeles'] },
    ]
  },
  {
    id: generateId(),
    name: 'Colombia',
    states: [
      { id: generateId(), name: 'Bogotá', cities: ['Bogotá', 'Usaquén', 'Chapinero'] },
      { id: generateId(), name: 'Antioquia', cities: ['Medellín', 'Envigado', 'Itagüí'] },
      { id: generateId(), name: 'Valle del Cauca', cities: ['Cali', 'Yumbo', 'Palmira'] },
    ]
  },
  {
    id: generateId(),
    name: 'Peru',
    states: [
      { id: generateId(), name: 'Lima', cities: ['Lima', 'Callao', 'San Isidro'] },
      { id: generateId(), name: 'Arequipa', cities: ['Arequipa', 'Cerro Colorado', 'Alto Selva Alegre'] },
      { id: generateId(), name: 'Cusco', cities: ['Cusco', 'San Jerónimo', 'Poroy'] },
    ]
  },
  {
    id: generateId(),
    name: 'Philippines',
    states: [
      { id: generateId(), name: 'National Capital Region', cities: ['Manila', 'Quezon City', 'Makati'] },
      { id: generateId(), name: 'Calabarzon', cities: ['Calamba', 'Biñan', 'Los Baños'] },
      { id: generateId(), name: 'Central Luzon', cities: ['Angeles', 'Olongapo', 'Cabanatuan'] },
    ]
  },
  {
    id: generateId(),
    name: 'Thailand',
    states: [
      { id: generateId(), name: 'Bangkok', cities: ['Bangkok', 'Sukhumvit', 'Silom'] },
      { id: generateId(), name: 'Chiang Mai', cities: ['Chiang Mai', 'Chiang Rai', 'Lampang'] },
      { id: generateId(), name: 'Rayong', cities: ['Rayong', 'Pattaya', 'Chonburi'] },
    ]
  },
  {
    id: generateId(),
    name: 'Vietnam',
    states: [
      { id: generateId(), name: 'Hanoi', cities: ['Hanoi', 'Hoan Kiem', 'Ba Dinh'] },
      { id: generateId(), name: 'Ho Chi Minh City', cities: ['Ho Chi Minh City', 'Binh Thanh', 'District 1'] },
      { id: generateId(), name: 'Da Nang', cities: ['Da Nang', 'Son Tra', 'Ngu Hanh Son'] },
    ]
  },
  {
    id: generateId(),
    name: 'Indonesia',
    states: [
      { id: generateId(), name: 'Jakarta', cities: ['Jakarta', 'Central Jakarta', 'South Jakarta'] },
      { id: generateId(), name: 'West Java', cities: ['Bandung', 'Bekasi', 'Depok'] },
      { id: generateId(), name: 'East Java', cities: ['Surabaya', 'Malang', 'Sidoarjo'] },
    ]
  },
  {
    id: generateId(),
    name: 'Malaysia',
    states: [
      { id: generateId(), name: 'Federal Territory of Kuala Lumpur', cities: ['Kuala Lumpur', 'Ampang', 'Setapak'] },
      { id: generateId(), name: 'Selangor', cities: ['Shah Alam', 'Klang', 'Petaling Jaya'] },
      { id: generateId(), name: 'Penang', cities: ['George Town', 'Butterworth', 'Bukit Mertajam'] },
    ]
  },
  {
    id: generateId(),
    name: 'Singapore',
    states: [
      { id: generateId(), name: 'Central', cities: ['Marina Bay', 'Raffles Place', 'Chinatown'] },
      { id: generateId(), name: 'East', cities: ['Bedok', 'Tampines', 'Pasir Ris'] },
      { id: generateId(), name: 'West', cities: ['Jurong', 'Choa Chu Kang', 'Bukit Batok'] },
    ]
  },
  {
    id: generateId(),
    name: 'New Zealand',
    states: [
      { id: generateId(), name: 'Auckland', cities: ['Auckland', 'Manukau', 'Waitakere'] },
      { id: generateId(), name: 'Wellington', cities: ['Wellington', 'Lower Hutt', 'Upper Hutt'] },
      { id: generateId(), name: 'Canterbury', cities: ['Christchurch', 'Timaru', 'Ashburton'] },
    ]
  },
  {
    id: generateId(),
    name: 'United Arab Emirates',
    states: [
      { id: generateId(), name: 'Dubai', cities: ['Dubai', 'Deira', 'Bur Dubai'] },
      { id: generateId(), name: 'Abu Dhabi', cities: ['Abu Dhabi', 'Al Ain', 'Jebel Ali'] },
      { id: generateId(), name: 'Sharjah', cities: ['Sharjah', 'Ajman', 'Ras Al Khaimah'] },
    ]
  },
  {
    id: generateId(),
    name: 'Saudi Arabia',
    states: [
      { id: generateId(), name: 'Riyadh', cities: ['Riyadh', 'Al Malaz', 'Al Nakheel'] },
      { id: generateId(), name: 'Mecca', cities: ['Mecca', 'Jeddah', 'Medina'] },
      { id: generateId(), name: 'Eastern Province', cities: ['Dammam', 'Khobar', 'Dhahran'] },
    ]
  },
  {
    id: generateId(),
    name: 'Pakistan',
    states: [
      { id: generateId(), name: 'Punjab', cities: ['Lahore', 'Faisalabad', 'Multan'] },
      { id: generateId(), name: 'Sindh', cities: ['Karachi', 'Hyderabad', 'Sukkur'] },
      { id: generateId(), name: 'Khyber Pakhtunkhwa', cities: ['Peshawar', 'Quetta', 'Mardan'] },
    ]
  },
  {
    id: generateId(),
    name: 'Bangladesh',
    states: [
      { id: generateId(), name: 'Dhaka', cities: ['Dhaka', 'Gazipur', 'Narayanganj'] },
      { id: generateId(), name: 'Chittagong', cities: ['Chittagong', 'Cox\'s Bazar', 'Sylhet'] },
      { id: generateId(), name: 'Khulna', cities: ['Khulna', 'Barisal', 'Rajshahi'] },
    ]
  },
  {
    id: generateId(),
    name: 'Sri Lanka',
    states: [
      { id: generateId(), name: 'Western Province', cities: ['Colombo', 'Kandy', 'Galle'] },
      { id: generateId(), name: 'Central Province', cities: ['Peradeniya', 'Matara', 'Jaffna'] },
      { id: generateId(), name: 'Northern Province', cities: ['Jaffna', 'Mullaitivu', 'Vavuniya'] },
    ]
  },
];

export default worldData;
