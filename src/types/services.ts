type PricedService = {
  readonly name: string;
  readonly price: string;
};

export type TherapyDetail = PricedService & {
  readonly slug: string;
  readonly catalogName?: string;
  readonly description?: string;
};

export type TherapyCatalogEntry = PricedService & {
  readonly id: string;
  readonly slug?: string;
};

export type TherapyCategory = {
  readonly id: string;
  readonly title: string;
  readonly services: readonly TherapyCatalogEntry[];
};

export type TreatmentPackage = PricedService & {
  readonly slug: string;
  readonly type: "Package" | "Combination";
  readonly variant?: string;
  readonly duration: string;
  readonly homeDescription: string;
  readonly catalogDescription: string;
  readonly summary: string;
};
