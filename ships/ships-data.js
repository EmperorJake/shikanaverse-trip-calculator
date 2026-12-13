/**
 * Starships Database
 * Add new starships by adding objects to this array
 * Template:
 * {
 *     name: "Ship Name",
 *     class: "Ship Class",
 *     maxWarp: 5,
 *     image: "ships/ship-name.png"
 * }
 */

const STARSHIPS = [
    {
        name: "Space Cruiser 1",
        builder: "Stardrive Guild",
        buildYear: "1463",
        type: "Experimental",
        engineClass: "Y",
        shipLengthMetres: "42m",
        maxWarp: 5,
        cruiseWarp: 2,
        maxAccelerationFactor: 1.2,
        maxRange: 10,
        image: "ships/sg_sc1.png"
    },
    {
        name: "PSY Courier Ship",
        builder: "Pamaruk Ship Yards",
        buildYear: "1700",
        type: "Courier",
        engineClass: "X",
        shipLengthMetres: "41m",
        maxWarp: 25,
        cruiseWarp: 20,
        maxAccelerationFactor: 3,
        maxRange: 250,
        image: "ships/psy_courier_ship.png"
    },
    {
        name: "PSY Protrak",
        builder: "Pamaruk Ship Yards",
        buildYear: "1793",
        type: "Freighter",
        engineClass: "X",
        shipLengthMetres: "150m",
        maxWarp: 20,
        cruiseWarp: 16,
        maxAccelerationFactor: 1.5,
        maxRange: 500,
        image: "ships/psy_protrak.png"
    },
    {
        name: "PSY Breadbox",
        builder: "Pamaruk Ship Yards",
        buildYear: "2420",
        type: "Freighter",
        engineClass: "X (Twin)",
        shipLengthMetres: "75m",
        maxWarp: 50,
        cruiseWarp: 40,
        maxAccelerationFactor: 2,
        maxRange: 1200,
        image: "ships/psy_breadbox.png"
    },
    {
        name: "TSI General Mk1",
        builder: "Tarco Starship Ind.",
        buildYear: "2707",
        type: "Light Cruiser",
        engineClass: "A",
        shipLengthMetres: "50m",
        maxWarp: 60,
        cruiseWarp: 50,
        maxAccelerationFactor: 5,
        maxRange: 2000,
        image: "ships/tsi_general_mk1.png"
    },
    // Original configurations from the lore fact files. Cruise is estimated at 80% of maximum warp.
    {
        name: "TRS Rangerpolis",
        builder: "Pamaruk Ship Yards",
        buildYear: "2843",
        type: "Cruiser",
        engineClass: "X",
        shipLengthMetres: "495m",
        maxWarp: 100,
        cruiseWarp: 80,
        cruiseEstimated: true,
        maxAccelerationFactor: 4,
        maxRange: 8000,
        image: "ships/trs_rangerpolis.png"
    },
    {
        name: "CCD Black Diamond",
        builder: "Tarco Starship Ind.",
        buildYear: "3782",
        type: "Special Forces Light Cruiser",
        engineClass: "D",
        shipLengthMetres: "200m",
        maxWarp: 300,
        cruiseWarp: 240,
        cruiseEstimated: true,
        maxAccelerationFactor: 10,
        maxRange: 20000,
        image: "ships/ccd_black_diamond.png"
    },
    {
        name: "CDF Capricorn I",
        builder: "Pamaruk Ship Yards",
        buildYear: "4321",
        type: "Ultraheavy Battlecruiser",
        engineClass: "H1",
        shipLengthMetres: "13.16 km",
        maxWarp: 385,
        cruiseWarp: 308,
        cruiseEstimated: true,
        maxAccelerationFactor: 6,
        maxRange: 100000,
        image: "ships/cdf_capricorn_i.png"
    }
];
