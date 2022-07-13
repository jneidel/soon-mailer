export default function* RetryIntervalGenerator() {
  let counter = 1;

  while ( true )
    yield Math.log( Math.pow( counter++, Math.pow( counter, 2 ) / 25 ) ) + .5;
}
