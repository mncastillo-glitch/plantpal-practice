console.log("PlantPal is growing!");

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

//The AI code  made the p.moisture > 30 which mean it will look for the plant moisture  greater than 30
//i change the sign of greater than to less than to  make the code  find  the moisture  that is less than 30
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));