// Simulate the tire recommendation logic based on the Python script's data patterns
function predictSteerTire(roadType, loadKg, axles, climate) {
  if (roadType === 'highway' || roadType === 'mountain' || roadType === 'urban') {
    if (climate === 'dry' || climate === 'rainy' || climate === 'cold') {
      return ['All-position rib', 'Rib design improves straight-line tracking and durability.'];
    }
  }
  if (roadType === 'offroad') {
    return ['Off-road', 'Thick tread pattern offers better control on rough terrain.'];
  }
  if (roadType === 'wet') {
    return ['Siped All-position rib', 'Siping enhances grip on wet roads.'];
  }
  if (roadType === 'snow') {
    return ['Winter tread', 'Designed for cold climates with better low-temp traction.'];
  }
  return ['All-position rib', 'Default recommendation for balanced performance.'];
}

function predictDriveTire(roadType, loadKg, axles, climate) {
  if (roadType === 'highway') {
    if (loadKg > 15000) return ['Deep lug', 'Deep lug pattern boosts traction under heavy loads.'];
    return ['Highway rib', 'Ribbed design provides fuel efficiency and longevity.'];
  }
  if (roadType === 'mountain') {
    return ['Traction pattern', 'Extra grip for climbing or mountain routes.'];
  }
  if (roadType === 'urban') {
    return ['Highway rib', 'Ribbed design provides fuel efficiency and longevity.'];
  }
  if (roadType === 'offroad') {
    return ['Mud terrain', 'Tread clears mud for off-road performance.'];
  }
  if (roadType === 'wet') {
    return ['Wet traction', 'Grooves reduce hydroplaning risk.'];
  }
  if (roadType === 'snow') {
    return ['Winter studded', 'Tread and rubber for snow/ice performance.'];
  }
  if (axles > 3) {
    return ['Deep lug', 'Deep lug pattern boosts traction under heavy loads.'];
  }
  return ['All-terrain', 'Balanced for both highway and off-road conditions.'];
}

function predictTrailerTire(roadType, loadKg, axles, climate) {
  if (roadType === 'highway') {
    return ['High mileage', 'High mileage compound for long-distance hauling.'];
  }
  if (roadType === 'mountain') {
    return ['Sturdy sidewall', 'Strong sidewalls to prevent blowouts on tough terrain.'];
  }
  if (roadType === 'urban') {
    return ['Standard', 'Economical and versatile for general usage.'];
  }
  if (roadType === 'offroad') {
    return ['Reinforced', 'Additional ply ratings for heavier loads.'];
  }
  if (roadType === 'wet') {
    return ['Wet traction', 'Designed for better grip on slippery surfaces.'];
  }
  if (roadType === 'snow') {
    return ['Winter', 'Rubber compound suitable for snow and freezing temps.'];
  }
  if (loadKg > 20000) {
    return ['Reinforced', 'Additional ply ratings for heavier loads.'];
  }
  return ['Standard', 'Economical and versatile for general usage.'];
}

document.getElementById('tireForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const roadType = document.getElementById('roadType').value;
  const loadKg = parseInt(document.getElementById('loadKg').value);
  const axles = parseInt(document.getElementById('axles').value);
  const climate = document.getElementById('climate').value;

  const errorMessage = document.getElementById('errorMessage');
  const result = document.getElementById('result');

  if (!roadType || isNaN(loadKg) || isNaN(axles) || !climate) {
    errorMessage.classList.remove('hidden');
    result.classList.add('hidden');
    return;
  }

  errorMessage.classList.add('hidden');

  // Get predictions
  const [steerTire, steerReason] = predictSteerTire(roadType, loadKg, axles, climate);
  const [driveTire, driveReason] = predictDriveTire(roadType, loadKg, axles, climate);
  const [trailerTire, trailerReason] = predictTrailerTire(roadType, loadKg, axles, climate);

  // Display results
  document.getElementById('steerTire').textContent = steerTire;
  document.getElementById('steerReason').textContent = steerReason;

  document.getElementById('driveTire').textContent = driveTire;
  document.getElementById('driveReason').textContent = driveReason;

  document.getElementById('trailerTire').textContent = trailerTire;
  document.getElementById('trailerReason').textContent = trailerReason;

  result.classList.remove('hidden');
});