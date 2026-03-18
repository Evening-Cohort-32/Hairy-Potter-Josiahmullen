// Imports go first (use capitalized module names to match other files/tests)
import { makePottery } from "./potterywheel.js"
import { firePottery } from "./Kiln.js"
import { toSellOrNotToSell, usePottery } from "./PotteryCatalog.js"
import { PotteryList } from "./PotteryList.js"


// Make a few pieces of pottery at the wheel
const pieces = [
	makePottery("Mug", 10, 8),
	makePottery("Platter", 5, 2),
	makePottery("Vase", 4, 9),
	makePottery("Snowflake", 10, 8),
	makePottery("Bowl", 3, 4),
]

// Fire each piece of pottery in the kiln with some sample temperatures
pieces.forEach((p, i) => {
	// Choose a temperature that will crack some pieces and not others
	const temp = i % 2 === 0 ? 1800 : 2300
	const fired = firePottery(p, temp)

	// Decide whether to price/put in catalog
	toSellOrNotToSell(fired)
})

// Get items to sell and render them
const catalog = usePottery()
PotteryList(catalog)

