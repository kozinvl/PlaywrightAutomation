# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: main.spec.ts >> Main Page >> can load mobile apps banner
- Location: tests/main.spec.ts:26:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: 'Google Play' }).and(locator('.ma-store'))
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('link', { name: 'Google Play' }).and(locator('.ma-store')) with timeout 5000ms
  - waiting for getByRole('link', { name: 'Google Play' }).and(locator('.ma-store'))

```

```yaml
- banner:
  - link "PHPTARVELS":
    - /url: https://phptravels.net/
    - img "PHPTARVELS"
  - navigation "Menu":
    - button "Services"
    - button "Company"
    - button "My Booking"
  - button "Currency": USD
  - button "Language": en
  - link "Support":
    - /url: https://phptravels.net/page/contact-us
  - link "Login":
    - /url: https://phptravels.net/login
  - button "Signup"
- heading "Travel the way you love!" [level=1]
- paragraph: Let’s help you plan your next journey the one that will leave a lifetime of memories.
- text: All travel services, one search Instant Booking Best Prices Guaranteed
- tablist:
  - tab "flight_takeoff Flights" [selected]
  - tab "hotel Stays"
  - tab "explore Tours"
  - tab "directions_car Cars"
  - tab "directions_boat Cruises"
  - tab "directions_bus Bus"
  - tab "directions_boat Ferries"
  - tab "train Rail"
  - tab "mosque Umrah"
- button "AI Trip Planner"
- tabpanel:
  - button "One Way" [pressed]
  - button "Round Trip"
  - button "Multi-City"
  - button "Economy"
  - text: Flexible Dates +/- 7 Days
  - checkbox "Flexible Dates +/- 7 Days"
  - text: flight_takeoff Departure From Departure City or Airport
  - button "Swap"
  - text: flight_land Arrival To Arrival City or Airport
  - img
  - text: Departure Date
  - textbox "Departure Date"
  - button "Passengers 1 Passenger":
    - img
    - text: Passengers 1 Passenger
  - button "Search Flights":
    - text: Search
    - img
- link "Group Tours":
  - /url: https://phptravels.net/page/group-tours
- link "Travel Visas":
  - /url: https://phptravels.net/visa
- link "Travel Insurance":
  - /url: https://phptravels.net/page/travel-insurance
- link "eSIM":
  - /url: https://phptravels.net/esim
- text: Featured Flights
- heading "Handpicked flight deals" [level=2]
- paragraph: Fixed fares on popular routes, ready to book in a few clicks.
- link "View All":
  - /url: https://phptravels.net/flights
- link "Emirates EK003 Economy 07:30 DXB Dubai 7h 35m Direct 12:05 LHR London From USD 669.50 Search Now":
  - /url: https://phptravels.net/flights/dxb/lhr/oneway/economy/08-12-2026/1/0/0
  - paragraph: Emirates
  - paragraph: EK003
  - text: Economy
  - paragraph: 07:30
  - paragraph: DXB
  - paragraph: Dubai
  - text: 7h 35m Direct
  - paragraph: 12:05
  - paragraph: LHR
  - paragraph: London
  - text: From USD 669.50 Search Now
- link "British Airways BA177 Economy 09:15 LHR London 8h 05m Direct 12:20 JFK New York From USD 803.40 Search Now":
  - /url: https://phptravels.net/flights/lhr/jfk/oneway/economy/11-12-2026/1/0/0
  - paragraph: British Airways
  - paragraph: BA177
  - text: Economy
  - paragraph: 09:15
  - paragraph: LHR
  - paragraph: London
  - text: 8h 05m Direct
  - paragraph: 12:20
  - paragraph: JFK
  - paragraph: New York
  - text: From USD 803.40 Search Now
- link "Qatar Airways QR946 Economy 01:45 DIA Doha 7h 10m Direct 13:55 SIN Singapore From USD 607.70 Search Now":
  - /url: https://phptravels.net/flights/dia/sin/oneway/economy/07-12-2026/1/0/0
  - paragraph: Qatar Airways
  - paragraph: QR946
  - text: Economy
  - paragraph: 01:45
  - paragraph: DIA
  - paragraph: Doha
  - text: 7h 10m Direct
  - paragraph: 13:55
  - paragraph: SIN
  - paragraph: Singapore
  - text: From USD 607.70 Search Now
- link "Singapore Airlines SQ231 Economy 08:00 SIN Singapore 8h 15m Direct 18:15 SYD Sydney From USD 535.60 Search Now":
  - /url: https://phptravels.net/flights/sin/syd/oneway/economy/10-12-2026/1/0/0
  - paragraph: Singapore Airlines
  - paragraph: SQ231
  - text: Economy
  - paragraph: 08:00
  - paragraph: SIN
  - paragraph: Singapore
  - text: 8h 15m Direct
  - paragraph: 18:15
  - paragraph: SYD
  - paragraph: Sydney
  - text: From USD 535.60 Search Now
- link "Turkish Airlines TK1823 Economy 08:25 IST Istanbul 3h 40m Direct 11:05 CDG Paris From USD 288.40 Search Now":
  - /url: https://phptravels.net/flights/ist/cdg/oneway/economy/06-12-2026/1/0/0
  - paragraph: Turkish Airlines
  - paragraph: TK1823
  - text: Economy
  - paragraph: 08:25
  - paragraph: IST
  - paragraph: Istanbul
  - text: 3h 40m Direct
  - paragraph: 11:05
  - paragraph: CDG
  - paragraph: Paris
  - text: From USD 288.40 Search Now
- link "Emirates EK652 Economy 10:30 DXB Dubai 4h 25m Direct 15:55 MLE Male From USD 432.60 Search Now":
  - /url: https://phptravels.net/flights/dxb/mle/oneway/economy/09-12-2026/1/0/0
  - paragraph: Emirates
  - paragraph: EK652
  - text: Economy
  - paragraph: 10:30
  - paragraph: DXB
  - paragraph: Dubai
  - text: 4h 25m Direct
  - paragraph: 15:55
  - paragraph: MLE
  - paragraph: Male
  - text: From USD 432.60 Search Now
- link "American Airlines AA001 Economy 08:00 JFK New York 5h 30m Direct 11:30 LAX Los Angeles From USD 329.60 Search Now":
  - /url: https://phptravels.net/flights/jfk/lax/oneway/economy/12-12-2026/1/0/0
  - paragraph: American Airlines
  - paragraph: AA001
  - text: Economy
  - paragraph: 08:00
  - paragraph: JFK
  - paragraph: New York
  - text: 5h 30m Direct
  - paragraph: 11:30
  - paragraph: LAX
  - paragraph: Los Angeles
  - text: From USD 329.60 Search Now
- link "Air France AF1448 Economy 10:20 CDG Paris 1h 55m Direct 12:15 BCN Barcelona From USD 185.40 Search Now":
  - /url: https://phptravels.net/flights/cdg/bcn/oneway/economy/08-12-2026/1/0/0
  - paragraph: Air France
  - paragraph: AF1448
  - text: Economy
  - paragraph: 10:20
  - paragraph: CDG
  - paragraph: Paris
  - text: 1h 55m Direct
  - paragraph: 12:15
  - paragraph: BCN
  - paragraph: Barcelona
  - text: From USD 185.40 Search Now
- link "223 Flight Unit State Airline BA178 Economy 21:00 DXB Dubai 4h Direct 01:00 LHE Lahore From USD 412.00 Search Now":
  - /url: https://phptravels.net/flights/dxb/lhe/oneway/economy/10-12-2026/1/0/0
  - paragraph: 223 Flight Unit State Airline
  - paragraph: BA178
  - text: Economy
  - paragraph: 21:00
  - paragraph: DXB
  - paragraph: Dubai
  - text: 4h Direct
  - paragraph: 01:00
  - paragraph: LHE
  - paragraph: Lahore
  - text: From USD 412.00 Search Now
- button "Previous" [disabled]
- button "Next"
- text: Featured Stays
- heading "Handpicked places to stay" [level=2]
- paragraph: Top-rated hotels in popular cities, with the price per night.
- link "View All":
  - /url: https://phptravels.net/stays
- button "All 21"
- button "Dubai 4"
- button "New York 4"
- button "Barcelona 4"
- button "Tokyo 4"
- button "Maldives 4"
- button "Gan Island 1"
- link "-15% OFF 1.0 Burj Al Arab Jumeirah Beach Road From USD 1,545.00 per night View Details":
  - /url: https://phptravels.net/stay/burj-al-arab/200/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 1.0"
  - heading "Burj Al Arab" [level=3]
  - paragraph: Jumeirah Beach Road
  - text: From USD 1,545.00 per night View Details
- link "-15% OFF 4.8 Excellent Atlantis The Palm Palm Jumeirah From USD 463.50 per night View Details":
  - /url: https://phptravels.net/stay/atlantis-the-palm/201/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 4.8 Excellent"
  - heading "Atlantis The Palm" [level=3]
  - paragraph: Palm Jumeirah
  - text: From USD 463.50 per night View Details
- link "-10% OFF 4.6 Excellent Address Downtown Dubai Sheikh Mohammed Bin Rashed Boulevard, P.O Box 111969 From USD 432.60 per night View Details":
  - /url: https://phptravels.net/stay/address-downtown-dubai/202/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 4.6 Excellent"
  - heading "Address Downtown Dubai" [level=3]
  - paragraph: Sheikh Mohammed Bin Rashed Boulevard, P.O Box 111969
  - text: From USD 432.60 per night View Details
- link "-10% OFF 4.7 Excellent JW Marriott Marquis Dubai Sheikh Zayed Road, Business Bay From USD 360.50 per night View Details":
  - /url: https://phptravels.net/stay/jw-marriott-marquis-dubai/203/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 4.7 Excellent"
  - heading "JW Marriott Marquis Dubai" [level=3]
  - paragraph: Sheikh Zayed Road, Business Bay
  - text: From USD 360.50 per night View Details
- link "-10% OFF 4.8 Excellent The Plaza Hotel 1155 Broadway From USD 618.00 per night View Details":
  - /url: https://phptravels.net/stay/the-plaza-hotel/208/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 4.8 Excellent"
  - heading "The Plaza Hotel" [level=3]
  - paragraph: 1155 Broadway
  - text: From USD 618.00 per night View Details
- link "-10% OFF 4.9 Excellent The St. Regis New York Two East 55th Street at Fifth Avenue From USD 772.50 per night View Details":
  - /url: https://phptravels.net/stay/the-st-regis-new-york/209/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 4.9 Excellent"
  - heading "The St. Regis New York" [level=3]
  - paragraph: Two East 55th Street at Fifth Avenue
  - text: From USD 772.50 per night View Details
- link "-15% OFF 4.7 Excellent Park Hyatt New York 153 West 57th Street From USD 515.00 per night View Details":
  - /url: https://phptravels.net/stay/park-hyatt-new-york/210/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 4.7 Excellent"
  - heading "Park Hyatt New York" [level=3]
  - paragraph: 153 West 57th Street
  - text: From USD 515.00 per night View Details
- link "-10% OFF 4.9 Excellent The Peninsula New York 700 Fifth Avenue at 55th Street From USD 721.00 per night View Details":
  - /url: https://phptravels.net/stay/the-peninsula-new-york/211/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 4.9 Excellent"
  - heading "The Peninsula New York" [level=3]
  - paragraph: 700 Fifth Avenue at 55th Street
  - text: From USD 721.00 per night View Details
- link "-15% OFF 1.0 Hotel Arts Barcelona Marina 19-21, Port Olimpic, 08005 Barcelona, Spain From USD 360.50 per night View Details":
  - /url: https://phptravels.net/stay/hotel-arts-barcelona/216/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 1.0"
  - heading "Hotel Arts Barcelona" [level=3]
  - paragraph: Marina 19-21, Port Olimpic, 08005 Barcelona, Spain
  - text: From USD 360.50 per night View Details
- link "-10% OFF 4.5 Excellent W Barcelona Plaça Rosa dels Vents, 1 - Passeig Joan de Borbo From USD 391.40 per night View Details":
  - /url: https://phptravels.net/stay/w-barcelona/217/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 4.5 Excellent"
  - heading "W Barcelona" [level=3]
  - paragraph: Plaça Rosa dels Vents, 1 - Passeig Joan de Borbo
  - text: From USD 391.40 per night View Details
- link "-15% OFF 4.8 Excellent Mandarin Oriental Barcelona Passeig de Gràcia, 38 - 40 From USD 432.60 per night View Details":
  - /url: https://phptravels.net/stay/mandarin-oriental-barcelona/218/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 4.8 Excellent"
  - heading "Mandarin Oriental Barcelona" [level=3]
  - paragraph: Passeig de Gràcia, 38 - 40
  - text: From USD 432.60 per night View Details
- link "-15% OFF 4.8 Excellent Majestic Hotel Barcelona Passeig de Gracia, 68 From USD 412.00 per night View Details":
  - /url: https://phptravels.net/stay/majestic-hotel-barcelona/219/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 4.8 Excellent"
  - heading "Majestic Hotel Barcelona" [level=3]
  - paragraph: Passeig de Gracia, 68
  - text: From USD 412.00 per night View Details
- link "-15% OFF 1.0 Mandarin Oriental Tokyo Chuo-ku Nihonbashi Muromachi 2-1-1 From USD 515.00 per night View Details":
  - /url: https://phptravels.net/stay/mandarin-oriental-tokyo/226/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 1.0"
  - heading "Mandarin Oriental Tokyo" [level=3]
  - paragraph: Chuo-ku Nihonbashi Muromachi 2-1-1
  - text: From USD 515.00 per night View Details
- link "-10% OFF 4.9 Excellent The Peninsula Tokyo Chiyoda-ku Yurakucho 1-8-1 From USD 566.50 per night View Details":
  - /url: https://phptravels.net/stay/the-peninsula-tokyo/227/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 4.9 Excellent"
  - heading "The Peninsula Tokyo" [level=3]
  - paragraph: Chiyoda-ku Yurakucho 1-8-1
  - text: From USD 566.50 per night View Details
- link "-15% OFF 4.8 Excellent The Ritz-Carlton Tokyo Minato-ku, Akasaka 9-7-1 Tokyo Midtown From USD 515.00 per night View Details":
  - /url: https://phptravels.net/stay/the-ritz-carlton-tokyo/228/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 4.8 Excellent"
  - heading "The Ritz-Carlton Tokyo" [level=3]
  - paragraph: Minato-ku, Akasaka 9-7-1 Tokyo Midtown
  - text: From USD 515.00 per night View Details
- link "-10% OFF 4.7 Excellent Palace Hotel Tokyo Chiyoda-ku Marunouchi 1-1-1 From USD 412.00 per night View Details":
  - /url: https://phptravels.net/stay/palace-hotel-tokyo/229/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 4.7 Excellent"
  - heading "Palace Hotel Tokyo" [level=3]
  - paragraph: Chiyoda-ku Marunouchi 1-1-1
  - text: From USD 412.00 per night View Details
- link "-10% OFF 5.0 Excellent Soneva Fushi Kunfunadhoo Island From USD 1,236.00 per night View Details":
  - /url: https://phptravels.net/stay/soneva-fushi/232/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-10% OFF 5.0 Excellent"
  - heading "Soneva Fushi" [level=3]
  - paragraph: Kunfunadhoo Island
  - text: From USD 1,236.00 per night View Details
- link "-15% OFF 4.7 Excellent Baros Maldives PO Box 2015, North Male Atoll From USD 721.00 per night View Details":
  - /url: https://phptravels.net/stay/baros-maldives/234/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 4.7 Excellent"
  - heading "Baros Maldives" [level=3]
  - paragraph: PO Box 2015, North Male Atoll
  - text: From USD 721.00 per night View Details
- link "-20% OFF 4.6 Excellent Anantara Veli Resort Dhigufinolhu Island, PO Box 2098, South Male Atoll From USD 618.00 per night View Details":
  - /url: https://phptravels.net/stay/anantara-veli-resort/235/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-20% OFF 4.6 Excellent"
  - heading "Anantara Veli Resort" [level=3]
  - paragraph: Dhigufinolhu Island, PO Box 2098, South Male Atoll
  - text: From USD 618.00 per night View Details
- link "-15% OFF 4.9 Excellent Gili Lankanfushi Lankanfushi Island, North Male Atoll, Maldives From USD 1,133.00 per night View Details":
  - /url: https://phptravels.net/stay/gili-lankanfushi/236/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 4.9 Excellent"
  - heading "Gili Lankanfushi" [level=3]
  - paragraph: Lankanfushi Island, North Male Atoll, Maldives
  - text: From USD 1,133.00 per night View Details
- link "-15% OFF 1.0 Conrad Maldives Rangali Island From USD 185.39 per night View Details":
  - /url: https://phptravels.net/stay/conrad-maldives/233/2/06-12-2026/07-12-2026/NULL/1/2-0
  - text: "-15% OFF 1.0"
  - heading "Conrad Maldives" [level=3]
  - paragraph: Rangali Island
  - text: From USD 185.39 per night View Details
- button "Previous" [disabled]
- button "Next"
- 'dialog "Important Notice: Demo Environment"':
  - 'heading "Important Notice: Demo Environment" [level=2]'
  - paragraph: Please read this before using the system.
  - heading "Prices may not reflect real rates" [level=3]
  - paragraph: Prices here are simulated and can differ from real rates. Live rates need valid supplier API credentials.
  - heading "Use your own API credentials" [level=3]
  - paragraph: Add your supplier API keys in Admin → Settings → Modules to replace the demo content with live data.
  - heading "Testing only, no real payments" [level=3]
  - paragraph: Do not use real cards or payment details. Every payment gateway runs in sandbox mode.
  - heading "Demo data is reset regularly" [level=3]
  - paragraph: Bookings, accounts and settings are cleared from time to time. Do not store real business or customer data.
  - heading "Ready for your own platform?" [level=3]
  - paragraph:
    - text: Documentation, support and help moving to production at
    - link "phptravels.com":
      - /url: https://phptravels.com
    - text: .
  - link "Learn More":
    - /url: https://phptravels.com/pricing
  - button "I Understand"
```

# Test source

```ts
  1  | import { expect } from '@playwright/test'
  2  | import { test } from '@fixtures'
  3  | 
  4  | test.describe('Main Page', { tag: ['@main'] }, () => {
  5  |   test('search section is loaded', async ({ main }) => {
  6  |     await main.expectSpinnerToBeHidden()
  7  |   })
  8  | 
  9  |   test('navigation bar loaded', async ({ main, page }) => {
  10 |     await main.expectSpinnerToBeHidden()
  11 | 
  12 |     const tablist = page.getByRole('tablist').first()
  13 |     const stableTabLabels = ['Stays', 'Flights', 'Tours', 'Cars']
  14 | 
  15 |     await expect(tablist).toBeVisible()
  16 |     await expect
  17 |       .poll(async () => tablist.getByRole('tab').count())
  18 |       .toBeGreaterThanOrEqual(stableTabLabels.length)
  19 | 
  20 |     for (const label of stableTabLabels) {
  21 |       await expect.soft(tablist.getByRole('tab', { name: new RegExp(label, 'i') })).toBeVisible()
  22 |     }
  23 |     await expect(page.getByRole('link', { name: 'Travel Visas', exact: true })).toBeVisible()
  24 |   })
  25 | 
  26 |   test('can load mobile apps banner', { tag: ['@smoke'] }, async ({ main }) => {
> 27 |     await expect(main.googlePlayBanner).toBeVisible()
     |                                         ^ Error: expect(locator).toBeVisible() failed
  28 |     await expect(main.appleStoreBanner).toBeVisible()
  29 |   })
  30 | })
  31 | 
```