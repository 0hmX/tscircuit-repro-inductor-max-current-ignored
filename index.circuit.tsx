export default () => (
  <board width="10mm" height="10mm">
    <inductor
      name="L1"
      footprint="0603"
      inductance={0.00001}
      maxCurrentRating="2A"
    />
  </board>
)
