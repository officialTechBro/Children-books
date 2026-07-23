export interface ProductFixtureDto {
  id: string;
  slug: string;
  name: string;
  priceMinor: number;
  currency: "NGN";
  imageUrl: string;
  ageRange: string;
  stock: number;
}
export interface CartFixtureDto {
  id: string;
  itemCount: number;
  subtotalMinor: number;
  currency: "NGN";
}
export interface CheckoutFixtureDto {
  cartId: string;
  email: string;
  deliveryMinor: number;
  totalMinor: number;
  currency: "NGN";
}
export interface AccountFixtureDto {
  id: string;
  displayName: string;
  email: string;
}
export interface OrderFixtureDto {
  id: string;
  orderNumber: string;
  status: "pending" | "paid" | "processing" | "fulfilled" | "cancelled";
  totalMinor: number;
  currency: "NGN";
}
export interface AdminSummaryFixtureDto {
  revenueMinor: number;
  orderCount: number;
  customerCount: number;
  lowStockCount: number;
}
export interface FixtureGateway<T> {
  list(): Promise<readonly T[]>;
  get(id: string): Promise<T | null>;
}
function createGateway<T extends { id: string }>(records: readonly T[]): FixtureGateway<T> {
  return {
    async list() {
      return records;
    },
    async get(id) {
      return records.find((record) => record.id === id) ?? null;
    },
  };
}
export const productFixtures: readonly ProductFixtureDto[] = [
  {
    id: "fixture-product-1",
    slug: "counting-adventure",
    name: "Counting Adventure",
    priceMinor: 1250000,
    currency: "NGN",
    imageUrl: "/placeholder-product.svg",
    ageRange: "3–5 years",
    stock: 12,
  },
];
export const catalogueFixtureGateway = createGateway(productFixtures);
export const orderFixtureGateway = createGateway<OrderFixtureDto>([]);
export const fixtureCart: CartFixtureDto = {
  id: "fixture-cart",
  itemCount: 0,
  subtotalMinor: 0,
  currency: "NGN",
};
export const fixtureCheckout: CheckoutFixtureDto = {
  cartId: fixtureCart.id,
  email: "",
  deliveryMinor: 0,
  totalMinor: 0,
  currency: "NGN",
};
export const fixtureAccount: AccountFixtureDto = {
  id: "fixture-account",
  displayName: "Ada Parent",
  email: "ada@example.test",
};
export const fixtureAdminSummary: AdminSummaryFixtureDto = {
  revenueMinor: 0,
  orderCount: 0,
  customerCount: 0,
  lowStockCount: 0,
};

export * from "./database";
export * from "./repository";
export * from "./scenarios";
