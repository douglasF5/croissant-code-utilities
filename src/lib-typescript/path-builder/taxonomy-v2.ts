export type TaxonomyObject = {
  [key: string]: TaxonomyObject | true;
};

export class Taxonomy {
  private _taxonomyTracing: string[] = [];

  constructor(init?: string | TaxonomyObject) {
    if (init === undefined) return;

    if (typeof init === 'string') {
      this._taxonomyTracing.push(init);
      return;
    }

    this.objectToTaxonomy(init);
  }

  addLevel(levelKey: string) {
    this._taxonomyTracing.push(levelKey);
    return this;
  }

  private objectToTax() {}

  private objectToTaxonomy(object: TaxonomyObject) {
    for (let key in object) {
      this._taxonomyTracing.push(key);

      if (object[key] === true) {
        continue;
      }

      this.objectToTaxonomy(object[key]);
    }
  }

  valueOf() {
    return this._taxonomyTracing;
  }
}

// class Taxonomy {
//   private _taxonomy: TaxonomyObject;;

//   constructor(init?: string | TaxonomyObject) {
//     if (init === undefined) return;

//     if (typeof init === 'string') {
//       this._taxonomy = {
//         [init]: true
//       };
//       return;
//     }

//     this.objectToTaxonomy(init);
//   }

//   addLevel(levelKey: string) {
//     this._taxonomyTracing.push(levelKey);
//     return this;
//   }

//   private objectToTaxonomy(object: TaxonomyObject) {
//     for (let key in object) {
//       this._taxonomyTracing.push(key);

//       if (object[key] === true) {
//         continue;
//       }

//       this.objectToTaxonomy(object[key]);
//     }
//   }

//   valueOf() {
//     return this._taxonomyTracing;
//   }
// }

// const numericTaxonomy: TaxonomyObject = {
//   numeric: {
//     integer: {
//       unsigned: true,
//       signed: true,
//       nonZero: true,
//     },
//   }
// }

// const taxonomy = new Taxonomy('string').valueOf();