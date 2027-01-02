v6-2020-v2 — one recorded engine for the eleven 2020-generation cars.

Cut from a 19-minute onboard gameplay recording the owner supplied (see bank.json for the
file's SHA-256 and every loop's source timestamps). Not licensed audio; the owner's call.

  on-NNNN.wav       full-throttle loops, one per reference rpm, 3700 to 13000
  off-NNNN.wav      lifted-throttle loops at 9500 / 11000 / 12500
  upshift-N.wav         gear-change barks from radio-free spans, one per upshift at the current rpm
  downshift-A-B.wav     THE recorded downshift for gear pair A->B, from the source's braking
                        cascade (eighth to first). The loops duck under it so it is one
                        continuous blip. Its peak is aligned to the revs after the change; its
                        quiet run-in carries brake and tyre noise and is not pitch-tracked.

Every loop was pitch-flattened sample-by-sample to its reference from its own fine pitch
track, cut to an exact number of crank cycles, and its tail crossfaded into what led into its
head. Absolute pitch of every file was re-measured from disk by zero crossings of an isolated
engine order: all within 0.5% of the tag except idle at 1.9%. Loudness rms 0.20.

The race engineer's radio was excluded by the owner's cut map plus a speech detector.

Not in the recording, so not here: a cold engine start (the game's starter stays), and a
clean idle below about 3650 rpm. The 4400 and 5200 loops come from thin, noisy material and
are the weakest in the set; the car spends almost no time there.

Served from public/, not bundled: fetched at runtime by src/audio/f1-2020/bank.js, which
validates the bank before trusting a byte of it and hands back to the game's own synth on any
failure.
