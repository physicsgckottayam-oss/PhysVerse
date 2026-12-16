---
course: Introduction to Quantum Mechanics
module: 2
title: The Time-Independent Schrödinger Equation
---

# Module 2: The Time-Independent Schrödinger Equation

The wavefunction of a particle contains information about its quantum state. Its variation with time is governed by the time-dependent Schrödinger equation. When the potential energy does not depend explicitly on time, the equation can be separated into a spatial equation and a simple equation for the time dependence.

The spatial equation is called the time-independent Schrödinger equation. Its solutions give the allowed energies and the corresponding spatial wavefunctions. In this module, we use this equation to study a particle in an infinite square well, a harmonic oscillator, a free particle and a particle incident on a potential step.

## 2.1 Stationary states and time evolution of quantum systems

### Separation of variables

Recall the one-dimensional time-dependent Schrödinger equation for a particle of mass $m$:

$$
i\hbar\frac{\partial\Psi(x,t)}{\partial t}=-\frac{\hbar^2}{2m}\frac{\partial^2\Psi(x,t)}{\partial x^2}+V(x)\Psi(x,t)\tag{1}
$$

Here $\Psi(x,t)$ is the wavefunction, $V(x)$ is the potential energy, $i=\sqrt{-1}$ and $\hbar=h/(2\pi)$, where $h$ is Planck's constant. We assume that $V$ is real and independent of time.

We seek a solution in which the spatial dependence and time dependence occur as separate factors. This method is called separation of variables. Write

$$
\Psi(x,t)=\psi(x)\phi(t).
$$

Since $\psi$ depends only on $x$ and $\phi$ only on $t$,

$$
\frac{\partial\Psi}{\partial t}=\psi\frac{d\phi}{dt},\qquad \frac{\partial^2\Psi}{\partial x^2}=\phi\frac{d^2\psi}{dx^2}.
$$

Substituting in equation (1),

$$
i\hbar\psi\frac{d\phi}{dt}=-\frac{\hbar^2}{2m}\phi\frac{d^2\psi}{dx^2}+V\psi\phi.
$$

Dividing by $\psi\phi$ in regions where it is nonzero,

$$
\frac{i\hbar}{\phi}\frac{d\phi}{dt}=-\frac{\hbar^2}{2m\psi}\frac{d^2\psi}{dx^2}+V(x).
$$

The left-hand side depends only on time, whereas the right-hand side depends only on position. For the equality to hold for all positions and times, both sides must be equal to the same constant. Denote this constant by $E$.

The spatial equation is therefore

$$
\boxed{-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi.}\tag{2}
$$

This is the **one-dimensional time-independent Schrödinger equation (TISE)**. The equation also holds at the zeros of the wavefunction by continuity wherever the potential is regular. The constant $E$ has the dimension of energy and represents the energy of the particle in this state.

Rearranging equation (2), we obtain a useful alternative form:

$$
\boxed{\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}[E-V(x)]\psi=0.}\tag{3}
$$

The Hamiltonian operator represents the total energy of the particle. In one dimension,

$$
\hat H=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x).
$$

Thus equation (2) can be written as

$$
\boxed{\hat H\psi=E\psi.}\tag{4}
$$

This is an eigenvalue equation. A function $\psi$ on which the Hamiltonian acts to give a constant multiple of the same function is called an energy eigenfunction. The multiplying constant $E$ is its energy eigenvalue.

### Time-dependent factor

The equation for the time-dependent part is

$$
i\hbar\frac{d\phi}{dt}=E\phi.
$$

Dividing by $i\hbar\phi$ and using $1/i=-i$,

$$
\frac{d\phi}{\phi}=-\frac{iE}{\hbar}\,dt.
$$

Integrating,

$$
\ln\phi=-\frac{iEt}{\hbar}+\text{constant}.
$$

Equivalently, the solution of this first-order equation is $\phi=C e^{-iEt/\hbar}$. The constant $C$ can be included in the spatial wavefunction. Choosing it in this way, the complete separated solution is

$$
\boxed{\Psi(x,t)=\psi(x)e^{-iEt/\hbar}.}\tag{5}
$$

At $t=0$, $\Psi(x,0)=\psi(x)$. The time-dependent factor changes the complex phase of the wavefunction but not its magnitude, because $E$ is real for a physical energy eigenstate.

### Stationary states

According to the statistical interpretation, $|\Psi(x,t)|^2$ is the probability density for finding the particle at position $x$ at time $t$.

For the separated solution,

$$
\begin{aligned}
|\Psi(x,t)|^2&=\Psi^*(x,t)\Psi(x,t)\\
&=\psi^*(x)e^{iEt/\hbar}\psi(x)e^{-iEt/\hbar}\\
&=|\psi(x)|^2.
\end{aligned}
$$

Hence,

$$
\boxed{|\Psi(x,t)|^2=|\psi(x)|^2.}\tag{6}
$$

A state of definite energy whose probability density remains unchanged with time is called a **stationary state**. Its wavefunction may depend on time through a phase factor, even though its probability density is time independent.

The probability of finding the particle between $a$ and $b$ is

$$
P(a\leq x\leq b)=\int_a^b|\psi(x)|^2\,dx.
$$

This probability is independent of time. Similarly, the expectation value of an observable represented by an operator $\hat Q$ that does not explicitly depend on time is

$$
\langle Q\rangle=\int_{-\infty}^{\infty}\psi^*\hat Q\psi\,dx.
$$

The common time-dependent phase cancels in this expression. In particular, an energy measurement on a normalised energy eigenstate always gives its eigenvalue $E$. This does not imply that the particle has a definite position or that it is at rest.

### Conditions on acceptable wavefunctions

For the bound states considered here, the wavefunction must be single-valued, finite and normalisable. It must also satisfy the boundary conditions of the physical system.

At an ordinary finite discontinuity of the potential, both $\psi$ and $d\psi/dx$ are continuous, for a particle of constant mass. To see why the derivative is continuous, integrate equation (2) across a small interval about the discontinuity at $x_0$:

$$
-\frac{\hbar^2}{2m}[\psi'(x_0+\delta)-\psi'(x_0-\delta)]=\int_{x_0-\delta}^{x_0+\delta}(E-V)\psi\,dx.
$$

If $V$ and $\psi$ remain finite, the right-hand side tends to zero as $\delta\to0$. Therefore the limiting derivatives agree. A discontinuous wavefunction would produce a singular derivative incompatible with this finite-potential equation. Infinite walls require a different boundary condition, discussed in section 2.2.

### Time evolution of a superposition

The Schrödinger equation is linear. Therefore, a linear combination of its solutions is also a solution.

Suppose $\psi_1,\psi_2,\ldots$ are normalised energy eigenfunctions of a time-independent Hamiltonian, with energies $E_1,E_2,\ldots$. An initial wavefunction that is a combination of these states is written as

$$
\Psi(x,0)=\sum_n c_n\psi_n(x).
$$

The complex numbers $c_n$ are the expansion coefficients. The subsequent wavefunction is obtained by multiplying each energy eigenfunction by its own time factor:

$$
\boxed{\Psi(x,t)=\sum_n c_n\psi_n(x)e^{-iE_nt/\hbar}.}\tag{7}
$$

For an orthonormal set of energy eigenfunctions,

$$
\int\psi_j^*(x)\psi_n(x)\,dx=\delta_{jn},
$$

where $\delta_{jn}=1$ if $j=n$ and is zero otherwise. Multiplying the initial expansion by $\psi_j^*$ and integrating gives

$$
\boxed{c_j=\int\psi_j^*(x)\Psi(x,0)\,dx.}\tag{8}
$$

For a normalised superposition, $\sum_n|c_n|^2=1$. The probability of measuring the energy $E_n$ is $|c_n|^2$ for a nondegenerate level. If several eigenfunctions have the same energy, their probabilities are added. The average energy is

$$
\boxed{\langle E\rangle=\sum_n|c_n|^2 E_n.}\tag{9}
$$

The energy probabilities remain constant because the time factors have unit magnitude. But in general, the position probability density changes with time. For example, for a combination of two eigenfunctions,

$$
\begin{aligned}
|\Psi|^2={}&|c_1|^2|\psi_1|^2+|c_2|^2|\psi_2|^2\\
&+2\operatorname{Re}\left[c_1^*c_2\psi_1^*\psi_2e^{-i(E_2-E_1)t/\hbar}\right].
\end{aligned}\tag{10}
$$

The last term is an interference term. It depends on the relative phase of the two states. Thus a superposition of different energies is generally not a stationary state.

### Worked example: Time evolution and energy measurement

A particle is initially in the state

$$
\Psi(x,0)=\frac{1}{\sqrt{3}}\psi_1(x)+\sqrt{\frac23}\psi_2(x),
$$

where $\psi_1$ and $\psi_2$ are orthonormal energy eigenfunctions with energies $2\ \text{eV}$ and $5\ \text{eV}$, respectively. Find the state at time $t$, the energy probabilities and the average energy.

The sum of the probabilities is $1/3+2/3=1$, so the state is normalised. Its time evolution is

$$
\Psi(x,t)=\frac{\psi_1(x)}{\sqrt3}e^{-iE_1t/\hbar}+\sqrt{\frac23}\psi_2(x)e^{-iE_2t/\hbar}.
$$

The probabilities of measuring $E_1$ and $E_2$ are

$$
P(E_1)=\frac13,\qquad P(E_2)=\frac23.
$$

The average energy is

$$
\begin{aligned}
\langle E\rangle&=\frac13(2)+\frac23(5)\\
&=4\ \text{eV}.
\end{aligned}
$$

Thus $\boxed{\langle E\rangle=4\ \text{eV}}$. An individual energy measurement gives either 2 eV or 5 eV, not the average value. The mean is obtained from many measurements on identically prepared systems.

## 2.2 Infinite square well

### Potential energy and boundary conditions

Consider a particle of mass $m$ confined to a one-dimensional region of width $a$. The potential energy is zero within the region and infinitely large outside it. This idealised potential is called an infinite square well, or a one-dimensional box.

$$
V(x)=\begin{cases}0,&0<x<a,\\\infty,&x\leq0\text{ or }x\geq a.\end{cases}\tag{11}
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 247" width="450" style="max-width:100%;height:auto" role="img" aria-label="Infinite square well of width a. Upward arrows on the walls indicate infinite potential; the wavefunction vanishes outside and at the walls." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><rect x="28" y="30" width="92" height="164" fill="currentColor" fill-opacity=".07" stroke="none"/><rect x="330" y="30" width="92" height="164" fill="currentColor" fill-opacity=".07" stroke="none"/><line x1="24" y1="194" x2="430" y2="194" /><polygon points="430.00,194.00 422.80,197.48 422.80,190.52" fill="currentColor" stroke="none"/><line x1="120" y1="205" x2="120" y2="26" stroke-width="2"/><polygon points="120.00,26.00 123.48,33.20 116.52,33.20" fill="currentColor" stroke="none"/><line x1="330" y1="194" x2="330" y2="26" stroke-width="2"/><polygon points="330.00,26.00 333.48,33.20 326.52,33.20" fill="currentColor" stroke="none"/><line x1="120" y1="194" x2="330" y2="194" stroke-width="2.2"/><text x="11" y="20" fill="currentColor" stroke="none" >V(x)</text><text x="69" y="65" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Infinite</text><text x="377" y="65" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">Infinite</text><text x="225" y="176" fill="currentColor" stroke="none" text-anchor="middle">V = 0</text><text x="120" y="215" fill="currentColor" stroke="none" text-anchor="middle">0</text><text x="330" y="215" fill="currentColor" stroke="none" text-anchor="middle">a</text><text x="433" y="198" fill="currentColor" stroke="none" >x</text><text x="225" y="236" fill="currentColor" stroke="none" text-anchor="middle">Allowed region: 0 &lt; x &lt; a</text></svg>
<figcaption>Fig. 1. Infinite square well of width a. Upward arrows on the walls indicate infinite potential; the wavefunction vanishes outside and at the walls.</figcaption>
</figure>

The particle cannot be found outside the well. Therefore $\psi=0$ outside it. At the infinitely high walls, the wavefunction must vanish:

$$
\boxed{\psi(0)=0,\qquad\psi(a)=0.}\tag{12}
$$

These boundary conditions follow from the infinite-barrier limit. Unlike an ordinary finite potential step, the derivative of the wavefunction need not be continuous across an infinite wall.

### Energy eigenvalues and eigenfunctions

Inside the well $V=0$. The time-independent Schrödinger equation becomes

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}=E\psi.
$$

For a nonzero physical solution the energy is positive. The zero-energy solution is linear in $x$ and the two boundary conditions make it identically zero; negative energy is excluded by the non-negative kinetic energy of the confined particle.

Define the wave number $k$ by

$$
k^2=\frac{2mE}{\hbar^2}.
$$

Then

$$
\frac{d^2\psi}{dx^2}+k^2\psi=0.
$$

The general solution is

$$
\psi(x)=A\sin kx+B\cos kx,
$$

where $A$ and $B$ are constants. Apply the first boundary condition at $x=0$:

$$
\psi(0)=A\sin0+B\cos0=B=0.
$$

Hence $\psi(x)=A\sin kx$. Applying the second boundary condition,

$$
\psi(a)=A\sin ka=0.
$$

The constant $A$ cannot be zero, because the identically zero wavefunction does not describe a particle. Therefore,

$$
\sin ka=0\quad\Rightarrow\quad ka=n\pi.
$$

The allowed positive values of $k$ are

$$
\boxed{k_n=\frac{n\pi}{a},\qquad n=1,2,3,\ldots.}\tag{13}
$$

The value $n=0$ would give $\psi=0$ everywhere. Negative values give the same physical states up to an overall sign and need not be counted separately.

Since $E=\hbar^2k^2/(2m)$,

$$
E_n=\frac{\hbar^2}{2m}\left(\frac{n\pi}{a}\right)^2.
$$

Thus the allowed energies are

$$
\boxed{E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}=\frac{n^2h^2}{8ma^2},\qquad n=1,2,3,\ldots.}\tag{14}
$$

The energy is quantised: only certain discrete values are permitted. The integer $n$ is the quantum number of the state.

To determine the normalisation constant, use the requirement that the total probability of finding the particle within the well is unity:

$$
\int_0^a|\psi_n|^2\,dx=1.
$$

Substituting $\psi_n=A\sin(n\pi x/a)$,

$$
|A|^2\int_0^a\sin^2\left(\frac{n\pi x}{a}\right)dx=1.
$$

Using $\sin^2 u=(1-\cos2u)/2$,

$$
\begin{aligned}
\int_0^a\sin^2\left(\frac{n\pi x}{a}\right)dx
&=\left[\frac{x}{2}-\frac{a}{4n\pi}\sin\left(\frac{2n\pi x}{a}\right)\right]_0^a\\
&=\frac a2.
\end{aligned}
$$

The sine term is zero at both limits. Hence $|A|^2a/2=1$. Choosing the irrelevant overall phase so that $A$ is real and positive gives $A=\sqrt{2/a}$.

The normalised energy eigenfunctions are therefore

$$
\boxed{\psi_n(x)=\sqrt{\frac2a}\sin\left(\frac{n\pi x}{a}\right),\qquad 0<x<a,}\tag{15}
$$

with $\psi_n=0$ outside the well. Inserting the time dependence,

$$
\boxed{\Psi_n(x,t)=\psi_n(x)e^{-iE_nt/\hbar}.}\tag{16}
$$

The wavefunctions have the unit $\text{m}^{-1/2}$, as required for $|\psi|^2dx$ to be dimensionless.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 278" width="450" style="max-width:100%;height:auto" role="img" aria-label="First four energy levels of the infinite square well, drawn on a common scale E/E₁. The gaps increase with n." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><line x1="66" y1="239" x2="66" y2="24" /><polygon points="66.00,24.00 69.48,31.20 62.52,31.20" fill="currentColor" stroke="none"/><text x="24" y="18" fill="currentColor" stroke="none" >E/E₁</text><line x1="80" y1="239" x2="306" y2="239" stroke-opacity=".5"/><text x="55" y="243" fill="currentColor" stroke="none" text-anchor="end">0</text><line x1="80" y1="226.6" x2="306" y2="226.6" stroke-width="2"/><line x1="61" y1="226.6" x2="71" y2="226.6" /><text x="55" y="230.6" fill="currentColor" stroke="none" text-anchor="end">1</text><text x="320" y="230.6" fill="currentColor" stroke="none" >n = 1</text><line x1="80" y1="189.4" x2="306" y2="189.4" stroke-width="2"/><line x1="61" y1="189.4" x2="71" y2="189.4" /><text x="55" y="193.4" fill="currentColor" stroke="none" text-anchor="end">4</text><text x="320" y="193.4" fill="currentColor" stroke="none" >n = 2</text><line x1="80" y1="127.39999999999999" x2="306" y2="127.39999999999999" stroke-width="2"/><line x1="61" y1="127.39999999999999" x2="71" y2="127.39999999999999" /><text x="55" y="131.39999999999998" fill="currentColor" stroke="none" text-anchor="end">9</text><text x="320" y="131.39999999999998" fill="currentColor" stroke="none" >n = 3</text><line x1="80" y1="40.599999999999994" x2="306" y2="40.599999999999994" stroke-width="2"/><line x1="61" y1="40.599999999999994" x2="71" y2="40.599999999999994" /><text x="55" y="44.599999999999994" fill="currentColor" stroke="none" text-anchor="end">16</text><text x="320" y="44.599999999999994" fill="currentColor" stroke="none" >n = 4</text><text x="193" y="265" fill="currentColor" stroke="none" text-anchor="middle">Energy levels</text></svg>
<figcaption>Fig. 2. First four energy levels of the infinite square well, drawn on a common scale E/E₁. The gaps increase with n.</figcaption>
</figure>

### Properties of the energy levels

The lowest energy state is called the ground state. Here it corresponds to $n=1$, with energy

$$
E_1=\frac{\pi^2\hbar^2}{2ma^2}.
$$

The ground state energy is nonzero. If the particle had zero momentum with certainty, it would have an infinite position uncertainty according to the uncertainty principle. This is incompatible with confinement inside a finite box.

The states with $n=2,3,\ldots$ are excited states. Since $E_n=n^2E_1$, the energy levels are not equally spaced:

$$
E_{n+1}-E_n=[(n+1)^2-n^2]E_1=(2n+1)E_1.\tag{17}
$$

The energy separation increases as $n$ increases. For a fixed quantum number, the energy decreases when the width of the well or the particle mass increases.

The wavefunction represents a standing wave. The allowed wavelengths satisfy $a=n\lambda_n/2$, so $\lambda_n=2a/n$. A node is a point at which the wavefunction is zero. The $n$th eigenfunction has $n-1$ nodes within the well, excluding the walls. The particle has zero probability density at these nodes.

The normalised eigenfunctions are mutually orthogonal, that is,

$$
\int_0^a\psi_j^*(x)\psi_n(x)\,dx=\delta_{jn}.
$$

They form a complete set for describing physical wavefunctions confined to the well. These properties enable us to expand an initial state as a superposition of the stationary states.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 378" width="450" style="max-width:100%;height:auto" role="img" aria-label="First three square-well eigenfunctions and their probability densities. Each horizontal coordinate runs from 0 to a; the left column is ψₙ divided by the square root of 2/a, and the right column is the density divided by 2/a." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><text x="132" y="19" fill="currentColor" stroke="none" text-anchor="middle">Scaled ψₙ</text><text x="333" y="19" fill="currentColor" stroke="none" text-anchor="middle">|ψₙ|² / (2/a)</text><text x="12" y="90" fill="currentColor" stroke="none" font-size="12">n=1</text><line x1="48" y1="36" x2="48" y2="125" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="218" y1="36" x2="218" y2="125" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="41" y1="86" x2="228" y2="86" /><polygon points="228.00,86.00 220.80,89.48 220.80,82.52" fill="currentColor" stroke="none"/><text x="48" y="141" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="218" y="141" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">a</text><line x1="252" y1="36" x2="252" y2="125" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="422" y1="36" x2="422" y2="125" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="245" y1="86" x2="432" y2="86" /><polygon points="432.00,86.00 424.80,89.48 424.80,82.52" fill="currentColor" stroke="none"/><text x="252" y="141" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="422" y="141" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">a</text><polyline points="48.00,86.00 48.94,85.41 49.89,84.81 50.83,84.22 51.78,83.63 52.72,83.04 53.67,82.45 54.61,81.86 55.56,81.27 56.50,80.68 57.44,80.10 58.39,79.51 59.33,78.93 60.28,78.35 61.22,77.77 62.17,77.20 63.11,76.63 64.06,76.06 65.00,75.49 65.94,74.93 66.89,74.37 67.83,73.82 68.78,73.26 69.72,72.72 70.67,72.17 71.61,71.63 72.56,71.10 73.50,70.56 74.44,70.04 75.39,69.52 76.33,69.00 77.28,68.49 78.22,67.98 79.17,67.48 80.11,66.99 81.06,66.50 82.00,66.02 82.94,65.54 83.89,65.07 84.83,64.60 85.78,64.15 86.72,63.69 87.67,63.25 88.61,62.81 89.56,62.38 90.50,61.96 91.44,61.54 92.39,61.13 93.33,60.73 94.28,60.34 95.22,59.95 96.17,59.58 97.11,59.21 98.06,58.85 99.00,58.49 99.94,58.15 100.89,57.81 101.83,57.49 102.78,57.17 103.72,56.86 104.67,56.56 105.61,56.26 106.56,55.98 107.50,55.71 108.44,55.44 109.39,55.19 110.33,54.94 111.28,54.70 112.22,54.48 113.17,54.26 114.11,54.05 115.06,53.85 116.00,53.66 116.94,53.49 117.89,53.32 118.83,53.16 119.78,53.01 120.72,52.87 121.67,52.74 122.61,52.62 123.56,52.52 124.50,52.42 125.44,52.33 126.39,52.25 127.33,52.19 128.28,52.13 129.22,52.08 130.17,52.05 131.11,52.02 132.06,52.01 133.00,52.00 133.94,52.01 134.89,52.02 135.83,52.05 136.78,52.08 137.72,52.13 138.67,52.19 139.61,52.25 140.56,52.33 141.50,52.42 142.44,52.52 143.39,52.62 144.33,52.74 145.28,52.87 146.22,53.01 147.17,53.16 148.11,53.32 149.06,53.49 150.00,53.66 150.94,53.85 151.89,54.05 152.83,54.26 153.78,54.48 154.72,54.70 155.67,54.94 156.61,55.19 157.56,55.44 158.50,55.71 159.44,55.98 160.39,56.26 161.33,56.56 162.28,56.86 163.22,57.17 164.17,57.49 165.11,57.81 166.06,58.15 167.00,58.49 167.94,58.85 168.89,59.21 169.83,59.58 170.78,59.95 171.72,60.34 172.67,60.73 173.61,61.13 174.56,61.54 175.50,61.96 176.44,62.38 177.39,62.81 178.33,63.25 179.28,63.69 180.22,64.15 181.17,64.60 182.11,65.07 183.06,65.54 184.00,66.02 184.94,66.50 185.89,66.99 186.83,67.48 187.78,67.98 188.72,68.49 189.67,69.00 190.61,69.52 191.56,70.04 192.50,70.56 193.44,71.10 194.39,71.63 195.33,72.17 196.28,72.72 197.22,73.26 198.17,73.82 199.11,74.37 200.06,74.93 201.00,75.49 201.94,76.06 202.89,76.63 203.83,77.20 204.78,77.77 205.72,78.35 206.67,78.93 207.61,79.51 208.56,80.10 209.50,80.68 210.44,81.27 211.39,81.86 212.33,82.45 213.28,83.04 214.22,83.63 215.17,84.22 216.11,84.81 217.06,85.41 218.00,86.00" stroke-width="2"/><polyline points="252.00,86.00 252.94,85.99 253.89,85.95 254.83,85.88 255.78,85.79 256.72,85.67 257.67,85.53 258.61,85.36 259.56,85.17 260.50,84.95 261.44,84.70 262.39,84.43 263.33,84.14 264.28,83.82 265.22,83.48 266.17,83.12 267.11,82.73 268.06,82.32 269.00,81.89 269.94,81.44 270.89,80.97 271.83,80.48 272.78,79.97 273.72,79.44 274.67,78.89 275.61,78.32 276.56,77.74 277.50,77.14 278.44,76.52 279.39,75.89 280.33,75.25 281.28,74.59 282.22,73.92 283.17,73.24 284.11,72.55 285.06,71.85 286.00,71.14 286.94,70.43 287.89,69.70 288.83,68.97 289.78,68.23 290.72,67.49 291.67,66.75 292.61,66.00 293.56,65.25 294.50,64.50 295.44,63.75 296.39,63.00 297.33,62.25 298.28,61.51 299.22,60.77 300.17,60.03 301.11,59.30 302.06,58.57 303.00,57.86 303.94,57.15 304.89,56.45 305.83,55.76 306.78,55.08 307.72,54.41 308.67,53.75 309.61,53.11 310.56,52.48 311.50,51.86 312.44,51.26 313.39,50.68 314.33,50.11 315.28,49.56 316.22,49.03 317.17,48.52 318.11,48.03 319.06,47.56 320.00,47.11 320.94,46.68 321.89,46.27 322.83,45.88 323.78,45.52 324.72,45.18 325.67,44.86 326.61,44.57 327.56,44.30 328.50,44.05 329.44,43.83 330.39,43.64 331.33,43.47 332.28,43.33 333.22,43.21 334.17,43.12 335.11,43.05 336.06,43.01 337.00,43.00 337.94,43.01 338.89,43.05 339.83,43.12 340.78,43.21 341.72,43.33 342.67,43.47 343.61,43.64 344.56,43.83 345.50,44.05 346.44,44.30 347.39,44.57 348.33,44.86 349.28,45.18 350.22,45.52 351.17,45.88 352.11,46.27 353.06,46.68 354.00,47.11 354.94,47.56 355.89,48.03 356.83,48.52 357.78,49.03 358.72,49.56 359.67,50.11 360.61,50.68 361.56,51.26 362.50,51.86 363.44,52.48 364.39,53.11 365.33,53.75 366.28,54.41 367.22,55.08 368.17,55.76 369.11,56.45 370.06,57.15 371.00,57.86 371.94,58.57 372.89,59.30 373.83,60.03 374.78,60.77 375.72,61.51 376.67,62.25 377.61,63.00 378.56,63.75 379.50,64.50 380.44,65.25 381.39,66.00 382.33,66.75 383.28,67.49 384.22,68.23 385.17,68.97 386.11,69.70 387.06,70.43 388.00,71.14 388.94,71.85 389.89,72.55 390.83,73.24 391.78,73.92 392.72,74.59 393.67,75.25 394.61,75.89 395.56,76.52 396.50,77.14 397.44,77.74 398.39,78.32 399.33,78.89 400.28,79.44 401.22,79.97 402.17,80.48 403.11,80.97 404.06,81.44 405.00,81.89 405.94,82.32 406.89,82.73 407.83,83.12 408.78,83.48 409.72,83.82 410.67,84.14 411.61,84.43 412.56,84.70 413.50,84.95 414.44,85.17 415.39,85.36 416.33,85.53 417.28,85.67 418.22,85.79 419.17,85.88 420.11,85.95 421.06,85.99 422.00,86.00" stroke-width="2"/><text x="12" y="205" fill="currentColor" stroke="none" font-size="12">n=2</text><line x1="48" y1="151" x2="48" y2="240" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="218" y1="151" x2="218" y2="240" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="41" y1="201" x2="228" y2="201" /><polygon points="228.00,201.00 220.80,204.48 220.80,197.52" fill="currentColor" stroke="none"/><text x="48" y="256" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="218" y="256" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">a</text><line x1="252" y1="151" x2="252" y2="240" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="422" y1="151" x2="422" y2="240" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="245" y1="201" x2="432" y2="201" /><polygon points="432.00,201.00 424.80,204.48 424.80,197.52" fill="currentColor" stroke="none"/><text x="252" y="256" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="422" y="256" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">a</text><polyline points="48.00,201.00 48.94,199.81 49.89,198.63 50.83,197.45 51.78,196.27 52.72,195.10 53.67,193.93 54.61,192.77 55.56,191.63 56.50,190.49 57.44,189.37 58.39,188.26 59.33,187.17 60.28,186.10 61.22,185.04 62.17,184.00 63.11,182.98 64.06,181.99 65.00,181.02 65.94,180.07 66.89,179.15 67.83,178.25 68.78,177.38 69.72,176.54 70.67,175.73 71.61,174.95 72.56,174.21 73.50,173.49 74.44,172.81 75.39,172.17 76.33,171.56 77.28,170.98 78.22,170.44 79.17,169.94 80.11,169.48 81.06,169.05 82.00,168.66 82.94,168.32 83.89,168.01 84.83,167.74 85.78,167.52 86.72,167.33 87.67,167.19 88.61,167.08 89.56,167.02 90.50,167.00 91.44,167.02 92.39,167.08 93.33,167.19 94.28,167.33 95.22,167.52 96.17,167.74 97.11,168.01 98.06,168.32 99.00,168.66 99.94,169.05 100.89,169.48 101.83,169.94 102.78,170.44 103.72,170.98 104.67,171.56 105.61,172.17 106.56,172.81 107.50,173.49 108.44,174.21 109.39,174.95 110.33,175.73 111.28,176.54 112.22,177.38 113.17,178.25 114.11,179.15 115.06,180.07 116.00,181.02 116.94,181.99 117.89,182.98 118.83,184.00 119.78,185.04 120.72,186.10 121.67,187.17 122.61,188.26 123.56,189.37 124.50,190.49 125.44,191.63 126.39,192.77 127.33,193.93 128.28,195.10 129.22,196.27 130.17,197.45 131.11,198.63 132.06,199.81 133.00,201.00 133.94,202.19 134.89,203.37 135.83,204.55 136.78,205.73 137.72,206.90 138.67,208.07 139.61,209.23 140.56,210.37 141.50,211.51 142.44,212.63 143.39,213.74 144.33,214.83 145.28,215.90 146.22,216.96 147.17,218.00 148.11,219.02 149.06,220.01 150.00,220.98 150.94,221.93 151.89,222.85 152.83,223.75 153.78,224.62 154.72,225.46 155.67,226.27 156.61,227.05 157.56,227.79 158.50,228.51 159.44,229.19 160.39,229.83 161.33,230.44 162.28,231.02 163.22,231.56 164.17,232.06 165.11,232.52 166.06,232.95 167.00,233.34 167.94,233.68 168.89,233.99 169.83,234.26 170.78,234.48 171.72,234.67 172.67,234.81 173.61,234.92 174.56,234.98 175.50,235.00 176.44,234.98 177.39,234.92 178.33,234.81 179.28,234.67 180.22,234.48 181.17,234.26 182.11,233.99 183.06,233.68 184.00,233.34 184.94,232.95 185.89,232.52 186.83,232.06 187.78,231.56 188.72,231.02 189.67,230.44 190.61,229.83 191.56,229.19 192.50,228.51 193.44,227.79 194.39,227.05 195.33,226.27 196.28,225.46 197.22,224.62 198.17,223.75 199.11,222.85 200.06,221.93 201.00,220.98 201.94,220.01 202.89,219.02 203.83,218.00 204.78,216.96 205.72,215.90 206.67,214.83 207.61,213.74 208.56,212.63 209.50,211.51 210.44,210.37 211.39,209.23 212.33,208.07 213.28,206.90 214.22,205.73 215.17,204.55 216.11,203.37 217.06,202.19 218.00,201.00" stroke-width="2"/><polyline points="252.00,201.00 252.94,200.95 253.89,200.79 254.83,200.53 255.78,200.17 256.72,199.70 257.67,199.14 258.61,198.48 259.56,197.73 260.50,196.89 261.44,195.97 262.39,194.97 263.33,193.89 264.28,192.74 265.22,191.52 266.17,190.25 267.11,188.92 268.06,187.55 269.00,186.14 269.94,184.70 270.89,183.23 271.83,181.75 272.78,180.25 273.72,178.75 274.67,177.25 275.61,175.77 276.56,174.30 277.50,172.86 278.44,171.45 279.39,170.08 280.33,168.75 281.28,167.48 282.22,166.26 283.17,165.11 284.11,164.03 285.06,163.03 286.00,162.11 286.94,161.27 287.89,160.52 288.83,159.86 289.78,159.30 290.72,158.83 291.67,158.47 292.61,158.21 293.56,158.05 294.50,158.00 295.44,158.05 296.39,158.21 297.33,158.47 298.28,158.83 299.22,159.30 300.17,159.86 301.11,160.52 302.06,161.27 303.00,162.11 303.94,163.03 304.89,164.03 305.83,165.11 306.78,166.26 307.72,167.48 308.67,168.75 309.61,170.08 310.56,171.45 311.50,172.86 312.44,174.30 313.39,175.77 314.33,177.25 315.28,178.75 316.22,180.25 317.17,181.75 318.11,183.23 319.06,184.70 320.00,186.14 320.94,187.55 321.89,188.92 322.83,190.25 323.78,191.52 324.72,192.74 325.67,193.89 326.61,194.97 327.56,195.97 328.50,196.89 329.44,197.73 330.39,198.48 331.33,199.14 332.28,199.70 333.22,200.17 334.17,200.53 335.11,200.79 336.06,200.95 337.00,201.00 337.94,200.95 338.89,200.79 339.83,200.53 340.78,200.17 341.72,199.70 342.67,199.14 343.61,198.48 344.56,197.73 345.50,196.89 346.44,195.97 347.39,194.97 348.33,193.89 349.28,192.74 350.22,191.52 351.17,190.25 352.11,188.92 353.06,187.55 354.00,186.14 354.94,184.70 355.89,183.23 356.83,181.75 357.78,180.25 358.72,178.75 359.67,177.25 360.61,175.77 361.56,174.30 362.50,172.86 363.44,171.45 364.39,170.08 365.33,168.75 366.28,167.48 367.22,166.26 368.17,165.11 369.11,164.03 370.06,163.03 371.00,162.11 371.94,161.27 372.89,160.52 373.83,159.86 374.78,159.30 375.72,158.83 376.67,158.47 377.61,158.21 378.56,158.05 379.50,158.00 380.44,158.05 381.39,158.21 382.33,158.47 383.28,158.83 384.22,159.30 385.17,159.86 386.11,160.52 387.06,161.27 388.00,162.11 388.94,163.03 389.89,164.03 390.83,165.11 391.78,166.26 392.72,167.48 393.67,168.75 394.61,170.08 395.56,171.45 396.50,172.86 397.44,174.30 398.39,175.77 399.33,177.25 400.28,178.75 401.22,180.25 402.17,181.75 403.11,183.23 404.06,184.70 405.00,186.14 405.94,187.55 406.89,188.92 407.83,190.25 408.78,191.52 409.72,192.74 410.67,193.89 411.61,194.97 412.56,195.97 413.50,196.89 414.44,197.73 415.39,198.48 416.33,199.14 417.28,199.70 418.22,200.17 419.17,200.53 420.11,200.79 421.06,200.95 422.00,201.00" stroke-width="2"/><text x="12" y="320" fill="currentColor" stroke="none" font-size="12">n=3</text><line x1="48" y1="266" x2="48" y2="355" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="218" y1="266" x2="218" y2="355" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="41" y1="316" x2="228" y2="316" /><polygon points="228.00,316.00 220.80,319.48 220.80,312.52" fill="currentColor" stroke="none"/><text x="48" y="371" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="218" y="371" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">a</text><line x1="252" y1="266" x2="252" y2="355" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="422" y1="266" x2="422" y2="355" stroke-opacity=".5" stroke-dasharray="3 3"/><line x1="245" y1="316" x2="432" y2="316" /><polygon points="432.00,316.00 424.80,319.48 424.80,312.52" fill="currentColor" stroke="none"/><text x="252" y="371" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="422" y="371" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">a</text><polyline points="48.00,316.00 48.94,314.22 49.89,312.45 50.83,310.68 51.78,308.93 52.72,307.20 53.67,305.49 54.61,303.82 55.56,302.17 56.50,300.56 57.44,299.00 58.39,297.48 59.33,296.02 60.28,294.60 61.22,293.25 62.17,291.96 63.11,290.73 64.06,289.58 65.00,288.49 65.94,287.49 66.89,286.56 67.83,285.71 68.78,284.94 69.72,284.26 70.67,283.66 71.61,283.16 72.56,282.74 73.50,282.42 74.44,282.19 75.39,282.05 76.33,282.00 77.28,282.05 78.22,282.19 79.17,282.42 80.11,282.74 81.06,283.16 82.00,283.66 82.94,284.26 83.89,284.94 84.83,285.71 85.78,286.56 86.72,287.49 87.67,288.49 88.61,289.58 89.56,290.73 90.50,291.96 91.44,293.25 92.39,294.60 93.33,296.02 94.28,297.48 95.22,299.00 96.17,300.56 97.11,302.17 98.06,303.82 99.00,305.49 99.94,307.20 100.89,308.93 101.83,310.68 102.78,312.45 103.72,314.22 104.67,316.00 105.61,317.78 106.56,319.55 107.50,321.32 108.44,323.07 109.39,324.80 110.33,326.51 111.28,328.18 112.22,329.83 113.17,331.44 114.11,333.00 115.06,334.52 116.00,335.98 116.94,337.40 117.89,338.75 118.83,340.04 119.78,341.27 120.72,342.42 121.67,343.51 122.61,344.51 123.56,345.44 124.50,346.29 125.44,347.06 126.39,347.74 127.33,348.34 128.28,348.84 129.22,349.26 130.17,349.58 131.11,349.81 132.06,349.95 133.00,350.00 133.94,349.95 134.89,349.81 135.83,349.58 136.78,349.26 137.72,348.84 138.67,348.34 139.61,347.74 140.56,347.06 141.50,346.29 142.44,345.44 143.39,344.51 144.33,343.51 145.28,342.42 146.22,341.27 147.17,340.04 148.11,338.75 149.06,337.40 150.00,335.98 150.94,334.52 151.89,333.00 152.83,331.44 153.78,329.83 154.72,328.18 155.67,326.51 156.61,324.80 157.56,323.07 158.50,321.32 159.44,319.55 160.39,317.78 161.33,316.00 162.28,314.22 163.22,312.45 164.17,310.68 165.11,308.93 166.06,307.20 167.00,305.49 167.94,303.82 168.89,302.17 169.83,300.56 170.78,299.00 171.72,297.48 172.67,296.02 173.61,294.60 174.56,293.25 175.50,291.96 176.44,290.73 177.39,289.58 178.33,288.49 179.28,287.49 180.22,286.56 181.17,285.71 182.11,284.94 183.06,284.26 184.00,283.66 184.94,283.16 185.89,282.74 186.83,282.42 187.78,282.19 188.72,282.05 189.67,282.00 190.61,282.05 191.56,282.19 192.50,282.42 193.44,282.74 194.39,283.16 195.33,283.66 196.28,284.26 197.22,284.94 198.17,285.71 199.11,286.56 200.06,287.49 201.00,288.49 201.94,289.58 202.89,290.73 203.83,291.96 204.78,293.25 205.72,294.60 206.67,296.02 207.61,297.48 208.56,299.00 209.50,300.56 210.44,302.17 211.39,303.82 212.33,305.49 213.28,307.20 214.22,308.93 215.17,310.68 216.11,312.45 217.06,314.22 218.00,316.00" stroke-width="2"/><polyline points="252.00,316.00 252.94,315.88 253.89,315.53 254.83,314.95 255.78,314.14 256.72,313.12 257.67,311.89 258.61,310.48 259.56,308.89 260.50,307.14 261.44,305.25 262.39,303.24 263.33,301.14 264.28,298.97 265.22,296.75 266.17,294.50 267.11,292.25 268.06,290.03 269.00,287.86 269.94,285.76 270.89,283.75 271.83,281.86 272.78,280.11 273.72,278.52 274.67,277.11 275.61,275.88 276.56,274.86 277.50,274.05 278.44,273.47 279.39,273.12 280.33,273.00 281.28,273.12 282.22,273.47 283.17,274.05 284.11,274.86 285.06,275.88 286.00,277.11 286.94,278.52 287.89,280.11 288.83,281.86 289.78,283.75 290.72,285.76 291.67,287.86 292.61,290.03 293.56,292.25 294.50,294.50 295.44,296.75 296.39,298.97 297.33,301.14 298.28,303.24 299.22,305.25 300.17,307.14 301.11,308.89 302.06,310.48 303.00,311.89 303.94,313.12 304.89,314.14 305.83,314.95 306.78,315.53 307.72,315.88 308.67,316.00 309.61,315.88 310.56,315.53 311.50,314.95 312.44,314.14 313.39,313.12 314.33,311.89 315.28,310.48 316.22,308.89 317.17,307.14 318.11,305.25 319.06,303.24 320.00,301.14 320.94,298.97 321.89,296.75 322.83,294.50 323.78,292.25 324.72,290.03 325.67,287.86 326.61,285.76 327.56,283.75 328.50,281.86 329.44,280.11 330.39,278.52 331.33,277.11 332.28,275.88 333.22,274.86 334.17,274.05 335.11,273.47 336.06,273.12 337.00,273.00 337.94,273.12 338.89,273.47 339.83,274.05 340.78,274.86 341.72,275.88 342.67,277.11 343.61,278.52 344.56,280.11 345.50,281.86 346.44,283.75 347.39,285.76 348.33,287.86 349.28,290.03 350.22,292.25 351.17,294.50 352.11,296.75 353.06,298.97 354.00,301.14 354.94,303.24 355.89,305.25 356.83,307.14 357.78,308.89 358.72,310.48 359.67,311.89 360.61,313.12 361.56,314.14 362.50,314.95 363.44,315.53 364.39,315.88 365.33,316.00 366.28,315.88 367.22,315.53 368.17,314.95 369.11,314.14 370.06,313.12 371.00,311.89 371.94,310.48 372.89,308.89 373.83,307.14 374.78,305.25 375.72,303.24 376.67,301.14 377.61,298.97 378.56,296.75 379.50,294.50 380.44,292.25 381.39,290.03 382.33,287.86 383.28,285.76 384.22,283.75 385.17,281.86 386.11,280.11 387.06,278.52 388.00,277.11 388.94,275.88 389.89,274.86 390.83,274.05 391.78,273.47 392.72,273.12 393.67,273.00 394.61,273.12 395.56,273.47 396.50,274.05 397.44,274.86 398.39,275.88 399.33,277.11 400.28,278.52 401.22,280.11 402.17,281.86 403.11,283.75 404.06,285.76 405.00,287.86 405.94,290.03 406.89,292.25 407.83,294.50 408.78,296.75 409.72,298.97 410.67,301.14 411.61,303.24 412.56,305.25 413.50,307.14 414.44,308.89 415.39,310.48 416.33,311.89 417.28,313.12 418.22,314.14 419.17,314.95 420.11,315.53 421.06,315.88 422.00,316.00" stroke-width="2"/></svg>
<figcaption>Fig. 3. First three square-well eigenfunctions and their probability densities. Each horizontal coordinate runs from 0 to a; the left column is ψₙ divided by the square root of 2/a, and the right column is the density divided by 2/a.</figcaption>
</figure>

### Position and momentum in the ground state

The ground-state probability density is

$$
\boxed{|\psi_1(x)|^2=\frac2a\sin^2\left(\frac{\pi x}{a}\right).}\tag{18}
$$

It is symmetric about the midpoint of the well. Consequently, the average position is $\langle x\rangle=a/2$. The probability density is maximum at the centre and zero at the walls. The particle is not uniformly distributed over the well in this state.

Each spatial eigenfunction is real. Using the momentum operator $\hat p=-i\hbar d/dx$, we obtain

$$
\begin{aligned}
\langle p\rangle&=-i\hbar\int_0^a\psi_n\frac{d\psi_n}{dx}\,dx\\
&=-\frac{i\hbar}{2}[\psi_n^2]_0^a=0.
\end{aligned}
$$

The mean momentum is zero, but this does not mean that the momentum is always zero. Inside the well the energy is entirely kinetic, so the mean square momentum is $\langle p^2\rangle=2mE_n$. The nonzero energy is consistent with a nonzero momentum uncertainty.

### Worked example 1: Energy levels of an electron

An electron is confined in an infinite square well of width $1.0\ \text{nm}$. Calculate its ground-state energy and the energy required to excite it to the first excited state.

Given $a=10^{-9}\ \text m$, $m=9.11\times10^{-31}\ \text{kg}$ and $h=6.626\times10^{-34}\ \text{J s}$.

$$
\begin{aligned}
E_1&=\frac{h^2}{8ma^2}\\
&=\frac{(6.626\times10^{-34})^2}{8(9.11\times10^{-31})(10^{-9})^2}\\
&=6.02\times10^{-20}\ \text J.
\end{aligned}
$$

Using $1\ \text{eV}=1.602\times10^{-19}\ \text J$,

$$
\boxed{E_1\simeq0.376\ \text{eV}.}
$$

The first excited state is $n=2$. Therefore $E_2=4E_1\simeq1.504\ \text{eV}$. The required energy is

$$
\boxed{E_2-E_1=3E_1\simeq1.13\ \text{eV}.}
$$

### Worked example 2: Probability within the well

A particle in the ground state of an infinite square well of width $a$ is observed. Find the probability of finding it in the interval $0<x<a/4$.

$$
P=\int_0^{a/4}\frac2a\sin^2\left(\frac{\pi x}{a}\right)dx.
$$

Using the identity for $\sin^2 u$,

$$
\begin{aligned}
P&=\frac1a\int_0^{a/4}\left[1-\cos\left(\frac{2\pi x}{a}\right)\right]dx\\
&=\left[\frac xa-\frac{1}{2\pi}\sin\left(\frac{2\pi x}{a}\right)\right]_0^{a/4}\\
&=\frac14-\frac{1}{2\pi}.
\end{aligned}
$$

Therefore $\boxed{P\simeq0.0908}$, or about $9.1\%$. This is smaller than the probability $1/4$ that would be obtained from a uniform distribution.

## 2.3 Harmonic oscillator: Algebraic method

### The quantum harmonic oscillator

A particle is said to execute simple harmonic motion when its restoring force is proportional to its displacement from equilibrium and is directed towards equilibrium. In classical mechanics,

$$
F=-m\omega^2x,
$$

where $\omega$ is the angular frequency of oscillation. The corresponding potential energy, measured from the equilibrium position, is

$$
\boxed{V(x)=\frac12m\omega^2x^2.}\tag{19}
$$

Many physical systems, including vibrating molecules and atoms in solids, behave approximately as harmonic oscillators for small displacements from equilibrium.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 277" width="460" style="max-width:100%;height:auto" role="img" aria-label="Harmonic oscillator potential V/(ℏω) = (x/ℓ)²/2 and the first four equally spaced energy levels. Each level meets the parabola at its classical turning points." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><line x1="27" y1="245" x2="421" y2="245" /><polygon points="421.00,245.00 413.80,248.48 413.80,241.52" fill="currentColor" stroke="none"/><line x1="225" y1="253" x2="225" y2="20" /><polygon points="225.00,20.00 228.48,27.20 221.52,27.20" fill="currentColor" stroke="none"/><text x="428" y="249" fill="currentColor" stroke="none" >x/ℓ</text><text x="236" y="18" fill="currentColor" stroke="none" >E/(ℏω)</text><text x="230" y="263" fill="currentColor" stroke="none" >0</text><polyline points="28.05,38.43 30.24,42.99 32.43,47.51 34.62,51.97 36.80,56.38 38.99,60.74 41.18,65.05 43.37,69.31 45.56,73.52 47.75,77.68 49.93,81.78 52.12,85.84 54.31,89.84 56.50,93.80 58.69,97.70 60.88,101.55 63.06,105.35 65.25,109.10 67.44,112.80 69.63,116.44 71.82,120.04 74.01,123.58 76.19,127.08 78.38,130.52 80.57,133.91 82.76,137.25 84.95,140.54 87.14,143.78 89.32,146.97 91.51,150.11 93.70,153.19 95.89,156.23 98.08,159.21 100.27,162.14 102.45,165.02 104.64,167.85 106.83,170.63 109.02,173.36 111.21,176.04 113.40,178.67 115.58,181.24 117.77,183.77 119.96,186.24 122.15,188.66 124.34,191.04 126.53,193.36 128.71,195.63 130.90,197.85 133.09,200.01 135.28,202.13 137.47,204.20 139.66,206.21 141.84,208.17 144.03,210.09 146.22,211.95 148.41,213.76 150.60,215.52 152.79,217.23 154.97,218.89 157.16,220.49 159.35,222.05 161.54,223.55 163.73,225.01 165.91,226.41 168.10,227.76 170.29,229.06 172.48,230.31 174.67,231.51 176.86,232.66 179.05,233.75 181.23,234.80 183.42,235.79 185.61,236.74 187.80,237.63 189.99,238.47 192.18,239.26 194.36,240.00 196.55,240.69 198.74,241.33 200.93,241.91 203.12,242.45 205.31,242.93 207.49,243.37 209.68,243.75 211.87,244.08 214.06,244.36 216.25,244.59 218.43,244.77 220.62,244.90 222.81,244.97 225.00,245.00 227.19,244.97 229.38,244.90 231.56,244.77 233.75,244.59 235.94,244.36 238.13,244.08 240.32,243.75 242.51,243.37 244.69,242.93 246.88,242.45 249.07,241.91 251.26,241.33 253.45,240.69 255.64,240.00 257.83,239.26 260.01,238.47 262.20,237.63 264.39,236.74 266.58,235.79 268.77,234.80 270.95,233.75 273.14,232.66 275.33,231.51 277.52,230.31 279.71,229.06 281.90,227.76 284.08,226.41 286.27,225.01 288.46,223.55 290.65,222.05 292.84,220.49 295.03,218.89 297.21,217.23 299.40,215.52 301.59,213.76 303.78,211.95 305.97,210.09 308.16,208.17 310.35,206.21 312.53,204.20 314.72,202.13 316.91,200.01 319.10,197.85 321.29,195.63 323.48,193.36 325.66,191.04 327.85,188.66 330.04,186.24 332.23,183.77 334.42,181.24 336.60,178.67 338.79,176.04 340.98,173.36 343.17,170.63 345.36,167.85 347.55,165.02 349.74,162.14 351.92,159.21 354.11,156.23 356.30,153.19 358.49,150.11 360.68,146.97 362.87,143.78 365.05,140.54 367.24,137.25 369.43,133.91 371.62,130.52 373.81,127.08 376.00,123.58 378.18,120.04 380.37,116.44 382.56,112.80 384.75,109.10 386.94,105.35 389.12,101.55 391.31,97.70 393.50,93.80 395.69,89.84 397.88,85.84 400.07,81.78 402.25,77.68 404.44,73.52 406.63,69.31 408.82,65.05 411.01,60.74 413.20,56.38 415.39,51.97 417.57,47.51 419.76,42.99 421.95,38.43" stroke-width="2"/><line x1="160.0" y1="222.5" x2="290.0" y2="222.5" stroke-width="1.7"/><text x="152.0" y="226.5" fill="currentColor" stroke="none" text-anchor="end" font-size="11">0.5</text><text x="297.0" y="226.5" fill="currentColor" stroke="none" font-size="11">n=0</text><line x1="112.41669750802298" y1="177.5" x2="337.583302491977" y2="177.5" stroke-width="1.7"/><text x="104.41669750802298" y="181.5" fill="currentColor" stroke="none" text-anchor="end" font-size="11">1.5</text><text x="344.583302491977" y="181.5" fill="currentColor" stroke="none" font-size="11">n=1</text><line x1="79.65558146251365" y1="132.5" x2="370.3444185374864" y2="132.5" stroke-width="1.7"/><text x="71.65558146251365" y="136.5" fill="currentColor" stroke="none" text-anchor="end" font-size="11">2.5</text><text x="377.3444185374864" y="136.5" fill="currentColor" stroke="none" font-size="11">n=2</text><line x1="53.026164780801594" y1="87.5" x2="396.9738352191984" y2="87.5" stroke-width="1.7"/><text x="45.026164780801594" y="91.5" fill="currentColor" stroke="none" text-anchor="end" font-size="11">3.5</text><text x="403.9738352191984" y="91.5" fill="currentColor" stroke="none" font-size="11">n=3</text><text x="25" y="33" fill="currentColor" stroke="none" >V/(ℏω)</text></svg>
<figcaption>Fig. 4. Harmonic oscillator potential V/(ℏω) = (x/ℓ)²/2 and the first four equally spaced energy levels. Each level meets the parabola at its classical turning points.</figcaption>
</figure>

The Hamiltonian of a one-dimensional quantum harmonic oscillator is

$$
\boxed{\hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2.}\tag{20}
$$

Here $\hat x$ means multiplication by $x$ and $\hat p=-i\hbar d/dx$. The time-independent Schrödinger equation is

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+\frac12m\omega^2x^2\psi=E\psi.
$$

The allowed energies and states can be obtained by solving this differential equation. A simpler method uses the algebra of operators. This is called the algebraic or ladder-operator method.

### Raising and lowering operators

The order in which two operators act is important. The commutator of two operators $\hat A$ and $\hat B$ is defined as

$$
[\hat A,\hat B]=\hat A\hat B-\hat B\hat A.
$$

Recall the position-momentum commutation relation

$$
[\hat x,\hat p]=i\hbar.
$$

We introduce two dimensionless operators:

$$
\boxed{\hat a_- =\frac{m\omega\hat x+i\hat p}{\sqrt{2m\hbar\omega}}}\tag{21}
$$

and

$$
\boxed{\hat a_+=\frac{m\omega\hat x-i\hat p}{\sqrt{2m\hbar\omega}}.}\tag{22}
$$

These are the lowering and raising operators, respectively. Their names will become clear from their action on energy eigenfunctions. The two are adjoints of one another, meaning that for suitable normalisable functions $f,g$,

$$
\int f^*(\hat a_+g)\,dx=\int(\hat a_-f)^*g\,dx.
$$

This property follows from the usual adjoint properties of position and momentum; the general theory of adjoints will be studied later.

### Factorisation of the Hamiltonian

Multiply $\hat a_+$ and $\hat a_-$, preserving the order of operators:

$$
\begin{aligned}
\hat a_+\hat a_-&=\frac{(m\omega\hat x-i\hat p)(m\omega\hat x+i\hat p)}{2m\hbar\omega}\\
&=\frac{m^2\omega^2\hat x^2+\hat p^2+im\omega(\hat x\hat p-\hat p\hat x)}{2m\hbar\omega}.
\end{aligned}
$$

Since $[\hat x,\hat p]=i\hbar$, the last term in the numerator is $im\omega(i\hbar)=-m\omega\hbar$.

Therefore,

$$
\begin{aligned}
\hat a_+\hat a_-&=\frac{1}{\hbar\omega}\left(\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2\right)-\frac12\\
&=\frac{\hat H}{\hbar\omega}-\frac12.
\end{aligned}
$$

Rearranging,

$$
\boxed{\hat H=\hbar\omega\left(\hat a_+\hat a_-+\frac12\right).}\tag{23}
$$

Similarly, reversing the order in the product changes the sign of the commutator term, giving

$$
\hat a_-\hat a_+=\frac{\hat H}{\hbar\omega}+\frac12.
$$

Subtracting the two products,

$$
\boxed{[\hat a_-,\hat a_+]=1.}\tag{24}
$$

The number 1 on the right represents the identity operator.

### Action of the ladder operators

Let $\psi$ be an energy eigenfunction satisfying

$$
\hat H\psi=E\psi.
$$

Using equations (23) and (24),

$$
\begin{aligned}
[\hat H,\hat a_+]&=\hbar\omega[\hat a_+\hat a_-,\hat a_+]\\
&=\hbar\omega\hat a_+(\hat a_-\hat a_+-\hat a_+\hat a_-)\\
&=\hbar\omega\hat a_+.
\end{aligned}
$$

Hence $\hat H\hat a_+=\hat a_+\hat H+\hbar\omega\hat a_+$. Acting on $\psi$,

$$
\begin{aligned}
\hat H(\hat a_+\psi)&=\hat a_+\hat H\psi+\hbar\omega\hat a_+\psi\\
&=E\hat a_+\psi+\hbar\omega\hat a_+\psi\\
&=(E+\hbar\omega)(\hat a_+\psi).
\end{aligned}\tag{25}
$$

Thus $\hat a_+\psi$ is an energy eigenfunction with energy $E+\hbar\omega$, provided it is nonzero. The operator $\hat a_+$ raises the energy by $\hbar\omega$ and is called the raising operator.

In the same manner, using $[\hat H,\hat a_-]=-\hbar\omega\hat a_-$, we get

$$
\boxed{\hat H(\hat a_-\psi)=(E-\hbar\omega)(\hat a_-\psi).}\tag{26}
$$

If $\hat a_-\psi$ is nonzero, it is an eigenfunction with energy $E-\hbar\omega$. Hence $\hat a_-$ is called the lowering operator. Repeated application generates a ladder of equally spaced energy levels.

### Ground-state energy

For a normalised energy eigenfunction, equation (23) gives

$$
\begin{aligned}
E&=\int\psi^*\hat H\psi\,dx\\
&=\hbar\omega\left[\int\psi^*\hat a_+\hat a_-\psi\,dx+\frac12\right].
\end{aligned}
$$

Since $\hat a_+$ is the adjoint of $\hat a_-$, the integral equals $\int|\hat a_-\psi|^2dx$. Thus,

$$
E=\hbar\omega\left[\int|\hat a_-\psi|^2dx+\frac12\right]\geq\frac12\hbar\omega.
$$

Repeated lowering cannot continue indefinitely, because the resulting energies would eventually fall below this lower bound. At the lowest state of the ladder, the lowering operator must produce the zero function. Denoting this ground-state eigenfunction by $\psi_0$,

$$
\boxed{\hat a_-\psi_0=0.}\tag{27}
$$

Apply equation (23) to $\psi_0$:

$$
\begin{aligned}
\hat H\psi_0&=\hbar\omega\left(\hat a_+\hat a_-\psi_0+\frac12\psi_0\right)\\
&=\frac12\hbar\omega\psi_0.
\end{aligned}
$$

Therefore the ground-state energy is

$$
\boxed{E_0=\frac12\hbar\omega.}\tag{28}
$$

This nonzero minimum energy is called the **zero-point energy**. A classical oscillator at rest at the equilibrium position has zero energy, whereas a quantum oscillator cannot have both exactly zero position and exactly zero momentum uncertainties.

### Energy eigenvalues

Starting from the ground state, each application of $\hat a_+$ increases the energy by $\hbar\omega$. Thus the energies of the first few states are

$$
E_0=\tfrac12\hbar\omega,\qquad E_1=\tfrac32\hbar\omega,\qquad E_2=\tfrac52\hbar\omega.
$$

After $n$ applications of the raising operator,

$$
\boxed{E_n=\left(n+\frac12\right)\hbar\omega,\qquad n=0,1,2,\ldots.}\tag{29}
$$

Every normalisable energy eigenstate must terminate under repeated lowering, so it has an energy of this form. Conversely, successive raising from the normalisable ground state produces the oscillator states. Adjacent levels are separated by the same energy,

$$
\boxed{E_{n+1}-E_n=\hbar\omega=hf,}\tag{30}
$$

where $f=\omega/(2\pi)$ is the ordinary frequency of oscillation.

Notice that the quantum number begins at zero for the harmonic oscillator, unlike the infinite square well where it begins at one.

### Ground-state wavefunction

Substitute $\hat p=-i\hbar d/dx$ into the lowering operator:

$$
\hat a_-=\frac{1}{\sqrt{2m\hbar\omega}}\left(m\omega x+\hbar\frac{d}{dx}\right).
$$

The ground-state condition $\hat a_-\psi_0=0$ gives

$$
m\omega x\psi_0+\hbar\frac{d\psi_0}{dx}=0.
$$

Rearranging,

$$
\frac{d\psi_0}{\psi_0}=-\frac{m\omega}{\hbar}x\,dx.
$$

Integrating,

$$
\ln\psi_0=-\frac{m\omega}{2\hbar}x^2+\text{constant}.
$$

Choosing the overall phase so that the ground state is real and positive,

$$
\psi_0(x)=A\exp\left(-\frac{m\omega x^2}{2\hbar}\right).
$$

This is a Gaussian function. It is maximum at the equilibrium position $x=0$ and tends to zero as $x\to\pm\infty$. The normalisation constant follows from $\int|\psi_0|^2dx=1$ using the standard Gaussian integral $\int_{-\infty}^{\infty}e^{-bx^2}dx=\sqrt{\pi/b}$ for $b>0$.

The normalised ground-state wavefunction is

$$
\boxed{\psi_0(x)=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}e^{-m\omega x^2/(2\hbar)}.}\tag{31}
$$

A useful length scale of the oscillator is $\ell=\sqrt{\hbar/(m\omega)}$. In terms of $\ell$, the Gaussian factor is $e^{-x^2/(2\ell^2)}$.

### Excited-state wavefunctions

The excited states are generated from the ground state by repeated application of the raising operator. For normalised states, the ladder relations are

$$
\boxed{\hat a_+\psi_n=\sqrt{n+1}\,\psi_{n+1},\qquad \hat a_-\psi_n=\sqrt n\,\psi_{n-1}\quad(n\geq1\text{ for lowering}).}\tag{32}
$$

The factors ensure that the new eigenfunctions have unit norm. In particular,

$$
\boxed{\psi_n=\frac{1}{\sqrt{n!}}(\hat a_+)^n\psi_0.}\tag{33}
$$

For example, $\psi_1=\hat a_+\psi_0$. Since

$$
\hat a_+=\frac{1}{\sqrt{2m\hbar\omega}}\left(m\omega x-\hbar\frac{d}{dx}\right)
$$

and $d\psi_0/dx=-(m\omega/\hbar)x\psi_0$, we get

$$
\begin{aligned}
\psi_1&=\frac{m\omega x\psi_0+m\omega x\psi_0}{\sqrt{2m\hbar\omega}}\\
&=\sqrt{\frac{2m\omega}{\hbar}}x\psi_0.
\end{aligned}
$$

Thus,

$$
\boxed{\psi_1(x)=\sqrt2\frac{x}{\ell}\,\psi_0(x).}\tag{34}
$$

The ground state has no nodes. The first excited state has a node at $x=0$. In general the $n$th oscillator eigenfunction has $n$ nodes. The probability density of an oscillator can extend beyond the classical turning points, which are the positions where $V(x)=E_n$ and the classical kinetic energy becomes zero.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 307" width="450" style="max-width:100%;height:auto" role="img" aria-label="Ground and first excited harmonic-oscillator states and probability densities. Wavefunctions are multiplied by the square root of ℓ, and densities by ℓ. The first excited state has a node at the equilibrium position." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><text x="120" y="22" fill="currentColor" stroke="none" text-anchor="middle">Scaled ψₙ</text><text x="330" y="22" fill="currentColor" stroke="none" text-anchor="middle">ℓ |ψₙ|²</text><line x1="38" y1="104" x2="224" y2="104" /><polygon points="224.00,104.00 216.80,107.48 216.80,100.52" fill="currentColor" stroke="none"/><line x1="128.0" y1="40" x2="128.0" y2="146" stroke-opacity=".45" stroke-dasharray="3 3"/><text x="128.0" y="159" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="218" y="121" fill="currentColor" stroke="none" text-anchor="end" font-size="11">x/ℓ</text><line x1="250" y1="104" x2="436" y2="104" /><polygon points="436.00,104.00 428.80,107.48 428.80,100.52" fill="currentColor" stroke="none"/><line x1="340.0" y1="40" x2="340.0" y2="146" stroke-opacity=".45" stroke-dasharray="3 3"/><text x="340.0" y="159" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="430" y="121" fill="currentColor" stroke="none" text-anchor="end" font-size="11">x/ℓ</text><polyline points="38.00,103.88 38.86,103.87 39.71,103.85 40.57,103.83 41.43,103.81 42.29,103.79 43.14,103.77 44.00,103.74 44.86,103.71 45.71,103.68 46.57,103.64 47.43,103.60 48.29,103.56 49.14,103.51 50.00,103.46 50.86,103.40 51.71,103.34 52.57,103.27 53.43,103.19 54.29,103.11 55.14,103.02 56.00,102.93 56.86,102.82 57.71,102.71 58.57,102.59 59.43,102.46 60.29,102.31 61.14,102.16 62.00,101.99 62.86,101.82 63.71,101.62 64.57,101.42 65.43,101.20 66.29,100.96 67.14,100.71 68.00,100.45 68.86,100.16 69.71,99.86 70.57,99.53 71.43,99.19 72.29,98.83 73.14,98.44 74.00,98.04 74.86,97.61 75.71,97.16 76.57,96.68 77.43,96.18 78.29,95.66 79.14,95.11 80.00,94.53 80.86,93.93 81.71,93.30 82.57,92.64 83.43,91.96 84.29,91.25 85.14,90.51 86.00,89.75 86.86,88.96 87.71,88.15 88.57,87.31 89.43,86.44 90.29,85.55 91.14,84.64 92.00,83.70 92.86,82.74 93.71,81.77 94.57,80.77 95.43,79.75 96.29,78.72 97.14,77.68 98.00,76.62 98.86,75.55 99.71,74.47 100.57,73.38 101.43,72.29 102.29,71.20 103.14,70.11 104.00,69.01 104.86,67.93 105.71,66.85 106.57,65.78 107.43,64.73 108.29,63.69 109.14,62.67 110.00,61.67 110.86,60.70 111.71,59.75 112.57,58.83 113.43,57.94 114.29,57.09 115.14,56.27 116.00,55.50 116.86,54.77 117.71,54.08 118.57,53.43 119.43,52.84 120.29,52.30 121.14,51.81 122.00,51.37 122.86,50.99 123.71,50.66 124.57,50.40 125.43,50.19 126.29,50.04 127.14,49.95 128.00,49.92 128.86,49.95 129.71,50.04 130.57,50.19 131.43,50.40 132.29,50.66 133.14,50.99 134.00,51.37 134.86,51.81 135.71,52.30 136.57,52.84 137.43,53.43 138.29,54.08 139.14,54.77 140.00,55.50 140.86,56.27 141.71,57.09 142.57,57.94 143.43,58.83 144.29,59.75 145.14,60.70 146.00,61.67 146.86,62.67 147.71,63.69 148.57,64.73 149.43,65.78 150.29,66.85 151.14,67.93 152.00,69.01 152.86,70.11 153.71,71.20 154.57,72.29 155.43,73.38 156.29,74.47 157.14,75.55 158.00,76.62 158.86,77.68 159.71,78.72 160.57,79.75 161.43,80.77 162.29,81.77 163.14,82.74 164.00,83.70 164.86,84.64 165.71,85.55 166.57,86.44 167.43,87.31 168.29,88.15 169.14,88.96 170.00,89.75 170.86,90.51 171.71,91.25 172.57,91.96 173.43,92.64 174.29,93.30 175.14,93.93 176.00,94.53 176.86,95.11 177.71,95.66 178.57,96.18 179.43,96.68 180.29,97.16 181.14,97.61 182.00,98.04 182.86,98.44 183.71,98.83 184.57,99.19 185.43,99.53 186.29,99.86 187.14,100.16 188.00,100.45 188.86,100.71 189.71,100.96 190.57,101.20 191.43,101.42 192.29,101.62 193.14,101.82 194.00,101.99 194.86,102.16 195.71,102.31 196.57,102.46 197.43,102.59 198.29,102.71 199.14,102.82 200.00,102.93 200.86,103.02 201.71,103.11 202.57,103.19 203.43,103.27 204.29,103.34 205.14,103.40 206.00,103.46 206.86,103.51 207.71,103.56 208.57,103.60 209.43,103.64 210.29,103.68 211.14,103.71 212.00,103.74 212.86,103.77 213.71,103.79 214.57,103.81 215.43,103.83 216.29,103.85 217.14,103.87 218.00,103.88" stroke-width="2"/><polyline points="250.00,104.00 250.86,104.00 251.71,104.00 252.57,104.00 253.43,104.00 254.29,104.00 255.14,104.00 256.00,104.00 256.86,104.00 257.71,104.00 258.57,104.00 259.43,104.00 260.29,104.00 261.14,104.00 262.00,103.99 262.86,103.99 263.71,103.99 264.57,103.99 265.43,103.99 266.29,103.99 267.14,103.98 268.00,103.98 268.86,103.98 269.71,103.97 270.57,103.97 271.43,103.96 272.29,103.95 273.14,103.94 274.00,103.93 274.86,103.92 275.71,103.90 276.57,103.88 277.43,103.86 278.29,103.84 279.14,103.81 280.00,103.78 280.86,103.74 281.71,103.70 282.57,103.65 283.43,103.60 284.29,103.54 285.14,103.46 286.00,103.38 286.86,103.29 287.71,103.19 288.57,103.07 289.43,102.94 290.29,102.79 291.14,102.63 292.00,102.44 292.86,102.24 293.71,102.01 294.57,101.76 295.43,101.48 296.29,101.18 297.14,100.84 298.00,100.48 298.86,100.07 299.71,99.64 300.57,99.16 301.43,98.65 302.29,98.09 303.14,97.49 304.00,96.85 304.86,96.16 305.71,95.42 306.57,94.63 307.43,93.79 308.29,92.91 309.14,91.97 310.00,90.98 310.86,89.94 311.71,88.86 312.57,87.72 313.43,86.54 314.29,85.32 315.14,84.05 316.00,82.75 316.86,81.41 317.71,80.04 318.57,78.64 319.43,77.23 320.29,75.79 321.14,74.34 322.00,72.89 322.86,71.44 323.71,70.00 324.57,68.57 325.43,67.17 326.29,65.79 327.14,64.45 328.00,63.16 328.86,61.92 329.71,60.73 330.57,59.61 331.43,58.56 332.29,57.59 333.14,56.71 334.00,55.91 334.86,55.21 335.71,54.61 336.57,54.12 337.43,53.73 338.29,53.45 339.14,53.28 340.00,53.22 340.86,53.28 341.71,53.45 342.57,53.73 343.43,54.12 344.29,54.61 345.14,55.21 346.00,55.91 346.86,56.71 347.71,57.59 348.57,58.56 349.43,59.61 350.29,60.73 351.14,61.92 352.00,63.16 352.86,64.45 353.71,65.79 354.57,67.17 355.43,68.57 356.29,70.00 357.14,71.44 358.00,72.89 358.86,74.34 359.71,75.79 360.57,77.23 361.43,78.64 362.29,80.04 363.14,81.41 364.00,82.75 364.86,84.05 365.71,85.32 366.57,86.54 367.43,87.72 368.29,88.86 369.14,89.94 370.00,90.98 370.86,91.97 371.71,92.91 372.57,93.79 373.43,94.63 374.29,95.42 375.14,96.16 376.00,96.85 376.86,97.49 377.71,98.09 378.57,98.65 379.43,99.16 380.29,99.64 381.14,100.07 382.00,100.48 382.86,100.84 383.71,101.18 384.57,101.48 385.43,101.76 386.29,102.01 387.14,102.24 388.00,102.44 388.86,102.63 389.71,102.79 390.57,102.94 391.43,103.07 392.29,103.19 393.14,103.29 394.00,103.38 394.86,103.46 395.71,103.54 396.57,103.60 397.43,103.65 398.29,103.70 399.14,103.74 400.00,103.78 400.86,103.81 401.71,103.84 402.57,103.86 403.43,103.88 404.29,103.90 405.14,103.92 406.00,103.93 406.86,103.94 407.71,103.95 408.57,103.96 409.43,103.97 410.29,103.97 411.14,103.98 412.00,103.98 412.86,103.98 413.71,103.99 414.57,103.99 415.43,103.99 416.29,103.99 417.14,103.99 418.00,103.99 418.86,104.00 419.71,104.00 420.57,104.00 421.43,104.00 422.29,104.00 423.14,104.00 424.00,104.00 424.86,104.00 425.71,104.00 426.57,104.00 427.43,104.00 428.29,104.00 429.14,104.00 430.00,104.00" stroke-width="2"/><text x="8" y="108" fill="currentColor" stroke="none" font-size="11">n=0</text><line x1="38" y1="239" x2="224" y2="239" /><polygon points="224.00,239.00 216.80,242.48 216.80,235.52" fill="currentColor" stroke="none"/><line x1="128.0" y1="175" x2="128.0" y2="281" stroke-opacity=".45" stroke-dasharray="3 3"/><text x="128.0" y="294" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="218" y="256" fill="currentColor" stroke="none" text-anchor="end" font-size="11">x/ℓ</text><line x1="250" y1="239" x2="436" y2="239" /><polygon points="436.00,239.00 428.80,242.48 428.80,235.52" fill="currentColor" stroke="none"/><line x1="340.0" y1="175" x2="340.0" y2="281" stroke-opacity=".45" stroke-dasharray="3 3"/><text x="340.0" y="294" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">0</text><text x="430" y="256" fill="currentColor" stroke="none" text-anchor="end" font-size="11">x/ℓ</text><polyline points="38.00,239.59 38.86,239.65 39.71,239.72 40.57,239.80 41.43,239.89 42.29,239.99 43.14,240.09 44.00,240.20 44.86,240.33 45.71,240.46 46.57,240.61 47.43,240.77 48.29,240.94 49.14,241.13 50.00,241.33 50.86,241.55 51.71,241.78 52.57,242.04 53.43,242.31 54.29,242.60 55.14,242.91 56.00,243.25 56.86,243.61 57.71,243.99 58.57,244.39 59.43,244.83 60.29,245.28 61.14,245.77 62.00,246.28 62.86,246.83 63.71,247.40 64.57,248.00 65.43,248.64 66.29,249.30 67.14,250.00 68.00,250.73 68.86,251.49 69.71,252.28 70.57,253.11 71.43,253.96 72.29,254.85 73.14,255.76 74.00,256.71 74.86,257.68 75.71,258.68 76.57,259.70 77.43,260.75 78.29,261.81 79.14,262.90 80.00,264.00 80.86,265.12 81.71,266.24 82.57,267.38 83.43,268.51 84.29,269.65 85.14,270.78 86.00,271.91 86.86,273.02 87.71,274.12 88.57,275.20 89.43,276.25 90.29,277.26 91.14,278.25 92.00,279.19 92.86,280.08 93.71,280.92 94.57,281.71 95.43,282.43 96.29,283.09 97.14,283.67 98.00,284.18 98.86,284.60 99.71,284.94 100.57,285.19 101.43,285.34 102.29,285.39 103.14,285.34 104.00,285.18 104.86,284.91 105.71,284.53 106.57,284.04 107.43,283.43 108.29,282.71 109.14,281.86 110.00,280.90 110.86,279.83 111.71,278.64 112.57,277.33 113.43,275.91 114.29,274.38 115.14,272.75 116.00,271.01 116.86,269.17 117.71,267.24 118.57,265.22 119.43,263.12 120.29,260.94 121.14,258.68 122.00,256.37 122.86,253.99 123.71,251.57 124.57,249.11 125.43,246.61 126.29,244.09 127.14,241.55 128.00,239.00 128.86,236.45 129.71,233.91 130.57,231.39 131.43,228.89 132.29,226.43 133.14,224.01 134.00,221.63 134.86,219.32 135.71,217.06 136.57,214.88 137.43,212.78 138.29,210.76 139.14,208.83 140.00,206.99 140.86,205.25 141.71,203.62 142.57,202.09 143.43,200.67 144.29,199.36 145.14,198.17 146.00,197.10 146.86,196.14 147.71,195.29 148.57,194.57 149.43,193.96 150.29,193.47 151.14,193.09 152.00,192.82 152.86,192.66 153.71,192.61 154.57,192.66 155.43,192.81 156.29,193.06 157.14,193.40 158.00,193.82 158.86,194.33 159.71,194.91 160.57,195.57 161.43,196.29 162.29,197.08 163.14,197.92 164.00,198.81 164.86,199.75 165.71,200.74 166.57,201.75 167.43,202.80 168.29,203.88 169.14,204.98 170.00,206.09 170.86,207.22 171.71,208.35 172.57,209.49 173.43,210.62 174.29,211.76 175.14,212.88 176.00,214.00 176.86,215.10 177.71,216.19 178.57,217.25 179.43,218.30 180.29,219.32 181.14,220.32 182.00,221.29 182.86,222.24 183.71,223.15 184.57,224.04 185.43,224.89 186.29,225.72 187.14,226.51 188.00,227.27 188.86,228.00 189.71,228.70 190.57,229.36 191.43,230.00 192.29,230.60 193.14,231.17 194.00,231.72 194.86,232.23 195.71,232.72 196.57,233.17 197.43,233.61 198.29,234.01 199.14,234.39 200.00,234.75 200.86,235.09 201.71,235.40 202.57,235.69 203.43,235.96 204.29,236.22 205.14,236.45 206.00,236.67 206.86,236.87 207.71,237.06 208.57,237.23 209.43,237.39 210.29,237.54 211.14,237.67 212.00,237.80 212.86,237.91 213.71,238.01 214.57,238.11 215.43,238.20 216.29,238.28 217.14,238.35 218.00,238.41" stroke-width="2"/><polyline points="250.00,238.99 250.86,238.99 251.71,238.99 252.57,238.99 253.43,238.99 254.29,238.98 255.14,238.98 256.00,238.97 256.86,238.97 257.71,238.96 258.57,238.96 259.43,238.95 260.29,238.93 261.14,238.92 262.00,238.91 262.86,238.89 263.71,238.87 264.57,238.84 265.43,238.81 266.29,238.77 267.14,238.73 268.00,238.69 268.86,238.63 269.71,238.57 270.57,238.49 271.43,238.41 272.29,238.31 273.14,238.20 274.00,238.08 274.86,237.94 275.71,237.77 276.57,237.59 277.43,237.39 278.29,237.16 279.14,236.90 280.00,236.61 280.86,236.29 281.71,235.94 282.57,235.55 283.43,235.11 284.29,234.64 285.14,234.12 286.00,233.56 286.86,232.94 287.71,232.28 288.57,231.56 289.43,230.79 290.29,229.96 291.14,229.08 292.00,228.15 292.86,227.16 293.71,226.11 294.57,225.02 295.43,223.88 296.29,222.69 297.14,221.46 298.00,220.20 298.86,218.90 299.71,217.59 300.57,216.25 301.43,214.92 302.29,213.58 303.14,212.26 304.00,210.96 304.86,209.70 305.71,208.49 306.57,207.33 307.43,206.25 308.29,205.25 309.14,204.35 310.00,203.56 310.86,202.89 311.71,202.36 312.57,201.96 313.43,201.72 314.29,201.64 315.14,201.72 316.00,201.98 316.86,202.41 317.71,203.01 318.57,203.78 319.43,204.73 320.29,205.84 321.14,207.10 322.00,208.51 322.86,210.06 323.71,211.73 324.57,213.49 325.43,215.35 326.29,217.26 327.14,219.23 328.00,221.21 328.86,223.20 329.71,225.15 330.57,227.06 331.43,228.90 332.29,230.65 333.14,232.27 334.00,233.76 334.86,235.10 335.71,236.26 336.57,237.23 337.43,237.99 338.29,238.55 339.14,238.89 340.00,239.00 340.86,238.89 341.71,238.55 342.57,237.99 343.43,237.23 344.29,236.26 345.14,235.10 346.00,233.76 346.86,232.27 347.71,230.65 348.57,228.90 349.43,227.06 350.29,225.15 351.14,223.20 352.00,221.21 352.86,219.23 353.71,217.26 354.57,215.35 355.43,213.49 356.29,211.73 357.14,210.06 358.00,208.51 358.86,207.10 359.71,205.84 360.57,204.73 361.43,203.78 362.29,203.01 363.14,202.41 364.00,201.98 364.86,201.72 365.71,201.64 366.57,201.72 367.43,201.96 368.29,202.36 369.14,202.89 370.00,203.56 370.86,204.35 371.71,205.25 372.57,206.25 373.43,207.33 374.29,208.49 375.14,209.70 376.00,210.96 376.86,212.26 377.71,213.58 378.57,214.92 379.43,216.25 380.29,217.59 381.14,218.90 382.00,220.20 382.86,221.46 383.71,222.69 384.57,223.88 385.43,225.02 386.29,226.11 387.14,227.16 388.00,228.15 388.86,229.08 389.71,229.96 390.57,230.79 391.43,231.56 392.29,232.28 393.14,232.94 394.00,233.56 394.86,234.12 395.71,234.64 396.57,235.11 397.43,235.55 398.29,235.94 399.14,236.29 400.00,236.61 400.86,236.90 401.71,237.16 402.57,237.39 403.43,237.59 404.29,237.77 405.14,237.94 406.00,238.08 406.86,238.20 407.71,238.31 408.57,238.41 409.43,238.49 410.29,238.57 411.14,238.63 412.00,238.69 412.86,238.73 413.71,238.77 414.57,238.81 415.43,238.84 416.29,238.87 417.14,238.89 418.00,238.91 418.86,238.92 419.71,238.93 420.57,238.95 421.43,238.96 422.29,238.96 423.14,238.97 424.00,238.97 424.86,238.98 425.71,238.98 426.57,238.99 427.43,238.99 428.29,238.99 429.14,238.99 430.00,238.99" stroke-width="2"/><text x="8" y="243" fill="currentColor" stroke="none" font-size="11">n=1</text></svg>
<figcaption>Fig. 5. Ground and first excited harmonic-oscillator states and probability densities. Wavefunctions are multiplied by the square root of ℓ, and densities by ℓ. The first excited state has a node at the equilibrium position.</figcaption>
</figure>

### Comparison of infinite square well and harmonic oscillator

| Infinite square well | Harmonic oscillator |
|---|---|
| Potential is zero inside and infinite outside. | Potential rises as $x^2$ on both sides of equilibrium. |
| $n=1,2,3,\ldots$ | $n=0,1,2,\ldots$ |
| $E_n=n^2\pi^2\hbar^2/(2ma^2)$ | $E_n=(n+1/2)\hbar\omega$ |
| Energy gaps increase with $n$. | Energy gaps are constant, $\hbar\omega$. |
| Wavefunction vanishes at the walls and outside. | Wavefunction decreases towards zero at large distances. |
| Nonzero ground-state energy. | Nonzero zero-point energy. |

### Worked example 1: Oscillator energies

A quantum harmonic oscillator has angular frequency $2\times10^{14}\ \text{rad s}^{-1}$. Find the ground-state energy and the energy of the second excited state in electronvolts.

Using $\hbar=1.055\times10^{-34}\ \text{J s}$,

$$
\hbar\omega=(1.055\times10^{-34})(2\times10^{14})=2.11\times10^{-20}\ \text J.
$$

In electronvolts this is $2.11\times10^{-20}/(1.602\times10^{-19})=0.1317\ \text{eV}$.

For the ground state $n=0$,

$$
\boxed{E_0=0.0659\ \text{eV}.}
$$

For the second excited state $n=2$,

$$
\boxed{E_2=\frac52(0.1317)\simeq0.329\ \text{eV}.}
$$

### Worked example 2: Application of ladder operators

For a normalised oscillator state $\psi_3$, determine $\hat a_-\psi_3$, $\hat a_+\psi_3$ and $\hat a_+\hat a_-\psi_3$.

Using the ladder relations,

$$
\hat a_-\psi_3=\sqrt3\psi_2,\qquad\hat a_+\psi_3=2\psi_4.
$$

For the product, first apply the operator on the right:

$$
\hat a_+\hat a_-\psi_3=\sqrt3\hat a_+\psi_2=\sqrt3\sqrt3\psi_3.
$$

Therefore $\boxed{\hat a_+\hat a_-\psi_3=3\psi_3}$. The operator $\hat a_+\hat a_-$ returns the quantum number as its eigenvalue and is called the number operator.

## 2.4 Free particle

A free particle is a particle on which no force acts. Its potential energy is constant throughout space. We choose this constant to be zero, so $V(x)=0$ for all $x$.

### Solution of the Schrödinger equation

For a free particle, equation (2) reduces to

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}=E\psi.
$$

For $E>0$, let $k=\sqrt{2mE}/\hbar$. Then

$$
\frac{d^2\psi}{dx^2}+k^2\psi=0.
$$

Instead of the sine and cosine solutions used for the square well, we use complex exponentials. The general spatial solution is

$$
\boxed{\psi(x)=Ae^{ikx}+Be^{-ikx}.}\tag{35}
$$

Including the time factor $e^{-iEt/\hbar}$,

$$
\Psi(x,t)=Ae^{i(kx-Et/\hbar)}+Be^{i(-kx-Et/\hbar)}.
$$

Writing $\omega=E/\hbar$, this becomes

$$
\boxed{\Psi(x,t)=Ae^{i(kx-\omega t)}+Be^{i(-kx-\omega t)}.}\tag{36}
$$

A point of constant phase in the first term satisfies $kx-\omega t=\text{constant}$. Hence it moves towards positive $x$. The second term represents a wave travelling towards negative $x$.

Unlike the infinite square well, there are no confining walls to restrict $k$ to a discrete set of values. The energy of the free particle can take any non-negative value. The energy spectrum is continuous.

### Momentum and energy of a free particle

Consider the wave $\psi=Ae^{ikx}$. Applying the momentum operator,

$$
\begin{aligned}
\hat p\psi&=-i\hbar\frac{d}{dx}(Ae^{ikx})\\
&=-i\hbar(ik)Ae^{ikx}\\
&=\hbar k\psi.
\end{aligned}
$$

Thus the wave is a momentum eigenfunction with eigenvalue

$$
\boxed{p=\hbar k.}\tag{37}
$$

The wave $e^{-ikx}$ has momentum $-\hbar k$. The energy of either wave is

$$
\boxed{E=\frac{\hbar^2k^2}{2m}=\frac{p^2}{2m}.}\tag{38}
$$

Since $k=2\pi/\lambda$, the momentum relation becomes $p=h/\lambda$, which is the de Broglie relation.

### The normalisation problem

For a single plane wave $\psi=Ae^{ikx}$,

$$
|\psi|^2=|A|^2.
$$

The probability density is constant everywhere. Hence, for nonzero $A$,

$$
\int_{-\infty}^{\infty}|\psi|^2dx=|A|^2\int_{-\infty}^{\infty}dx=\infty.
$$

Therefore, a single plane wave cannot be normalised to unit total probability over the entire real line. It is an idealisation of a state of exactly specified momentum, having no localisation in position. Such waves are useful in representing free-particle motion and in scattering problems.

### Free-particle wave packet

A physical, localised free particle is described by a superposition of plane waves with different wave numbers. Such a superposition is called a wave packet.

For example, a continuous superposition of free-particle waves may be written as

$$
\boxed{\Psi(x,t)=\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}g(k)e^{i[kx-\omega(k)t]}\,dk,}\tag{39}
$$

where $g(k)$ is the amplitude distribution over wave numbers and

$$
\omega(k)=\frac{E(k)}{\hbar}=\frac{\hbar k^2}{2m}.
$$

The integral is a Fourier superposition of plane waves. By choosing a suitable distribution $g(k)$, the waves reinforce one another in a limited region of space and largely cancel outside it. A normalisable wave packet can then be formed.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 279" width="450" style="max-width:100%;height:auto" role="img" aria-label="Real part of a single plane wave and of an illustrative Gaussian-envelope wave packet at a fixed instant. Only the packet is spatially localised; dashed curves show its amplitude envelope." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><text x="225" y="19" fill="currentColor" stroke="none" text-anchor="middle">(a) Plane wave: Re(Ψ) at fixed t</text><line x1="35" y1="84" x2="427" y2="84" /><polygon points="427.00,84.00 419.80,87.48 419.80,80.52" fill="currentColor" stroke="none"/><line x1="42" y1="124" x2="42" y2="36" /><polygon points="42.00,36.00 45.48,43.20 38.52,43.20" fill="currentColor" stroke="none"/><polyline points="42.00,72.17 43.52,68.10 45.04,64.44 46.56,61.28 48.08,58.70 49.60,56.76 51.12,55.52 52.64,55.01 54.16,55.24 55.68,56.21 57.20,57.88 58.72,60.22 60.24,63.17 61.76,66.65 63.28,70.58 64.80,74.84 66.32,79.34 67.84,83.96 69.36,88.58 70.88,93.09 72.40,97.36 73.92,101.29 75.44,104.78 76.96,107.74 78.48,110.09 80.00,111.77 81.52,112.75 83.04,112.99 84.56,112.49 86.08,111.26 87.60,109.34 89.12,106.77 90.64,103.61 92.16,99.96 93.68,95.90 95.20,91.53 96.72,86.98 98.24,82.34 99.76,77.75 101.28,73.32 102.80,69.16 104.32,65.38 105.84,62.08 107.36,59.33 108.88,57.22 110.40,55.79 111.92,55.08 113.44,55.11 114.96,55.88 116.48,57.36 118.00,59.53 119.52,62.32 121.04,65.67 122.56,69.48 124.08,73.66 125.60,78.11 127.12,82.71 128.64,87.34 130.16,91.89 131.68,96.24 133.20,100.27 134.72,103.89 136.24,106.99 137.76,109.52 139.28,111.39 140.80,112.56 142.32,113.00 143.84,112.70 145.36,111.66 146.88,109.92 148.40,107.52 149.92,104.52 151.44,100.99 152.96,97.03 154.48,92.74 156.00,88.22 157.52,83.59 159.04,78.98 160.56,74.49 162.08,70.25 163.60,66.36 165.12,62.92 166.64,60.01 168.16,57.72 169.68,56.10 171.20,55.20 172.72,55.03 174.24,55.60 175.76,56.89 177.28,58.88 178.80,61.51 180.32,64.71 181.84,68.41 183.36,72.50 184.88,76.89 186.40,81.46 187.92,86.10 189.44,90.68 190.96,95.09 192.48,99.22 194.00,102.96 195.52,106.21 197.04,108.90 198.56,110.95 200.08,112.31 201.60,112.95 203.12,112.85 204.64,112.01 206.16,110.46 207.68,108.23 209.20,105.38 210.72,101.99 212.24,98.14 213.76,93.92 215.28,89.45 216.80,84.85 218.32,80.22 219.84,75.69 221.36,71.37 222.88,67.37 224.40,63.80 225.92,60.74 227.44,58.28 228.96,56.47 230.48,55.37 232.00,55.00 233.52,55.37 235.04,56.47 236.56,58.28 238.08,60.74 239.60,63.80 241.12,67.37 242.64,71.37 244.16,75.69 245.68,80.22 247.20,84.85 248.72,89.45 250.24,93.92 251.76,98.14 253.28,101.99 254.80,105.38 256.32,108.23 257.84,110.46 259.36,112.01 260.88,112.85 262.40,112.95 263.92,112.31 265.44,110.95 266.96,108.90 268.48,106.21 270.00,102.96 271.52,99.22 273.04,95.09 274.56,90.68 276.08,86.10 277.60,81.46 279.12,76.89 280.64,72.50 282.16,68.41 283.68,64.71 285.20,61.51 286.72,58.88 288.24,56.89 289.76,55.60 291.28,55.03 292.80,55.20 294.32,56.10 295.84,57.72 297.36,60.01 298.88,62.92 300.40,66.36 301.92,70.25 303.44,74.49 304.96,78.98 306.48,83.59 308.00,88.22 309.52,92.74 311.04,97.03 312.56,100.99 314.08,104.52 315.60,107.52 317.12,109.92 318.64,111.66 320.16,112.70 321.68,113.00 323.20,112.56 324.72,111.39 326.24,109.52 327.76,106.99 329.28,103.89 330.80,100.27 332.32,96.24 333.84,91.89 335.36,87.34 336.88,82.71 338.40,78.11 339.92,73.66 341.44,69.48 342.96,65.67 344.48,62.32 346.00,59.53 347.52,57.36 349.04,55.88 350.56,55.11 352.08,55.08 353.60,55.79 355.12,57.22 356.64,59.33 358.16,62.08 359.68,65.38 361.20,69.16 362.72,73.32 364.24,77.75 365.76,82.34 367.28,86.98 368.80,91.53 370.32,95.90 371.84,99.96 373.36,103.61 374.88,106.77 376.40,109.34 377.92,111.26 379.44,112.49 380.96,112.99 382.48,112.75 384.00,111.77 385.52,110.09 387.04,107.74 388.56,104.78 390.08,101.29 391.60,97.36 393.12,93.09 394.64,88.58 396.16,83.96 397.68,79.34 399.20,74.84 400.72,70.58 402.24,66.65 403.76,63.17 405.28,60.22 406.80,57.88 408.32,56.21 409.84,55.24 411.36,55.01 412.88,55.52 414.40,56.76 415.92,58.70 417.44,61.28 418.96,64.44 420.48,68.10 422.00,72.17" stroke-width="1.8"/><text x="430" y="88" fill="currentColor" stroke="none" >x</text><text x="225" y="151" fill="currentColor" stroke="none" text-anchor="middle">(b) Localised wave packet: Re(Ψ) at fixed t</text><line x1="35" y1="217" x2="427" y2="217" /><polygon points="427.00,217.00 419.80,220.48 419.80,213.52" fill="currentColor" stroke="none"/><line x1="42" y1="264" x2="42" y2="168" /><polygon points="42.00,168.00 45.48,175.20 38.52,175.20" fill="currentColor" stroke="none"/><text x="430" y="221" fill="currentColor" stroke="none" >x</text><polyline points="42.00,217.00 43.52,217.00 45.04,217.00 46.56,217.01 48.08,217.01 49.60,217.02 51.12,217.02 52.64,217.03 54.16,217.03 55.68,217.03 57.20,217.03 58.72,217.03 60.24,217.02 61.76,217.01 63.28,217.00 64.80,216.98 66.32,216.96 67.84,216.94 69.36,216.91 70.88,216.89 72.40,216.87 73.92,216.86 75.44,216.86 76.96,216.86 78.48,216.88 80.00,216.91 81.52,216.95 83.04,217.01 84.56,217.08 86.08,217.16 87.60,217.25 89.12,217.34 90.64,217.42 92.16,217.49 93.68,217.54 95.20,217.55 96.72,217.53 98.24,217.47 99.76,217.35 101.28,217.19 102.80,216.98 104.32,216.73 105.84,216.45 107.36,216.16 108.88,215.87 110.40,215.61 111.92,215.40 113.44,215.26 114.96,215.22 116.48,215.31 118.00,215.52 119.52,215.88 121.04,216.37 122.56,217.00 124.08,217.72 125.60,218.52 127.12,219.34 128.64,220.13 130.16,220.83 131.68,221.37 133.20,221.70 134.72,221.76 136.24,221.51 137.76,220.92 139.28,219.98 140.80,218.71 142.32,217.16 143.84,215.39 145.36,213.49 146.88,211.57 148.40,209.78 149.92,208.23 151.44,207.06 152.96,206.40 154.48,206.35 156.00,206.99 157.52,208.35 159.04,210.41 160.56,213.11 162.08,216.35 163.60,219.97 165.12,223.76 166.64,227.50 168.16,230.93 169.68,233.80 171.20,235.88 172.72,236.95 174.24,236.87 175.76,235.54 177.28,232.95 178.80,229.16 180.32,224.32 181.84,218.66 183.36,212.49 184.88,206.16 186.40,200.06 187.92,194.60 189.44,190.16 190.96,187.08 192.48,185.65 194.00,186.04 195.52,188.33 197.04,192.48 198.56,198.31 200.08,205.55 201.60,213.82 203.12,222.63 204.64,231.48 206.16,239.80 207.68,247.07 209.20,252.79 210.72,256.57 212.24,258.11 213.76,257.26 215.28,253.99 216.80,248.46 218.32,240.95 219.84,231.88 221.36,221.78 222.88,211.24 224.40,200.91 225.92,191.41 227.44,183.33 228.96,177.17 230.48,173.31 232.00,172.00 233.52,173.31 235.04,177.17 236.56,183.33 238.08,191.41 239.60,200.91 241.12,211.24 242.64,221.78 244.16,231.88 245.68,240.95 247.20,248.46 248.72,253.99 250.24,257.26 251.76,258.11 253.28,256.57 254.80,252.79 256.32,247.07 257.84,239.80 259.36,231.48 260.88,222.63 262.40,213.82 263.92,205.55 265.44,198.31 266.96,192.48 268.48,188.33 270.00,186.04 271.52,185.65 273.04,187.08 274.56,190.16 276.08,194.60 277.60,200.06 279.12,206.16 280.64,212.49 282.16,218.66 283.68,224.32 285.20,229.16 286.72,232.95 288.24,235.54 289.76,236.87 291.28,236.95 292.80,235.88 294.32,233.80 295.84,230.93 297.36,227.50 298.88,223.76 300.40,219.97 301.92,216.35 303.44,213.11 304.96,210.41 306.48,208.35 308.00,206.99 309.52,206.35 311.04,206.40 312.56,207.06 314.08,208.23 315.60,209.78 317.12,211.57 318.64,213.49 320.16,215.39 321.68,217.16 323.20,218.71 324.72,219.98 326.24,220.92 327.76,221.51 329.28,221.76 330.80,221.70 332.32,221.37 333.84,220.83 335.36,220.13 336.88,219.34 338.40,218.52 339.92,217.72 341.44,217.00 342.96,216.37 344.48,215.88 346.00,215.52 347.52,215.31 349.04,215.22 350.56,215.26 352.08,215.40 353.60,215.61 355.12,215.87 356.64,216.16 358.16,216.45 359.68,216.73 361.20,216.98 362.72,217.19 364.24,217.35 365.76,217.47 367.28,217.53 368.80,217.55 370.32,217.54 371.84,217.49 373.36,217.42 374.88,217.34 376.40,217.25 377.92,217.16 379.44,217.08 380.96,217.01 382.48,216.95 384.00,216.91 385.52,216.88 387.04,216.86 388.56,216.86 390.08,216.86 391.60,216.87 393.12,216.89 394.64,216.91 396.16,216.94 397.68,216.96 399.20,216.98 400.72,217.00 402.24,217.01 403.76,217.02 405.28,217.03 406.80,217.03 408.32,217.03 409.84,217.03 411.36,217.03 412.88,217.02 414.40,217.02 415.92,217.01 417.44,217.01 418.96,217.00 420.48,217.00 422.00,217.00" stroke-width="2"/><polyline points="42.00,216.99 43.90,216.99 45.80,216.98 47.70,216.98 49.60,216.98 51.50,216.98 53.40,216.97 55.30,216.97 57.20,216.96 59.10,216.95 61.00,216.95 62.90,216.94 64.80,216.93 66.70,216.92 68.60,216.91 70.50,216.89 72.40,216.87 74.30,216.86 76.20,216.83 78.10,216.81 80.00,216.78 81.90,216.75 83.80,216.72 85.70,216.68 87.60,216.63 89.50,216.59 91.40,216.53 93.30,216.47 95.20,216.40 97.10,216.33 99.00,216.24 100.90,216.15 102.80,216.05 104.70,215.93 106.60,215.81 108.50,215.67 110.40,215.52 112.30,215.35 114.20,215.17 116.10,214.97 118.00,214.76 119.90,214.53 121.80,214.27 123.70,214.00 125.60,213.70 127.50,213.38 129.40,213.04 131.30,212.67 133.20,212.27 135.10,211.85 137.00,211.40 138.90,210.91 140.80,210.40 142.70,209.86 144.60,209.28 146.50,208.68 148.40,208.03 150.30,207.36 152.20,206.65 154.10,205.91 156.00,205.14 157.90,204.33 159.80,203.49 161.70,202.62 163.60,201.72 165.50,200.79 167.40,199.83 169.30,198.84 171.20,197.83 173.10,196.80 175.00,195.74 176.90,194.67 178.80,193.59 180.70,192.49 182.60,191.38 184.50,190.27 186.40,189.15 188.30,188.04 190.20,186.94 192.10,185.84 194.00,184.76 195.90,183.69 197.80,182.65 199.70,181.63 201.60,180.65 203.50,179.69 205.40,178.78 207.30,177.91 209.20,177.09 211.10,176.32 213.00,175.60 214.90,174.94 216.80,174.34 218.70,173.80 220.60,173.33 222.50,172.93 224.40,172.60 226.30,172.34 228.20,172.15 230.10,172.04 232.00,172.00 233.90,172.04 235.80,172.15 237.70,172.34 239.60,172.60 241.50,172.93 243.40,173.33 245.30,173.80 247.20,174.34 249.10,174.94 251.00,175.60 252.90,176.32 254.80,177.09 256.70,177.91 258.60,178.78 260.50,179.69 262.40,180.65 264.30,181.63 266.20,182.65 268.10,183.69 270.00,184.76 271.90,185.84 273.80,186.94 275.70,188.04 277.60,189.15 279.50,190.27 281.40,191.38 283.30,192.49 285.20,193.59 287.10,194.67 289.00,195.74 290.90,196.80 292.80,197.83 294.70,198.84 296.60,199.83 298.50,200.79 300.40,201.72 302.30,202.62 304.20,203.49 306.10,204.33 308.00,205.14 309.90,205.91 311.80,206.65 313.70,207.36 315.60,208.03 317.50,208.68 319.40,209.28 321.30,209.86 323.20,210.40 325.10,210.91 327.00,211.40 328.90,211.85 330.80,212.27 332.70,212.67 334.60,213.04 336.50,213.38 338.40,213.70 340.30,214.00 342.20,214.27 344.10,214.53 346.00,214.76 347.90,214.97 349.80,215.17 351.70,215.35 353.60,215.52 355.50,215.67 357.40,215.81 359.30,215.93 361.20,216.05 363.10,216.15 365.00,216.24 366.90,216.33 368.80,216.40 370.70,216.47 372.60,216.53 374.50,216.59 376.40,216.63 378.30,216.68 380.20,216.72 382.10,216.75 384.00,216.78 385.90,216.81 387.80,216.83 389.70,216.86 391.60,216.87 393.50,216.89 395.40,216.91 397.30,216.92 399.20,216.93 401.10,216.94 403.00,216.95 404.90,216.95 406.80,216.96 408.70,216.97 410.60,216.97 412.50,216.98 414.40,216.98 416.30,216.98 418.20,216.98 420.10,216.99 422.00,216.99" stroke-dasharray="5 4"/><polyline points="42.00,217.01 43.90,217.01 45.80,217.02 47.70,217.02 49.60,217.02 51.50,217.02 53.40,217.03 55.30,217.03 57.20,217.04 59.10,217.05 61.00,217.05 62.90,217.06 64.80,217.07 66.70,217.08 68.60,217.09 70.50,217.11 72.40,217.13 74.30,217.14 76.20,217.17 78.10,217.19 80.00,217.22 81.90,217.25 83.80,217.28 85.70,217.32 87.60,217.37 89.50,217.41 91.40,217.47 93.30,217.53 95.20,217.60 97.10,217.67 99.00,217.76 100.90,217.85 102.80,217.95 104.70,218.07 106.60,218.19 108.50,218.33 110.40,218.48 112.30,218.65 114.20,218.83 116.10,219.03 118.00,219.24 119.90,219.47 121.80,219.73 123.70,220.00 125.60,220.30 127.50,220.62 129.40,220.96 131.30,221.33 133.20,221.73 135.10,222.15 137.00,222.60 138.90,223.09 140.80,223.60 142.70,224.14 144.60,224.72 146.50,225.32 148.40,225.97 150.30,226.64 152.20,227.35 154.10,228.09 156.00,228.86 157.90,229.67 159.80,230.51 161.70,231.38 163.60,232.28 165.50,233.21 167.40,234.17 169.30,235.16 171.20,236.17 173.10,237.20 175.00,238.26 176.90,239.33 178.80,240.41 180.70,241.51 182.60,242.62 184.50,243.73 186.40,244.85 188.30,245.96 190.20,247.06 192.10,248.16 194.00,249.24 195.90,250.31 197.80,251.35 199.70,252.37 201.60,253.35 203.50,254.31 205.40,255.22 207.30,256.09 209.20,256.91 211.10,257.68 213.00,258.40 214.90,259.06 216.80,259.66 218.70,260.20 220.60,260.67 222.50,261.07 224.40,261.40 226.30,261.66 228.20,261.85 230.10,261.96 232.00,262.00 233.90,261.96 235.80,261.85 237.70,261.66 239.60,261.40 241.50,261.07 243.40,260.67 245.30,260.20 247.20,259.66 249.10,259.06 251.00,258.40 252.90,257.68 254.80,256.91 256.70,256.09 258.60,255.22 260.50,254.31 262.40,253.35 264.30,252.37 266.20,251.35 268.10,250.31 270.00,249.24 271.90,248.16 273.80,247.06 275.70,245.96 277.60,244.85 279.50,243.73 281.40,242.62 283.30,241.51 285.20,240.41 287.10,239.33 289.00,238.26 290.90,237.20 292.80,236.17 294.70,235.16 296.60,234.17 298.50,233.21 300.40,232.28 302.30,231.38 304.20,230.51 306.10,229.67 308.00,228.86 309.90,228.09 311.80,227.35 313.70,226.64 315.60,225.97 317.50,225.32 319.40,224.72 321.30,224.14 323.20,223.60 325.10,223.09 327.00,222.60 328.90,222.15 330.80,221.73 332.70,221.33 334.60,220.96 336.50,220.62 338.40,220.30 340.30,220.00 342.20,219.73 344.10,219.47 346.00,219.24 347.90,219.03 349.80,218.83 351.70,218.65 353.60,218.48 355.50,218.33 357.40,218.19 359.30,218.07 361.20,217.95 363.10,217.85 365.00,217.76 366.90,217.67 368.80,217.60 370.70,217.53 372.60,217.47 374.50,217.41 376.40,217.37 378.30,217.32 380.20,217.28 382.10,217.25 384.00,217.22 385.90,217.19 387.80,217.17 389.70,217.14 391.60,217.13 393.50,217.11 395.40,217.09 397.30,217.08 399.20,217.07 401.10,217.06 403.00,217.05 404.90,217.05 406.80,217.04 408.70,217.03 410.60,217.03 412.50,217.02 414.40,217.02 416.30,217.02 418.20,217.02 420.10,217.01 422.00,217.01" stroke-dasharray="5 4"/><text x="315" y="184" fill="currentColor" stroke="none" font-size="12">Envelope</text><line x1="309" y1="187" x2="278" y2="196" stroke-opacity=".65"/></svg>
<figcaption>Fig. 6. Real part of a single plane wave and of an illustrative Gaussian-envelope wave packet at a fixed instant. Only the packet is spatially localised; dashed curves show its amplitude envelope.</figcaption>
</figure>

### Phase velocity and group velocity

The phase velocity is the speed at which a point of constant phase of a single sinusoidal wave moves. For a plane wave with positive wave number $k$,

$$
v_p=\frac{\omega}{k}.
$$

Using the free-particle relation $\omega=\hbar k^2/(2m)$,

$$
\boxed{v_p=\frac{\hbar k}{2m}=\frac{p}{2m}.}\tag{40}
$$

The group velocity is the speed at which the envelope of a narrow group of waves travels. For a packet concentrated around a wave number $k_0$, the standard group-velocity relation is $v_g=(d\omega/dk)_{k_0}$.

Differentiating the free-particle relation,

$$
\begin{aligned}
v_g&=\left[\frac{d}{dk}\left(\frac{\hbar k^2}{2m}\right)\right]_{k=k_0}\\
&=\frac{\hbar k_0}{m}.
\end{aligned}
$$

Therefore,

$$
\boxed{v_g=\frac{p_0}{m},\qquad p_0=\hbar k_0.}\tag{41}
$$

The group velocity agrees with the classical nonrelativistic velocity of a particle of momentum $p_0$. The phase velocity of an individual constituent wave is not the velocity of the particle.

Since different wave numbers have different group velocities, a free-particle wave packet generally changes its shape and spreads as time passes. This phenomenon is called dispersion. The mathematical development of a minimum uncertainty wave packet will be considered later.

### Worked example: Free electron

An electron has a de Broglie wavelength of $0.20\ \text{nm}$. Calculate its momentum, kinetic energy and group velocity.

Given $\lambda=2\times10^{-10}\ \text m$, $h=6.626\times10^{-34}\ \text{J s}$ and $m=9.11\times10^{-31}\ \text{kg}$.

$$
\begin{aligned}
p&=\frac h\lambda\\
&=\frac{6.626\times10^{-34}}{2\times10^{-10}}\\
&=3.313\times10^{-24}\ \text{kg m s}^{-1}.
\end{aligned}
$$

The kinetic energy is

$$
\begin{aligned}
E&=\frac{p^2}{2m}\\
&=\frac{(3.313\times10^{-24})^2}{2(9.11\times10^{-31})}\\
&=6.02\times10^{-18}\ \text J.
\end{aligned}
$$

Therefore $\boxed{E\simeq37.6\ \text{eV}}$. The group velocity is

$$
\boxed{v_g=\frac pm=3.64\times10^6\ \text{m s}^{-1}.}
$$

This speed is much smaller than the speed of light, so the nonrelativistic approximation is appropriate.

## 2.5 Step potential

A potential step is a potential energy that changes abruptly from one constant value to another. Consider the one-dimensional potential

$$
\boxed{V(x)=\begin{cases}0,&x<0,\\V_0,&x\geq0,\end{cases}\qquad V_0>0.}\tag{42}
$$

A particle of mass $m$ and energy $E>0$ is incident from the left, that is, from the region $x<0$. There is no particle incident from the right. The region $x<0$ is called region I, and the region $x>0$ is called region II.

Classically, if $E>V_0$, the particle crosses the step and continues with a reduced speed. If $E<V_0$, it is reflected completely. Quantum mechanics predicts a different behaviour near the step. We consider these two cases separately.

### Probability current density

To calculate reflection and transmission probabilities, we require a measure of the flow of probability. The one-dimensional probability current density for a wavefunction $\Psi$ is

$$
\boxed{j=\frac{\hbar}{2mi}\left(\Psi^*\frac{\partial\Psi}{\partial x}-\Psi\frac{\partial\Psi^*}{\partial x}\right).}\tag{43}
$$

For a normalised one-dimensional wave packet, $j$ has the unit $\text{s}^{-1}$ and represents the probability crossing a point per unit time. Its sign gives the direction of the probability flow. A positive current corresponds to flow towards positive $x$.

For a stationary travelling wave $\Psi=Ae^{i(kx-Et/\hbar)}$ with $k>0$,

$$
\frac{\partial\Psi}{\partial x}=ik\Psi,\qquad\frac{\partial\Psi^*}{\partial x}=-ik\Psi^*.
$$

Substituting,

$$
j=\frac{\hbar}{2mi}[ik|\Psi|^2+ik|\Psi|^2].
$$

Simplifying,

$$
\boxed{j=\frac{\hbar k}{m}|A|^2.}\tag{44}
$$

For a wave $Be^{-ikx}$ travelling towards negative $x$, the current is $-\hbar k|B|^2/m$. These currents are used as ratios in the ideal plane-wave scattering calculation, where the individual waves are not normalised over all space.

The reflection coefficient $R$ is defined as the magnitude of the reflected probability current divided by the incident current. The transmission coefficient $T$ is the transmitted probability current divided by the incident current:

$$
\boxed{R=\frac{|j_{\mathrm{ref}}|}{j_{\mathrm{inc}}},\qquad T=\frac{j_{\mathrm{trans}}}{j_{\mathrm{inc}}}.}\tag{45}
$$

For a real stationary potential, probability is conserved, so $R+T=1$. The coefficients are dimensionless.

### Case I: Particle energy greater than the step height ($E>V_0$)

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 330" width="460" style="max-width:100%;height:auto" role="img" aria-label="Step with E &gt; V₀. Example k₂/k₁ = 1/2: incident and reflected waves interfere in region I, while the transmitted wave has constant probability density in region II. The plotted density is continuous at x=0." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><text x="118" y="18" fill="currentColor" stroke="none" text-anchor="middle">Region I</text><text x="335" y="18" fill="currentColor" stroke="none" text-anchor="middle">Region II</text><line x1="28" y1="139" x2="430" y2="139" /><polygon points="430.00,139.00 422.80,142.48 422.80,135.52" fill="currentColor" stroke="none"/><line x1="40" y1="145" x2="40" y2="30" /><polygon points="40.00,30.00 43.48,37.20 36.52,37.20" fill="currentColor" stroke="none"/><text x="12" y="29" fill="currentColor" stroke="none" >V,E</text><text x="433" y="143" fill="currentColor" stroke="none" >x</text><line x1="225" y1="139" x2="225" y2="35" stroke-opacity=".5" stroke-dasharray="3 4"/><text x="225" y="155" fill="currentColor" stroke="none" text-anchor="middle">0</text><path d="M 40 139 H 225 V 83.5 H 422" stroke-width="2.2"/><line x1="40" y1="65" x2="422" y2="65" stroke-dasharray="5 4"/><text x="425" y="87.5" fill="currentColor" stroke="none" font-size="11">V₀</text><text x="425" y="69" fill="currentColor" stroke="none" font-size="11">E</text><line x1="67" y1="38" x2="159" y2="38" /><polygon points="159.00,38.00 151.80,41.48 151.80,34.52" fill="currentColor" stroke="none"/><text x="112" y="32" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">Incident</text><line x1="167" y1="53" x2="75" y2="53" /><polygon points="75.00,53.00 82.20,49.52 82.20,56.48" fill="currentColor" stroke="none"/><text x="120" y="48" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">Reflected</text><line x1="277" y1="38" x2="368" y2="38" /><polygon points="368.00,38.00 360.80,41.48 360.80,34.52" fill="currentColor" stroke="none"/><text x="322" y="32" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">Transmitted</text><text x="15" y="180" fill="currentColor" stroke="none" font-size="12">|ψ|² / |A|²</text><line x1="34" y1="300" x2="430" y2="300" /><polygon points="430.00,300.00 422.80,303.48 422.80,296.52" fill="currentColor" stroke="none"/><line x1="40" y1="305" x2="40" y2="187" /><polygon points="40.00,187.00 43.48,194.20 36.52,194.20" fill="currentColor" stroke="none"/><line x1="225" y1="300" x2="225" y2="192" stroke-dasharray="3 4" stroke-opacity=".5"/><text x="225" y="318" fill="currentColor" stroke="none" text-anchor="middle">0</text><text x="433" y="304" fill="currentColor" stroke="none" >x</text><line x1="36" y1="251" x2="44" y2="251" /><text x="31" y="255" fill="currentColor" stroke="none" text-anchor="end" font-size="10">1</text><line x1="36" y1="202" x2="44" y2="202" /><text x="31" y="206" fill="currentColor" stroke="none" text-anchor="end" font-size="10">2</text><polyline points="40.00,276.84 40.74,277.38 41.48,277.78 42.22,278.06 42.96,278.20 43.70,278.21 44.44,278.08 45.18,277.83 45.92,277.44 46.66,276.91 47.40,276.26 48.14,275.49 48.88,274.59 49.62,273.57 50.36,272.44 51.10,271.20 51.84,269.86 52.58,268.41 53.32,266.87 54.06,265.24 54.80,263.54 55.54,261.75 56.28,259.91 57.02,258.00 57.76,256.04 58.50,254.04 59.24,252.01 59.98,249.95 60.72,247.87 61.46,245.78 62.20,243.69 62.94,241.61 63.68,239.54 64.42,237.50 65.16,235.49 65.90,233.52 66.64,231.61 67.38,229.75 68.12,227.95 68.86,226.23 69.60,224.58 70.34,223.02 71.08,221.56 71.82,220.19 72.56,218.92 73.30,217.77 74.04,216.73 74.78,215.80 75.52,215.00 76.26,214.33 77.00,213.78 77.74,213.36 78.48,213.07 79.22,212.92 79.96,212.90 80.70,213.01 81.44,213.26 82.18,213.64 82.92,214.15 83.66,214.78 84.40,215.55 85.14,216.44 85.88,217.44 86.62,218.56 87.36,219.80 88.10,221.13 88.84,222.57 89.58,224.10 90.32,225.72 91.06,227.42 91.80,229.20 92.54,231.04 93.28,232.94 94.02,234.90 94.76,236.89 95.50,238.92 96.24,240.98 96.98,243.06 97.72,245.15 98.46,247.24 99.20,249.32 99.94,251.39 100.68,253.43 101.42,255.45 102.16,257.42 102.90,259.34 103.64,261.20 104.38,263.01 105.12,264.74 105.86,266.39 106.60,267.96 107.34,269.43 108.08,270.81 108.82,272.08 109.56,273.25 110.30,274.30 111.04,275.23 111.78,276.04 112.52,276.73 113.26,277.29 114.00,277.72 114.74,278.02 115.48,278.19 116.22,278.22 116.96,278.12 117.70,277.88 118.44,277.51 119.18,277.01 119.92,276.39 120.66,275.63 121.40,274.76 122.14,273.76 122.88,272.65 123.62,271.43 124.36,270.10 125.10,268.67 125.84,267.14 126.58,265.53 127.32,263.84 128.06,262.07 128.80,260.23 129.54,258.34 130.28,256.39 131.02,254.40 131.76,252.37 132.50,250.31 133.24,248.23 133.98,246.14 134.72,244.05 135.46,241.97 136.20,239.90 136.94,237.85 137.68,235.84 138.42,233.87 139.16,231.94 139.90,230.07 140.64,228.26 141.38,226.52 142.12,224.86 142.86,223.29 143.60,221.81 144.34,220.42 145.08,219.14 145.82,217.96 146.56,216.90 147.30,215.96 148.04,215.13 148.78,214.43 149.52,213.86 150.26,213.42 151.00,213.11 151.74,212.93 152.48,212.89 153.22,212.98 153.96,213.20 154.70,213.56 155.44,214.05 156.18,214.66 156.92,215.41 157.66,216.27 158.40,217.26 159.14,218.36 159.88,219.57 160.62,220.89 161.36,222.31 162.10,223.83 162.84,225.43 163.58,227.12 164.32,228.88 165.06,230.71 165.80,232.61 166.54,234.55 167.28,236.54 168.02,238.57 168.76,240.62 169.50,242.70 170.24,244.78 170.98,246.87 171.72,248.96 172.46,251.03 173.20,253.08 173.94,255.10 174.68,257.08 175.42,259.01 176.16,260.88 176.90,262.70 177.64,264.44 178.38,266.11 179.12,267.69 179.86,269.18 180.60,270.57 181.34,271.87 182.08,273.05 182.82,274.12 183.56,275.08 184.30,275.91 185.04,276.62 185.78,277.20 186.52,277.66 187.26,277.98 188.00,278.17 188.74,278.22 189.48,278.14 190.22,277.93 190.96,277.59 191.70,277.11 192.44,276.51 193.18,275.77 193.92,274.92 194.66,273.94 195.40,272.85 196.14,271.65 196.88,270.34 197.62,268.93 198.36,267.42 199.10,265.82 199.84,264.14 200.58,262.38 201.32,260.56 202.06,258.67 202.80,256.73 203.54,254.75 204.28,252.72 205.02,250.67 205.76,248.60 206.50,246.51 207.24,244.42 207.98,242.33 208.72,240.26 209.46,238.21 210.20,236.19 210.94,234.21 211.68,232.27 212.42,230.39 213.16,228.57 213.90,226.82 214.64,225.15 215.38,223.56 216.12,222.06 216.86,220.66 217.60,219.35 218.34,218.16 219.08,217.08 219.82,216.11 220.56,215.27 221.30,214.55 222.04,213.95 222.78,213.49 223.52,213.16 224.26,212.96 225.00,212.89" stroke-width="2"/><polyline points="225.00,212.89 225.99,212.89 226.97,212.89 227.96,212.89 228.94,212.89 229.93,212.89 230.91,212.89 231.90,212.89 232.88,212.89 233.87,212.89 234.85,212.89 235.84,212.89 236.82,212.89 237.81,212.89 238.79,212.89 239.78,212.89 240.76,212.89 241.75,212.89 242.73,212.89 243.72,212.89 244.70,212.89 245.69,212.89 246.67,212.89 247.66,212.89 248.64,212.89 249.62,212.89 250.61,212.89 251.59,212.89 252.58,212.89 253.56,212.89 254.55,212.89 255.53,212.89 256.52,212.89 257.50,212.89 258.49,212.89 259.48,212.89 260.46,212.89 261.44,212.89 262.43,212.89 263.42,212.89 264.40,212.89 265.38,212.89 266.37,212.89 267.36,212.89 268.34,212.89 269.32,212.89 270.31,212.89 271.30,212.89 272.28,212.89 273.26,212.89 274.25,212.89 275.24,212.89 276.22,212.89 277.20,212.89 278.19,212.89 279.18,212.89 280.16,212.89 281.14,212.89 282.13,212.89 283.12,212.89 284.10,212.89 285.08,212.89 286.07,212.89 287.06,212.89 288.04,212.89 289.02,212.89 290.01,212.89 291.00,212.89 291.98,212.89 292.97,212.89 293.95,212.89 294.94,212.89 295.92,212.89 296.90,212.89 297.89,212.89 298.88,212.89 299.86,212.89 300.85,212.89 301.83,212.89 302.81,212.89 303.80,212.89 304.78,212.89 305.77,212.89 306.75,212.89 307.74,212.89 308.73,212.89 309.71,212.89 310.69,212.89 311.68,212.89 312.67,212.89 313.65,212.89 314.63,212.89 315.62,212.89 316.61,212.89 317.59,212.89 318.57,212.89 319.56,212.89 320.55,212.89 321.53,212.89 322.51,212.89 323.50,212.89 324.49,212.89 325.47,212.89 326.45,212.89 327.44,212.89 328.43,212.89 329.41,212.89 330.39,212.89 331.38,212.89 332.37,212.89 333.35,212.89 334.33,212.89 335.32,212.89 336.31,212.89 337.29,212.89 338.27,212.89 339.26,212.89 340.25,212.89 341.23,212.89 342.22,212.89 343.20,212.89 344.19,212.89 345.17,212.89 346.15,212.89 347.14,212.89 348.12,212.89 349.11,212.89 350.10,212.89 351.08,212.89 352.06,212.89 353.05,212.89 354.03,212.89 355.02,212.89 356.00,212.89 356.99,212.89 357.98,212.89 358.96,212.89 359.94,212.89 360.93,212.89 361.91,212.89 362.90,212.89 363.88,212.89 364.87,212.89 365.86,212.89 366.84,212.89 367.82,212.89 368.81,212.89 369.79,212.89 370.78,212.89 371.76,212.89 372.75,212.89 373.74,212.89 374.72,212.89 375.71,212.89 376.69,212.89 377.68,212.89 378.66,212.89 379.64,212.89 380.63,212.89 381.62,212.89 382.60,212.89 383.59,212.89 384.57,212.89 385.56,212.89 386.54,212.89 387.52,212.89 388.51,212.89 389.50,212.89 390.48,212.89 391.47,212.89 392.45,212.89 393.44,212.89 394.42,212.89 395.40,212.89 396.39,212.89 397.38,212.89 398.36,212.89 399.35,212.89 400.33,212.89 401.31,212.89 402.30,212.89 403.28,212.89 404.27,212.89 405.25,212.89 406.24,212.89 407.23,212.89 408.21,212.89 409.19,212.89 410.18,212.89 411.16,212.89 412.15,212.89 413.13,212.89 414.12,212.89 415.11,212.89 416.09,212.89 417.07,212.89 418.06,212.89 419.04,212.89 420.03,212.89 421.01,212.89 422.00,212.89" stroke-width="2"/></svg>
<figcaption>Fig. 7. Step with E &gt; V₀. Example k₂/k₁ = 1/2: incident and reflected waves interfere in region I, while the transmitted wave has constant probability density in region II. The plotted density is continuous at x=0.</figcaption>
</figure>

The particle is allowed to propagate in both regions, since its kinetic energy $E-V$ is positive on either side of the step.

**Region I ($x<0$).** The potential energy is zero. Therefore the time-independent Schrödinger equation is

$$
\frac{d^2\psi_I}{dx^2}+k_1^2\psi_I=0,\qquad k_1=\frac{\sqrt{2mE}}{\hbar}.
$$

The solution contains an incident wave travelling towards the step and a reflected wave travelling away from it:

$$
\boxed{\psi_I=Ae^{ik_1x}+Be^{-ik_1x}.}\tag{46}
$$

Here $A$ and $B$ are the incident and reflected wave amplitudes, respectively.

**Region II ($x>0$).** The potential energy is $V_0$. Therefore,

$$
\frac{d^2\psi_{II}}{dx^2}+k_2^2\psi_{II}=0,\qquad k_2=\frac{\sqrt{2m(E-V_0)}}{\hbar}.
$$

The general solution contains both $e^{ik_2x}$ and $e^{-ik_2x}$. Since there is no incident wave from the right, the latter term is absent. Hence,

$$
\boxed{\psi_{II}=Ce^{ik_2x}.}\tag{47}
$$

The common factor $e^{-iEt/\hbar}$ has been omitted in the spatial equations because it is the same in both regions. Since $k_2<k_1$, the transmitted wavelength is greater than the incident wavelength.

**Matching at the boundary.** At $x=0$, the potential step is finite. Therefore both the wavefunction and its first derivative must be continuous.

Continuity of the wavefunction requires

$$
\psi_I(0)=\psi_{II}(0).
$$

Substituting equations (46) and (47),

$$
A+B=C.\tag{48}
$$

Continuity of the first derivative requires

$$
\psi_I'(0)=\psi_{II}'(0).
$$

Differentiating the two wavefunctions and evaluating them at $x=0$,

$$
ik_1 A-ik_1B=ik_2C.
$$

Cancelling $i$,

$$
k_1(A-B)=k_2C.\tag{49}
$$

Substitute $C=A+B$ from equation (48) into equation (49):

$$
k_1A-k_1B=k_2A+k_2B.
$$

Collecting the terms containing $A$ and $B$,

$$
(k_1-k_2)A=(k_1+k_2)B.
$$

Therefore the reflected amplitude relative to the incident amplitude is

$$
\boxed{\frac BA=\frac{k_1-k_2}{k_1+k_2}.}\tag{50}
$$

Using equation (48),

$$
\begin{aligned}
\frac CA&=1+\frac BA\\
&=1+\frac{k_1-k_2}{k_1+k_2}\\
&=\frac{2k_1}{k_1+k_2}.
\end{aligned}
$$

Hence,

$$
\boxed{\frac CA=\frac{2k_1}{k_1+k_2}.}\tag{51}
$$

**Reflection and transmission coefficients.** From equation (44), the incident, reflected and transmitted probability currents are

$$
j_{\mathrm{inc}}=\frac{\hbar k_1}{m}|A|^2,\quad j_{\mathrm{ref}}=-\frac{\hbar k_1}{m}|B|^2,\quad j_{\mathrm{trans}}=\frac{\hbar k_2}{m}|C|^2.
$$

The reflected wave has the same magnitude of velocity as the incident wave, whereas the transmitted wave has a different velocity. Therefore,

$$
R=\left|\frac BA\right|^2,\qquad T=\frac{k_2}{k_1}\left|\frac CA\right|^2.
$$

Substituting the amplitude ratios,

$$
\boxed{R=\left(\frac{k_1-k_2}{k_1+k_2}\right)^2.}\tag{52}
$$

Similarly,

$$
\begin{aligned}
T&=\frac{k_2}{k_1}\left(\frac{2k_1}{k_1+k_2}\right)^2\\
&=\frac{4k_1k_2}{(k_1+k_2)^2}.
\end{aligned}
$$

Thus,

$$
\boxed{T=\frac{4k_1k_2}{(k_1+k_2)^2}.}\tag{53}
$$

The sum is

$$
R+T=\frac{(k_1-k_2)^2+4k_1k_2}{(k_1+k_2)^2}=1.
$$

This confirms conservation of probability. The transmission coefficient is not simply $|C/A|^2$, because the velocities on the two sides are different.

Although $E>V_0$, the reflection coefficient is generally nonzero. This is a quantum effect called **reflection above a potential step**. When $V_0=0$, $k_1=k_2$, so $R=0$ and $T=1$, as expected for a free particle. When $E$ is much larger than $V_0$, the two wave numbers become nearly equal and reflection becomes very small.

### Case II: Particle energy less than the step height ($0<E<V_0$)

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 330" width="460" style="max-width:100%;height:auto" role="img" aria-label="Step with E &lt; V₀. Example κ = k₁: total reflection produces an interference pattern in region I, with exponentially decaying probability density in region II. No probability current flows into the semi-infinite forbidden region." fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13"><text x="118" y="18" fill="currentColor" stroke="none" text-anchor="middle">Region I</text><text x="335" y="18" fill="currentColor" stroke="none" text-anchor="middle">Region II</text><line x1="28" y1="139" x2="430" y2="139" /><polygon points="430.00,139.00 422.80,142.48 422.80,135.52" fill="currentColor" stroke="none"/><line x1="40" y1="145" x2="40" y2="30" /><polygon points="40.00,30.00 43.48,37.20 36.52,37.20" fill="currentColor" stroke="none"/><text x="12" y="29" fill="currentColor" stroke="none" >V,E</text><text x="433" y="143" fill="currentColor" stroke="none" >x</text><line x1="225" y1="139" x2="225" y2="35" stroke-opacity=".5" stroke-dasharray="3 4"/><text x="225" y="155" fill="currentColor" stroke="none" text-anchor="middle">0</text><path d="M 40 139 H 225 V 57 H 422" stroke-width="2.2"/><line x1="40" y1="98" x2="422" y2="98" stroke-dasharray="5 4"/><text x="425" y="61" fill="currentColor" stroke="none" font-size="11">V₀</text><text x="425" y="102" fill="currentColor" stroke="none" font-size="11">E</text><line x1="67" y1="38" x2="159" y2="38" /><polygon points="159.00,38.00 151.80,41.48 151.80,34.52" fill="currentColor" stroke="none"/><text x="112" y="32" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">Incident</text><line x1="167" y1="53" x2="75" y2="53" /><polygon points="75.00,53.00 82.20,49.52 82.20,56.48" fill="currentColor" stroke="none"/><text x="120" y="67" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">Reflected</text><text x="321" y="33" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">No transmitted current</text><text x="15" y="180" fill="currentColor" stroke="none" font-size="12">|ψ|² / |A|²</text><line x1="34" y1="300" x2="430" y2="300" /><polygon points="430.00,300.00 422.80,303.48 422.80,296.52" fill="currentColor" stroke="none"/><line x1="40" y1="305" x2="40" y2="187" /><polygon points="40.00,187.00 43.48,194.20 36.52,194.20" fill="currentColor" stroke="none"/><line x1="225" y1="300" x2="225" y2="192" stroke-dasharray="3 4" stroke-opacity=".5"/><text x="225" y="318" fill="currentColor" stroke="none" text-anchor="middle">0</text><text x="433" y="304" fill="currentColor" stroke="none" >x</text><line x1="36" y1="273" x2="44" y2="273" /><text x="31" y="277" fill="currentColor" stroke="none" text-anchor="end" font-size="10">1</text><line x1="36" y1="246" x2="44" y2="246" /><text x="31" y="250" fill="currentColor" stroke="none" text-anchor="end" font-size="10">2</text><line x1="36" y1="219" x2="44" y2="219" /><text x="31" y="223" fill="currentColor" stroke="none" text-anchor="end" font-size="10">3</text><line x1="36" y1="192" x2="44" y2="192" /><text x="31" y="196" fill="currentColor" stroke="none" text-anchor="end" font-size="10">4</text><polyline points="40.00,261.55 40.74,258.21 41.48,254.82 42.22,251.39 42.96,247.95 43.70,244.49 44.44,241.04 45.18,237.61 45.92,234.22 46.66,230.87 47.40,227.59 48.14,224.38 48.88,221.26 49.62,218.24 50.36,215.33 51.10,212.55 51.84,209.91 52.58,207.41 53.32,205.08 54.06,202.91 54.80,200.92 55.54,199.11 56.28,197.49 57.02,196.07 57.76,194.86 58.50,193.85 59.24,193.06 59.98,192.49 60.72,192.14 61.46,192.00 62.20,192.09 62.94,192.40 63.68,192.92 64.42,193.67 65.16,194.63 65.90,195.80 66.64,197.17 67.38,198.74 68.12,200.51 68.86,202.47 69.60,204.60 70.34,206.90 71.08,209.36 71.82,211.98 72.56,214.73 73.30,217.61 74.04,220.60 74.78,223.70 75.52,226.89 76.26,230.16 77.00,233.50 77.74,236.88 78.48,240.31 79.22,243.75 79.96,247.21 80.70,250.66 81.44,254.09 82.18,257.49 82.92,260.84 83.66,264.13 84.40,267.35 85.14,270.47 85.88,273.50 86.62,276.42 87.36,279.21 88.10,281.86 88.84,284.37 89.58,286.72 90.32,288.91 91.06,290.92 91.80,292.74 92.54,294.38 93.28,295.81 94.02,297.04 94.76,298.07 95.50,298.88 96.24,299.47 96.98,299.84 97.72,300.00 98.46,299.93 99.20,299.64 99.94,299.13 100.68,298.41 101.42,297.47 102.16,296.31 102.90,294.96 103.64,293.40 104.38,291.65 105.12,289.71 105.86,287.59 106.60,285.31 107.34,282.86 108.08,280.26 108.82,277.52 109.56,274.65 110.30,271.66 111.04,268.57 111.78,265.39 112.52,262.12 113.26,258.80 114.00,255.41 114.74,251.99 115.48,248.55 116.22,245.09 116.96,241.64 117.70,238.21 118.44,234.81 119.18,231.45 119.92,228.16 120.66,224.93 121.40,221.80 122.14,218.76 122.88,215.83 123.62,213.03 124.36,210.36 125.10,207.84 125.84,205.47 126.58,203.27 127.32,201.25 128.06,199.41 128.80,197.76 129.54,196.31 130.28,195.06 131.02,194.01 131.76,193.19 132.50,192.57 133.24,192.18 133.98,192.01 134.72,192.06 135.46,192.33 136.20,192.82 136.94,193.52 137.68,194.44 138.42,195.58 139.16,196.92 139.90,198.46 140.64,200.19 141.38,202.11 142.12,204.21 142.86,206.49 143.60,208.92 144.34,211.51 145.08,214.24 145.82,217.10 146.56,220.07 147.30,223.16 148.04,226.33 148.78,229.59 149.52,232.91 150.26,236.29 151.00,239.71 151.74,243.15 152.48,246.60 153.22,250.06 153.96,253.49 154.70,256.90 155.44,260.26 156.18,263.56 156.92,266.79 157.66,269.93 158.40,272.98 159.14,275.92 159.88,278.73 160.62,281.41 161.36,283.95 162.10,286.33 162.84,288.54 163.58,290.58 164.32,292.44 165.06,294.11 165.80,295.58 166.54,296.84 167.28,297.90 168.02,298.75 168.76,299.38 169.50,299.79 170.24,299.98 170.98,299.96 171.72,299.71 172.46,299.24 173.20,298.55 173.94,297.65 174.68,296.53 175.42,295.21 176.16,293.69 176.90,291.97 177.64,290.06 178.38,287.98 179.12,285.72 179.86,283.30 180.60,280.72 181.34,278.01 182.08,275.16 182.82,272.19 183.56,269.12 184.30,265.95 185.04,262.70 185.78,259.38 186.52,256.01 187.26,252.59 188.00,249.15 188.74,245.70 189.48,242.25 190.22,238.81 190.96,235.40 191.70,232.03 192.44,228.73 193.18,225.49 193.92,222.34 194.66,219.28 195.40,216.33 196.14,213.51 196.88,210.82 197.62,208.27 198.36,205.88 199.10,203.65 199.84,201.59 200.58,199.72 201.32,198.03 202.06,196.54 202.80,195.26 203.54,194.18 204.28,193.32 205.02,192.67 205.76,192.23 206.50,192.02 207.24,192.03 207.98,192.26 208.72,192.71 209.46,193.38 210.20,194.27 210.94,195.36 211.68,196.67 212.42,198.17 213.16,199.87 213.90,201.76 214.64,203.83 215.38,206.08 216.12,208.49 216.86,211.05 217.60,213.75 218.34,216.59 219.08,219.54 219.82,222.61 220.56,225.77 221.30,229.01 222.04,232.33 222.78,235.70 223.52,239.11 224.26,242.55 225.00,246.00" stroke-width="2"/><polyline points="225.00,246.00 225.99,250.15 226.97,253.98 227.96,257.52 228.94,260.79 229.93,263.80 230.91,266.59 231.90,269.15 232.88,271.53 233.87,273.72 234.85,275.74 235.84,277.60 236.82,279.32 237.81,280.91 238.79,282.38 239.78,283.74 240.76,284.99 241.75,286.14 242.73,287.21 243.72,288.19 244.70,289.10 245.69,289.94 246.67,290.71 247.66,291.42 248.64,292.08 249.62,292.69 250.61,293.25 251.59,293.77 252.58,294.25 253.56,294.69 254.55,295.10 255.53,295.48 256.52,295.83 257.50,296.15 258.49,296.44 259.48,296.72 260.46,296.97 261.44,297.20 262.43,297.42 263.42,297.62 264.40,297.80 265.38,297.97 266.37,298.12 267.36,298.27 268.34,298.40 269.32,298.52 270.31,298.64 271.30,298.74 272.28,298.84 273.26,298.93 274.25,299.01 275.24,299.09 276.22,299.16 277.20,299.22 278.19,299.28 279.18,299.34 280.16,299.39 281.14,299.44 282.13,299.48 283.12,299.52 284.10,299.56 285.08,299.59 286.07,299.62 287.06,299.65 288.04,299.68 289.02,299.70 290.01,299.73 291.00,299.75 291.98,299.77 292.97,299.78 293.95,299.80 294.94,299.82 295.92,299.83 296.90,299.84 297.89,299.85 298.88,299.87 299.86,299.88 300.85,299.89 301.83,299.89 302.81,299.90 303.80,299.91 304.78,299.92 305.77,299.92 306.75,299.93 307.74,299.93 308.73,299.94 309.71,299.94 310.69,299.95 311.68,299.95 312.67,299.96 313.65,299.96 314.63,299.96 315.62,299.97 316.61,299.97 317.59,299.97 318.57,299.97 319.56,299.98 320.55,299.98 321.53,299.98 322.51,299.98 323.50,299.98 324.49,299.98 325.47,299.98 326.45,299.99 327.44,299.99 328.43,299.99 329.41,299.99 330.39,299.99 331.38,299.99 332.37,299.99 333.35,299.99 334.33,299.99 335.32,299.99 336.31,299.99 337.29,299.99 338.27,299.99 339.26,299.99 340.25,300.00 341.23,300.00 342.22,300.00 343.20,300.00 344.19,300.00 345.17,300.00 346.15,300.00 347.14,300.00 348.12,300.00 349.11,300.00 350.10,300.00 351.08,300.00 352.06,300.00 353.05,300.00 354.03,300.00 355.02,300.00 356.00,300.00 356.99,300.00 357.98,300.00 358.96,300.00 359.94,300.00 360.93,300.00 361.91,300.00 362.90,300.00 363.88,300.00 364.87,300.00 365.86,300.00 366.84,300.00 367.82,300.00 368.81,300.00 369.79,300.00 370.78,300.00 371.76,300.00 372.75,300.00 373.74,300.00 374.72,300.00 375.71,300.00 376.69,300.00 377.68,300.00 378.66,300.00 379.64,300.00 380.63,300.00 381.62,300.00 382.60,300.00 383.59,300.00 384.57,300.00 385.56,300.00 386.54,300.00 387.52,300.00 388.51,300.00 389.50,300.00 390.48,300.00 391.47,300.00 392.45,300.00 393.44,300.00 394.42,300.00 395.40,300.00 396.39,300.00 397.38,300.00 398.36,300.00 399.35,300.00 400.33,300.00 401.31,300.00 402.30,300.00 403.28,300.00 404.27,300.00 405.25,300.00 406.24,300.00 407.23,300.00 408.21,300.00 409.19,300.00 410.18,300.00 411.16,300.00 412.15,300.00 413.13,300.00 414.12,300.00 415.11,300.00 416.09,300.00 417.07,300.00 418.06,300.00 419.04,300.00 420.03,300.00 421.01,300.00 422.00,300.00" stroke-width="2"/></svg>
<figcaption>Fig. 8. Step with E &lt; V₀. Example κ = k₁: total reflection produces an interference pattern in region I, with exponentially decaying probability density in region II. No probability current flows into the semi-infinite forbidden region.</figcaption>
</figure>

Region I is classically allowed, but region II is classically forbidden because $E<V_0$ there.

In region I, the solution remains

$$
\psi_I=Ae^{ik_1x}+Be^{-ik_1x},\qquad k_1=\frac{\sqrt{2mE}}{\hbar}.
$$

In region II, the Schrödinger equation becomes

$$
\frac{d^2\psi_{II}}{dx^2}-\kappa^2\psi_{II}=0,
$$

where

$$
\boxed{\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}.}\tag{54}
$$

The general solution is

$$
\psi_{II}=Ce^{-\kappa x}+De^{\kappa x}.
$$

The second term grows without limit as $x\to\infty$. To obtain a bounded solution in region II, we set $D=0$. Hence,

$$
\boxed{\psi_{II}=Ce^{-\kappa x}.}\tag{55}
$$

Applying continuity of the wavefunction at $x=0$,

$$
A+B=C.
$$

Applying continuity of its first derivative,

$$
ik_1(A-B)=-\kappa C.
$$

Substitute $C=A+B$:

$$
ik_1A-ik_1B=-\kappa A-\kappa B.
$$

Rearranging,

$$
(ik_1+\kappa)A=(ik_1-\kappa)B.
$$

Therefore,

$$
\boxed{\frac BA=\frac{ik_1+\kappa}{ik_1-\kappa},\qquad\frac CA=\frac{2ik_1}{ik_1-\kappa}.}\tag{56}
$$

The numerator and denominator of the reflected amplitude ratio have the same squared magnitude, $k_1^2+\kappa^2$. Consequently,

$$
\boxed{R=\left|\frac BA\right|^2=1.}\tag{57}
$$

For the exponentially decreasing wave in region II, $\psi_{II}'=-\kappa\psi_{II}$. Substituting in the current expression,

$$
\begin{aligned}
j_{\mathrm{trans}}&=\frac{\hbar}{2mi}[-\kappa|\psi_{II}|^2+\kappa|\psi_{II}|^2]\\
&=0.
\end{aligned}
$$

Therefore,

$$
\boxed{T=0.}\tag{58}
$$

The particle is completely reflected from the infinitely extended potential step. Nevertheless, the probability density on the forbidden side is not identically zero:

$$
\boxed{|\psi_{II}|^2=|C|^2e^{-2\kappa x}.}\tag{59}
$$

The wavefunction penetrates a short distance into the region $x>0$. The distance at which its amplitude falls to $1/e$ of its value at the boundary is

$$
\boxed{\delta=\frac1\kappa=\frac{\hbar}{\sqrt{2m(V_0-E)}}.}\tag{60}
$$

The probability density falls to $1/e$ of its boundary value at the distance $1/(2\kappa)$. These two decay lengths should not be confused. Penetration of the wavefunction into the forbidden region does not imply a transmitted current through the semi-infinite step.

### Comparison with classical mechanics

| Energy of particle | Classical prediction | Quantum prediction |
|---|---|---|
| $E>V_0$ | Complete transmission. | Partial reflection and transmission. |
| $0<E<V_0$ | Complete reflection; no penetration. | Complete reflection, with an exponentially decreasing wavefunction in the forbidden region. |

### Worked problem 1: Reflection and transmission above a step

An electron of energy $4\ \text{eV}$ is incident on a potential step of height $3\ \text{eV}$. Calculate the reflection and transmission coefficients.

Here $E>V_0$. The kinetic energies in regions I and II are $4\ \text{eV}$ and $1\ \text{eV}$, respectively.

The ratio of the wave numbers is

$$
\begin{aligned}
\frac{k_2}{k_1}&=\sqrt{\frac{E-V_0}{E}}\\
&=\sqrt{\frac{4-3}{4}}=\frac12.
\end{aligned}
$$

There is no need to convert the energies into joules because only their ratio is used.

$$
\begin{aligned}
R&=\left(\frac{1-k_2/k_1}{1+k_2/k_1}\right)^2\\
&=\left(\frac{1-1/2}{1+1/2}\right)^2\\
&=\frac19.
\end{aligned}
$$

The transmission coefficient is

$$
T=1-R=1-\frac19=\frac89.
$$

Thus,

$$
\boxed{R=0.111,\qquad T=0.889.}
$$

Approximately $11.1\%$ of identically prepared incident particles are reflected, while $88.9\%$ are transmitted in the ideal scattering experiment.

### Worked problem 2: Penetration into the forbidden region

An electron of energy $2\ \text{eV}$ is incident on a step of height $5\ \text{eV}$. Determine the reflection coefficient, transmission coefficient and amplitude decay length in region II.

Since $E<V_0$, we have complete reflection:

$$
\boxed{R=1,\qquad T=0.}
$$

The difference in potential and particle energy is

$$
V_0-E=3\ \text{eV}=4.806\times10^{-19}\ \text J.
$$

Using $m=9.11\times10^{-31}\ \text{kg}$ and $\hbar=1.055\times10^{-34}\ \text{J s}$,

$$
\begin{aligned}
\kappa&=\frac{\sqrt{2m(V_0-E)}}{\hbar}\\
&=\frac{\sqrt{2(9.11\times10^{-31})(4.806\times10^{-19})}}{1.055\times10^{-34}}\\
&\simeq8.87\times10^9\ \text{m}^{-1}.
\end{aligned}
$$

Therefore,

$$
\begin{aligned}
\delta&=\frac1\kappa\\
&=1.13\times10^{-10}\ \text m.
\end{aligned}
$$

Hence $\boxed{\delta\simeq0.113\ \text{nm}}$. The amplitude of the wavefunction decreases rapidly within the forbidden region even though it is nonzero immediately beyond the step.

## Questions

### Short Answer Questions (3 Marks)

1. Write the one-dimensional time-independent Schrödinger equation. Explain the symbols.
2. What is meant by separation of variables in the Schrödinger equation?
3. Define an energy eigenfunction and its eigenvalue.
4. Define a stationary state. Why is its probability density independent of time?
5. Write the time-dependent wavefunction of a particle having definite energy $E$.
6. Write the conditions on an acceptable bound-state wavefunction.
7. State the boundary conditions at a finite discontinuity of potential energy.
8. Write the expression for the time evolution of a superposition of energy eigenfunctions.
9. Why is a superposition of different energy eigenfunctions generally not stationary?
10. Write the expression for the expansion coefficient $c_n$ in an orthonormal energy basis.
11. Define an infinite square well and state its boundary conditions.
12. Write the normalised eigenfunctions and energy eigenvalues of an infinite square well.
13. Explain why the quantum number $n=0$ is not allowed in the infinite square well.
14. What is a node? How many interior nodes does the $n$th state of an infinite square well have?
15. Explain why the energy levels of the infinite square well are not equally spaced.
16. What is the effect of doubling the width of an infinite square well on its energy levels?
17. Sketch the ground-state wavefunction and probability density of a particle in a box.
18. Why is the ground-state energy of a particle confined in a box nonzero?
19. What is the mean position of a particle in the ground state of a box extending from $0$ to $a$?
20. Write the potential energy and Hamiltonian of a one-dimensional harmonic oscillator.
21. Define the raising and lowering operators of the harmonic oscillator.
22. Write the commutation relation between the raising and lowering operators.
23. Express the harmonic oscillator Hamiltonian in terms of ladder operators.
24. Explain why $\hat a_-$ is called the lowering operator.
25. What is zero-point energy? Give its value for a harmonic oscillator.
26. Write the allowed energy eigenvalues of a quantum harmonic oscillator.
27. Write the condition satisfied by the ground-state wavefunction under the lowering operator.
28. Write the normalised ground-state wavefunction of the harmonic oscillator.
29. State the action of the raising and lowering operators on a normalised oscillator state $\psi_n$.
30. Compare the energy-level spacing of a harmonic oscillator with that of an infinite square well.
31. Write the spatial solutions of the free-particle Schrödinger equation for positive energy.
32. Obtain the momentum eigenvalue of the plane wave $Ae^{ikx}$.
33. Explain why the energy spectrum of a free particle is continuous.
34. Why cannot a plane wave of nonzero constant amplitude be normalised over the whole real line?
35. What is a wave packet?
36. Distinguish between phase velocity and group velocity.
37. Write the expressions for phase and group velocities of free-particle matter waves.
38. Define a potential step and sketch its potential energy variation.
39. Define probability current density in one dimension.
40. Write the expressions for the reflection and transmission coefficients in terms of probability currents.
41. Write the spatial wavefunctions on the two sides of a potential step for $E>V_0$.
42. Explain why $T$ is not simply the squared ratio of transmitted and incident wave amplitudes for $E>V_0$.
43. Write the expression for the reflection coefficient of a particle incident on a step with $E>V_0$.
44. Explain the behaviour of the wavefunction in region II when $0<E<V_0$.
45. Define the amplitude decay length of the wavefunction in a classically forbidden region.
46. Explain why the exponentially decreasing wavefunction beyond a step with $E<V_0$ carries no probability current.
47. Calculate the ratio $E_3/E_1$ for a particle in an infinite square well.
48. An oscillator has ground-state energy $0.1\ \text{eV}$. Find its first excited-state energy and the level spacing.
49. Find $\hat a_+\psi_4$ and $\hat a_-\psi_4$ for a normalised harmonic oscillator state.
50. Express a free particle's kinetic energy in terms of its wavelength $\lambda$ and mass $m$.
51. For a potential step, if $k_2=k_1/3$, calculate $R$ and $T$.
52. A particle of energy $1\ \text{eV}$ is incident on a step of height $2\ \text{eV}$. State the values of $R$ and $T$.

### Short Essay Questions (8 Marks)

1. Starting with the time-dependent Schrödinger equation, separate the spatial and time-dependent factors and obtain the time-independent equation and the full separated solution.
2. Explain stationary states. Show that the probability density of a stationary state is time independent, and discuss the time evolution of a superposition of two distinct energy eigenstates.
3. Derive the allowed energies and normalised eigenfunctions of a particle in a one-dimensional infinite square well.
4. Explain the energy quantisation and nodal properties of a particle in a box. Sketch its first three energy eigenfunctions and corresponding probability densities.
5. Explain the algebraic method of solving the harmonic oscillator. Define the ladder operators, factorise the Hamiltonian and obtain their commutation relation.
6. Show that the raising and lowering operators change the energy of an oscillator eigenstate by $+\hbar\omega$ and $-\hbar\omega$, respectively. Obtain the allowed energy eigenvalues using the ground-state condition.
7. Derive the ground-state wavefunction of a quantum harmonic oscillator using the lowering operator. Obtain its first excited-state wavefunction using the raising operator.
8. Compare the quantum infinite square well and harmonic oscillator with respect to their potentials, energy eigenvalues, level spacing and wavefunctions.
9. Solve the time-independent Schrödinger equation for a free particle of positive energy. Discuss its momentum, energy spectrum and the normalisation problem.
10. Explain the concept of a free-particle wave packet. Obtain the phase and group velocities and explain their physical significance.
11. Define probability current density. Obtain its expression for a plane wave and explain the definitions of reflection and transmission coefficients.
12. A particle of energy $E>V_0$ is incident on a step potential of height $V_0$. By applying the boundary conditions, obtain expressions for the reflection and transmission coefficients and show that their sum is unity.
13. Solve the step-potential problem for $0<E<V_0$. Show that reflection is complete, and explain the penetration of the wavefunction into the classically forbidden region.
14. **Problem:** A normalised initial state is $\Psi(x,0)=\sqrt{3/5}\,\psi_1(x)+i\sqrt{2/5}\,\psi_2(x)$, where the energy eigenfunctions are orthonormal with energies $3\ \text{eV}$ and $8\ \text{eV}$. Find the wavefunction at time $t$, the possible measured energies, their probabilities and the mean energy.
15. **Problem:** An electron is confined in an infinite square well of width $0.50\ \text{nm}$. Calculate its first three energy levels in electronvolts and the energy required for the transition from the ground state to the second excited state.
16. **Problem:** A particle is in the $n=2$ state of an infinite square well of width $a$. Write its normalised wavefunction and obtain the probability of finding it in $0<x<a/4$. Identify the interior node.
17. **Problem:** The initial state of a particle in a box is $\Psi(x,0)=C[\psi_1(x)+2\psi_2(x)]$, where the two eigenfunctions are orthonormal. Find the real positive normalisation constant $C$, the time-dependent state and the mean energy in terms of $E_1$.
18. **Problem:** A harmonic oscillator has angular frequency $4\times10^{13}\ \text{rad s}^{-1}$. Calculate its first three energy levels and the energy difference between adjacent levels in joules and electronvolts.
19. **Problem:** Using the ladder relations, find $\hat a_+\hat a_-\psi_2$, $\hat a_-\hat a_+\psi_2$ and $\hat a_+^2\psi_2$. Verify the commutation relation acting on $\psi_2$.
20. **Problem:** A free electron has a de Broglie wavelength of $0.10\ \text{nm}$. Calculate its momentum, kinetic energy, phase velocity and group velocity.
21. **Problem:** A free particle of mass $m$ is described by a wave $\Psi=Ae^{i(kx-\omega t)}$. Using the Schrödinger equation, determine $\omega(k)$. Obtain the momentum and probability current of the wave.
22. **Problem:** An electron of energy $9\ \text{eV}$ is incident on a step of height $5\ \text{eV}$. Calculate $k_2/k_1$, the reflected and transmitted amplitude ratios, and the reflection and transmission coefficients.
23. **Problem:** An electron of energy $3\ \text{eV}$ is incident on a step of height $7\ \text{eV}$. Calculate its reflection and transmission coefficients, the amplitude decay length and the distance at which the probability density becomes $1/e$ of its boundary value.
24. **Problem:** For an incident particle of energy $E>V_0$, the transmission coefficient is $T=3/4$. Using $R+T=1$ and the step-potential formula for $R$, calculate the ratio $k_2/k_1$ and hence $V_0/E$.
