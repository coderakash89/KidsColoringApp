export const templates = [
    {
        id: 'flower',
        name: 'Flower',
        viewBox: '0 0 100 100',
        paths: [
            { id: 'petal1', d: 'M50 50 Q30 20 50 10 Q70 20 50 50', fill: 'white', stroke: 'black' },
            { id: 'petal2', d: 'M50 50 Q80 30 90 50 Q80 70 50 50', fill: 'white', stroke: 'black' },
            { id: 'petal3', d: 'M50 50 Q70 80 50 90 Q30 80 50 50', fill: 'white', stroke: 'black' },
            { id: 'petal4', d: 'M50 50 Q20 70 10 50 Q20 30 50 50', fill: 'white', stroke: 'black' },
            { id: 'center', d: 'M50 50 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0', fill: 'yellow', stroke: 'black' },
        ]
    },
    {
        id: 'house',
        name: 'House',
        viewBox: '0 0 100 100',
        paths: [
            { id: 'roof', d: 'M10 40 L50 10 L90 40 Z', fill: 'white', stroke: 'black' },
            { id: 'body', d: 'M20 40 L80 40 L80 90 L20 90 Z', fill: 'white', stroke: 'black' },
            { id: 'door', d: 'M40 90 L40 60 L60 60 L60 90 Z', fill: 'white', stroke: 'black' },
            { id: 'window', d: 'M30 50 L40 50 L40 60 L30 60 Z', fill: 'white', stroke: 'black' },
        ]
    },
    {
        id: 'car',
        name: 'Car',
        viewBox: '0 0 100 100',
        paths: [
            { id: 'top', d: 'M30 40 L70 40 L60 20 L40 20 Z', fill: 'white', stroke: 'black' },
            { id: 'body', d: 'M10 40 L90 40 L90 60 L10 60 Z', fill: 'white', stroke: 'black' },
            { id: 'wheel1', d: 'M20 60 A10 10 0 1 0 40 60 A10 10 0 1 0 20 60', fill: 'black', stroke: 'black' },
            { id: 'wheel2', d: 'M60 60 A10 10 0 1 0 80 60 A10 10 0 1 0 60 60', fill: 'black', stroke: 'black' },
        ]
    }
];
