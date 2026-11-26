# Feature: Interactive Electric Collision Animation — NIRMAN STUDIO

Implement a premium, interactive electric energy animation for the NIRMAN STUDIO hero logo.

IMPORTANT:
Use the latest approved Nirman Studio landing page design as the reference. Preserve the existing layout, typography, logo dimensions, colour palette, navigation and overall design.

Do not redesign the hero section.

## 1. Visual concept

The NIRMAN STUDIO logo should behave like an object receiving an electric energy charge.

Two luminous electric-blue wave systems should originate from the extreme left and right lateral sides of the hero section.

Both wave systems should travel horizontally towards the centre, eventually colliding at the NIRMAN STUDIO wordmark.

At the exact moment of collision:
- The logo receives an electric charge.
- The orange logo temporarily transforms into a bright electric-blue colour.
- A strong but controlled blue glow appears around the letters.
- A brief electric flash emphasizes the collision.
- The glow should spread subtly around the wordmark.
- The logo should feel energised, not distorted.

After the charged state, the logo gradually returns to its original orange colour and the electric glow disappears.

## 2. Animation sequence and timing

Implement the following timeline:

### Phase 1: Initial state
Duration: Idle state.

- Logo colour: #FF5738.
- No active electric collision.
- Electric wave systems can remain subtly visible at the lateral edges.
- Maintain the original black background.

### Phase 2: Electric wave convergence
Duration: Approximately 700ms.

- Generate two separate electric wave systems.
- Left wave travels from the left edge towards the logo.
- Right wave travels from the right edge towards the logo.
- Both move simultaneously.
- Use smooth SVG paths with multiple layered wave lines.
- Waves should have luminous electric-blue cores and subtle outer glows.
- The waves should visibly converge at the centre of the wordmark.

### Phase 3: Collision and charging
Duration: Approximately 300ms.

At the point where the two waves collide:

- Trigger a brief electric-blue flash.
- Create a controlled glow burst around the logo.
- Change the entire NIRMAN STUDIO wordmark from orange to electric blue.
- Add a subtle text-shadow or filter-based blue glow.
- Use a very brief brightness pulse.
- Make the logo feel temporarily electrically charged.

### Phase 4: Charged hold
Duration: 2000ms.

- Keep the logo in its electric-blue state.
- Maintain a soft blue glow.
- Electric waves should gradually fade or disperse after collision.
- Do not keep flashing or pulsing continuously.
- Keep the logo readable.

### Phase 5: Energy dissipation and recovery
Duration: 2000ms.

- Gradually reduce the logo's blue glow.
- Transition the logo colour from electric blue back to #FF5738.
- Use a smooth ease-out transition.
- Remove any remaining collision effects.
- Restore the exact original visual state.

Total animation sequence: approximately 5 seconds including wave travel and collision, followed by the 2-second charged hold and 2-second recovery. The charged hold and recovery timings must remain exact.

## 3. Logo click interaction

The logo must become an interactive animation trigger.

When the user clicks the NIRMAN STUDIO logo:

1. Start the electric collision animation immediately.
2. Reset the animation timeline to zero.
3. Animate both waves from their respective lateral starting positions.
4. Trigger the collision.
5. Charge the logo blue.
6. Hold the charged state for 2 seconds.
7. Return the logo to orange over 2 seconds.

IMPORTANT RESTART BEHAVIOUR:

If the user clicks the logo while an animation is already running:

- Cancel the current animation sequence.
- Immediately reset all animation progress.
- Remove the existing glow and temporary colour.
- Reset both waves to their original lateral starting positions.
- Start the complete collision sequence again from zero.

Every click should trigger a fresh animation.

Prevent overlapping animation timelines, duplicate event listeners and conflicting animation states.

## 4. Animation technology

Preferred implementation:

- Framer Motion for animation orchestration.
- SVG for electric wave generation.
- SVG paths for flowing wave contours.
- CSS filters for controlled neon glow.
- React state or animation controls for interaction management.

Use separate SVG paths for left and right electric waves.

The wave paths should have:
- Multiple thin contour lines.
- One brighter central energy line.
- Subtle opacity variation.
- Controlled blur and glow.
- Smooth movement along the horizontal axis.

Avoid using static image assets or GIFs for the actual interaction.

The animation must be generated dynamically and remain responsive.

## 5. Animation easing and movement

Use smooth ease-out easing for the complete animation.

Suggested easing:
- Wave movement: cubic-bezier(0.16, 1, 0.3, 1).
- Collision flash: fast ease-out.
- Logo charging: smooth ease-out.
- Logo recovery: ease-out over 2000ms.

Avoid robotic linear movement.

The electric waves should feel fluid and organic, like flowing electrical energy.

## 6. Visual consistency

Follow the approved Nirman Studio colour palette:

- Background: #11100F.
- Primary brand orange: #FF5738.
- Electric blue: #32AFFF.
- Bright energy highlight: #65C8FF.
- Primary text: #F4F0E8.

Do not introduce green or purple.

Do not change the original typography or wordmark.

Do not allow the electric effects to obscure the hero headline or supporting content.

The logo must remain legible throughout the entire animation.

## 7. Performance and responsiveness

- Use GPU-friendly transforms where possible.
- Avoid unnecessary React re-renders.
- Avoid expensive continuous blur filters.
- Clean up animation controls when components unmount.
- Ensure the animation works on desktop, tablet and mobile.
- Scale the wave paths according to viewport dimensions.
- Respect prefers-reduced-motion and provide a reduced-motion alternative.
- Ensure the logo remains accessible as a clickable control.

## 8. Final expected result

The visitor initially sees the normal orange NIRMAN STUDIO logo.

Electric-blue waves emerge simultaneously from both lateral sides.

The waves converge and collide at the logo.

At the collision moment, the entire logo becomes electrically charged, changing to luminous blue with a beautiful glow.

The charged state remains for exactly 2 seconds.

The glow then fades, and the logo transitions back to its original orange colour over the next 2 seconds.

Clicking the logo at any point restarts the entire sequence from the beginning.

The final interaction should feel cinematic, futuristic, smooth and premium.

This should become a signature interactive feature of the NIRMAN STUDIO brand.