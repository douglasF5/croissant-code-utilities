// // From: https://github.com/colinhacks/zod/discussions/1994

// import { UnionToIntersection } from 'type-fest'
// import z from 'zod'

// type Primitive =
//   | string
//   | number
//   | boolean
//   | undefined
//   | null
//   | bigint
//   | Function
//   | Symbol
//   | Date
//   | never
//   | void

// type IterateOnTuple<TT extends [...any[]]> = TT extends [
//   infer Head,
//   ...infer Tail
// ]
//   ? [Unbrand<Head>, ...IterateOnTuple<Tail>]
//   : []

// type RemoveBrand<TT> = TT extends z.BRAND<infer Brand>
//   ? TT extends (
//       | z.BRAND<Brand>
//       | UnionToIntersection<{ [K in Brand]: z.BRAND<K> }[Brand]>
//     ) &
//       infer X
//     ? RemoveBrand<X>
//     : never
//   : TT

// export type Unbrand<TT> = TT extends Primitive
//   ? RemoveBrand<TT>
//   : TT extends Promise<infer E>
//   ? Promise<Unbrand<E>>
//   : TT extends [any, ...any[]]
//   ? IterateOnTuple<RemoveBrand<TT>>
//   : TT extends Array<infer E>
//   ? Array<Unbrand<E>>
//   : TT extends Set<infer E>
//   ? Set<Unbrand<E>>
//   : TT extends Map<infer E, infer F>
//   ? Map<Unbrand<E>, Unbrand<F>>
//   : {
//       [k in Exclude<keyof TT, keyof z.BRAND<any>>]: Unbrand<TT[k]>
//     }
