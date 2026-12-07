# Sunshine Skyway - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 2,886,494 samples = 60.135 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.3 LU, max momentary -8.7 LUFS, max short-term -12.2 LUFS
- Stems: voice -13.6 LUFS, music -24.3 LUFS, sfx -30.8 LUFS (voice gain +6.03 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 5.35 dB, active (>0.1 dB) on 23.07 % of samples, >0.5 dB on 10.74 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.2 LUFS
  Loudness range:
    LRA:         2.3 LU
    Threshold: -34.2 LUFS
    LRA low:   -15.3 LUFS
    LRA high:  -13.0 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-4.51 | -13.2 | -22.7 | -42.7 | -22.6 | 9.5 | 9.2 | 3.7 |
| setting | 4.51-14.31 | -12.8 | -23.3 | -30.2 | -23.5 | 10.7 | 10.3 | 5.9 |
| action | 14.31-21.57 | -13.4 | -23.9 | -39.1 | -23.9 | 10.5 | 12.6 | 4.4 |
| burst (dropout) | 21.57-32.07 | -14.8 | -23.3 | -28.7 | -24.5 | 9.7 | 10.3 | 3.4 |
| return | 32.07-41.15 | -14.1 | -26.1 | -38.2 | -25.9 | 11.8 | 11.7 | 5.8 |
| bowl | 41.15-46.78 | -13.9 | -25.4 | -29.9 | -24.5 | 10.7 | 10.0 | 5.8 |
| consequence | 46.78-54.84 | -14.3 | -24.8 | -37.3 | -24.6 | 10.3 | 9.7 | 4.3 |
| callback | 54.84-60.14 | -13.5 | -25.0 | -38.3 | -25.0 | 11.4 | 11.2 | 4.8 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -11.5, setting -7.9, action -6.3, return -9.0, bowl -9.6, consequence -8.5, callback -8.7, dropout -6.3.

Rides (music only, dB): 4.60-5.10 s -3.0, 15.80-16.30 s -4.0, 56.80-57.30 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 6.90 | 207 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.6 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | River Derwent air: wind, water (hook-setting) | -29 | -29.0 | -42.6 | +0.00 |
| 2 | 4.507 | 135.2 | family_murmur | traffic murmur on bridge deck | -10 | -16.0 | -29.8 | +0.00 |
| 3 | 9.889 | 296.7 | warning_clank | ship steel clank | -7 | -13.0 | -26.6 | +0.00 |
| 4 | 14.308 | 429.2 | hands_strain | tidal current whoosh | -10 | -16.0 | -29.6 | +0.00 |
| 5 | 21.573 | 647.2 | amb_blast (bed, integrated) | river rumble bed (strike-sinking) | -18 | -18.0 | -31.6 | +0.00 |
| 6 | 21.573 | 647.2 | impact_boom | pier impact boom, then quiet | -12 | -18.0 | -31.6 | +0.00 |
| 7 | 21.573 | 647.2 | release_clank | pier strike crash | -10 | -16.0 | -29.6 | +0.00 |
| 8 | 24.255 | 727.6 | exploded_hit | ship sinking: hull groan | -6 | -12.0 | -25.6 | +0.00 |
| 9 | 26.692 | 800.8 | doors_smash | darkness at the gap: hushed river | -5 | -11.0 | -24.6 | +0.00 |
| 10 | 26.692 | 800.8 | house_wreck | water against the piers | -5 | -11.0 | -24.6 | +0.00 |
| 11 | 32.073 | 962.2 | amb_farm2 (bed, integrated) | quiet river returns (luckily-analogy-memorial) | -30 | -30.0 | -43.6 | +0.00 |
| 12 | 32.073 | 962.2 | fall_whistle | stopped cars: quiet whoosh | -6 | -12.0 | -25.6 | +0.00 |
| 13 | 41.145 | 1234.4 | cat_bell | plank toy clink | -16 | -22.0 | -35.6 | +0.20 |
| 14 | 41.145 | 1234.4 | empty_swell | plank settling swell | -10 | -16.0 | -29.6 | +0.00 |
| 15 | 41.145 | 1234.4 | squeeze_creak | plank creaks on stools | -9 | -15.0 | -28.6 | +0.00 |
| 16 | 43.699 | 1311.0 | empty_pop | stools knocked away soft pop | -5 | -11.0 | -24.6 | +0.00 |
| 17 | 46.777 | 1403.3 | chickens_gone | rebuilt bridge murmur | -13 | -19.0 | -33.0 | +0.00 |
| 18 | 46.777 | 1403.3 | survived_clank | ferry quiet clanks | -11 | -17.0 | -30.6 | +0.00 |
| 19 | 58.626 | 1758.8 | crater_steps | footsteps by the memorial | -16 | -22.0 | -35.6 | +0.00 |
| 20 | 59.235 | 1777.1 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.6 | +0.30 |
| 21 | 59.426 | 1782.8 | theatre_step | quiet footstep 2/3 by the memorial | -16 | -22.0 | -35.6 | +0.20 |
| 22 | 60.226 | 1806.8 | theatre_step | quiet footstep 3/3 by the memorial | -16 | -22.0 | -35.6 | +0.00 |
