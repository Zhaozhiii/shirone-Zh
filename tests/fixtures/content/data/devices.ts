import type { DeviceItem } from "@/types/devicesConfig";

export const devicesData: DeviceItem[] = [
	{
		id: "device-id",
		name: "device-name",
		brand: "device-brand",
		category: "device-category",
		status: "active",
		specs: "device-specs",
		description: "Public synthetic theme fixture.",
	},
];

export function getDevicesList(): DeviceItem[] {
	return devicesData;
}
