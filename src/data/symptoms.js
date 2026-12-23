/**
 * Common engine symptoms and their likely causes.
 * Each entry maps a symptom to one or more catalogue part names.
 */
export const SYMPTOMS = [
  {
    symptom: 'Engine overheating',
    causes: ['Thermostat', 'Water pump', 'Radiator', 'Coolant hose', 'Head gasket'],
    note: 'The temperature gauge rises into the red or steam appears from under the hood.'
  },
  {
    symptom: 'Blue smoke from exhaust',
    causes: ['Piston rings', 'Valve guide'],
    note: 'Blue-tinted smoke indicates that engine oil is being burnt in the combustion chamber.'
  },
  {
    symptom: 'White smoke from exhaust',
    causes: ['Head gasket', 'Cylinder head'],
    note: 'Thick white smoke usually means coolant is leaking into the cylinders.'
  },
  {
    symptom: 'Black smoke from exhaust',
    causes: ['Fuel injector', 'Air filter'],
    note: 'Black smoke is a sign of an overly "rich" fuel mixture—too much fuel or too little air.'
  },
  {
    symptom: 'Metallic knocking sound',
    causes: ['Rod bearing', 'Main bearing'],
    note: 'A heavy, rhythmic knocking that gets louder with engine speed often indicates worn bearings.'
  },
  {
    symptom: 'Engine won\'t start (clicks only)',
    causes: ['Starter motor'],
    note: 'If you hear a single click or rapid clicking but the engine doesn\'t spin, the starter may have failed.'
  },
  {
    symptom: 'Rough idle',
    causes: ['Spark plug', 'Ignition coil', 'Throttle body', 'Intake manifold'],
    note: 'The engine stumbles or vibrates excessively when stopped at a light.'
  },
  {
    symptom: 'Loss of power',
    causes: ['Turbocharger', 'Air filter', 'Fuel injector'],
    note: 'The car feels sluggish and doesn\'t accelerate as it should.'
  },
  {
    symptom: 'Oil leak under car',
    causes: ['Oil pan / sump', 'Valve cover', 'Crankshaft seal'],
    note: 'Dark puddles under the engine area usually point to a failed gasket or seal.'
  },
  {
    symptom: 'Poor fuel economy',
    causes: ['Spark plug', 'Air filter', 'Oxygen sensor'],
    note: 'If you are visiting the petrol station more often, the engine may not be burning fuel efficiently.'
  },
  {
    symptom: 'Squealing noise from front',
    causes: ['Water pump', 'Crank pulley'],
    note: 'High-pitched screeching often comes from a failing bearing in a driven component or a slipping belt.'
  },
  {
    symptom: 'Engine vibrations',
    causes: ['Engine mount', 'Crank pulley'],
    note: 'Excessive shaking felt through the steering wheel or seat, especially at idle.'
  }
];
