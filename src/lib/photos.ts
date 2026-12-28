/** Real photos of the Tulip Bond site. Files live in public/warehouse. */
export interface WarehousePhoto {
  src: string;
  alt: string;
  caption: string;
}

const photo = (file: string, caption: string, alt: string): WarehousePhoto => ({
  src: `/warehouse/${file}.jpg`,
  caption,
  alt,
});

export const photos = {
  forkliftUnloading: photo(
    "forklift-unloading-container",
    "Forklift and container",
    "Forklift moving a pallet of bagged goods at an open container inside the Tulip Bond shed",
  ),
  tyreStorage: photo(
    "tyre-storage-rcc-shed",
    "Tyres in the RCC shed",
    "Stacks of new tyres stored in the covered RCC shed at Tulip Bond, SITE Karachi",
  ),
  openYard: photo(
    "open-yard-storage",
    "Open yard",
    "Wrapped pallets of bagged goods stored in the open yard at Tulip Bond",
  ),
  mixedCargo: photo(
    "tyres-cartons-bagged-goods",
    "Tyres, cartons and bagged goods",
    "Tyres, cartons and bagged material stored side by side inside the warehouse",
  ),
  cargoCheck: photo(
    "staff-checking-cargo",
    "Checking cargo",
    "Three people with wrapped rolls, cartons and tyres inside the warehouse",
  ),
  truckInside: photo(
    "truck-loading-inside-shed",
    "Truck access inside the shed",
    "Forklift beside a container truck parked inside the covered shed",
  ),
  containerUnloading: photo(
    "container-unloading-bagged-goods",
    "Palletised bagged goods",
    "Forklift at the back of a container truck with pallets of bagged goods on both sides",
  ),
  forkliftLifting: photo(
    "forklift-lifting-pallet",
    "Lifting a full pallet",
    "Forklift lifting a full pallet of bags level with a container floor",
  ),
  paperRolls: photo(
    "staff-moving-paper-rolls",
    "Moving wrapped rolls",
    "A worker tilting a large wrapped roll near a pickup inside the shed",
  ),
  loadingPickup: photo(
    "cargo-check-and-loading",
    "Pickup at the storage area",
    "Pickup parked beside wrapped rolls and tyre stacks inside the warehouse",
  ),
  cartonsPallets: photo(
    "cartons-and-pallets-shed",
    "Cartons and pallets",
    "Cartons, tyres and wrapped pallets stored in the covered shed",
  ),
} as const;

export const allPhotos: WarehousePhoto[] = Object.values(photos);

/** One photo of each kind, for the home page. */
export const featuredPhotos: WarehousePhoto[] = allPhotos.slice(0, 6);
