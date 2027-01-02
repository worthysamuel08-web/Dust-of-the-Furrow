// The last half second: the fishing boat again, running straight into scene 1's first frame, so the film loops.
await import('./scene1.js'); const f = window.renderAt; window.DUR = .5; window.renderAt = (t) => f(t - .5);
