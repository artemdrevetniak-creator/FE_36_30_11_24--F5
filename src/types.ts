export type DestinationType = {
	id: string,
	name: string,
	coordinates: DestinationCoordType,
	difficulty: number,
	bestMonths: number[],
	features: string[],
	featured: boolean
}

type DestinationCoordType = {
	lat: number,
	lng: number
}
