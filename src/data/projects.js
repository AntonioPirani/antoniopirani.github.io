/**
 * Projects shown in the Projects page, in display order.
 * @type {{
 *   id: string,
 *   title: string,
 *   icon?: string,
 *   stack: string,
 *   badge?: string,
 *   year: number,
 *   languages: string[],
 *   type: 'web' | 'mobile' | 'desktop' | 'game' | 'backend',
 *   description: string[],
 *   highlights: short bullet points shown after the description.
 *   images?: string[],
 *   links?: { label: string, url: string }[]
 * }[]}
 *
 * id: short name with no spaces, used in the address bar.
 * icon: custom folder icon; the default folder is used if missing.
 * stack: main technologies, shown under the folder.
 * badge: identifier of the technology, on top of the folder
 * year
 * languages: programming languages used, for the filter.
 * type: kind of project, for the filter.
 * description: one string per paragraph.
 * images: screenshots, kept in public/projects/<id>/.
 * links: buttons at the bottom (demo, source code, ...).
 */
export const projects = [
  {
    id: 'portfolio',
    title: 'Portfolio',
    stack: 'React · Vite · CSS',
    badge: '/sprites/icons/react.svg',
    year: 2026,
    languages: ['JavaScript', 'CSS'],
    type: 'web',
    description: [
      'Instead of the usual portfolio page, I wanted to build something more alive. ' +
        'Coming from game development, I turned my portfolio into a small video game set in a pixel-art room. ' +
        'The computer on the desk is the main menu, and when you pick an entry the camera zooms into the monitor ' +
        'and opens that section in a desktop-style file explorer.',
      'I built it with React and Vite, without UI or animation libraries, so the room, the camera, ' +
        'the weather and the windows are all plain components and CSS. The trickiest part was keeping it ' +
        'smooth in Chrome, where scaling a large scene with many transparent layers caused flickering ' +
        'and blank areas. I fixed it by changing how the layers are sent to the GPU and by pausing ' +
        'the animations during the zoom.',
    ],
    highlights: [
      'A camera that zooms from the room into the monitor, with options to reduce motion or skip the zoom.',
      'Live weather and time of day for a chosen city from the Open-Meteo API, with rain, snow, fog, clouds and lightning.',
      'Light, dark and auto themes. Auto can follow the time of day in the room or the visitor’s PC.',
      'Achievements with Windows-style notifications.',
    ],
    images: ['/projects/portfolio/room1.png', '/projects/portfolio/room2.png'],
    links: [
      { label: 'Source code', url: 'https://github.com/AntonioPirani/antoniopirani.github.io' },
    ],
  },
  {
    id: 'order-buddy',
    title: 'Order Buddy',
    stack: 'Swift · SwiftUI · Full stack · REST API',
    badge: '/sprites/icons/swift.svg',
    year: 2023,
    languages: ['Swift'],
    type: 'mobile',
    description: [
      'Order Buddy is an iOS app that lets restaurant guests order from their table without waiting for a waiter. ' +
        'Guests enter their table number, browse the menu, add dishes to a basket with a note for the chef ' +
        'and send the order straight to the kitchen, where the chef sees every order grouped by table.',
      'We built it as a team project at university, with a SwiftUI app talking to a REST backend. ' +
        'The app logs in with a JWT token, loads the menu and the orders from the API with async/await, ' +
        'and registers each device for push notifications so the restaurant can reach it.',
    ],
    highlights: [
      'Two roles in one app, a customer view with menu and basket and a chef view with the incoming orders.',
      'Login with JWT authentication and every request authorised against the backend.',
      'A table session is created when guests sit down, so each order is linked to the right table.',
      'Push notification registration, a camera tab to take and share photos, and a map with the guest’s location.',
    ],
  },
  {
    id: 'paperless-assistant',
    title: 'Paperless assistant',
    stack: 'C# · .NET 8 · WinForms · SQL Server',
    badge: '/sprites/icons/dotnet.svg',
    year: 2025,
    languages: ['C#', 'SQL'],
    type: 'desktop',
    description: [
      'A desktop tool I designed and built on my own for the quality department of a plastics company, ' +
        'to help them move to a paperless document archive. Every raw material needs its technical data sheet, ' +
        'safety data sheet and REACH and RoHS declarations, and keeping track of them for hundreds of products ' +
        'by hand was slow and easy to get wrong.',
      'The app reads the products bought in a given year from the company’s ERP database and asks the document archive ' +
        'through its REST API which certificates are already there. Whatever is missing is saved to a report table, ' +
        'so the team knows exactly what to request from each supplier, and the documents that exist can be downloaded ' +
        'into tidy folders with one click.',
    ],
    highlights: [
      'Yearly check of hundreds of purchased raw materials against four kinds of required documents.',
      'Integration between a SQL Server ERP database and a document archive REST API.',
      'Automatic report of missing certificates, saved back to the database for the quality team.',
      'A product view to look up a single item and see at a glance which documents it has.',
    ],
  },
  {
    id: 'football-questions',
    title: 'Football Questions',
    stack: 'Unity · C#',
    badge: '/sprites/icons/csharp.svg',
    year: 2026,
    languages: ['C#'],
    type: 'game',
    description: [
      'Football Questions is a serious game I developed on my own for a Danish startup. ' +
        'It started as a game about football, where players live through short story moments on the pitch ' +
        'and after each scene answer a question and get an explanation of what really happens. ' +
        'Later I expanded it to other sports, starting with basketball.',
      'I took care of the whole game in Unity, from the scenes and the cutscenes made with Timeline ' +
        'to the UI and the gameplay code in C#. Each level ties together a cutscene, a moment where the player ' +
        'walks to a checkpoint, a question with its feedback and, at the end, a final quiz with a score that can be shared. ' +
        'The game is available in English and Danish and also runs in the browser with a WebGL build.',
    ],
    highlights: [
      'Built from start to finish on my own, covering scenes, cutscenes, UI and code.',
      'A level system driven by data, where each scene sets its own cutscene, objects, question and feedback, so new sports can be added easily.',
      'Cutscenes with Unity Timeline, including a heartbeat soundtrack that replaces the music in the tensest moments.',
      'Full English and Danish localisation, with every answer logged and a final quiz players can share by email.',
    ],
  },
    {
    id: 'noleggiauto',
    title: 'Noleggiauto',
    stack: 'Laravel · PHP · MySQL · jQuery',
    badge: '/sprites/icons/laravel.svg',
    year: 2023,
    languages: ['PHP', 'JavaScript', 'SQL'],
    type: 'web',
    description: [
      'Noleggiauto is a car rental website built for the Web Technologies course at university. ' +
        'Visitors can browse the fleet and filter it by daily price, number of seats and available dates, ' +
        'while registered customers can book a car, change or cancel their bookings and send messages to the staff.',
      'Behind the public site there are separate areas for staff and administrators. ' +
        'Staff members manage the cars in the fleet, and administrators manage the staff, the FAQ ' +
        'and the customer messages, and can follow how many cars are rented each month.',
    ],
    highlights: [
      'Four levels of access, for visitors, customers, staff and administrators, each with its own pages and permissions.',
      'Booking checks that stop a car from being rented twice in the same days, also when an existing booking is changed.',
      'Forms validated with AJAX, so errors appear next to each field without reloading the page.',
      'Address fields filled from a database of Italian provinces and towns, and monthly rental statistics.',
    ],
    links: [
      { label: 'Source code', url: 'https://github.com/AntonioPirani/TecWeb' },
    ],
  },
    {
    id: 'weather-app',
    title: 'WeatherApp',
    stack: 'Java · Spring Boot · REST API · JUnit',
    badge: '/sprites/icons/java.svg',
    year: 2022,
    languages: ['Java'],
    type: 'backend',
    description: [
      'A REST API that tracks the real and perceived temperature of any city, built  ' +
        'for the Object-Oriented Programming course at university. It gets its data from the OpenWeather API ' +
        'and saves the current temperatures to a local history once an hour.',
      'From that history the app can compare today’s temperatures with the past few days and work out ' +
        'the minimum, maximum, average and variance, filtered by hour, day or week. ' +
        'We designed it around interfaces and small classes, so new filters or statistics can be added ' +
        'without touching the rest of the code.',
    ],
    highlights: [
      'Three endpoints in Spring Boot, for the current temperature, a comparison with past days and statistics.',
      'An object-oriented design with interfaces for the service and the statistics and a base class for the filters.',
      'Custom exceptions that return clear JSON messages, for example when a city does not exist.',
      'Unit tests with JUnit and MockMvc, and full JavaDoc documentation.',
    ],
    links: [
      { label: 'Source code', url: 'https://github.com/AntonioPirani/progettoOOP_Fabbri_Pirani' },
    ],
  },
    {
    id: 'brewery-manager',
    title: 'Brewery Manager',
    stack: 'Python · PyQt5 · unittest',
    badge: '/sprites/icons/python.svg',
    year: 2022,
    languages: ['Python'],
    type: 'desktop',
    description: [
      'A desktop application to run a small brewery, built in Python with a PyQt5 interface. ' +
        'Customers have their own area where they can reserve beers and buy them, ' +
        'while the staff use a reserved area to follow production, the warehouse and the orders.',
      'Starting a new batch takes the raw materials out of the warehouse and adds the finished beers to the stock, ' +
        'and every reservation checks that enough beer is available before setting it aside. ' +
        'The code is split into business logic, products and views, with the data saved locally ' +
        'and unit tests for every main feature.',
    ],
    highlights: [
      'Separate areas for customers and staff, with the staff area protected by a password.',
      'Production batches that update raw materials and finished products automatically.',
      'Reservations that check availability and set the quantities aside, followed by purchases with receipts.',
      'A layered design that keeps business logic, products and Qt views apart, with unittest tests for each part.',
    ],
    links: [
      { label: 'Source code', url: 'https://github.com/AntonioPirani/gestioneBirrificio' },
    ],
  },

];