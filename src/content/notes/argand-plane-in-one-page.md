---
title: "The Argand plane in one page"
description: "Modulus, argument, multiplication as rotation and scaling, and De Moivre's theorem."
subject: "Maths AA"
level: "DP"
order: 2
updated: 2026-11-22
---

A complex number $z = a + bi$ is the point $(a, b)$. The real part is the horizontal coordinate, the imaginary part the vertical one.

$$|z| = \sqrt{a^2 + b^2}, \qquad \arg z = \theta, \qquad -\pi < \theta \le \pi$$

In polar form,

$$z = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}, \qquad r = |z|.$$

## The operations

| Operation | In Cartesian form         | In polar form                                |
| --------- | ------------------------- | -------------------------------------------- |
| Conjugate | $\bar z = a - bi$         | $r\,e^{-i\theta}$                            |
| Product   | expand and collect        | $r_1r_2\,e^{i(\theta_1+\theta_2)}$           |
| Quotient  | multiply by the conjugate | $\dfrac{r_1}{r_2}\,e^{i(\theta_1-\theta_2)}$ |

Multiplication is the one to hold on to geometrically: **multiply the lengths, add the angles.** Multiplying by $2i$ doubles the length and turns the point a quarter turn anticlockwise.

The conjugate is what clears a complex denominator, because $z\bar z = a^2 + b^2$ is real.

## De Moivre's theorem

$$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$$

It follows that the $n$ roots of $z = r e^{i\theta}$ are

$$z_k = r^{1/n}\,e^{\,i(\theta + 2k\pi)/n}, \qquad k = 0, 1, \dots, n-1$$

— $n$ points, equally spaced on a circle of radius $r^{1/n}$.

<span class="sidenote" role="note">$e^{i\pi} + 1 = 0$ is De Moivre with $n = 1$ and $\theta = \pi$: a rotation by half a turn lands on $-1$.</span>
