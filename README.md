# `<inductor maxCurrentRating>` is omitted from Circuit JSON

The public props type and element documentation both accept
`maxCurrentRating`; this circuit uses a normal numeric inductance value so the
reproduction isolates the rating property.

## Run

```sh
bun install
bunx tsci build index.circuit.tsx
rg 'max_current_rating|simple_inductor' dist/index/circuit.json
```

## Expected

The generated `simple_inductor` should include `max_current_rating: 2` (amps),
as defined by Circuit JSON.

## Actual

The build succeeds but emits no `max_current_rating` field. The accepted prop
is parsed yet discarded before source Circuit JSON is generated.
