import type { Location, Trip, WeatherUniqKey, HourlyWeather } from "@types";
import { actions } from "astro:actions";
import { isBusy } from "./decorators";

class TripService {
	trip = $state<Trip | undefined>(undefined);

	set(newTrip: Trip | undefined) {
		this.trip = newTrip;
	}

	createTrip = isBusy(async (trip: Trip & { location: Location }) => {
		const { data, error } = await actions.trip.createTrip({
			location: {
				name: trip.location.name,
				latitude: trip.location.latitude,
				longitude: trip.location.longitude,
				walkDifficulty: trip.location.walkDifficulty,
				carDifficulty: trip.location.carDifficulty,
				rating: trip.location.rating,
			},
			tripDate: trip.tripDate,
			rating: trip.rating,
			notes: trip.notes,
			title: trip.title,
			startTime: trip.startTime,
			endTime: trip.endTime,
			successRating: trip.rating,
		});

		let result: any = [];
		if (data && data.success) {
			result = data.trip;
		} else if (error) {
			console.error("Failed to load trip:", error);
		}
		this.trip = result;
		return result;
	});
}

class WeatherService {
	hourlyWeather = $state<HourlyWeather[] | undefined>(undefined);
	hourlyWeatherByKey = $state<Record<WeatherUniqKey, HourlyWeather[] | undefined>>({});

	getWeatherByDate = isBusy(async (longitude: number, latitude: number, date: string): Promise<HourlyWeather[]> => {
		const key = `${longitude}-${latitude}-${date}`;
		if (this.hourlyWeatherByKey[key]) {
			return this.hourlyWeatherByKey[key];
		}
		const { data, error } = await actions.weather.getByDate({
			longitude,
			latitude,
			date,
		});

		if (data && data.success) {
			this.hourlyWeatherByKey[key] = data.weather;
			return data.weather;
		} else if (error) {
			console.error("Failed to load weather:", error);
		}
		return [];
	});

	setHourlyWeather(newHourlyWeather: HourlyWeather[] | undefined) {
		this.hourlyWeather = newHourlyWeather;
	}
}

export const tripService = new TripService();
export const weatherService = new WeatherService();
