/**
 * Warp Calculator Functions
 */

// Conversion constant: 1 Pamaruk light year = 1.28 Earth light years
const PAMARUK_TO_EARTH = 1.28;

// Current starship index
let currentShipIndex = 0;

// Recalculate live after the first successful transit solution.
let hasCalculatedTrip = false;

// Remember the prior unit so speed mode changes can convert the current value.
let currentSpeedMode = 'warp';

/**
 * Convert distance to Earth light years
 * @param {number} distance - The distance value
 * @param {string} unit - The unit ('earth' or 'pamaruk')
 * @returns {number} Distance in Earth light years
 */
function convertToEarthLightYears(distance, unit) {
    if (unit === 'pamaruk') {
        return distance * PAMARUK_TO_EARTH;
    }
    return distance;
}

/**
 * Convert Earth light years to Pamaruk light years
 * @param {number} earthLightYears - Distance in Earth light years
 * @returns {number} Distance in Pamaruk light years
 */
function convertToParamukLightYears(earthLightYears) {
    return earthLightYears / PAMARUK_TO_EARTH;
}

/**
 * Calculate speed in c from warp factor
 * Speed in c = (warp factor)³
 * @param {number} warpFactor - The warp factor (e.g., 1, 2, 3)
 * @returns {number} Speed in multiples of the speed of light (c)
 */
function calculateSpeedInC(warpFactor) {
    return Math.pow(warpFactor, 3);
}

/**
 * Calculate warp factor from speed in c
 * Warp factor = ∛(speed in c)
 * @param {number} speedInC - Speed in multiples of c
 * @returns {number} Warp factor
 */
function calculateWarpFactor(speedInC) {
    return Math.cbrt(speedInC);
}

const field = id => document.getElementById(id);
const hoursPerYear = 365.25 * 24;
const format = n => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

// A smoothstep ramp 3t² - 2t³ averages half the peak speed.
// Both ramps together cover peak² / rate in light-hours.
function solveTransit(distanceLy, targetC, factor) {
    const rate = 1000 * factor; // Average change in c per hour during each ramp
    const lightHours = distanceLy * hoursPerYear;
    const attainable = Math.sqrt(lightHours * rate);
    const peak = Math.min(targetC, attainable);
    const ramp = peak / rate;
    const cruise = targetC >= attainable ? 0 : lightHours / peak - ramp;
    return { peak, ramp, cruise, hours: 2 * ramp + cruise };
}

function availableRange(ship, factor) {
    return ship.maxRange / Math.sqrt(factor);
}

function drawProfile({ peak, ramp, cruise, hours }) {
    // Cubic Bézier control points reproduce the same smoothstep used above.
    if (hours === 0) {
        field('curve').setAttribute('d', 'M0 106H400');
        for (const id of ['midpoint', 'arrival', 'profilePeak']) field(id).textContent = '';
        field('phases').textContent = field('curveDescription').textContent = 'Already at destination';
        return;
    }
    const x = 400 * ramp / hours;
    field('curve').setAttribute('d', [
        'M0 106',
        'C', x / 3, 106, 2 * x / 3, 6, x, 6,
        'H', 400 - x,
        'C', 400 - 2 * x / 3, 6, 400 - x / 3, 106, 400, 106
    ].join(' '));
    field('profilePeak').textContent = format(peak) + 'c';
    field('midpoint').textContent = format(hours / 2) + ' h';
    field('arrival').textContent = format(hours) + ' h';
    const duration = h => h < 1 / 60 ? '<1 min' : format(h) + ' h';
    const phases = 'Accelerate ' + duration(ramp) + ' · ' +
        (cruise > 0 ? 'Cruise ' + duration(cruise) : 'No cruise') +
        ' · Brake ' + duration(ramp);
    field('phases').textContent = phases;
    field('curveDescription').textContent = 'Peak ' + format(peak) + 'c. ' + phases;
}

/**
 * Break a duration into digital-clock time units.
 * @param {number} years - Time in years
 * @returns {{years: number, days: number, hours: number, minutes: number}}
 */
function getTimeComponents(years) {
    const minutesPerHour = 60;
    const minutesPerDay = 24 * minutesPerHour;
    const minutesPerYear = 365.25 * minutesPerDay;
    let remainingMinutes = Math.round(years * minutesPerYear);

    const wholeYears = Math.floor(remainingMinutes / minutesPerYear);
    remainingMinutes -= wholeYears * minutesPerYear;

    const days = Math.floor(remainingMinutes / minutesPerDay);
    remainingMinutes -= days * minutesPerDay;

    const hours = Math.floor(remainingMinutes / minutesPerHour);
    const minutes = remainingMinutes % minutesPerHour;

    return { years: wholeYears, days, hours, minutes };
}

function setSpeedLimit() {
    const max = STARSHIPS[currentShipIndex].maxWarp;
    field('speedInput').max = currentSpeedMode === 'warp' ? max : calculateSpeedInC(max);
}

function handleSpeedModeChange() {
    const speed = Number(field('speedInput').value);
    currentSpeedMode = field('speedMode').value;
    // Change the bounds first so the browser doesn't clamp the converted value.
    setSpeedLimit();
    field('speedInput').value = currentSpeedMode === 'warp'
        ? calculateWarpFactor(speed) : calculateSpeedInC(speed);
    refreshCalculation();
}

/**
 * Display the current starship
 */
function displayCurrentShip() {
    if (STARSHIPS.length === 0) return;
    
    const ship = STARSHIPS[currentShipIndex];
    document.getElementById('shipImage').src = ship.image;
    document.getElementById('shipName').textContent = ship.name;
    document.getElementById('shipBuilder').textContent = ship.builder;
    document.getElementById('shipBuildYear').textContent = ship.buildYear;
    document.getElementById('shipType').textContent = ship.type;
    document.getElementById('shipEngineClass').textContent = ship.engineClass;
    document.getElementById('shipLength').textContent = ship.shipLengthMetres;
    document.getElementById('shipMaxWarp').textContent = ship.maxWarp;
    document.getElementById('shipCruiseWarp').textContent = ship.cruiseEstimated
        ? `${ship.cruiseWarp} (est.)`
        : ship.cruiseWarp;
    field('shipAcceleration').textContent = ship.maxAccelerationFactor + '×';
    field('shipRange').textContent = format(ship.maxRange) + ' LY';
    field('acceleration').max = ship.maxAccelerationFactor;
    field('acceleration').value = 1;
    setSpeedLimit();
    field('speedInput').value = currentSpeedMode === 'warp'
        ? ship.cruiseWarp : calculateSpeedInC(ship.cruiseWarp);
    refreshCalculation();
}

/**
 * Navigate to the next starship
 */
function nextShip() {
    currentShipIndex = (currentShipIndex + 1) % STARSHIPS.length;
    displayCurrentShip();
}

/**
 * Navigate to the previous starship
 */
function prevShip() {
    currentShipIndex = (currentShipIndex - 1 + STARSHIPS.length) % STARSHIPS.length;
    displayCurrentShip();
}

function refreshCalculation() {
    const ship = STARSHIPS[currentShipIndex];
    const factor = Number(field('acceleration').value);
    const range = availableRange(ship, factor);
    const speed = Number(field('speedInput').value);
    const warpMode = currentSpeedMode === 'warp';
    const targetC = warpMode ? calculateSpeedInC(speed) : speed;
    field('target').textContent = warpMode ? 'Wp ' + format(speed) : format(speed) + 'c';
    field('speedHelp').textContent = (warpMode ? format(targetC) + 'c' : 'Wp ' + format(calculateWarpFactor(speed))) +
        ' · Maximum Wp ' + ship.maxWarp;
    field('rate').textContent = factor.toFixed(1) + '×';

    const distanceEarthLy = convertToEarthLightYears(Number(field('distance').value), field('distanceUnit').value);
    const distanceParamukLy = convertToParamukLightYears(distanceEarthLy);
    const exceeded = distanceEarthLy > range + 1e-9;
    const status = field('rangeStatus');
    status.classList.toggle('warning', exceeded);
    status.textContent = 'Available range: ' + format(range) + ' Earth LY' +
        (exceeded ? (distanceEarthLy > ship.maxRange + 1e-9
            ? ' · Out of range even at 1×. Shorten the trip or change ships.'
            : ' · Out of range. Reduce acceleration.') : '');

    if (!hasCalculatedTrip || exceeded || field('distance').value === '' || !Number.isFinite(distanceEarthLy) || distanceEarthLy < 0) {
        field('result').classList.add('hidden');
        return;
    }

    const profile = solveTransit(distanceEarthLy, targetC, factor);
    drawProfile(profile);
    const speedInC = profile.peak;
    const warpFactor = calculateWarpFactor(speedInC);
    const travelTime = profile.hours / hoursPerYear;
    const time = getTimeComponents(travelTime);
    
    // Display results - always show both warp factor and speed in c
    document.getElementById('resultDistanceEarth').textContent = `${distanceEarthLy.toFixed(2)} LY`;
    document.getElementById('resultDistanceParamuk').textContent = `${distanceParamukLy.toFixed(2)} PLY`;
    document.getElementById('resultWarpFactor').textContent = `Wp ${warpFactor.toFixed(2)}`;
    document.getElementById('resultSpeed').textContent = `${speedInC.toFixed(2)}c`;
    document.getElementById('resultYears').textContent = String(time.years);
    document.getElementById('resultDays').textContent = String(time.days).padStart(3, '0');
    document.getElementById('resultHours').textContent = String(time.hours).padStart(2, '0');
    document.getElementById('resultMinutes').textContent = String(time.minutes).padStart(2, '0');
    
    // Show result section
    field('result').classList.remove('hidden');
}

// Event listeners
field('calculatorForm').addEventListener('submit', event => {
    event.preventDefault();
    hasCalculatedTrip = true;
    refreshCalculation();
});
field('speedMode').addEventListener('change', handleSpeedModeChange);
field('distanceUnit').addEventListener('change', refreshCalculation);
for (const id of ['distance', 'speedInput', 'acceleration']) {
    field(id).addEventListener('input', refreshCalculation);
}
field('nextShip').addEventListener('click', nextShip);
field('prevShip').addEventListener('click', prevShip);
currentSpeedMode = field('speedMode').value;
displayCurrentShip();
