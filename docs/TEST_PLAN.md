# Test plan

## Automated
Run `npm install`, `npm test`, then `npm run build`.

## Manual
1. Load on desktop and Android browser.
2. Walk in four directions and diagonally; verify normalized diagonal speed.
3. Release input; verify the player stops and idles.
4. Test touch movement and interaction.
5. Interact with both NPCs, creatures, cottage and stream.
6. Test tree and world-boundary collisions.
7. Resize and rotate the viewport; check camera and HUD.
8. Record device, Android/browser version, resolution and measured FPS over two minutes.

## Known first-pass gaps
Procedural placeholder art; limited generated player animation; stationary NPCs/creatures; no interior, save persistence, audio or Android APK wrapper. Do not claim these are implemented.