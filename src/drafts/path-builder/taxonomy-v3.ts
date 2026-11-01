export type TaxonomyTree = {
  [key: string]: TaxonomyTree | true;
};

type TaxonomyStringGenerator = {
  [K in string]: (path: K[]) => TaxonomyStringGenerator | null;
};

export class Taxonomy {
  private _taxonomyTree: TaxonomyTree;
  $taxonomyStringGenerator = {};

  constructor(taxonomyTree: TaxonomyTree) {
    this._taxonomyTree = taxonomyTree;
    // this._createTaxonomyStringGenerator(
    //   taxonomyTree,
    //   this.$taxonomyStringGenerator
    // );
  }

  // const numericTaxonomy: TaxonomyObject = {
  //   numeric: {
  //     integer: {
  //       unsigned: true,
  //       signed: true,
  //       nonZero: true,
  //     },
  //   },
  // };

  private _createTaxonomyStringGenerator(
    taxonomyTree: TaxonomyTree,
    $taxonomyStringGenerator: TaxonomyStringGenerator
  ) {
    for (const key in taxonomyTree) {
      const value = taxonomyTree[key];

      if (value === true) {
        //...
        continue;
      }

      // $taxonomyStringGenerator[key] = (path: string[]) => {
      //   path.push(key);
      //   return this._createTaxonomyStringGenerator(value);
      // };
    }
  }
}
