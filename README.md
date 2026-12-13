# Shikanaverse Trip Calculator

An interstellar trip calculator for the Shikanaverse science fiction worldbuilding project and RPG.

The web app can be found at: https://emperorjake.github.io/shikanaverse-trip-calculator/

## Features

- **Dual Distance Units**: Enter distance in either Earth light-years or Pamaruk light-years
  - 1 Pamaruk light-year = 1.28 Earth light-years
- **Warp Factor Support**: Set a target in warp or multiples of c
- **Automatic Speed Calculation**: Calculates actual speed in multiples of light speed (c) using the formula: Speed = (Warp Factor)³
- **Travel Time Calculation**: Computes how long your journey will take
- **Dual Output Display**: Shows results in both Earth and Pamaruk light-years
- **Flexible Time Display**: Shows results in hours, days, years, or millennia as appropriate

## How It Works

### The Physics

The calculator uses a simple warp factor system:
- **Warp Factor Formula**: Speed in c = (warp factor)³
- The Warp Drive lore describes a four-light-year journey taking hours even for a fast cruiser. The model starts and ends at rest. Short routes can require braking before reaching the target.
- Acceleration and braking use symmetric smoothstep curves in speed (c). At factor A, each ramp averages 1,000 × A c per hour. For distance D in light-hours, peak speed is the lesser of the target and √(D × 1,000 × A). Total hours equal D / peak speed plus one ramp duration.
- Available range in Earth LY is maxRange / √A. The minimum setting (1×) gives full range. Trips beyond that range require a shorter leg or another ship.
- These formulas and the maxAccelerationFactor and maxRange estimates in ships/ships-data.js are tuning choices. The lore specifies the cubic warp scale but does not prescribe the ramp or fuel equations.

### Distance Conversion

- **1 Pamaruk light-year = 1.28 Earth light-years**
- Input either unit, and the calculator will show results in both!

### Example

At 6× acceleration, CDF Capricorn I covers 4 Earth LY in about 4 h 50 min, peaking near Warp 24.4 before braking even if the target is Warp 385.

## Usage

1. Open `index.html` in your web browser
2. Enter the distance (in either Earth or Pamaruk light-years)
3. Select your preferred unit from the dropdown
4. Select a ship and adjust target speed and acceleration
5. Click "Run Transit Solution"
6. View your travel time and journey details in both measurement systems

## File Structure

- `index.html` - Main HTML structure with unit selector
- `styles.css` - Styling with sci-fi theme
- `script.js` - Calculator logic with unit conversion
- `README.md` - Documentation

## Browser Compatibility

Works in all modern browsers that support:
- HTML5
- CSS3 (including backdrop-filter)
- JavaScript ES6+

## Future Enhancements

- Shikanaverse Time Units
- Distance presets for famous locations in the Shikanaverse
