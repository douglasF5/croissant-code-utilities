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

```typescript
type UserId = Branded<string, "userId">;
// Here, the brand gets striped away, so the type resolves to the primitive type.
type UnbrandedUserId = Unbranded<UserId, string>;
```
