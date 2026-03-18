// Re-export from the lowercase implementation so imports using either
// capitalization resolve correctly across environments.
export * from "./potterywheel.js"
// Module-level primary key for pottery pieces
let potteryId = 1

// Create a pottery object with shape, weight, height and unique id
export function makePottery(shape, weight, height) {
	const pottery = {
		shape: shape,
		weight: weight,
		height: height,
		id: potteryId,
	}

	potteryId++

	return pottery
}

