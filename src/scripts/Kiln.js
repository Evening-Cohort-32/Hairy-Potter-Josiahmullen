// Fire the pottery: mark as fired and cracked if temperature is above 2200
export function firePottery(pottery, temperature) {
  pottery.fired = true
  pottery.cracked = temperature > 2200
  return pottery
}
debugger