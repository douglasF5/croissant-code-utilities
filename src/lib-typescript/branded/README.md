# Creating and using a branded type

Create a branded type:

```typescript
type Email = Branded<string, "email">;
```

It's always recommeded to have a corresponding type guard that exists at runtime, since branded types exists only at the type level.

```typescript
function isEmail(value: string): value is Email {
  // Real logic that proves that the value is a valid email goes here
  return value.includes("@");
}
```

Putting it all together:

```typescript
// Here, maybeEmail is a string
const maybeEmail = "john@example.com";

// This function only accepts Email values
function processEmail(email: Email) {
  return email;
}

// Here, TypeScript will show a type error because it considers maybeEmail as a string
processEmail(maybeEmail);

if (isEmail(maybeEmail)) {
  // Here, maybeEmail is guaranteed to be a valid email branded as Email, so no type errors show up
  processEmail(maybeEmail);
}
```

# Unbranding a type

Unbrand utilities tend to be overly complex and/or inefficient, so I recommend using a brand lookup instead. A brand lookup preserves the raw type so you inspect it at any time.

```typescript
// Define brand loopup
type BrandedUserId = BrandLookup<string, "userId">;
// Using the branded type
function updateUser(user: BrandedUserId["brand"]) {
  // logic goes here
}
// If you ever need the raw type the branded type is based on, just look it up
type UnbrandedUserId = BrandedUserId["raw"]; //=> string
```
