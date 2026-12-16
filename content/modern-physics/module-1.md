---
course: Modern Physics
module: 1
title: Theory of Relativity
---

# Module 1: Theory of Relativity

Classical mechanics, developed mainly by Isaac Newton, successfully describes the motion of ordinary objects such as vehicles, projectiles and planets. According to classical mechanics, space and time are absolute. The length of an object and the time interval between two events are assumed to be independent of the motion of the observer.

However, when objects move with speeds comparable to the speed of light, the predictions of classical mechanics are no longer accurate. In 1905, Albert Einstein proposed the **special theory of relativity**, which introduced a new understanding of space, time, mass and energy.

According to special relativity, measurements of length and time depend on the relative motion of the observer and the object. The theory also establishes that mass and energy are closely related.

This module introduces frames of reference, the postulates of special relativity and the Lorentz transformation. Using the Lorentz transformation, we obtain the expressions for length contraction and time dilation. We then discuss the twin paradox and the equivalence of mass and energy.

## Frames of reference

### Frame of reference

To describe the motion of a body, we must specify its position at different instants of time. For this purpose, we require a coordinate system and a clock.

**Frame of reference:** A coordinate system, together with a system of clocks, relative to which the position and motion of a body are measured is called a frame of reference.

Consider a passenger sitting inside a moving train. Relative to another passenger in the train, the first passenger is at rest. However, relative to an observer standing on the platform, the passenger is in motion.

Thus, rest and motion are relative concepts. The description of motion depends on the frame of reference chosen by the observer.

There are two types of frames of reference: inertial and non-inertial.

### Inertial frame of reference

**Inertial frame of reference:** A frame of reference in which Newton's first law of motion is valid is called an inertial frame of reference.

Newton's first law states that a body continues in its state of rest or uniform motion along a straight line unless acted upon by a net external force.

Therefore, in an inertial frame, a body on which no net force acts remains at rest or moves with constant velocity.

A frame moving with constant velocity relative to an inertial frame is also an inertial frame.

Examples:

- A train moving with constant velocity along a straight track.
- A spacecraft moving with constant velocity in space.
- A laboratory on the surface of the Earth, approximately, for ordinary experiments.

Strictly speaking, the Earth is not an inertial frame because it rotates about its axis and revolves around the Sun. However, for many ordinary experiments, these effects are sufficiently small and can be neglected.

### Non-inertial frame of reference

**Non-inertial frame of reference:** A frame of reference in which Newton's first law is not valid unless additional apparent forces are introduced is called a non-inertial frame of reference.

A frame that accelerates or rotates relative to an inertial frame is a non-inertial frame.

When a stationary bus suddenly starts moving forward, the passengers tend to fall backwards. Similarly, when a moving bus suddenly stops, the passengers tend to fall forwards. These effects arise because the bus is an accelerating frame of reference.

Examples include an accelerating car, a rotating merry-go-round and an accelerating lift.

The apparent forces introduced to describe motion in non-inertial frames are called **pseudo forces**.

### Comparison of inertial and non-inertial frames

| Inertial frame | Non-inertial frame |
|---|---|
| Has no acceleration relative to another inertial frame. | Accelerates or rotates relative to an inertial frame. |
| Newton's laws are valid in their usual form. | Apparent forces must be introduced to apply Newton's laws in their usual form. |
| A free particle remains at rest or moves with constant velocity. | A free particle may appear to accelerate. |
| Example: A train moving with constant velocity along a straight track. | Example: An accelerating train. |

## Special theory of relativity

### Postulates of special relativity

Einstein's special theory of relativity is based on two fundamental postulates.

**First postulate — Principle of relativity:** The laws of physics are the same in all inertial frames of reference.

This means that no inertial frame is physically preferred over another. An observer performing experiments inside a closed laboratory cannot determine, from those experiments alone, whether the laboratory is at rest or moving with uniform velocity.

**Second postulate — Constancy of the speed of light:** The speed of light in vacuum is the same for all inertial observers, irrespective of the motion of the source of light or the observer.

The speed of light in vacuum is

$$
c=2.998\times10^8\ \text{m s}^{-1}
$$

For most calculations, we use

$$
c=3\times10^8\ \text{m s}^{-1}
$$

The second postulate differs fundamentally from the predictions of classical mechanics.

Suppose a train moves with velocity $v$ and a passenger throws a ball forward with velocity $u$ relative to the train. According to classical mechanics, the velocity of the ball relative to the ground is $u+v$.

However, if the passenger sends a beam of light forward, both the passenger and the observer on the ground measure its speed as $c$, not $c+v$.

To make this possible, the classical ideas of absolute space and absolute time must be replaced.

### Events and coordinates

An **event** is a physical occurrence that takes place at a particular position and at a particular instant of time.

Examples of events are the emission of a flash of light, the collision of two particles and the ticking of a clock.

An event can be specified by four coordinates:

$$
(x,y,z,t)
$$

Here $x,y,z$ specify the position of the event and $t$ specifies the time at which it occurs.

Different observers may assign different space and time coordinates to the same event.

### Lorentz transformation

The Lorentz transformation gives the relation between the space and time coordinates of an event as measured in two inertial frames moving with constant velocity relative to each other.

Consider two inertial frames $S$ and $S'$.

The frame $S'$ moves with constant velocity $v$ along the positive $x$-direction relative to $S$. The corresponding coordinate axes are parallel, and the origins $O$ and $O'$ coincide at $t=t'=0$.

<figure>
<svg viewBox="0 0 440 205" width="440" style="max-width:100%;height:auto" role="img" aria-label="Two inertial frames with parallel axes. S′ moves with velocity v along the positive x-direction of S; their origins coincide at t = t′ = 0." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13" xmlns="http://www.w3.org/2000/svg">
<line x1="95" y1="115" x2="215" y2="115"/><polygon points="215.00,115.00 207.00,111.20 207.00,118.80" fill="currentColor" stroke="none"/><line x1="95" y1="115" x2="95" y2="30"/><polygon points="95.00,30.00 91.20,38.00 98.80,38.00" fill="currentColor" stroke="none"/><line x1="95" y1="115" x2="51" y2="158"/><polygon points="51.00,158.00 59.38,155.13 54.07,149.69" fill="currentColor" stroke="none"/><text x="219" y="119" fill="currentColor" stroke="none" text-anchor="start" font-size="13">x</text><text x="95" y="23" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">y</text><text x="44" y="165" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">z</text><text x="103" y="131" fill="currentColor" stroke="none" text-anchor="start" font-size="13">O</text><text x="120" y="186" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Frame S</text><line x1="270" y1="115" x2="390" y2="115"/><polygon points="390.00,115.00 382.00,111.20 382.00,118.80" fill="currentColor" stroke="none"/><line x1="270" y1="115" x2="270" y2="30"/><polygon points="270.00,30.00 266.20,38.00 273.80,38.00" fill="currentColor" stroke="none"/><line x1="270" y1="115" x2="226" y2="158"/><polygon points="226.00,158.00 234.38,155.13 229.07,149.69" fill="currentColor" stroke="none"/><text x="394" y="119" fill="currentColor" stroke="none" text-anchor="start" font-size="13">x′</text><text x="270" y="23" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">y′</text><text x="219" y="165" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">z′</text><text x="278" y="131" fill="currentColor" stroke="none" text-anchor="start" font-size="13">O′</text><text x="295" y="186" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Frame S′</text><line x1="276" y1="42" x2="363" y2="42"/><polygon points="363.00,42.00 355.00,38.20 355.00,45.80" fill="currentColor" stroke="none"/><text x="320" y="33" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">v</text>
</svg>
<figcaption>Fig. 1. Two inertial frames with parallel axes. S′ moves with velocity v along the positive x-direction of S; their origins coincide at t = t′ = 0.</figcaption>
</figure>

Let $(x,y,z,t)$ be the coordinates of an event measured in $S$, and let $(x',y',z',t')$ be the coordinates of the same event measured in $S'$.

The **Lorentz transformation equations** are

$$
x'=\gamma(x-vt)\tag{1}
$$

$$
y'=y\tag{2}
$$

$$
z'=z\tag{3}
$$

$$
t'=\gamma\left(t-\frac{vx}{c^2}\right)\tag{4}
$$

where

$$
\boxed{\gamma=\frac{1}{\sqrt{1-\dfrac{v^2}{c^2}}}}\tag{5}
$$

The quantity $\gamma$ is called the **Lorentz factor**. It is dimensionless.

The inverse transformation, which gives the coordinates in $S$ in terms of those in $S'$, is obtained by interchanging the primed and unprimed coordinates and replacing $v$ by $-v$.

Thus,

$$
x=\gamma(x'+vt')\tag{6}
$$

$$
y=y',\qquad z=z'
$$

$$
t=\gamma\left(t'+\frac{vx'}{c^2}\right)\tag{7}
$$

An important feature of the Lorentz transformation is that the time coordinate in one frame depends on both the position and the time coordinates in the other frame. Thus, space and time are not independent of each other.

**Classical limit:** When $v\ll c$,

$$
\frac{v^2}{c^2}\approx0
$$

and hence

$$
\gamma\approx1
$$

For ordinary measurements at such speeds, the term $vx/c^2$ is also negligible. Therefore, the Lorentz transformation reduces approximately to

$$
x'=x-vt,\qquad t'=t
$$

These are the corresponding Galilean transformation equations of classical mechanics.

The Lorentz factor increases as $v$ approaches $c$.

| $v/c$ | $\gamma$ |
|---:|---:|
| 0 | 1.000 |
| 0.1 | 1.005 |
| 0.5 | 1.155 |
| 0.6 | 1.250 |
| 0.8 | 1.667 |
| 0.9 | 2.294 |
| 0.99 | 7.089 |

Relativistic effects are very small at ordinary speeds but become significant at speeds comparable to the speed of light.

## Length contraction

According to classical mechanics, the length of a body is independent of its motion. Special relativity predicts that the length of a moving body, measured along its direction of motion, is smaller than its length measured in its own rest frame.

### Proper length

**Proper length:** The length of an object measured in the frame of reference in which the object is at rest is called its proper length or rest length.

It is generally denoted by $L_0$.

To measure the length of an object that is moving relative to an observer, the positions of its two ends must be recorded simultaneously in the observer's frame. Otherwise, the object would move between the two measurements, giving an incorrect value for its length.

### Expression for length contraction

Consider a rod at rest in the frame $S'$. The rod is placed parallel to the $x'$-axis. The frame $S'$, together with the rod, moves with velocity $v$ relative to the frame $S$.

Let $A$ and $B$ be the two ends of the rod.

<figure>
<svg viewBox="0 0 440 245" width="440" style="max-width:100%;height:auto" role="img" aria-label="Proper length L₀ in the rod’s rest frame and contracted length L measured simultaneously in S. The illustrated length ratio is 0.6." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13" xmlns="http://www.w3.org/2000/svg">
<text x="25" y="25" fill="currentColor" stroke="none" text-anchor="start" font-size="13">Rod at rest in S′</text><text x="25" y="125" fill="currentColor" stroke="none" text-anchor="start" font-size="13">Rod moving in S</text><line x1="85" y1="55" x2="385" y2="55" stroke-width="7"/><circle cx="85" cy="55" r="3.2" fill="currentColor" stroke="none"/><circle cx="385" cy="55" r="3.2" fill="currentColor" stroke="none"/><text x="85" y="42" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">A</text><text x="385" y="42" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">B</text><line x1="85" y1="62" x2="85" y2="90"/><line x1="385" y1="62" x2="385" y2="90"/><line x1="235.0" y1="85" x2="85" y2="85"/><polygon points="85.00,85.00 93.00,88.80 93.00,81.20" fill="currentColor" stroke="none"/><line x1="235.0" y1="85" x2="385" y2="85"/><polygon points="385.00,85.00 377.00,81.20 377.00,88.80" fill="currentColor" stroke="none"/><text x="235.0" y="79" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">L₀</text><text x="85" y="107" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">x₁′</text><text x="385" y="107" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">x₂′</text><line x1="85" y1="155" x2="265" y2="155" stroke-width="7"/><circle cx="85" cy="155" r="3.2" fill="currentColor" stroke="none"/><circle cx="265" cy="155" r="3.2" fill="currentColor" stroke="none"/><text x="85" y="142" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">A</text><text x="265" y="142" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">B</text><line x1="85" y1="162" x2="85" y2="190"/><line x1="265" y1="162" x2="265" y2="190"/><line x1="175.0" y1="185" x2="85" y2="185"/><polygon points="85.00,185.00 93.00,188.80 93.00,181.20" fill="currentColor" stroke="none"/><line x1="175.0" y1="185" x2="265" y2="185"/><polygon points="265.00,185.00 257.00,181.20 257.00,188.80" fill="currentColor" stroke="none"/><text x="175.0" y="179" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">L</text><text x="85" y="207" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">x₁</text><text x="265" y="207" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">x₂</text><line x1="285" y1="155" x2="370" y2="155"/><polygon points="370.00,155.00 362.00,151.20 362.00,158.80" fill="currentColor" stroke="none"/><text x="328" y="145" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">v</text><text x="220" y="231" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Both ends measured at the same time in S</text>
</svg>
<figcaption>Fig. 2. Proper length L₀ in the rod’s rest frame and contracted length L measured simultaneously in S. The illustrated length ratio is 0.6.</figcaption>
</figure>

The proper length of the rod is

$$
L_0=x'_2-x'_1\tag{8}
$$

Let $x_1$ and $x_2$ be the positions of the two ends measured simultaneously in $S$ at time $t$.

The length measured in $S$ is

$$
L=x_2-x_1\tag{9}
$$

From the Lorentz transformation,

$$
x'=\gamma(x-vt)
$$

For end $A$,

$$
x'_1=\gamma(x_1-vt)
$$

For end $B$,

$$
x'_2=\gamma(x_2-vt)
$$

Subtracting the first equation from the second,

$$
x'_2-x'_1=\gamma[(x_2-vt)-(x_1-vt)]
$$

Since the positions are measured at the same time in $S$, the terms involving $vt$ cancel.

Therefore,

$$
x'_2-x'_1=\gamma(x_2-x_1)
$$

Using equations (8) and (9),

$$
L_0=\gamma L
$$

or

$$
L=\frac{L_0}{\gamma}
$$

Substituting the value of $\gamma$,

$$
\boxed{L=L_0\sqrt{1-\frac{v^2}{c^2}}}\tag{10}
$$

This is the expression for length contraction.

Since

$$
\sqrt{1-\frac{v^2}{c^2}}<1
$$

for $0<v<c$,

$$
L<L_0
$$

Thus, the length of a moving rod measured along its direction of motion is less than its proper length.

**Length contraction:** The decrease in the measured length of an object along its direction of motion relative to an observer is called length contraction.

### Important features of length contraction

- Length contraction occurs only along the direction of relative motion.
- Dimensions perpendicular to the direction of motion remain unchanged, since $y'=y$ and $z'=z$.
- The proper length is measured in the rest frame of the object.
- Length contraction does not arise from a mechanical compression of the object. It arises from the relativistic nature of space and time.
- The effect is negligible when $v\ll c$.

For a rod moving along the $x$-direction, its length along that direction decreases as its speed increases.

<figure>
<svg viewBox="0 0 440 285" width="440" style="max-width:100%;height:auto" role="img" aria-label="Length contraction: L/L₀ = √(1 − v²/c²). The open endpoint is a limiting value, not an attainable speed for a massive rod." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13" xmlns="http://www.w3.org/2000/svg">
<line x1="64" y1="231" x2="424" y2="231"/><polygon points="424.00,231.00 416.00,227.20 416.00,234.80" fill="currentColor" stroke="none"/><line x1="64" y1="231" x2="64" y2="24"/><polygon points="64.00,24.00 60.20,32.00 67.80,32.00" fill="currentColor" stroke="none"/><text x="239.5" y="273" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">v/c</text><text x="64" y="15" fill="currentColor" stroke="none" text-anchor="start" font-size="13">L/L₀</text><line x1="64.0" y1="231" x2="64.0" y2="236"/><text x="64.0" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0</text><line x1="134.2" y1="231" x2="134.2" y2="236"/><text x="134.2" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.2</text><line x1="204.4" y1="231" x2="204.4" y2="236"/><text x="204.4" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.4</text><line x1="274.6" y1="231" x2="274.6" y2="236"/><text x="274.6" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.6</text><line x1="344.8" y1="231" x2="344.8" y2="236"/><text x="344.8" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.8</text><line x1="415.0" y1="231" x2="415.0" y2="236"/><text x="415.0" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">1</text><line x1="59" y1="231.0" x2="64" y2="231.0"/><text x="55" y="235.0" fill="currentColor" stroke="none" text-anchor="end" font-size="12">0</text><line x1="59" y1="191.6" x2="64" y2="191.6"/><text x="55" y="195.6" fill="currentColor" stroke="none" text-anchor="end" font-size="12">0.2</text><line x1="59" y1="152.2" x2="64" y2="152.2"/><text x="55" y="156.2" fill="currentColor" stroke="none" text-anchor="end" font-size="12">0.4</text><line x1="59" y1="112.80000000000001" x2="64" y2="112.80000000000001"/><text x="55" y="116.80000000000001" fill="currentColor" stroke="none" text-anchor="end" font-size="12">0.6</text><line x1="59" y1="73.39999999999998" x2="64" y2="73.39999999999998"/><text x="55" y="77.39999999999998" fill="currentColor" stroke="none" text-anchor="end" font-size="12">0.8</text><line x1="59" y1="34.0" x2="64" y2="34.0"/><text x="55" y="38.0" fill="currentColor" stroke="none" text-anchor="end" font-size="12">1</text><polyline points="64.00,34.00 66.76,34.01 69.51,34.02 72.27,34.05 75.03,34.10 77.78,34.15 80.53,34.22 83.29,34.30 86.04,34.39 88.79,34.49 91.54,34.61 94.29,34.73 97.03,34.87 99.78,35.03 102.52,35.19 105.26,35.37 107.99,35.55 110.73,35.75 113.46,35.97 116.18,36.19 118.91,36.43 121.63,36.67 124.35,36.93 127.06,37.21 129.77,37.49 132.48,37.79 135.18,38.09 137.88,38.41 140.57,38.74 143.26,39.09 145.94,39.44 148.62,39.81 151.29,40.19 153.96,40.58 156.62,40.98 159.28,41.40 161.93,41.82 164.57,42.26 167.21,42.71 169.84,43.17 172.46,43.64 175.08,44.13 177.70,44.62 180.30,45.13 182.90,45.65 185.49,46.18 188.07,46.72 190.64,47.27 193.21,47.83 195.77,48.41 198.32,49.00 200.86,49.59 203.40,50.20 205.92,50.82 208.44,51.45 210.95,52.10 213.45,52.75 215.94,53.41 218.42,54.09 220.89,54.77 223.35,55.47 225.80,56.18 228.24,56.90 230.67,57.63 233.10,58.37 235.51,59.12 237.91,59.88 240.30,60.65 242.67,61.43 245.04,62.23 247.40,63.03 249.74,63.84 252.08,64.67 254.40,65.50 256.71,66.35 259.01,67.20 261.29,68.07 263.57,68.94 265.83,69.82 268.08,70.72 270.31,71.62 272.54,72.54 274.75,73.46 276.95,74.40 279.13,75.34 281.30,76.29 283.46,77.26 285.60,78.23 287.74,79.21 289.85,80.20 291.96,81.20 294.05,82.21 296.12,83.23 298.18,84.26 300.23,85.29 302.26,86.34 304.28,87.39 306.28,88.46 308.27,89.53 310.24,90.61 312.19,91.70 314.14,92.80 316.06,93.91 317.97,95.02 319.87,96.14 321.75,97.28 323.61,98.42 325.46,99.56 327.29,100.72 329.10,101.89 330.90,103.06 332.68,104.24 334.45,105.43 336.20,106.62 337.93,107.83 339.65,109.04 341.34,110.26 343.03,111.48 344.69,112.72 346.34,113.96 347.96,115.21 349.58,116.46 351.17,117.72 352.75,118.99 354.31,120.27 355.85,121.55 357.37,122.84 358.87,124.14 360.36,125.44 361.83,126.75 363.28,128.07 364.71,129.39 366.12,130.72 367.51,132.05 368.89,133.39 370.25,134.74 371.58,136.09 372.90,137.45 374.20,138.82 375.48,140.19 376.74,141.56 377.99,142.95 379.21,144.33 380.41,145.72 381.59,147.12 382.76,148.52 383.90,149.93 385.03,151.34 386.13,152.76 387.22,154.18 388.28,155.61 389.33,157.04 390.35,158.48 391.36,159.92 392.34,161.37 393.31,162.81 394.25,164.27 395.17,165.73 396.08,167.19 396.96,168.65 397.82,170.12 398.66,171.60 399.48,173.07 400.28,174.55 401.06,176.04 401.82,177.53 402.56,179.02 403.28,180.51 403.97,182.01 404.65,183.51 405.30,185.01 405.93,186.52 406.55,188.03 407.14,189.54 407.71,191.05 408.26,192.57 408.78,194.09 409.29,195.61 409.77,197.13 410.24,198.66 410.68,200.18 411.10,201.71 411.50,203.24 411.88,204.78 412.23,206.31 412.57,207.85 412.88,209.38 413.17,210.92 413.44,212.46 413.69,214.00 413.92,215.54 414.12,217.09 414.31,218.63 414.47,220.17 414.61,221.72 414.73,223.27 414.83,224.81 414.90,226.36 414.96,227.91 414.99,229.45 415.00,231.00" stroke-width="2"/><circle cx="415.0" cy="231.0" r="4" fill="none"/>
</svg>
<figcaption>Fig. 3. Length contraction: L/L₀ = √(1 − v²/c²). The open endpoint is a limiting value, not an attainable speed for a massive rod.</figcaption>
</figure>

The limiting value $L/L_0=0$ corresponds to $v=c$, which cannot be attained by an object having nonzero rest mass.

### Worked examples

**Example 1.** A spacecraft has a proper length of 100 m. Find its length as measured by an observer on the Earth when it moves with a velocity of $0.8c$.

Given,

$$
L_0=100\ \text{m},\qquad v=0.8c
$$

Using equation (10),

$$
L=L_0\sqrt{1-\frac{v^2}{c^2}}
$$

$$
=100\sqrt{1-(0.8)^2}
$$

$$
=100\sqrt{1-0.64}
$$

$$
=100\times0.6
$$

$$
\boxed{L=60\ \text{m}}
$$

The length measured by the observer on the Earth is 60 m, whereas the length measured by an observer inside the spacecraft is 100 m.

**Example 2.** At what speed must a rod move so that its measured length becomes half its proper length?

Given,

$$
L=\frac{L_0}{2}
$$

From the length contraction formula,

$$
\frac{L}{L_0}=\sqrt{1-\frac{v^2}{c^2}}
$$

Therefore,

$$
\frac12=\sqrt{1-\frac{v^2}{c^2}}
$$

Squaring both sides,

$$
\frac14=1-\frac{v^2}{c^2}
$$

$$
\frac{v^2}{c^2}=\frac34
$$

Taking the positive square root,

$$
v=\frac{\sqrt3}{2}c
$$

$$
\boxed{v=0.866c}
$$

In SI units,

$$
\boxed{v=2.60\times10^8\ \text{m s}^{-1}}
$$

## Time dilation

According to classical mechanics, the time interval between two events is the same for all observers. Special relativity predicts that a clock moving relative to an observer runs more slowly than a clock at rest with respect to that observer.

### Proper time

**Proper time:** The time interval between two events occurring at the same position in an inertial frame, as measured by a clock present at that position, is called proper time.

Proper time is generally denoted by $\Delta t_0$.

For example, consider two successive ticks of a clock carried inside a spacecraft. Both events occur at the same position in the frame of the spacecraft. The time interval measured by the clock inside the spacecraft is the proper time.

However, relative to an observer on the Earth, the spacecraft moves between the two ticks. Therefore, the two events occur at different positions in the Earth's frame.

### Expression for time dilation

Consider a clock at rest in the frame $S'$. The frame $S'$ moves with constant velocity $v$ relative to the frame $S$.

Consider two successive events, such as two ticks of the clock.

In the frame $S'$, the events occur at times $t'_1$ and $t'_2$. Since the clock is at rest in $S'$, both events occur at the same position $x'$.

The proper time interval is

$$
\Delta t_0=t'_2-t'_1\tag{11}
$$

Let $t_1$ and $t_2$ be the times of the same events measured in the frame $S$.

The time interval measured in $S$ is

$$
\Delta t=t_2-t_1\tag{12}
$$

<figure>
<svg viewBox="0 0 455 245" width="455" style="max-width:100%;height:auto" role="img" aria-label="Two ticks on the same clock worldline. Their spatial coordinates are equal in S′ but different in S; the two panels are schematic." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13" xmlns="http://www.w3.org/2000/svg">
<line x1="75" y1="178" x2="210" y2="178"/><polygon points="210.00,178.00 202.00,174.20 202.00,181.80" fill="currentColor" stroke="none"/><line x1="75" y1="178" x2="75" y2="48"/><polygon points="75.00,48.00 71.20,56.00 78.80,56.00" fill="currentColor" stroke="none"/><text x="213" y="182" fill="currentColor" stroke="none" text-anchor="start" font-size="13">x′</text><text x="75" y="41" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">t′</text><text x="130" y="24" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Frame S′</text><line x1="100" y1="148" x2="100" y2="88" stroke-width="2"/><circle cx="100" cy="148" r="3.2" fill="currentColor" stroke="none"/><circle cx="100" cy="88" r="3.2" fill="currentColor" stroke="none"/><text x="108" y="152" fill="currentColor" stroke="none" text-anchor="start" font-size="12">Tick 1</text><text x="108" y="92" fill="currentColor" stroke="none" text-anchor="start" font-size="12">Tick 2</text><line x1="75" y1="148" x2="100" y2="148" stroke-dasharray="3 3"/><line x1="75" y1="88" x2="100" y2="88" stroke-dasharray="3 3"/><text x="130" y="211" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Same position</text><text x="130" y="230" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Δt₀</text><line x1="275" y1="178" x2="410" y2="178"/><polygon points="410.00,178.00 402.00,174.20 402.00,181.80" fill="currentColor" stroke="none"/><line x1="275" y1="178" x2="275" y2="48"/><polygon points="275.00,48.00 271.20,56.00 278.80,56.00" fill="currentColor" stroke="none"/><text x="413" y="182" fill="currentColor" stroke="none" text-anchor="start" font-size="13">x</text><text x="275" y="41" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">t</text><text x="330" y="24" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Frame S</text><line x1="300" y1="148" x2="370" y2="73" stroke-width="2"/><circle cx="300" cy="148" r="3.2" fill="currentColor" stroke="none"/><circle cx="370" cy="73" r="3.2" fill="currentColor" stroke="none"/><text x="308" y="152" fill="currentColor" stroke="none" text-anchor="start" font-size="12">Tick 1</text><text x="378" y="77" fill="currentColor" stroke="none" text-anchor="start" font-size="12">Tick 2</text><line x1="275" y1="148" x2="300" y2="148" stroke-dasharray="3 3"/><line x1="275" y1="73" x2="370" y2="73" stroke-dasharray="3 3"/><text x="330" y="211" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Different positions</text><text x="330" y="230" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Δt &gt; Δt₀</text>
</svg>
<figcaption>Fig. 4. Two ticks on the same clock worldline. Their spatial coordinates are equal in S′ but different in S; the two panels are schematic.</figcaption>
</figure>

From the inverse Lorentz transformation,

$$
t=\gamma\left(t'+\frac{vx'}{c^2}\right)
$$

For the first event,

$$
t_1=\gamma\left(t'_1+\frac{vx'}{c^2}\right)
$$

For the second event,

$$
t_2=\gamma\left(t'_2+\frac{vx'}{c^2}\right)
$$

Subtracting the first equation from the second,

$$
t_2-t_1=\gamma\left[t'_2-t'_1+\frac{vx'}{c^2}-\frac{vx'}{c^2}\right]
$$

The terms involving $x'$ cancel because both events occur at the same position in $S'$.

Therefore,

$$
t_2-t_1=\gamma(t'_2-t'_1)
$$

Using equations (11) and (12),

$$
\Delta t=\gamma\Delta t_0
$$

Substituting the value of $\gamma$,

$$
\boxed{\Delta t=\frac{\Delta t_0}{\sqrt{1-\dfrac{v^2}{c^2}}}}\tag{13}
$$

This is the expression for time dilation.

Since $\gamma>1$ for $v>0$,

$$
\Delta t>\Delta t_0
$$

Thus, the time interval between two ticks of a moving clock is greater than the corresponding time interval measured in its own rest frame. In other words, a moving clock runs slowly relative to the observer.

**Time dilation:** The increase in the measured time interval between two events, relative to their proper time interval, due to the relative motion between the clock and the observer is called time dilation.

### Important features of time dilation

Time dilation is not a defect in the working of a moving clock. All physical processes occurring in the moving frame, including atomic oscillations, radioactive decay and biological processes, follow the same relativistic behaviour.

An observer travelling with the clock does not notice any change in its working. It is only when measurements made in different frames are compared that time dilation becomes evident.

At ordinary speeds, $\gamma$ is nearly equal to unity, and hence

$$
\Delta t\approx\Delta t_0
$$

As the speed approaches the speed of light, the time dilation becomes increasingly significant.

<figure>
<svg viewBox="0 0 440 285" width="440" style="max-width:100%;height:auto" role="img" aria-label="Time dilation factor γ = 1/√(1 − v²/c²), plotted up to γ = 5. The curve diverges at v/c = 1." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13" xmlns="http://www.w3.org/2000/svg">
<line x1="64" y1="231" x2="424" y2="231"/><polygon points="424.00,231.00 416.00,227.20 416.00,234.80" fill="currentColor" stroke="none"/><line x1="64" y1="231" x2="64" y2="24"/><polygon points="64.00,24.00 60.20,32.00 67.80,32.00" fill="currentColor" stroke="none"/><text x="239.5" y="273" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">v/c</text><text x="64" y="15" fill="currentColor" stroke="none" text-anchor="start" font-size="13">Δt/Δt₀</text><line x1="64.0" y1="231" x2="64.0" y2="236"/><text x="64.0" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0</text><line x1="134.2" y1="231" x2="134.2" y2="236"/><text x="134.2" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.2</text><line x1="204.4" y1="231" x2="204.4" y2="236"/><text x="204.4" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.4</text><line x1="274.6" y1="231" x2="274.6" y2="236"/><text x="274.6" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.6</text><line x1="344.8" y1="231" x2="344.8" y2="236"/><text x="344.8" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.8</text><line x1="415.0" y1="231" x2="415.0" y2="236"/><text x="415.0" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">1</text><line x1="59" y1="231.0" x2="64" y2="231.0"/><text x="55" y="235.0" fill="currentColor" stroke="none" text-anchor="end" font-size="12">0</text><line x1="59" y1="191.6" x2="64" y2="191.6"/><text x="55" y="195.6" fill="currentColor" stroke="none" text-anchor="end" font-size="12">1</text><line x1="59" y1="152.2" x2="64" y2="152.2"/><text x="55" y="156.2" fill="currentColor" stroke="none" text-anchor="end" font-size="12">2</text><line x1="59" y1="112.80000000000001" x2="64" y2="112.80000000000001"/><text x="55" y="116.80000000000001" fill="currentColor" stroke="none" text-anchor="end" font-size="12">3</text><line x1="59" y1="73.39999999999998" x2="64" y2="73.39999999999998"/><text x="55" y="77.39999999999998" fill="currentColor" stroke="none" text-anchor="end" font-size="12">4</text><line x1="59" y1="34.0" x2="64" y2="34.0"/><text x="55" y="38.0" fill="currentColor" stroke="none" text-anchor="end" font-size="12">5</text><polyline points="64.00,191.60 65.44,191.60 66.88,191.60 68.32,191.60 69.76,191.59 71.19,191.59 72.63,191.59 74.07,191.58 75.51,191.58 76.95,191.57 78.39,191.57 79.83,191.56 81.27,191.55 82.71,191.54 84.15,191.53 85.58,191.53 87.02,191.51 88.46,191.50 89.90,191.49 91.34,191.48 92.78,191.47 94.22,191.45 95.66,191.44 97.10,191.42 98.53,191.41 99.97,191.39 101.41,191.37 102.85,191.36 104.29,191.34 105.73,191.32 107.17,191.30 108.61,191.28 110.05,191.26 111.49,191.23 112.92,191.21 114.36,191.19 115.80,191.16 117.24,191.14 118.68,191.11 120.12,191.09 121.56,191.06 123.00,191.03 124.44,191.00 125.87,190.97 127.31,190.94 128.75,190.91 130.19,190.88 131.63,190.85 133.07,190.81 134.51,190.78 135.95,190.75 137.39,190.71 138.83,190.67 140.26,190.64 141.70,190.60 143.14,190.56 144.58,190.52 146.02,190.48 147.46,190.44 148.90,190.39 150.34,190.35 151.78,190.31 153.21,190.26 154.65,190.22 156.09,190.17 157.53,190.12 158.97,190.07 160.41,190.02 161.85,189.97 163.29,189.92 164.73,189.87 166.17,189.82 167.60,189.76 169.04,189.71 170.48,189.65 171.92,189.59 173.36,189.54 174.80,189.48 176.24,189.42 177.68,189.36 179.12,189.29 180.55,189.23 181.99,189.17 183.43,189.10 184.87,189.03 186.31,188.97 187.75,188.90 189.19,188.83 190.63,188.76 192.07,188.68 193.51,188.61 194.94,188.53 196.38,188.46 197.82,188.38 199.26,188.30 200.70,188.22 202.14,188.14 203.58,188.06 205.02,187.97 206.46,187.89 207.89,187.80 209.33,187.72 210.77,187.63 212.21,187.54 213.65,187.44 215.09,187.35 216.53,187.25 217.97,187.16 219.41,187.06 220.85,186.96 222.28,186.86 223.72,186.75 225.16,186.65 226.60,186.54 228.04,186.43 229.48,186.32 230.92,186.21 232.36,186.10 233.80,185.98 235.23,185.86 236.67,185.75 238.11,185.62 239.55,185.50 240.99,185.37 242.43,185.25 243.87,185.12 245.31,184.99 246.75,184.85 248.19,184.72 249.62,184.58 251.06,184.44 252.50,184.29 253.94,184.15 255.38,184.00 256.82,183.85 258.26,183.69 259.70,183.54 261.14,183.38 262.57,183.22 264.01,183.05 265.45,182.89 266.89,182.72 268.33,182.54 269.77,182.37 271.21,182.19 272.65,182.00 274.09,181.82 275.53,181.63 276.96,181.43 278.40,181.24 279.84,181.04 281.28,180.83 282.72,180.62 284.16,180.41 285.60,180.19 287.04,179.97 288.48,179.75 289.91,179.52 291.35,179.29 292.79,179.05 294.23,178.80 295.67,178.55 297.11,178.30 298.55,178.04 299.99,177.77 301.43,177.50 302.87,177.23 304.30,176.95 305.74,176.66 307.18,176.36 308.62,176.06 310.06,175.75 311.50,175.44 312.94,175.11 314.38,174.78 315.82,174.44 317.25,174.10 318.69,173.74 320.13,173.38 321.57,173.00 323.01,172.62 324.45,172.23 325.89,171.82 327.33,171.41 328.77,170.99 330.21,170.55 331.64,170.10 333.08,169.64 334.52,169.16 335.96,168.68 337.40,168.17 338.84,167.66 340.28,167.12 341.72,166.57 343.16,166.00 344.59,165.42 346.03,164.81 347.47,164.19 348.91,163.54 350.35,162.87 351.79,162.18 353.23,161.46 354.67,160.71 356.11,159.94 357.55,159.14 358.98,158.30 360.42,157.43 361.86,156.52 363.30,155.58 364.74,154.59 366.18,153.56 367.62,152.48 369.06,151.34 370.50,150.15 371.93,148.90 373.37,147.59 374.81,146.20 376.25,144.73 377.69,143.18 379.13,141.53 380.57,139.78 382.01,137.92 383.45,135.92 384.89,133.78 386.32,131.47 387.76,128.99 389.20,126.29 390.64,123.36 392.08,120.15 393.52,116.62 394.96,112.71 396.40,108.35 397.84,103.45 399.27,97.88 400.71,91.48 402.15,84.03 403.59,75.20 405.03,64.50 406.47,51.20 407.91,34.00" stroke-width="2"/><line x1="415.0" y1="231.0" x2="415.0" y2="34.0" stroke-dasharray="5 4"/><text x="316.72" y="57.639999999999986" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Diverges at v/c = 1</text>
</svg>
<figcaption>Fig. 5. Time dilation factor γ = 1/√(1 − v²/c²), plotted up to γ = 5. The curve diverges at v/c = 1.</figcaption>
</figure>

### Experimental evidence for time dilation

An important experimental verification of time dilation is provided by the behaviour of elementary particles called muons.

Muons are unstable particles produced when cosmic rays interact with the upper atmosphere of the Earth. Their mean lifetime in their rest frame is approximately

$$
\tau_0=2.2\times10^{-6}\ \text{s}
$$

Since this lifetime is very short, one might expect most muons produced high in the atmosphere to decay before reaching the Earth's surface.

However, muons travel with speeds close to the speed of light. According to an observer on the Earth, their mean lifetime is increased due to time dilation.

The mean lifetime measured in the Earth's frame is

$$
\tau=\gamma\tau_0
$$

The increased lifetime allows a significant number of muons to travel through the atmosphere and reach the Earth's surface.

Measurements of the lifetimes of rapidly moving muons agree with the predictions of special relativity.

Time dilation has also been verified using precise atomic clocks carried on aircraft and in satellites.

### Worked examples

**Example 1.** A clock inside a spacecraft measures a time interval of 12 s. If the spacecraft moves with a velocity of $0.6c$ relative to the Earth, find the corresponding time interval measured by an observer on the Earth.

Given,

$$
\Delta t_0=12\ \text{s},\qquad v=0.6c
$$

Using the time dilation formula,

$$
\Delta t=\frac{\Delta t_0}{\sqrt{1-\dfrac{v^2}{c^2}}}
$$

$$
=\frac{12}{\sqrt{1-(0.6)^2}}
$$

$$
=\frac{12}{\sqrt{0.64}}
$$

$$
=\frac{12}{0.8}
$$

$$
\boxed{\Delta t=15\ \text{s}}
$$

When 12 seconds pass according to the moving clock, 15 seconds pass in the Earth's frame between the corresponding events.

**Example 2.** The mean lifetime of a muon at rest is $2.2\ \mu\text{s}$. Find its mean lifetime and mean distance travelled before decay as measured by an observer relative to whom the muon moves with a speed of $0.99c$.

Given,

$$
\tau_0=2.2\times10^{-6}\ \text{s}
$$

$$
v=0.99c
$$

The mean lifetime of the moving muon is

$$
\tau=\frac{\tau_0}{\sqrt{1-\dfrac{v^2}{c^2}}}
$$

$$
=\frac{2.2\times10^{-6}}{\sqrt{1-(0.99)^2}}
$$

$$
=\frac{2.2\times10^{-6}}{\sqrt{0.0199}}
$$

$$
\boxed{\tau=15.6\times10^{-6}\ \text{s}=15.6\ \mu\text{s}}
$$

The mean distance travelled is

$$
d=v\tau
$$

$$
=(0.99\times3\times10^8)(15.6\times10^{-6})
$$

$$
=4.63\times10^3\ \text{m}
$$

$$
\boxed{d=4.63\ \text{km}}
$$

If there were no time dilation, the corresponding distance would be approximately 0.65 km. Relativistic time dilation therefore considerably increases the mean distance travelled by the muon before decay.

### Comparison of length contraction and time dilation

| Length contraction | Time dilation |
|---|---|
| Concerns measurements of length. | Concerns measurements of time intervals. |
| The measured length of a moving object is less than its proper length. | The measured time interval is greater than the proper time interval. |
| $L=L_0/\gamma$ | $\Delta t=\gamma\Delta t_0$ |
| Occurs along the direction of relative motion. | Affects the rate of all processes in the moving frame relative to the observer. |
| Proper length is measured in the rest frame of the object. | Proper time is measured by a clock present at both events. |

Both effects follow directly from the Lorentz transformation and become significant at relativistic speeds.

## Twin paradox

### Relativity of simultaneity

Before discussing the twin paradox, it is necessary to understand the relativistic meaning of simultaneity.

Two events are said to be simultaneous in a particular frame if they occur at the same time according to that frame.

In classical mechanics, two events that are simultaneous in one frame are also simultaneous in every other frame. This is not generally true in special relativity.

Consider two events occurring at different positions $x_1$ and $x_2$, but at the same time $t$ in the frame $S$.

From the Lorentz transformation,

$$
t'_1=\gamma\left(t-\frac{vx_1}{c^2}\right)
$$

and

$$
t'_2=\gamma\left(t-\frac{vx_2}{c^2}\right)
$$

Subtracting,

$$
t'_2-t'_1=-\gamma\frac{v(x_2-x_1)}{c^2}
$$

Since $x_2\ne x_1$, the time difference is generally nonzero.

Therefore,

$$
t'_2\ne t'_1
$$

Thus, two spatially separated events that are simultaneous in one inertial frame need not be simultaneous in another inertial frame.

This is called the **relativity of simultaneity**.

### Statement of the twin paradox

Consider two identical twins, A and B, who are initially of the same age.

Twin A remains on the Earth, while twin B travels in a spacecraft to a distant star with a speed close to the speed of light. After reaching the star, B turns around and returns to the Earth.

According to twin A, the clock carried by B runs slowly due to time dilation. Consequently, less time passes for B during the journey.

When B returns to the Earth, B is younger than A.

However, from the point of view of the travelling twin B, the Earth is moving relative to the spacecraft. Therefore, one may argue that the clock of A should run slowly and that A should be younger when the twins meet.

This apparent contradiction is known as the **twin paradox**.

<figure>
<svg viewBox="0 0 420 310" width="420" style="max-width:100%;height:auto" role="img" aria-label="Spacetime diagram for the twin example: A stays on Earth, B travels to a star 4 light years away at 0.8c, reverses direction, and returns. Earth time is 10 years; B’s proper time is 6 years." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13" xmlns="http://www.w3.org/2000/svg">
<line x1="95" y1="270" x2="370" y2="270"/><polygon points="370.00,270.00 362.00,266.20 362.00,273.80" fill="currentColor" stroke="none"/><line x1="95" y1="270" x2="95" y2="20"/><polygon points="95.00,20.00 91.20,28.00 98.80,28.00" fill="currentColor" stroke="none"/><text x="370" y="290" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">x (light years)</text><text x="86" y="17" fill="currentColor" stroke="none" text-anchor="end" font-size="13">t (years)</text><line x1="95" y1="270" x2="95" y2="50" stroke-width="2.5"/><polyline points="95.00,270.00 183.00,160.00 95.00,50.00" stroke-width="2.5"/><line x1="183" y1="270" x2="183" y2="28" stroke-dasharray="4 4"/><circle cx="95" cy="270" r="3.2" fill="currentColor" stroke="none"/><circle cx="183" cy="160" r="3.2" fill="currentColor" stroke="none"/><circle cx="95" cy="50" r="3.2" fill="currentColor" stroke="none"/><text x="87" y="274" fill="currentColor" stroke="none" text-anchor="end" font-size="13">0</text><text x="87" y="164" fill="currentColor" stroke="none" text-anchor="end" font-size="13">5</text><text x="87" y="54" fill="currentColor" stroke="none" text-anchor="end" font-size="13">10</text><line x1="95" y1="160" x2="183" y2="160" stroke-dasharray="3 3"/><text x="183" y="288" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">4</text><text x="105" y="261" fill="currentColor" stroke="none" text-anchor="start" font-size="13">Departure</text><text x="193" y="152" fill="currentColor" stroke="none" text-anchor="start" font-size="13">Turnaround</text><text x="104" y="42" fill="currentColor" stroke="none" text-anchor="start" font-size="13">Reunion</text><text x="83" y="115" fill="currentColor" stroke="none" text-anchor="end" font-size="13">A</text><text x="153" y="211" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">B</text><text x="193" y="35" fill="currentColor" stroke="none" text-anchor="start" font-size="13">Star at rest in S</text>
</svg>
<figcaption>Fig. 6. Spacetime diagram for the twin example: A stays on Earth, B travels to a star 4 light years away at 0.8c, reverses direction, and returns. Earth time is 10 years; B’s proper time is 6 years.</figcaption>
</figure>

### Explanation of the twin paradox

The apparent contradiction arises from treating the two twins as being in equivalent situations throughout the journey.

In fact, their situations are different.

Twin A remains approximately in the same inertial frame throughout the experiment. Twin B travels outward in one inertial frame, turns around and returns in another inertial frame.

The travelling twin must change velocity during the turnaround. Therefore, a single inertial frame cannot be used to describe B's entire journey.

During each uniform part of the journey, each twin can regard the other's clock as running slowly. However, when B changes from the outward-moving frame to the inward-moving frame, B's assignment of simultaneity to distant events on the Earth changes.

When the time intervals for the entire journey are correctly calculated, both twins agree that less time has elapsed for B.

The difference in ageing is due to the different paths followed by the two twins through space and time. Acceleration during the turnaround makes their journeys physically different, but it is not necessary for the acceleration itself to last a long time.

There is therefore no actual contradiction in special relativity.

### Worked example

**Example.** Twin A remains on the Earth, while twin B travels to a star 4 light years away with a speed of $0.8c$. On reaching the star, B immediately returns with the same speed. Calculate the time elapsed for each twin.

A **light year** is the distance travelled by light in vacuum in one year.

Thus, light travels one light year in one year, while the spacecraft moving at $0.8c$ travels 0.8 light years in one year.

Distance to the star in the Earth's frame:

$$
D=4\ \text{light years}
$$

Speed of the spacecraft:

$$
v=0.8c
$$

Time taken for the outward journey according to A:

$$
t_{\text{outward}}=\frac{D}{v}
$$

$$
=\frac{4}{0.8}=5\ \text{years}
$$

The return journey also takes 5 years.

Therefore, the total time elapsed for A is

$$
\boxed{\Delta t_A=10\ \text{years}}
$$

For B, applying the time dilation formula separately to the outward and return journeys,

$$
\Delta t_B=\Delta t_A\sqrt{1-\frac{v^2}{c^2}}
$$

$$
=10\sqrt{1-(0.8)^2}
$$

$$
=10\times0.6
$$

$$
\boxed{\Delta t_B=6\ \text{years}}
$$

The difference in ageing is

$$
\Delta t_A-\Delta t_B=10-6
$$

$$
\boxed{\text{Difference in age}=4\ \text{years}}
$$

If both twins were 25 years old at the beginning of the journey, A would be 35 years old and B would be 31 years old when they meet again.

The calculation neglects the time taken by the spacecraft to accelerate, turn around and decelerate.

## Mass–energy relation

One of the most important consequences of special relativity is the equivalence of mass and energy.

According to classical mechanics, a body at rest has zero kinetic energy. Special relativity shows that even a body at rest possesses energy associated with its mass.

To understand this result, we first consider the kinetic energy of a particle moving with relativistic speed.

### Relativistic momentum

In classical mechanics, the linear momentum of a particle of mass $m$ moving with velocity $\vec v$ is

$$
\vec p=m\vec v
$$

This expression is a good approximation at low speeds.

At relativistic speeds, the correct expression for momentum is

$$
\boxed{\vec p=\gamma m_0\vec v}\tag{14}
$$

where $m_0$ is the rest mass of the particle and

$$
\gamma=\frac{1}{\sqrt{1-\dfrac{v^2}{c^2}}}
$$

Rest mass is the mass of a particle measured in its own rest frame. It does not change with the motion of the particle.

The magnitude of the relativistic momentum is

$$
p=\frac{m_0v}{\sqrt{1-\dfrac{v^2}{c^2}}}
$$

The SI unit of momentum is $\text{kg m s}^{-1}$.

When $v\ll c$, $\gamma\approx1$, and the expression reduces to the classical result

$$
p\approx m_0v
$$

### Relativistic kinetic energy

Consider a particle of rest mass $m_0$, initially at rest, which is accelerated by a force along a straight line until it attains a velocity $v$.

We shall obtain an expression for its kinetic energy.

According to the work–energy theorem, the work done by the net force on a particle is equal to the change in its kinetic energy.

For a small displacement $dx$, the work done is

$$
dW=F\,dx
$$

Since $dW=dK$,

$$
dK=F\,dx
$$

The force is the rate of change of momentum:

$$
F=\frac{dp}{dt}
$$

Therefore,

$$
dK=\frac{dp}{dt}\,dx
$$

Using

$$
\frac{dx}{dt}=v
$$

we obtain

$$
dK=v\,dp\tag{15}
$$

The relativistic momentum is

$$
p=m_0\gamma v
$$

Differentiating with respect to $v$, using the product rule,

$$
\frac{dp}{dv}=m_0\left(\gamma+v\frac{d\gamma}{dv}\right)
$$

Now,

$$
\gamma=\left(1-\frac{v^2}{c^2}\right)^{-1/2}
$$

Using the chain rule of differentiation,

$$
\frac{d\gamma}{dv}=\frac{v}{c^2}\left(1-\frac{v^2}{c^2}\right)^{-3/2}
$$

or

$$
\frac{d\gamma}{dv}=\frac{v}{c^2}\gamma^3
$$

Substituting,

$$
\frac{dp}{dv}=m_0\left(\gamma+\frac{v^2}{c^2}\gamma^3\right)
$$

Taking $\gamma^3$ as a common factor,

$$
\frac{dp}{dv}=m_0\gamma^3\left(\frac{1}{\gamma^2}+\frac{v^2}{c^2}\right)
$$

But

$$
\frac{1}{\gamma^2}=1-\frac{v^2}{c^2}
$$

Hence,

$$
\frac{dp}{dv}=m_0\gamma^3\left(1-\frac{v^2}{c^2}+\frac{v^2}{c^2}\right)
$$

Therefore,

$$
\frac{dp}{dv}=m_0\gamma^3
$$

or

$$
dp=m_0\gamma^3\,dv
$$

Substituting in equation (15),

$$
dK=m_0v\gamma^3\,dv
$$

From the expression for $d\gamma/dv$,

$$
d\gamma=\frac{v}{c^2}\gamma^3\,dv
$$

Therefore,

$$
v\gamma^3\,dv=c^2\,d\gamma
$$

Hence,

$$
dK=m_0c^2\,d\gamma
$$

Initially the particle is at rest. Therefore, $v=0$, $\gamma=1$ and $K=0$.

Integrating between the initial and final states,

$$
\int_0^K dK=m_0c^2\int_1^\gamma d\gamma
$$

$$
K=m_0c^2[\gamma-1]
$$

Thus,

$$
\boxed{K=(\gamma-1)m_0c^2}\tag{16}
$$

Substituting the value of $\gamma$,

$$
\boxed{K=\frac{m_0c^2}{\sqrt{1-\dfrac{v^2}{c^2}}}-m_0c^2}\tag{17}
$$

This is the expression for the relativistic kinetic energy of a particle.

**Classical limit:** At low speeds, $v\ll c$. Using the binomial approximation,

$$
(1-x)^{-1/2}\approx1+\frac{x}{2}
$$

for $x\ll1$, we get

$$
\gamma=\left(1-\frac{v^2}{c^2}\right)^{-1/2}\approx1+\frac{v^2}{2c^2}
$$

Substituting in equation (16),

$$
K\approx\left(1+\frac{v^2}{2c^2}-1\right)m_0c^2
$$

$$
K\approx\frac{v^2}{2c^2}m_0c^2
$$

Therefore,

$$
\boxed{K\approx\frac12m_0v^2}
$$

Thus, at low speeds, the relativistic expression reduces to the familiar expression for kinetic energy in classical mechanics.

### Rest energy and total energy

The expression for relativistic kinetic energy can be written as

$$
K=\gamma m_0c^2-m_0c^2
$$

According to special relativity, the quantity

$$
E=\gamma m_0c^2
$$

represents the total relativistic energy of the particle.

Thus,

$$
\boxed{E=\frac{m_0c^2}{\sqrt{1-\dfrac{v^2}{c^2}}}}\tag{18}
$$

When the particle is at rest,

$$
v=0,\qquad\gamma=1
$$

Therefore, its energy at rest is

$$
\boxed{E_0=m_0c^2}\tag{19}
$$

This energy is called the **rest energy** of the particle.

**Rest energy:** The energy possessed by a body by virtue of its rest mass is called its rest energy.

The total energy of a moving particle is the sum of its rest energy and kinetic energy.

$$
\boxed{E=E_0+K}\tag{20}
$$

or

$$
E=m_0c^2+K
$$

All these energies are expressed in joules in the SI system.

### Einstein's mass–energy equivalence

Einstein's mass–energy relation states that mass and energy are equivalent. The rest energy associated with a body of rest mass $m_0$ is

$$
E_0=m_0c^2
$$

This is usually written as

$$
\boxed{E=mc^2}\tag{21}
$$

where $m$ denotes the rest mass and $E$ denotes the corresponding rest energy.

Since the speed of light is very large, even a small mass corresponds to a large amount of energy.

A change in the rest mass of a system is associated with a change in its rest energy:

$$
\boxed{\Delta E_0=\Delta m_0c^2}\tag{22}
$$

For example, if a system releases energy and returns to rest, its rest mass decreases by the released energy divided by $c^2$.

Similarly, when energy is supplied to and retained within a system at rest, its rest mass increases.

Thus, mass alone need not be conserved in a physical process. It is the total energy, including rest energy, that is conserved in an isolated system.

**Relativistic mass:** Some treatments introduce the quantity

$$
m_{\text{rel}}=\gamma m_0
$$

called relativistic mass. In this notation, the total relativistic energy is written as

$$
E=m_{\text{rel}}c^2
$$

However, it is more convenient to regard rest mass as an invariant quantity and describe the effects of motion through the relativistic expressions for momentum and energy.

### Why a material particle cannot attain the speed of light

The total energy of a particle of nonzero rest mass is

$$
E=\frac{m_0c^2}{\sqrt{1-\dfrac{v^2}{c^2}}}
$$

As $v$ approaches $c$,

$$
1-\frac{v^2}{c^2}\rightarrow0
$$

and hence

$$
E\rightarrow\infty
$$

Therefore, an unlimited amount of energy would be required to accelerate a particle of nonzero rest mass to the speed of light.

Consequently, such a particle cannot attain the speed of light.

<figure>
<svg viewBox="0 0 440 285" width="440" style="max-width:100%;height:auto" role="img" aria-label="K/(m₀c²) = γ − 1 (solid) and the classical result ½(v/c)² (dashed). Both share the same low-speed limit." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13" xmlns="http://www.w3.org/2000/svg">
<line x1="64" y1="231" x2="424" y2="231"/><polygon points="424.00,231.00 416.00,227.20 416.00,234.80" fill="currentColor" stroke="none"/><line x1="64" y1="231" x2="64" y2="24"/><polygon points="64.00,24.00 60.20,32.00 67.80,32.00" fill="currentColor" stroke="none"/><text x="239.5" y="273" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">v/c</text><text x="64" y="15" fill="currentColor" stroke="none" text-anchor="start" font-size="13">K/(m₀c²)</text><line x1="64.0" y1="231" x2="64.0" y2="236"/><text x="64.0" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0</text><line x1="134.2" y1="231" x2="134.2" y2="236"/><text x="134.2" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.2</text><line x1="204.4" y1="231" x2="204.4" y2="236"/><text x="204.4" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.4</text><line x1="274.6" y1="231" x2="274.6" y2="236"/><text x="274.6" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.6</text><line x1="344.8" y1="231" x2="344.8" y2="236"/><text x="344.8" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">0.8</text><line x1="415.0" y1="231" x2="415.0" y2="236"/><text x="415.0" y="251" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">1</text><line x1="59" y1="231.0" x2="64" y2="231.0"/><text x="55" y="235.0" fill="currentColor" stroke="none" text-anchor="end" font-size="12">0</text><line x1="59" y1="181.75" x2="64" y2="181.75"/><text x="55" y="185.75" fill="currentColor" stroke="none" text-anchor="end" font-size="12">1</text><line x1="59" y1="132.5" x2="64" y2="132.5"/><text x="55" y="136.5" fill="currentColor" stroke="none" text-anchor="end" font-size="12">2</text><line x1="59" y1="83.25" x2="64" y2="83.25"/><text x="55" y="87.25" fill="currentColor" stroke="none" text-anchor="end" font-size="12">3</text><line x1="59" y1="34.0" x2="64" y2="34.0"/><text x="55" y="38.0" fill="currentColor" stroke="none" text-anchor="end" font-size="12">4</text><polyline points="64.00,231.00 65.44,231.00 66.88,231.00 68.32,231.00 69.76,230.99 71.19,230.99 72.63,230.99 74.07,230.98 75.51,230.97 76.95,230.97 78.39,230.96 79.83,230.95 81.27,230.94 82.71,230.93 84.15,230.92 85.58,230.91 87.02,230.89 88.46,230.88 89.90,230.87 91.34,230.85 92.78,230.83 94.22,230.82 95.66,230.80 97.10,230.78 98.53,230.76 99.97,230.74 101.41,230.72 102.85,230.70 104.29,230.67 105.73,230.65 107.17,230.62 108.61,230.60 110.05,230.57 111.49,230.54 112.92,230.51 114.36,230.49 115.80,230.45 117.24,230.42 118.68,230.39 120.12,230.36 121.56,230.32 123.00,230.29 124.44,230.25 125.87,230.22 127.31,230.18 128.75,230.14 130.19,230.10 131.63,230.06 133.07,230.02 134.51,229.98 135.95,229.93 137.39,229.89 138.83,229.84 140.26,229.79 141.70,229.75 143.14,229.70 144.58,229.65 146.02,229.60 147.46,229.55 148.90,229.49 150.34,229.44 151.78,229.38 153.21,229.33 154.65,229.27 156.09,229.21 157.53,229.15 158.97,229.09 160.41,229.03 161.85,228.97 163.29,228.90 164.73,228.84 166.17,228.77 167.60,228.70 169.04,228.63 170.48,228.56 171.92,228.49 173.36,228.42 174.80,228.35 176.24,228.27 177.68,228.19 179.12,228.12 180.55,228.04 181.99,227.96 183.43,227.87 184.87,227.79 186.31,227.71 187.75,227.62 189.19,227.53 190.63,227.44 192.07,227.35 193.51,227.26 194.94,227.17 196.38,227.07 197.82,226.98 199.26,226.88 200.70,226.78 202.14,226.68 203.58,226.57 205.02,226.47 206.46,226.36 207.89,226.25 209.33,226.14 210.77,226.03 212.21,225.92 213.65,225.80 215.09,225.69 216.53,225.57 217.97,225.45 219.41,225.32 220.85,225.20 222.28,225.07 223.72,224.94 225.16,224.81 226.60,224.68 228.04,224.54 229.48,224.40 230.92,224.26 232.36,224.12 233.80,223.98 235.23,223.83 236.67,223.68 238.11,223.53 239.55,223.38 240.99,223.22 242.43,223.06 243.87,222.90 245.31,222.73 246.75,222.56 248.19,222.39 249.62,222.22 251.06,222.05 252.50,221.87 253.94,221.68 255.38,221.50 256.82,221.31 258.26,221.12 259.70,220.92 261.14,220.72 262.57,220.52 264.01,220.32 265.45,220.11 266.89,219.90 268.33,219.68 269.77,219.46 271.21,219.23 272.65,219.00 274.09,218.77 275.53,218.53 276.96,218.29 278.40,218.05 279.84,217.80 281.28,217.54 282.72,217.28 284.16,217.01 285.60,216.74 287.04,216.47 288.48,216.19 289.91,215.90 291.35,215.61 292.79,215.31 294.23,215.00 295.67,214.69 297.11,214.37 298.55,214.05 299.99,213.72 301.43,213.38 302.87,213.03 304.30,212.68 305.74,212.32 307.18,211.95 308.62,211.57 310.06,211.19 311.50,210.79 312.94,210.39 314.38,209.98 315.82,209.55 317.25,209.12 318.69,208.68 320.13,208.22 321.57,207.75 323.01,207.27 324.45,206.78 325.89,206.28 327.33,205.76 328.77,205.23 330.21,204.69 331.64,204.13 333.08,203.55 334.52,202.96 335.96,202.35 337.40,201.72 338.84,201.07 340.28,200.40 341.72,199.72 343.16,199.01 344.59,198.27 346.03,197.52 347.47,196.73 348.91,195.93 350.35,195.09 351.79,194.22 353.23,193.32 354.67,192.39 356.11,191.42 357.55,190.42 358.98,189.37 360.42,188.29 361.86,187.15 363.30,185.97 364.74,184.74 366.18,183.45 367.62,182.10 369.06,180.68 370.50,179.19 371.93,177.63 373.37,175.99 374.81,174.25 376.25,172.42 377.69,170.48 379.13,168.42 380.57,166.23 382.01,163.89 383.45,161.40 384.89,158.72 386.32,155.84 387.76,152.74 389.20,149.37 390.64,145.70 392.08,141.69 393.52,137.27 394.96,132.39 396.40,126.94 397.84,120.81 399.27,113.85 400.71,105.85 402.15,96.53 403.59,85.49 405.03,72.13 406.47,55.49 407.91,34.00" stroke-width="2"/><polyline points="64.00,231.00 66.36,231.00 68.71,231.00 71.07,230.99 73.42,230.98 75.78,230.97 78.13,230.96 80.49,230.95 82.85,230.93 85.20,230.91 87.56,230.89 89.91,230.87 92.27,230.84 94.62,230.81 96.98,230.78 99.34,230.75 101.69,230.72 104.05,230.68 106.40,230.64 108.76,230.60 111.11,230.56 113.47,230.51 115.83,230.46 118.18,230.41 120.54,230.36 122.89,230.31 125.25,230.25 127.60,230.19 129.96,230.13 132.32,230.07 134.67,230.00 137.03,229.93 139.38,229.86 141.74,229.79 144.09,229.72 146.45,229.64 148.81,229.56 151.16,229.48 153.52,229.40 155.87,229.31 158.23,229.23 160.58,229.14 162.94,229.04 165.30,228.95 167.65,228.85 170.01,228.75 172.36,228.65 174.72,228.55 177.07,228.44 179.43,228.34 181.79,228.23 184.14,228.12 186.50,228.00 188.85,227.88 191.21,227.77 193.56,227.64 195.92,227.52 198.28,227.40 200.63,227.27 202.99,227.14 205.34,227.01 207.70,226.87 210.05,226.74 212.41,226.60 214.77,226.46 217.12,226.31 219.48,226.17 221.83,226.02 224.19,225.87 226.54,225.72 228.90,225.56 231.26,225.41 233.61,225.25 235.97,225.09 238.32,224.93 240.68,224.76 243.03,224.59 245.39,224.42 247.74,224.25 250.10,224.08 252.46,223.90 254.81,223.72 257.17,223.54 259.52,223.36 261.88,223.17 264.23,222.99 266.59,222.80 268.95,222.60 271.30,222.41 273.66,222.21 276.01,222.02 278.37,221.81 280.72,221.61 283.08,221.41 285.44,221.20 287.79,220.99 290.15,220.78 292.50,220.56 294.86,220.35 297.21,220.13 299.57,219.91 301.93,219.69 304.28,219.46 306.64,219.23 308.99,219.00 311.35,218.77 313.70,218.54 316.06,218.30 318.42,218.06 320.77,217.82 323.13,217.58 325.48,217.33 327.84,217.09 330.19,216.84 332.55,216.59 334.91,216.33 337.26,216.07 339.62,215.82 341.97,215.56 344.33,215.29 346.68,215.03 349.04,214.76 351.40,214.49 353.75,214.22 356.11,213.95 358.46,213.67 360.82,213.39 363.17,213.11 365.53,212.83 367.89,212.54 370.24,212.25 372.60,211.97 374.95,211.67 377.31,211.38 379.66,211.08 382.02,210.79 384.38,210.48 386.73,210.18 389.09,209.88 391.44,209.57 393.80,209.26 396.15,208.95 398.51,208.63 400.87,208.32 403.22,208.00 405.58,207.68 407.93,207.36 410.29,207.03 412.64,206.70 415.00,206.38" stroke-width="2" stroke-dasharray="6 4"/><line x1="415.0" y1="231.0" x2="415.0" y2="34.0" stroke-dasharray="3 4"/><text x="267.58" y="127.57499999999999" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Relativistic</text><line x1="334.27" y1="132.5" x2="379.90000000000003" y2="166.975"/><text x="260.56000000000006" y="197.51" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Classical (dashed)</text>
</svg>
<figcaption>Fig. 7. K/(m₀c²) = γ − 1 (solid) and the classical result ½(v/c)² (dashed). Both share the same low-speed limit.</figcaption>
</figure>

### Applications of mass–energy equivalence

**Nuclear fission:** In nuclear fission, a heavy nucleus splits into lighter nuclei. The total rest mass of the final products is smaller than the initial total rest mass. The difference in rest energy is released mainly as kinetic energy of the products and radiation.

**Nuclear fusion:** In nuclear fusion, light nuclei combine to form a heavier nucleus. When the total rest mass decreases, energy is released. The energy produced in the Sun and other stars is mainly due to nuclear fusion.

**Nuclear binding energy:** The mass of a bound nucleus is less than the sum of the masses of its individual protons and neutrons when separated.

This difference is called the mass defect:

$$
\Delta m=Zm_p+Nm_n-M
$$

where $Z$ is the number of protons, $N$ is the number of neutrons, $m_p$ and $m_n$ are their respective rest masses and $M$ is the rest mass of the nucleus.

The energy required to separate the nucleus completely into its individual nucleons is called its binding energy.

According to mass–energy equivalence,

$$
\boxed{E_b=\Delta mc^2}
$$

The greater the binding energy, the greater the difference between the rest mass of the nucleus and the total rest mass of its separated nucleons.

### Worked examples

**Example 1.** Calculate the rest energy associated with a mass of 1 g.

Given,

$$
m_0=1\ \text{g}=10^{-3}\ \text{kg}
$$

$$
c=3\times10^8\ \text{m s}^{-1}
$$

Using

$$
E_0=m_0c^2
$$

we get

$$
E_0=10^{-3}(3\times10^8)^2
$$

$$
=10^{-3}\times9\times10^{16}
$$

$$
\boxed{E_0=9\times10^{13}\ \text{J}}
$$

This shows that an enormous amount of rest energy is associated with even a small quantity of mass. It does not mean that all this energy can ordinarily be extracted from the body.

**Example 2.** Calculate the rest energy, total energy and kinetic energy of an electron moving with a velocity of $0.8c$.

Rest mass of the electron:

$$
m_0=9.11\times10^{-31}\ \text{kg}
$$

Velocity:

$$
v=0.8c
$$

The Lorentz factor is

$$
\gamma=\frac{1}{\sqrt{1-(0.8)^2}}
$$

$$
=\frac{1}{0.6}=1.667
$$

The rest energy is

$$
E_0=m_0c^2
$$

$$
=(9.11\times10^{-31})(3\times10^8)^2
$$

$$
\boxed{E_0=8.20\times10^{-14}\ \text{J}}
$$

The total energy is

$$
E=\gamma E_0
$$

$$
=1.667\times8.20\times10^{-14}
$$

$$
\boxed{E=1.37\times10^{-13}\ \text{J}}
$$

The kinetic energy is

$$
K=(\gamma-1)E_0
$$

$$
=0.667\times8.20\times10^{-14}
$$

$$
\boxed{K=5.47\times10^{-14}\ \text{J}}
$$

In atomic and nuclear physics, energy is often expressed in electron volts (eV).

One electron volt is the energy gained by an electron when it is accelerated through a potential difference of one volt.

$$
1\ \text{eV}=1.602\times10^{-19}\ \text{J}
$$

Also,

$$
1\ \text{MeV}=10^6\ \text{eV}
$$

Expressed in MeV, the above results are

$$
\boxed{E_0\approx0.511\ \text{MeV}}
$$

$$
\boxed{E\approx0.852\ \text{MeV}}
$$

$$
\boxed{K\approx0.341\ \text{MeV}}
$$

## Questions

### Short Answer Questions (2 Marks)

1. Define a frame of reference.
2. Distinguish between inertial and non-inertial frames of reference, with examples.
3. State the two postulates of special relativity.
4. What is an event? How is an event specified?
5. Write the Lorentz transformation equations.
6. Define the Lorentz factor. What happens to it when $v\ll c$?
7. Write the inverse Lorentz transformation equations.
8. Define proper length.
9. What is length contraction? Write its mathematical expression.
10. Why must the positions of the two ends of a moving rod be measured simultaneously to determine its length?
11. Does length contraction occur in a direction perpendicular to the direction of motion? Explain.
12. Define proper time.
13. What is time dilation? Write the expression for time dilation.
14. Explain the meaning of the statement that a moving clock runs slowly.
15. What is meant by the relativity of simultaneity?
16. State the twin paradox.
17. Why are the two twins not in equivalent situations in the twin paradox?
18. Write the expression for relativistic momentum.
19. Write the expression for relativistic kinetic energy.
20. Define rest energy and write Einstein's mass–energy relation.
21. Write the relation between total relativistic energy, rest energy and kinetic energy.
22. Why can a particle of nonzero rest mass not attain the speed of light?
23. Define mass defect and write its relation to nuclear binding energy.
24. Calculate the Lorentz factor for a particle moving with a speed of $0.6c$.
25. A moving rod has a length of 8 m and a proper length of 10 m. Calculate its speed.
26. Calculate the rest energy of a body having a mass of $10^{-6}$ kg.

### Short Essay Questions (5 Marks)

1. Explain inertial and non-inertial frames of reference. State and explain the postulates of special relativity.
2. Write and explain the Lorentz transformation equations and their inverse. Show that they reduce approximately to the Galilean transformation equations at low speeds.
3. Define proper length. Using the Lorentz transformation equations, derive the expression for length contraction.
4. Define proper time. Using the Lorentz transformation equations, derive the expression for time dilation.
5. Explain time dilation and describe how the lifetime of muons provides experimental evidence for it.
6. Using the Lorentz transformation, explain the relativity of simultaneity.
7. Explain the twin paradox and discuss its resolution.
8. Obtain the expression for the relativistic kinetic energy of a particle. Show that it reduces to the classical expression at low speeds.
9. Explain rest energy, total relativistic energy and Einstein's mass–energy equivalence. Discuss its physical significance.
10. Explain why a particle having nonzero rest mass cannot be accelerated to the speed of light.
11. Explain mass defect and nuclear binding energy using Einstein's mass–energy relation.
12. **Problem:** A spacecraft of proper length 150 m moves with a speed of $0.8c$. Calculate its length as measured by an observer on the Earth. If its width is 20 m in its rest frame, what is its width as measured by the observer on the Earth?
13. **Problem:** At what speed should a spacecraft travel so that its length becomes 60% of its proper length?
14. **Problem:** A clock moving relative to the Earth records a time interval of 10 s. The corresponding time interval measured in the Earth's frame is 25 s. Calculate the velocity of the clock.
15. **Problem:** The mean lifetime of a particle at rest is $3\times10^{-6}$ s. Calculate its mean lifetime and the mean distance travelled before decay when it moves with a velocity of $0.9c$.
16. **Problem:** A twin travels to a star 6 light years away with a speed of $0.6c$ and returns with the same speed. Calculate the time elapsed for the travelling twin and the twin remaining on the Earth.
17. **Problem:** Calculate the energy released when the rest mass of a system decreases by $2\times10^{-6}$ kg.
18. **Problem:** An electron moves with a velocity of $0.6c$. Calculate its total relativistic energy and kinetic energy. The rest energy of the electron is 0.511 MeV.
19. **Problem:** The kinetic energy of a particle is equal to its rest energy. Calculate the speed of the particle.
