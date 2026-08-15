# GPS Ride Booking Demo — Complete Development Prompt

Build a complete, polished **Rapido-style ride-booking UI demo** using **React + Vite + JavaScript**.

This is currently a **frontend-only demonstration project**. Do NOT create or use a backend, database, Spring Boot, Firebase, authentication server, or payment backend.

The application should simulate the complete customer ride-booking experience using React state, local demo data, browser GPS, OpenStreetMap, Leaflet, Nominatim, and OSRM.

The architecture must be clean enough that a backend and mobile application can be added later without completely rewriting the frontend.

---

# 1. PROJECT GOAL

Create a modern ride-booking web application inspired by apps such as Rapido.

The user should be able to:

1. Open the application.
2. See an interactive map.
3. Allow browser location access.
4. See their current location on the map.
5. Search/select a destination.
6. See the destination on the map.
7. Calculate and display a road route.
8. See distance and estimated travel time.
9. Select a vehicle type.
10. See an estimated fare.
11. Request a ride.
12. See a simulated driver search.
13. Get assigned a fake nearby driver.
14. See the driver moving toward the user.
15. See the driver arrive.
16. Start a simulated ride.
17. See the ride progress.
18. Complete the ride.
19. See the final fare and rating screen.

Everything should work without a backend.

---

# 2. TECHNOLOGY STACK

Use:

- React
- Vite
- JavaScript
- CSS
- Leaflet
- React Leaflet
- OpenStreetMap
- Browser Geolocation API
- Nominatim for geocoding/search
- OSRM for routing
- React state/hooks
- localStorage where useful

Do NOT use:

- Spring Boot
- Java backend
- PostgreSQL
- MySQL
- MongoDB
- Firebase
- Supabase
- Redis
- Docker
- authentication backend
- payment gateway
- external ride-booking backend

The project should run entirely from the React development server.

---

# 3. IMPORTANT FUTURE REQUIREMENT

The application may later be converted into:

1. Customer Android/iOS application
2. Driver Android/iOS application
3. Admin web application
4. Real backend
5. Real-time driver tracking
6. Real payments

Therefore, design the frontend cleanly.

Do not put the entire application inside App.jsx.

Separate:

- UI components
- pages
- map functionality
- location functionality
- routing functionality
- fare calculation
- driver simulation
- ride state management
- demo data
- API/service functions

The current frontend should be easy to connect to a backend later.

---

# 4. PROJECT STRUCTURE

Use a structure similar to:

src/
│
├── components/
│   ├── Header/
│   ├── Map/
│   ├── LocationSearch/
│   ├── VehicleSelector/
│   ├── RideSummary/
│   ├── DriverCard/
│   ├── BottomSheet/
│   ├── RideStatus/
│   └── Loading/
│
├── pages/
│   ├── Home/
│   ├── Booking/
│   └── Ride/
│
├── services/
│   ├── geocoding.js
│   ├── routing.js
│   └── location.js
│
├── data/
│   ├── drivers.js
│   └── vehicles.js
│
├── hooks/
│   ├── useLocation.js
│   └── useRide.js
│
├── utils/
│   ├── fare.js
│   ├── distance.js
│   └── format.js
│
├── styles/
│   └── ...
│
├── App.jsx
├── main.jsx
└── index.css

Keep components reusable.

---

# 5. DESIGN REQUIREMENTS

The UI should look like a real modern ride-booking application.

Do NOT make it look like a basic developer demo.

Use:

- clean spacing
- rounded cards
- subtle shadows
- modern typography
- smooth transitions
- responsive layout
- clear hierarchy
- map-focused interface
- mobile-first design

The design should feel suitable for a transportation application.

Do not copy Rapido's exact branding, logo, colors, or copyrighted UI.

Create an original brand name such as:

"RideGo"

Use the name consistently throughout the demo.

---

# 6. RESPONSIVE DESIGN

The website must work properly on:

- desktop
- laptop
- tablet
- mobile browser

Mobile should be treated as the primary design consideration because the application may later become a mobile app.

Desktop layout:

- large map
- floating booking panel
- top navigation
- ride information cards

Mobile layout:

- full-screen map
- compact top header
- floating location/search controls
- bottom sheet for booking
- large touch-friendly buttons
- no tiny controls

Do not create horizontal scrolling.

---

# 7. MAIN SCREEN

Create a Home screen containing:

## Header

Display:

"RideGo"

Include:

- logo/icon
- location indicator
- menu button

Keep the header compact on mobile.

---

# 8. MAP

Use:

- Leaflet
- React Leaflet
- OpenStreetMap tiles

The map should occupy most of the screen.

Show:

- current user location
- destination
- drivers
- route
- pickup marker
- destination marker

Use custom marker icons where appropriate.

Make sure Leaflet's CSS is correctly imported.

OpenStreetMap attribution must be displayed correctly.

---

# 9. CURRENT LOCATION

Use the browser Geolocation API.

Use:

navigator.geolocation

The application should request location permission.

When permission is granted:

1. Get latitude.
2. Get longitude.
3. Center the map.
4. Show the user marker.

Display:

"Your current location"

If GPS permission is denied:

Show a friendly message:

"Location permission is required to automatically detect your pickup location."

Provide a fallback:

"Use Demo Location"

The demo location should allow the application to continue working.

Do not break the application if GPS is unavailable.

---

# 10. DEMO LOCATION

Create a fixed demo location for testing.

Example:

Bengaluru, India.

Use a reasonable latitude and longitude.

Provide a button:

"Use Demo Location"

When clicked:

- set demo latitude/longitude
- move map to the demo location
- set it as pickup location

Do not rely entirely on real GPS because the application needs to work during demonstrations.

---

# 11. PICKUP LOCATION

Allow the user to use:

1. Current GPS location
2. Demo location

Display pickup information in a card.

Example:

Pickup

"Current Location"

or

"Bengaluru"

The pickup location should be represented internally by:

{
  latitude,
  longitude,
  name
}

Keep this structure reusable for future backend integration.

---

# 12. DESTINATION SEARCH

Create a destination search component.

Example:

"Where do you want to go?"

When the user types a destination:

Use Nominatim geocoding.

The search should return location suggestions.

Display suggestions in a dropdown.

Example:

Electronic City
Bengaluru, Karnataka

Koramangala
Bengaluru, Karnataka

MG Road
Bengaluru, Karnataka

When the user selects a result:

- save destination coordinates
- display destination marker
- move/fit the map appropriately
- continue to route calculation

IMPORTANT:

Do not implement aggressive autocomplete requests.

Debounce search requests.

Handle Nominatim failures gracefully.

Do not expose an application as a heavy production consumer of public Nominatim infrastructure.

---

# 13. ROUTING

Use OSRM for route calculation.

Input:

Pickup latitude/longitude

Destination latitude/longitude

Get:

- route coordinates
- distance
- estimated duration

Display the route on Leaflet using a Polyline.

Example:

Pickup
  ↓
road route
  ↓
Destination

The route should follow actual roads rather than drawing a straight line.

---

# 14. ROUTE INFORMATION

After route calculation, display:

Distance:

"8.4 km"

Estimated duration:

"24 min"

Do not display route information until a valid destination is selected.

If routing fails:

Show:

"Unable to calculate route. Please try again."

Do not crash the application.

---

# 15. VEHICLE TYPES

Create demo vehicle options.

Example:

## Bike

Icon: motorcycle

Fare:

₹30 base fare

₹12/km

## Auto

Icon: auto rickshaw

Fare:

₹40 base fare

₹15/km

## Cab

Icon: car

Fare:

₹60 base fare

₹20/km

The user can select one.

The selected vehicle should have a visually obvious selected state.

---

# 16. FARE CALCULATION

Create a dedicated utility:

utils/fare.js

Do not hard-code fare calculations inside UI components.

Use:

fare = baseFare + distanceKm × pricePerKm

Round the result to a sensible integer.

Example:

Bike:

base = ₹30

perKm = ₹12

distance = 8.4 km

fare ≈ ₹131

Show:

Estimated Fare

₹131

Make the fare calculation reusable.

---

# 17. RIDE BOOKING FLOW

The application should use a clear ride state machine.

Use states similar to:

IDLE

LOCATION_SELECTED

DESTINATION_SELECTED

ROUTE_CALCULATED

VEHICLE_SELECTED

SEARCHING_DRIVER

DRIVER_ASSIGNED

DRIVER_ARRIVING

DRIVER_ARRIVED

RIDE_STARTED

RIDE_IN_PROGRESS

RIDE_COMPLETED

Do not scatter unrelated boolean states everywhere if a clean state machine/state enum can be used.

---

# 18. BOOK RIDE BUTTON

Before booking:

Display:

"Book Ride"

Disable the button if:

- pickup is missing
- destination is missing
- route is unavailable
- vehicle is not selected

When clicked:

Change state to:

SEARCHING_DRIVER

Show a searching animation.

Example:

"Finding your driver..."

Display animated loading indicators.

---

# 19. FAKE DRIVERS

Create demo driver data.

Example:

const drivers = [
  {
    id: 1,
    name: "Rahul",
    rating: 4.8,
    vehicle: "Honda Activa",
    vehicleNumber: "KA 01 AB 1234",
    latitude: ...,
    longitude: ...,
    status: "AVAILABLE"
  },
  ...
]

Create at least 5 fake drivers.

The drivers should appear around the demo pickup location.

Use realistic but fake information.

Do not use real people's personal information.

---

# 20. DRIVER SEARCH SIMULATION

When the user clicks "Book Ride":

Show:

"Finding nearby drivers..."

Wait approximately 2–4 seconds.

Then select the nearest available demo driver.

Change state:

DRIVER_ASSIGNED

Display:

"Driver found"

Driver information:

- name
- rating
- vehicle
- vehicle number
- estimated arrival time

Example:

Rahul

⭐ 4.8

Honda Activa

KA 01 AB 1234

Arriving in 3 min

---

# 21. DRIVER MOVEMENT SIMULATION

This is an important visual feature.

Do NOT require a real driver's phone.

Simulate the driver moving toward the pickup location.

The driver's marker should gradually move toward the pickup.

Example:

Position 1:

🛵

Position 2:

  🛵

Position 3:

    🛵

Position 4:

      🛵

Pickup:

        📍

Update the marker periodically.

Use React state and timers.

Clean up timers when the component unmounts or ride state changes.

Do not create memory leaks.

---

# 22. DRIVER ARRIVAL

When the simulated driver reaches the pickup area:

Change state:

DRIVER_ARRIVED

Show:

"Your driver has arrived"

Display:

"Rahul is waiting at your pickup location."

Button:

"Start Ride"

---

# 23. START RIDE

When "Start Ride" is clicked:

Change state:

RIDE_STARTED

Then:

RIDE_IN_PROGRESS

The map should now focus on the route from pickup to destination.

The driver marker should move along the route.

---

# 24. SIMULATED RIDE MOVEMENT

Use the OSRM route coordinates.

The fake driver should move through the route coordinates.

For example:

Route:

P1 → P2 → P3 → P4 → P5 → ... → Destination

Move the driver marker along these points.

Display:

"Ride in progress"

Show:

- remaining distance
- estimated remaining time
- destination

---

# 25. RIDE COMPLETION

When the simulated driver reaches the destination:

Change state:

RIDE_COMPLETED

Show a completion screen:

"Ride Completed"

Display:

Total distance

Total fare

Vehicle

Driver

Trip duration

Then:

"Rate your ride"

Provide:

★★★★★

Allow the user to select a rating.

---

# 26. RIDE HISTORY

Since there is no backend, maintain a small demo ride history in React/localStorage.

Example:

Recent Rides

Bengaluru → Electronic City
₹131
8.4 km

Bengaluru → Koramangala
₹96
6.1 km

The user should be able to open a ride history panel.

Do not build a backend for this.

---

# 27. LOCAL STORAGE

Use localStorage only where useful.

Possible values:

- selected vehicle
- theme
- recent destinations
- completed demo rides

Do not store sensitive information.

Create a small storage utility rather than scattering localStorage calls throughout the application.

---

# 28. ERROR HANDLING

Handle:

- GPS permission denied
- GPS unavailable
- Nominatim request failure
- OSRM request failure
- invalid destination
- no route found
- network unavailable

The application should never show a blank screen because an external API failed.

Show user-friendly messages.

---

# 29. LOADING STATES

Every asynchronous operation needs an appropriate loading state.

Examples:

GPS:

"Detecting your location..."

Search:

"Searching locations..."

Route:

"Calculating route..."

Driver:

"Finding nearby drivers..."

Do not leave the user wondering whether the application is working.

---

# 30. MOBILE-FIRST UX

The application should be comfortable to use with one hand.

On mobile:

- map fills the background
- controls float above map
- booking panel appears as bottom sheet
- buttons are large enough for touch
- avoid tiny icons
- avoid excessive text
- maintain clear spacing

The booking panel should be draggable-looking even if actual dragging is not implemented initially.

---

# 31. DESKTOP UX

On desktop:

- map fills the page
- booking panel can appear on the left or bottom-left
- driver information can appear in a floating card
- route remains visible
- controls should not cover important map information

---

# 32. RESPONSIVE BREAKPOINTS

Use responsive CSS.

At minimum support:

- mobile: below 768px
- tablet: 768px–1024px
- desktop: above 1024px

Do not make mobile simply a scaled-down desktop UI.

Actually redesign the layout for mobile.

---

# 33. ACCESSIBILITY

Use:

- semantic HTML
- button elements for clickable actions
- labels for inputs
- aria-label where appropriate
- keyboard navigation where practical
- visible focus states
- sufficient text contrast

Do not use clickable divs when a button is appropriate.

---

# 34. UI ANIMATIONS

Use subtle animations for:

- driver movement
- searching
- bottom sheet transitions
- button state changes
- route loading
- ride status changes
- toast notifications

Do not overuse animations.

The application should feel smooth, not like a game.

---

# 35. MAP CONTROLS

Provide:

- zoom controls
- "Locate Me" button
- map recenter button

When clicking "Locate Me":

- request/get current GPS
- update pickup
- center map

---

# 36. COMPONENT DESIGN

Create reusable components.

For example:

MapView

LocationSearch

PickupCard

DestinationSearch

VehicleSelector

FareCard

DriverCard

RideStatusCard

RideSummary

RatingSelector

BottomSheet

Do not make giant components.

Each component should have one clear responsibility.

---

# 37. SERVICE DESIGN

Even though there is no backend, create service modules.

Example:

services/geocoding.js

Functions:

searchLocation(query)

services/routing.js

Functions:

getRoute(pickup, destination)

services/location.js

Functions:

getCurrentLocation()

This is important because later these services can be replaced with backend API calls.

---

# 38. FUTURE BACKEND COMPATIBILITY

Do not tightly couple UI components to external APIs.

Current:

React → geocoding.js → Nominatim

Future:

React → backend → Nominatim/Google/Mapbox/etc.

Current:

React → routing.js → OSRM

Future:

React → backend → routing provider

Therefore the UI should not directly depend on provider-specific response formats.

Normalize responses inside the service layer.

---

# 39. FUTURE MOBILE COMPATIBILITY

Do not add React Native now.

However, organize the application so the following concepts remain independent:

- ride state
- fare calculation
- driver data
- location model
- destination model
- route model

Later create:

mobile/

using:

React Native + Expo

The mobile application can use:

- Expo Location
- React Native Maps

while continuing to use the same conceptual models and eventually the same backend APIs.

---

# 40. DEMO MODE

Create a demo mode.

The application should work even without GPS permission.

Provide:

"Demo Mode"

Demo mode should automatically use a predefined Bengaluru location.

This makes presentations easier.

The user should be able to complete the entire ride flow without granting GPS permission.

---

# 41. DO NOT OVERENGINEER

This is a UI demo.

Do NOT create:

- backend
- database
- authentication server
- payment processing
- driver accounts
- real user accounts
- production WebSocket infrastructure
- Redis
- Docker infrastructure

Use mock/demo data.

Keep the implementation understandable.

---

# 42. CODE QUALITY

Follow these rules:

- no unnecessary duplication
- no giant App.jsx
- no unused imports
- no unused state
- clean naming
- reusable functions
- proper useEffect cleanup
- avoid unnecessary re-renders
- avoid hard-coded values inside UI components
- keep configuration/data separate
- use comments only where they add value

Do not create unnecessary abstractions just for the sake of abstraction.

---

# 43. ENVIRONMENT VARIABLES

If any public configuration is needed, use Vite environment variables.

Example:

VITE_OSRM_URL

VITE_NOMINATIM_URL

Do not hard-code configurable URLs throughout the application.

Do not put secrets in the frontend.

Remember that Vite frontend environment variables are publicly visible in the built application, so never put private API keys or secrets there.

---

# 44. MAP PROVIDER RULES

Use OpenStreetMap data responsibly.

Show required OpenStreetMap attribution.

Do not implement aggressive geocoding autocomplete.

Do not send excessive requests.

The public services are suitable for this small demo but should not be treated as unlimited production infrastructure.

The architecture should allow replacing them later.

---

# 45. FINAL USER EXPERIENCE

The complete demo should feel like this:

OPEN APP

↓

Map appears

↓

Detect current location

↓

User sees:

"Where do you want to go?"

↓

User searches:

"Electronic City"

↓

Destination suggestions appear

↓

User selects destination

↓

Route appears

↓

Distance/time appears

↓

Vehicle options appear

Bike ₹131

Auto ₹156

Cab ₹228

↓

User selects Bike

↓

User presses:

"Book Ride"

↓

"Finding your driver..."

↓

Driver found

↓

Driver card appears

↓

Driver marker moves toward pickup

↓

"Driver has arrived"

↓

User presses:

"Start Ride"

↓

Driver moves along route

↓

Ride progress appears

↓

Driver reaches destination

↓

"Ride Completed"

↓

Fare displayed

↓

User rates driver

↓

Ride added to history

---

# 46. IMPORTANT IMPLEMENTATION ORDER

Do not implement everything randomly.

Implement in this exact order:

PHASE 1 — Project cleanup

↓

PHASE 2 — Application layout

↓

PHASE 3 — Leaflet/OpenStreetMap map

↓

PHASE 4 — Browser GPS

↓

PHASE 5 — Demo location fallback

↓

PHASE 6 — Destination search

↓

PHASE 7 — Destination marker

↓

PHASE 8 — OSRM route

↓

PHASE 9 — Distance/time

↓

PHASE 10 — Vehicle selector

↓

PHASE 11 — Fare calculation

↓

PHASE 12 — Fake drivers

↓

PHASE 13 — Driver selection

↓

PHASE 14 — Driver movement to pickup

↓

PHASE 15 — Driver arrived

↓

PHASE 16 — Simulated ride

↓

PHASE 17 — Ride completion

↓

PHASE 18 — Rating

↓

PHASE 19 — Ride history

↓

PHASE 20 — Responsive/mobile polish

↓

PHASE 21 — Final cleanup

---

# 47. IMPORTANT INSTRUCTION FOR IMPLEMENTATION

Do not try to implement every phase in one giant change.

Implement one phase at a time.

After each phase:

1. Explain what was changed.
2. Tell me which files were created/modified.
3. Tell me how to test it.
4. Tell me what I should see in the browser.
5. Wait for confirmation before moving to the next major phase.

If a phase requires installing an additional npm package, clearly tell me the exact command before using it.

Do not silently install packages.

---

# 48. FIRST TASK

Start ONLY with PHASE 1 and PHASE 2.

Verify the existing Vite React project.

Then:

1. Clean the default Vite starter UI.
2. Create the base RideGo application structure.
3. Create the responsive application shell.
4. Create the header.
5. Create the main map container placeholder.
6. Create the bottom booking panel placeholder.
7. Create the basic responsive CSS.
8. Do NOT implement GPS yet.
9. Do NOT implement Nominatim yet.
10. Do NOT implement OSRM yet.
11. Do NOT implement drivers yet.
12. Do NOT implement booking logic yet.

The first result should be a polished static RideGo UI shell with a placeholder map area.

After completing this phase, stop and explain the changes before continuing.

# END OF PROMPT