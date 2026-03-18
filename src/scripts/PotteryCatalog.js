// Simple in-memory catalog for pottery to sell
const potteryForSale = []

export function toSellOrNotToSell(pottery) {
  // If the piece isn't cracked, determine price by weight and add to catalog
  if (!pottery.cracked) {
    if (pottery.weight >= 6) {
      pottery.price = 40
    } else {
      pottery.price = 20
    }

    potteryForSale.push(pottery)
  }

  return pottery
}

export function usePottery() {
  // Return a copy so callers don't accidentally mutate the internal array
  return potteryForSale.slice()
}

export function sellPottery(id) {
  const index = potteryForSale.findIndex(p => p.id === id)
  if (index !== -1) {
    potteryForSale.splice(index, 1)
  }
}
