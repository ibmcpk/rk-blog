---
title: "Integration: choosing a method"
description: "From the integrand to the method: substitution, parts, partial fractions, or a trig identity."
subject: "Maths AA"
level: "DP"
order: 1
updated: 2026-11-20
---

Start with the integrand, not the method. Ask these questions in order, and stop at the first "yes".

1. **Is it the derivative of something you know, up to a constant?** Then it is a reverse chain rule. $\int 2x\cos(x^2)\,dx = \sin(x^2) + C$.
2. **Is there an inner function whose derivative is also there?** Use substitution. For $\int x\,e^{x^2}\,dx$, let $u = x^2$.
3. **Is it a product of two different kinds of thing?** Use integration by parts, $\int u\,dv = uv - \int v\,du$. Choose $u$ in the order **L**ogarithm, **I**nverse trigonometric, **A**lgebraic, **T**rigonometric, **E**xponential.
4. **Is it a rational function?** Use partial fractions — after dividing first if the top degree is at least the bottom degree.
5. **Is there a $\sqrt{a^2-x^2}$, $\sqrt{a^2+x^2}$ or $\sqrt{x^2-a^2}$?** Use a trigonometric substitution.
6. **Would a trigonometric identity simplify it?** $\sin^2x = \tfrac{1}{2}(1 - \cos 2x)$, for instance.

<span class="sidenote" role="note">For a definite integral, change the limits when you change the variable: if $u = g(x)$, the limits become $g(a)$ and $g(b)$. Or integrate first and substitute back at the end. Either is fine; mixing the two is not.</span>

## If the first attempt fails

That is normal, and it is information. A substitution that makes the integral worse usually means parts or an identity was the right route. Go back to the list and start again from the top. The integrand has not changed, but you now know one thing it is not.
