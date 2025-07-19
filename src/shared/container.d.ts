/* eslint-disable @typescript-eslint/no-explicit-any */
type ExtractTag<T> = T extends { readonly __tag: any }
  ? { [K in keyof T as K extends "__tag" ? never : K]: T[K] }
  : T;

declare type Tag<Type, Tag> = ExtractTag<Type> & { readonly __tag: Tag };
declare type Failure<Kind extends string, Meta extends Meta> = { kind: Kind; meta?: Meta };

declare type AnyValueRecord<T extends Record<string, any>> = { [K in keyof ExtractTag<T>]: any };
