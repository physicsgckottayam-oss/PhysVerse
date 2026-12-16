---
course: Thermal and Statistical Physics
module: 3
title: Basic Concepts of Statistical Mechanics
---

# Module 3: Basic Concepts of Statistical Mechanics

In the first two modules, systems were studied mainly through their entropy, which required counting all the microstates of an isolated system. In practice most systems are not isolated. They are in contact with surroundings at a fixed temperature, such as a gas in a room or an atom in a star. For such systems it is much easier to ask a different question: what is the probability that the system is in a particular microstate? The answer is given by the Boltzmann distribution, which is the most important result of statistical mechanics.

This module derives the Boltzmann distribution and the partition function, and uses them to find average values. It then obtains the Maxwell distribution of molecular speeds in a gas. Next it extends the method to systems that exchange particles as well as energy, leading to the Gibbs factor and to the quantum distribution functions for bosons and fermions. Finally, it applies the Fermi–Dirac distribution to electrons in a metal at absolute zero and introduces the Fermi energy.

## Boltzmann distribution

### Boltzmann factor

**Arrangement:** Consider a small system, such as a single atom, in thermal contact with a very large reservoir at temperature $T$ (Fig. 1). The system and the reservoir together form an isolated system with fixed total energy $U_0$. The system can be in any of its microstates $s_1$, $s_2$, … with energies $E(s_1)$, $E(s_2)$, …. We want the probability $P(s)$ that the system is in a particular microstate $s$.

<figure>
<svg viewBox="0 0 400 210" width="400" style="max-width:100%;height:auto" role="img" aria-label="A small system in a microstate s with energy E(s), inside a large reservoir at temperature T; energy is exchanged between them" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<rect x="20" y="20" width="360" height="170" stroke-width="3"/>
<rect x="230" y="70" width="110" height="70" stroke-width="2"/>
<text x="285" y="100" fill="currentColor" stroke="none" text-anchor="middle">System</text>
<text x="285" y="120" fill="currentColor" stroke="none" text-anchor="middle">state s, E(s)</text>
<text x="40" y="95" fill="currentColor" stroke="none">Reservoir</text>
<text x="40" y="115" fill="currentColor" stroke="none">temperature T</text>
<text x="40" y="135" fill="currentColor" stroke="none">energy U₀ − E(s)</text>
<line x1="170" y1="105" x2="218" y2="105"/>
<polygon points="226,105 216,100 216,110" fill="currentColor" stroke="none"/>
<polygon points="162,105 172,100 172,110" fill="currentColor" stroke="none"/>
<text x="194" y="95" fill="currentColor" stroke="none" text-anchor="middle">energy</text>
</svg>
<figcaption>Fig. 1. A small system in thermal contact with a large reservoir at temperature T. The total energy of the two together is fixed.</figcaption>
</figure>

**Step 1: Count the microstates of the reservoir.** Once we specify that the system is in microstate $s$, the system has only one microstate. The reservoir then has energy $U_0 - E(s)$, and it can be in any of its microstates with that energy. By the principle of equal a priori probability (Module 1), every microstate of the combined isolated system is equally likely. So the probability of $s$ is proportional to the number of microstates available to the reservoir:

$$
P(s) \propto \Omega_R(s)
$$

For two microstates $s_1$ and $s_2$ of the system,

$$
\frac{P(s_2)}{P(s_1)} = \frac{\Omega_R(s_2)}{\Omega_R(s_1)}
$$

**Step 2: Use entropy.** Since $S_R = k\ln\Omega_R$, we have $\Omega_R = e^{S_R/k}$. Hence

$$
\frac{P(s_2)}{P(s_1)} = \frac{e^{S_R(s_2)/k}}{e^{S_R(s_1)/k}} = e^{[S_R(s_2) - S_R(s_1)]/k}
$$

**Step 3: Use the thermodynamic identity for the reservoir.** The change in the reservoir's entropy is found from $dS_R = dU_R/T$ (Module 2), since the volume and number of particles of the reservoir do not change. The reservoir is very large, so its temperature stays constant. When the system goes from $s_1$ to $s_2$, the reservoir's energy changes by $-[E(s_2) - E(s_1)]$. So

$$
S_R(s_2) - S_R(s_1) = -\frac{E(s_2) - E(s_1)}{T}
$$

**Step 4: Substitute.**

$$
\frac{P(s_2)}{P(s_1)} = e^{-[E(s_2) - E(s_1)]/kT} = \frac{e^{-E(s_2)/kT}}{e^{-E(s_1)/kT}} \tag{1}
$$

The ratio of probabilities is a ratio of exponential factors, one for each state.

**Boltzmann factor:** The quantity

$$
e^{-E(s)/kT}
$$

is called the **Boltzmann factor** of the state $s$. The probability of a microstate is proportional to its Boltzmann factor:

$$
P(s) \propto e^{-E(s)/kT} \tag{2}
$$

**Meaning:** States of high energy are less probable than states of low energy. How much less depends on the temperature. If the energy difference is much larger than $kT$, the higher state is hardly ever occupied. If it is much smaller than $kT$, the two states are almost equally probable. At room temperature $kT \approx 0.026$ eV, which is the natural energy scale for comparing energy levels.

Note that equation (2) gives the probability of one particular *microstate*. If several microstates have the same energy, the probability of having that energy is the Boltzmann factor multiplied by the number of such states, called the **degeneracy** of the energy level.

### Partition function

The probabilities of all microstates must add up to 1. To make equation (2) an equality, we write $P(s) = e^{-E(s)/kT}/Z$, where $Z$ is a constant. Summing over all states,

$$
\sum_s P(s) = \frac{1}{Z}\sum_s e^{-E(s)/kT} = 1
$$

**Partition function:** The constant

$$
Z = \sum_s e^{-E(s)/kT} \tag{3}
$$

is called the **partition function** of the system. It is the sum of the Boltzmann factors of all the microstates. The probability of a microstate is then

$$
P(s) = \frac{1}{Z}\,e^{-E(s)/kT} \tag{4}
$$

Equation (4) is called the **Boltzmann distribution** (or canonical distribution).

**Meaning of Z:** The partition function depends on the temperature. At very low temperature, only the lowest state, taken to have zero energy, has an appreciable Boltzmann factor, and $Z \approx 1$. As the temperature rises, more states have Boltzmann factors close to 1, and $Z$ increases. So the partition function is roughly the number of states that the system can effectively reach at temperature $T$. Despite its simple appearance, $Z$ contains all the thermal information about the system, as the next section shows.

**Example 1.** An atom has two energy levels: a ground state of energy 0 and an excited state of energy $\epsilon = 0.1$ eV, each non-degenerate. Find the probability that the atom is in the excited state at 300 K.

At 300 K, $kT = 0.0259$ eV, so $\epsilon/kT = 0.1/0.0259 = 3.87$. The partition function is

$$
Z = e^{0} + e^{-\epsilon/kT} = 1 + e^{-3.87} = 1 + 0.0209 = 1.0209
$$

The probability of the excited state is

$$
P = \frac{e^{-\epsilon/kT}}{Z} = \frac{0.0209}{1.0209} = 0.020
$$

So about 2% of such atoms are excited at room temperature.

**Example 2.** In a hydrogen atom, the ground state has energy $-13.6$ eV and the first excited level has energy $-3.4$ eV with 4 states. Find the ratio of the number of atoms in the first excited level to the number in the ground state at the surface of the sun, $T = 5800$ K. (Ignore the factor of 2 from electron spin, which is the same for both levels.)

Here $kT = (8.617 \times 10^{-5}\ \text{eV K}^{-1})(5800\ \text{K}) = 0.500$ eV. For one state of each level, equation (1) gives

$$
\frac{P(s_2)}{P(s_1)} = e^{-(E_2 - E_1)/kT} = e^{-10.2/0.500} = e^{-20.4} = 1.37 \times 10^{-9}
$$

The excited level has 4 states, so the ratio of populations is

$$
4 \times 1.37 \times 10^{-9} = 5.5 \times 10^{-9}
$$

Only about 5 hydrogen atoms in a billion are in the first excited level, yet these are enough to produce the hydrogen absorption lines in the solar spectrum.

### Average values

If the probabilities of all the microstates are known, the average value of any quantity can be found.

**Average value:** The average value of a quantity $X$ is the sum of its value in each state multiplied by the probability of that state:

$$
\overline{X} = \sum_s X(s)\,P(s) = \frac{1}{Z}\sum_s X(s)\,e^{-E(s)/kT} \tag{5}
$$

**Average energy:** In particular, the average energy is

$$
\overline{E} = \frac{1}{Z}\sum_s E(s)\,e^{-E(s)/kT}
$$

**To show:** The average energy can be obtained from the partition function by differentiation.

It is convenient to write $\beta = 1/kT$. Then $Z = \sum_s e^{-\beta E(s)}$. Differentiating with respect to $\beta$, each term gives $-E(s)e^{-\beta E(s)}$:

$$
\frac{\partial Z}{\partial \beta} = -\sum_s E(s)\,e^{-\beta E(s)}
$$

Comparing with the expression for $\overline{E}$,

$$
\overline{E} = -\frac{1}{Z}\,\frac{\partial Z}{\partial \beta}
$$

Using $\frac{d}{d\beta}\ln Z = \frac{1}{Z}\frac{\partial Z}{\partial \beta}$,

$$
\overline{E} = -\frac{\partial \ln Z}{\partial \beta} \tag{6}
$$

So once $Z$ is known as a function of temperature, the average energy follows by differentiation. If a system contains $N$ identical, independent particles, each with average energy $\overline{E}$, the total energy is $U = N\overline{E}$, and the heat capacity follows from $C = \partial U/\partial T$.

**Application: the two-state paramagnet.** Consider again the ideal two-state paramagnet of Module 1. Each dipole has two states: up, with energy $-\mu B$, and down, with energy $+\mu B$. (Here $\mu$ is the magnetic moment of a dipole, not the chemical potential.) For a single dipole the partition function is

$$
Z = e^{\beta\mu B} + e^{-\beta\mu B} = 2\cosh(\beta\mu B)
$$

where $\cosh x = (e^{x} + e^{-x})/2$. The probabilities of the two states are

$$
P_{\uparrow} = \frac{e^{\beta\mu B}}{2\cosh(\beta\mu B)}, \qquad
P_{\downarrow} = \frac{e^{-\beta\mu B}}{2\cosh(\beta\mu B)}
$$

Using equation (6) and $\frac{d}{dx}\cosh x = \sinh x$,

$$
\overline{E} = -\frac{\partial}{\partial \beta}\ln\left[2\cosh(\beta\mu B)\right] = -\frac{\mu B\sinh(\beta\mu B)}{\cosh(\beta\mu B)} = -\mu B\tanh(\beta\mu B)
$$

The magnetic moment of a dipole along the field is $\overline{\mu_z} = -\overline{E}/B = \mu\tanh(\beta\mu B)$. For $N$ dipoles, the total magnetization is

$$
M = N\mu\tanh\left(\frac{\mu B}{kT}\right) \tag{7}
$$

At low temperature, where $\mu B \gg kT$, we have $\tanh \to 1$ and $M \to N\mu$: all the dipoles line up with the field. At high temperature, where $\mu B \ll kT$, $\tanh x \approx x$, so $M \approx N\mu^{2}B/kT$. The magnetization is then inversely proportional to temperature, which is **Curie's law**. These results agree with experiments on paramagnetic salts.

## Maxwell speed distribution

The molecules of a gas move with a wide range of speeds. The Boltzmann distribution allows us to find what fraction of the molecules have speeds in any given range. This was first worked out by Maxwell in 1859.

### Speed distribution function

**Speed distribution function:** The speed distribution function $D(v)$ is defined so that $D(v)\,dv$ is the probability that a molecule has a speed between $v$ and $v + dv$.

Since $D(v)$ is a probability per unit speed, its unit is s m⁻¹. The probability of a speed between $v_1$ and $v_2$ is the area under the graph of $D(v)$ between these speeds:

$$
P(v_1 \text{ to } v_2) = \int_{v_1}^{v_2} D(v)\,dv
$$

and the total area under the graph is 1.

### Derivation of the Maxwell distribution

**To obtain:** An expression for $D(v)$ for an ideal gas of molecules of mass $m$ at temperature $T$.

**Step 1: Boltzmann factor.** Treat one molecule as the system and the rest of the gas as the reservoir. A molecule with velocity $\vec{v}$ has kinetic energy $\frac{1}{2}mv^{2}$, where $v$ is its speed. Its position does not affect its energy. By equation (2), the probability of a particular velocity vector is proportional to the Boltzmann factor

$$
e^{-mv^{2}/2kT}
$$

**Step 2: Count the velocity vectors with a given speed.** Many velocity vectors have the same speed $v$: they point in different directions. Imagine a three-dimensional "velocity space" with axes $v_x$, $v_y$ and $v_z$ (Fig. 2). Each velocity vector is a point in this space. All vectors with speeds between $v$ and $v + dv$ lie in a thin spherical shell of radius $v$ and thickness $dv$. The number of such vectors is proportional to the volume of the shell:

$$
4\pi v^{2}\,dv
$$

<figure>
<svg viewBox="0 0 300 250" width="300" style="max-width:100%;height:auto" role="img" aria-label="Velocity space with axes v_x, v_y and v_z, showing a spherical shell of radius v and thickness dv" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="140" y1="140" x2="280" y2="140"/>
<polygon points="288,140 278,135 278,145" fill="currentColor" stroke="none"/>
<line x1="140" y1="140" x2="140" y2="15"/>
<polygon points="140,7 135,17 145,17" fill="currentColor" stroke="none"/>
<line x1="140" y1="140" x2="60" y2="220"/>
<polygon points="54,226 58,215 65,222" fill="currentColor" stroke="none"/>
<text x="266" y="158" fill="currentColor" stroke="none">v<tspan font-size="10" dy="4">y</tspan><tspan dy="-4">​</tspan></text>
<text x="148" y="20" fill="currentColor" stroke="none">v<tspan font-size="10" dy="4">z</tspan><tspan dy="-4">​</tspan></text>
<text x="40" y="222" fill="currentColor" stroke="none">v<tspan font-size="10" dy="4">x</tspan><tspan dy="-4">​</tspan></text>
<circle cx="140" cy="140" r="70"/>
<circle cx="140" cy="140" r="80" stroke-dasharray="5 4"/>
<ellipse cx="140" cy="140" rx="70" ry="20" stroke-dasharray="3 3"/>
<line x1="140" y1="140" x2="190" y2="91"/>
<polygon points="196,85 186,89 192,95" fill="currentColor" stroke="none"/>
<text x="158" y="104" fill="currentColor" stroke="none">v</text>
<line x1="210" y1="140" x2="220" y2="140" stroke-width="3"/>
<text x="214" y="128" fill="currentColor" stroke="none">dv</text>
</svg>
<figcaption>Fig. 2. Velocity space. All velocity vectors with speeds between v and v + dv end in a spherical shell of radius v and thickness dv, whose volume is 4πv² dv.</figcaption>
</figure>

**Step 3: Combine.** The probability of a speed in this range is proportional to the Boltzmann factor times the number of vectors:

$$
D(v)\,dv = C\,4\pi v^{2}\,e^{-mv^{2}/2kT}\,dv
$$

where $C$ is a constant.

**Step 4: Normalize.** The constant $C$ is fixed by requiring the total probability to be 1:

$$
\int_0^{\infty} C\,4\pi v^{2}\,e^{-mv^{2}/2kT}\,dv = 1
$$

Using the standard integral $\int_0^{\infty} x^{2}e^{-ax^{2}}\,dx = \frac{1}{4}\sqrt{\pi/a^{3}}$ with $a = m/2kT$, this gives

$$
C = \left(\frac{m}{2\pi kT}\right)^{3/2}
$$

**Result: the Maxwell speed distribution:**

$$
D(v) = \left(\frac{m}{2\pi kT}\right)^{3/2} 4\pi v^{2}\,e^{-mv^{2}/2kT} \tag{8}
$$

**Shape of the distribution:** At small speeds, $D(v)$ rises as $v^{2}$, because there are few velocity vectors with small speed. At large speeds, the Boltzmann factor makes it fall rapidly to zero. In between there is a peak (Fig. 3). As the temperature increases, the peak moves to higher speeds and the curve becomes lower and broader, since the area under it always remains 1. For a heavier gas at the same temperature, the peak lies at lower speed.

<figure>
<svg viewBox="0 0 520 300" width="520" style="max-width:100%;height:auto" role="img" aria-label="Maxwell speed distribution D(v) against v, rising from zero to a peak and falling with a long tail; the most probable, average and rms speeds are marked in increasing order" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="220" x2="500" y2="220"/>
<polygon points="508,220 498,215 498,225" fill="currentColor" stroke="none"/>
<line x1="50" y1="220" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="496" y="240" fill="currentColor" stroke="none">v</text>
<text x="20" y="20" fill="currentColor" stroke="none">D(v)</text>
<polyline points="50.0,220.0 55.5,219.5 61.0,218.1 66.6,215.6 72.1,212.3 77.6,208.1 83.2,203.1 88.7,197.3 94.2,190.8 99.7,183.7 105.2,176.1 110.8,168.0 116.3,159.6 121.8,151.0 127.3,142.2 132.9,133.4 138.4,124.7 143.9,116.0 149.5,107.7 155.0,99.7 160.5,92.0 166.0,84.9 171.6,78.3 177.1,72.3 182.6,67.0 188.1,62.4 193.7,58.4 199.2,55.2 204.7,52.8 210.2,51.1 215.8,50.2 221.3,50.0 226.8,50.5 232.3,51.7 237.8,53.6 243.4,56.1 248.9,59.1 254.4,62.6 259.9,66.7 265.5,71.1 271.0,75.9 276.5,81.0 282.1,86.4 287.6,92.0 293.1,97.7 298.6,103.6 304.1,109.5 309.7,115.4 315.2,121.4 320.7,127.2 326.2,133.0 331.8,138.6 337.3,144.1 342.8,149.4 348.4,154.6 353.9,159.5 359.4,164.2 364.9,168.7 370.5,173.0 376.0,177.0 381.5,180.8 387.0,184.3 392.6,187.6 398.1,190.7 403.6,193.6 409.1,196.2 414.6,198.6 420.2,200.9 425.7,202.9 431.2,204.8 436.8,206.5 442.3,208.0 447.8,209.4 453.3,210.7 458.9,211.8 464.4,212.8 469.9,213.7 475.4,214.5 481.0,215.2 486.5,215.8 492.0,216.4" stroke-width="2"/>
<line x1="220" y1="50" x2="220" y2="234" stroke-dasharray="4 3" stroke-width="1"/>
<text x="184" y="248" fill="currentColor" stroke="none">v<tspan font-size="10" dy="4">max</tspan><tspan dy="-4">​</tspan></text>
<line x1="242" y1="55" x2="242" y2="252" stroke-dasharray="4 3" stroke-width="1"/>
<text x="238" y="266" fill="currentColor" stroke="none">v</text>
<line x1="238" y1="255" x2="245" y2="255" stroke-width="1.2"/>
<line x1="258" y1="65" x2="258" y2="270" stroke-dasharray="4 3" stroke-width="1"/>
<text x="254" y="284" fill="currentColor" stroke="none">v<tspan font-size="10" dy="4">rms</tspan><tspan dy="-4">​</tspan></text>
</svg>
<figcaption>Fig. 3. The Maxwell speed distribution. The most probable speed, the average speed and the rms speed are marked; they are in the ratio 1 : 1.13 : 1.22.</figcaption>
</figure>

### Characteristic speeds

**Most probable speed:** The most probable speed $v_{\text{max}}$ is the speed at which $D(v)$ is a maximum. It is found by setting $dD/dv = 0$. Ignoring the constant factors,

$$
\frac{d}{dv}\left(v^{2}e^{-mv^{2}/2kT}\right) = 2v\,e^{-mv^{2}/2kT} - v^{2}\,\frac{mv}{kT}\,e^{-mv^{2}/2kT} = 0
$$

Dividing by $v\,e^{-mv^{2}/2kT}$,

$$
2 - \frac{mv^{2}}{kT} = 0
\quad\Rightarrow\quad
v_{\text{max}} = \sqrt{\frac{2kT}{m}} \tag{9}
$$

**Average speed:** The average speed is found from equation (5), with $\overline{v} = \int_0^{\infty} v\,D(v)\,dv$. Using the standard integral $\int_0^{\infty} x^{3}e^{-ax^{2}}\,dx = 1/(2a^{2})$, the result is

$$
\overline{v} = \sqrt{\frac{8kT}{\pi m}} \tag{10}
$$

**Root-mean-square speed:** Similarly, $\overline{v^{2}} = \int_0^{\infty} v^{2}D(v)\,dv = 3kT/m$, so

$$
v_{\text{rms}} = \sqrt{\frac{3kT}{m}} \tag{11}
$$

This agrees with the result obtained from the kinetic model in Module 1, $\frac{1}{2}m\overline{v^{2}} = \frac{3}{2}kT$, which confirms the Maxwell distribution.

The three speeds are in the ratio

$$
v_{\text{max}} : \overline{v} : v_{\text{rms}} = \sqrt{2} : \sqrt{8/\pi} : \sqrt{3} = 1 : 1.13 : 1.22
$$

All three are proportional to $\sqrt{T/m}$.

**Example 3.** Find the most probable speed, the average speed and the rms speed of nitrogen molecules at 300 K. Mass of a nitrogen molecule $= 4.65 \times 10^{-26}$ kg.

Here $kT/m = (1.381 \times 10^{-23})(300)/(4.65 \times 10^{-26}) = 8.91 \times 10^{4}$ m² s⁻².

$$
v_{\text{max}} = \sqrt{2 \times 8.91 \times 10^{4}} = 422\ \text{m s}^{-1}
$$

$$
\overline{v} = \sqrt{\frac{8}{\pi} \times 8.91 \times 10^{4}} = 476\ \text{m s}^{-1}
$$

$$
v_{\text{rms}} = \sqrt{3 \times 8.91 \times 10^{4}} = 517\ \text{m s}^{-1}
$$

## Quantum statistics

### Gibbs factor

The Boltzmann factor applies when the system exchanges only energy with the reservoir. Many important systems can also exchange particles. Examples are a single quantum state in a gas, which may be occupied by 0, 1, 2, … particles, or an oxygen-binding site in a haemoglobin molecule, which may be empty or occupied. For such systems the Boltzmann factor must be generalized.

**Arrangement:** As before, a small system is in contact with a large reservoir, but now the two can exchange both energy and particles. The reservoir has temperature $T$ and chemical potential $\mu$. Each microstate $s$ of the system has an energy $E(s)$ and a number of particles $N(s)$.

**Derivation:** Steps 1 and 2 are exactly as for the Boltzmann factor:

$$
\frac{P(s_2)}{P(s_1)} = e^{[S_R(s_2) - S_R(s_1)]/k}
$$

The change in the reservoir's entropy is now found from the full thermodynamic identity of Module 2, $dU = T\,dS - P\,dV + \mu\,dN$. With the reservoir's volume fixed, this gives

$$
dS_R = \frac{1}{T}\left(dU_R - \mu\,dN_R\right)
$$

When the system goes from $s_1$ to $s_2$, the reservoir loses energy $E(s_2) - E(s_1)$ and loses $N(s_2) - N(s_1)$ particles. Therefore

$$
S_R(s_2) - S_R(s_1) = -\frac{1}{T}\Big\{\left[E(s_2) - E(s_1)\right] - \mu\left[N(s_2) - N(s_1)\right]\Big\}
$$

Substituting,

$$
\frac{P(s_2)}{P(s_1)} = \frac{e^{-[E(s_2) - \mu N(s_2)]/kT}}{e^{-[E(s_1) - \mu N(s_1)]/kT}}
$$

**Gibbs factor:** The probability of a microstate is proportional to

$$
e^{-[E(s) - \mu N(s)]/kT} \tag{12}
$$

which is called the **Gibbs factor**. When the number of particles cannot change, $N$ is a constant and the Gibbs factor reduces to the Boltzmann factor.

**Grand partition function:** As before, the constant of proportionality is fixed by requiring the probabilities to add up to 1:

$$
P(s) = \frac{1}{\mathcal{Z}}\,e^{-[E(s) - \mu N(s)]/kT}, \qquad
\mathcal{Z} = \sum_s e^{-[E(s) - \mu N(s)]/kT} \tag{13}
$$

The quantity $\mathcal{Z}$ is called the **grand partition function** (or Gibbs sum). The sum is over all states of the system, including states with different numbers of particles.

### Bosons and fermions

The most important use of the Gibbs factor is in finding how particles in a gas are distributed among the available single-particle states. For this we must take into account the quantum nature of identical particles.

**Identical particles:** In quantum mechanics, identical particles such as two electrons cannot be told apart. Swapping two of them does not give a new state. This changes the way states are counted. All particles fall into two classes.

**Bosons:** Particles with integer spin (0, 1, 2, …) are called **bosons**. Any number of bosons can occupy the same single-particle state. Examples are photons, helium-4 atoms, pions and phonons.

**Fermions:** Particles with half-integer spin (1/2, 3/2, …) are called **fermions**. They obey the **Pauli exclusion principle**: no two identical fermions can occupy the same single-particle state. So the occupancy of any state is either 0 or 1. Examples are electrons, protons, neutrons, neutrinos and helium-3 atoms.

| Property | Bosons | Fermions |
|---|---|---|
| Spin | Integer: 0, 1, 2, … | Half-integer: 1/2, 3/2, … |
| Particles per state | Any number | 0 or 1 only |
| Exclusion principle | Not obeyed | Obeyed |
| Distribution function | Bose–Einstein | Fermi–Dirac |
| Examples | Photons, phonons, helium-4 atoms | Electrons, protons, neutrons, helium-3 atoms |

**When are quantum effects important?** When the particles are spread over very many more states than there are particles, the chance of two particles trying to occupy the same state is negligible. Then it does not matter whether the particles are bosons or fermions, and the classical (Boltzmann) description works.

A useful measure is the **quantum volume** of a particle,

$$
v_Q = \left(\frac{h}{\sqrt{2\pi mkT}}\right)^{3} \tag{14}
$$

which is roughly the cube of the de Broglie wavelength of a particle with typical thermal energy. The classical description is valid when the volume available per particle is much larger than the quantum volume:

$$
\frac{V}{N} \gg v_Q
$$

Quantum effects become important when the particles are light, the temperature is low or the density is high.

**Example 4.** Compare $V/N$ with $v_Q$ for (a) nitrogen gas at 300 K and atmospheric pressure, and (b) conduction electrons in copper at 300 K. Take the number of conduction electrons in copper per unit volume as $8.47 \times 10^{28}$ m⁻³.

(a) For nitrogen, $m = 4.65 \times 10^{-26}$ kg. Then

$$
\sqrt{2\pi mkT} = \sqrt{2\pi (4.65 \times 10^{-26})(1.381 \times 10^{-23})(300)} = 3.48 \times 10^{-23}\ \text{kg m s}^{-1}
$$

$$
v_Q = \left(\frac{6.626 \times 10^{-34}}{3.48 \times 10^{-23}}\right)^{3} = 6.9 \times 10^{-33}\ \text{m}^{3}
$$

From the ideal gas law, $V/N = kT/P = (1.381 \times 10^{-23})(300)/(1.013 \times 10^{5}) = 4.1 \times 10^{-26}$ m³. So $V/N$ is about $6 \times 10^{6}$ times $v_Q$. The gas is safely classical.

(b) For an electron, $m = 9.11 \times 10^{-31}$ kg, and the same calculation gives $v_Q = 8.0 \times 10^{-26}$ m³. But $V/N = 1/(8.47 \times 10^{28}) = 1.18 \times 10^{-29}$ m³, which is about 7000 times *smaller* than $v_Q$. The conduction electrons in a metal cannot be treated classically at all; they must be described by quantum statistics.

### Distribution functions

**Arrangement:** Consider a gas of identical, non-interacting particles in contact with a reservoir at temperature $T$ and chemical potential $\mu$. Choose as the "system" **one single-particle state**, with energy $\epsilon$. (The rest of the gas, including all the other single-particle states, acts as the reservoir.) If $n$ particles occupy this state, the system's energy is $n\epsilon$ and its number of particles is $n$. By equation (12), the Gibbs factor for occupancy $n$ is

$$
e^{-(n\epsilon - \mu n)/kT} = e^{-n(\epsilon - \mu)/kT}
$$

**Distribution function:** The average number of particles in a single-particle state of energy $\epsilon$, denoted $\overline{n}$, is called the **distribution function** or the **occupancy** of that state.

#### Fermi–Dirac distribution

**To obtain:** The occupancy of a state for fermions.

For fermions, the occupancy $n$ can only be 0 or 1. The grand partition function of the single state is therefore

$$
\mathcal{Z} = 1 + e^{-(\epsilon - \mu)/kT}
$$

The average occupancy is

$$
\overline{n} = \sum_n n\,P(n) = 0 \cdot P(0) + 1 \cdot P(1) = \frac{e^{-(\epsilon - \mu)/kT}}{1 + e^{-(\epsilon - \mu)/kT}}
$$

Multiplying the numerator and denominator by $e^{(\epsilon - \mu)/kT}$,

$$
\overline{n}_{\text{FD}} = \frac{1}{e^{(\epsilon - \mu)/kT} + 1} \tag{15}
$$

This is the **Fermi–Dirac distribution**.

**Properties:**

1. Since $e^{(\epsilon - \mu)/kT} > 0$, the occupancy always lies between 0 and 1, as required by the exclusion principle.
2. At $\epsilon = \mu$, $\overline{n}_{\text{FD}} = 1/2$ at every temperature.
3. For states well below $\mu$, so that $\mu - \epsilon \gg kT$, the exponential is very small and $\overline{n}_{\text{FD}} \to 1$: such states are almost always full.
4. For states well above $\mu$, so that $\epsilon - \mu \gg kT$, $\overline{n}_{\text{FD}} \approx e^{-(\epsilon - \mu)/kT}$, which is small: such states are almost always empty.
5. At $T = 0$, the occupancy is exactly 1 for $\epsilon < \mu$ and exactly 0 for $\epsilon > \mu$, a step function (Fig. 4). At a temperature $T > 0$, the step is rounded off over a range of a few $kT$ around $\mu$.

<figure>
<svg viewBox="0 0 420 250" width="420" style="max-width:100%;height:auto" role="img" aria-label="Fermi-Dirac occupancy against energy: a sharp step from 1 to 0 at energy mu when T equals 0, and a smooth curve passing through one half at mu when T is greater than 0" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="210" x2="400" y2="210"/>
<polygon points="408,210 398,205 398,215" fill="currentColor" stroke="none"/>
<line x1="50" y1="210" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="398" y="230" fill="currentColor" stroke="none">ε</text>
<text x="22" y="24" fill="currentColor" stroke="none">n</text><line x1="22" y1="11" x2="29" y2="11" stroke-width="1.2"/>
<text x="34" y="64" fill="currentColor" stroke="none">1</text>
<text x="22" y="139" fill="currentColor" stroke="none">1/2</text>
<line x1="46" y1="60" x2="54" y2="60"/>
<line x1="46" y1="135" x2="54" y2="135"/>
<polyline points="50,60 220,60 220,210 390,210" stroke-dasharray="6 4"/>
<polyline points="50,60.1 55,60.1 60,60.1 65,60.1 70,60.2 75,60.2 80,60.3 85,60.3 90,60.4 95,60.5 100,60.6 105,60.8 110,61.0 115,61.3 120,61.6 125,62.0 130,62.5 135,63.1 140,63.9 145,64.8 150,66.0 155,67.4 160,69.2 165,71.4 170,74.0 175,77.2 180,80.9 185,85.4 190,90.5 195,96.4 200,103.1 205,110.4 210,118.2 215,126.5 220,135.0 225,143.5 230,151.8 235,159.6 240,166.9 245,173.6 250,179.5 255,184.6 260,189.1 265,192.8 270,196.0 275,198.6 280,200.8 285,202.6 290,204.0 295,205.2 300,206.1 305,206.9 310,207.5 315,208.0 320,208.4 325,208.7 330,209.0 335,209.2 340,209.4 345,209.5 350,209.6 355,209.7 360,209.7 365,209.8 370,209.8 375,209.9 380,209.9 385,209.9 390,209.9" stroke-width="2"/>
<line x1="220" y1="210" x2="220" y2="216"/>
<text x="216" y="232" fill="currentColor" stroke="none">μ</text>
<text x="252" y="92" fill="currentColor" stroke="none">T &gt; 0</text>
<text x="140" y="50" fill="currentColor" stroke="none">T = 0</text>
<line x1="176" y1="182" x2="264" y2="182" stroke-width="1"/>
<polygon points="176,182 184,178 184,186" fill="currentColor" stroke="none"/>
<polygon points="264,182 256,178 256,186" fill="currentColor" stroke="none"/>
<text x="272" y="187" fill="currentColor" stroke="none">few kT</text>
</svg>
<figcaption>Fig. 4. The Fermi–Dirac distribution. At T = 0 it is a step (dashed): all states below μ are full and all states above are empty. At T &gt; 0 (solid) the step is rounded over a few kT.</figcaption>
</figure>

**Example 5.** For a system of electrons at 300 K, find the occupancy of a state that lies (a) 0.1 eV above $\mu$, and (b) 0.1 eV below $\mu$.

At 300 K, $kT = 0.0259$ eV, so $0.1/kT = 3.87$ and $e^{3.87} = 47.9$.

(a) $\epsilon - \mu = +0.1$ eV:

$$
\overline{n} = \frac{1}{47.9 + 1} = 0.020
$$

(b) $\epsilon - \mu = -0.1$ eV:

$$
\overline{n} = \frac{1}{e^{-3.87} + 1} = \frac{1}{0.0209 + 1} = 0.980
$$

The probability that a state 0.1 eV above $\mu$ is occupied equals the probability that a state 0.1 eV below $\mu$ is empty. The distribution is symmetric about $\mu$.

#### Bose–Einstein distribution

**To obtain:** The occupancy of a state for bosons.

For bosons, the occupancy $n$ can be any non-negative integer. The grand partition function of the single state is

$$
\mathcal{Z} = 1 + e^{-(\epsilon - \mu)/kT} + e^{-2(\epsilon - \mu)/kT} + \cdots = 1 + x + x^{2} + \cdots
$$

where $x = e^{-(\epsilon - \mu)/kT}$. For the series to converge we need $x < 1$, that is $\epsilon > \mu$ for every state; so for bosons the chemical potential must be less than the lowest energy. Summing the geometric series,

$$
\mathcal{Z} = \frac{1}{1 - x}
$$

**Average occupancy:** By the definition of an average,

$$
\overline{n} = \frac{1}{\mathcal{Z}}\sum_{n=0}^{\infty} n\,x^{n}
$$

Since $\sum n\,x^{n} = x\,\frac{d}{dx}\sum x^{n} = x\,\frac{d\mathcal{Z}}{dx} = \frac{x}{(1 - x)^{2}}$,

$$
\overline{n} = (1 - x)\,\frac{x}{(1 - x)^{2}} = \frac{x}{1 - x} = \frac{1}{1/x - 1}
$$

Substituting $1/x = e^{(\epsilon - \mu)/kT}$,

$$
\overline{n}_{\text{BE}} = \frac{1}{e^{(\epsilon - \mu)/kT} - 1} \tag{16}
$$

This is the **Bose–Einstein distribution**. Its only difference from the Fermi–Dirac distribution is the sign in the denominator, but the consequences are large. As $\epsilon$ approaches $\mu$, the denominator approaches zero and the occupancy becomes very large. Bosons therefore tend to crowd into the lowest-energy states. This is the origin of Planck's law of blackbody radiation (for photons) and of Bose–Einstein condensation in very cold atomic gases.

#### Comparison with the Boltzmann distribution

If the particles are distinguishable and obey classical statistics, the occupancy of a single-particle state is just its Boltzmann factor, with $\mu$ fixing the total number of particles:

$$
\overline{n}_{\text{B}} = e^{-(\epsilon - \mu)/kT} \tag{17}
$$

This is the **Boltzmann (or Maxwell–Boltzmann) distribution**.

The three distribution functions can be written together as

$$
\overline{n} = \frac{1}{e^{(\epsilon - \mu)/kT} + a}, \qquad a = +1\ \text{(FD)},\ 0\ \text{(Boltzmann)},\ -1\ \text{(BE)}
$$

When $\epsilon - \mu \gg kT$, the exponential is very large and the $\pm 1$ in the denominator is negligible. All three distributions then agree, and the occupancy is much less than 1 (Fig. 5). This is the classical limit, which corresponds to $V/N \gg v_Q$. The distributions differ only when the occupancy is comparable to 1: fermions are then held below 1 by the exclusion principle, while bosons pile up above the classical value.

<figure>
<svg viewBox="0 0 420 270" width="420" style="max-width:100%;height:auto" role="img" aria-label="Occupancy against epsilon minus mu over kT for the Bose-Einstein, Boltzmann and Fermi-Dirac distributions; the three curves merge for large epsilon minus mu; Bose-Einstein lies highest and Fermi-Dirac lowest" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="220" x2="400" y2="220"/>
<polygon points="408,220 398,215 398,225" fill="currentColor" stroke="none"/>
<line x1="50" y1="220" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="320" y="262" fill="currentColor" stroke="none">(ε − μ)/kT</text>
<text x="22" y="24" fill="currentColor" stroke="none">n</text><line x1="22" y1="11" x2="29" y2="11" stroke-width="1.2"/>
<polyline points="84.0,47.2 88.2,70.4 92.5,89.0 96.8,104.1 101.0,116.6 105.2,127.2 109.5,136.2 113.8,143.9 118.0,150.6 122.3,156.6 126.5,161.8 130.8,166.4 135.0,170.5 139.2,174.2 143.5,177.6 147.8,180.6 152.0,183.4 156.2,185.9 160.5,188.2 164.8,190.3 169.0,192.2 173.2,194.0 177.5,195.6 181.8,197.1 186.0,198.5 190.2,199.8 194.5,201.0 198.8,202.1 203.0,203.2 207.2,204.1 211.5,205.1 215.8,205.9 220.0,206.7 224.3,207.4 228.5,208.1 232.8,208.8 237.0,209.4 241.2,210.0 245.5,210.5 249.8,211.0 254.0,211.5 258.2,212.0 262.5,212.4 266.8,212.8 271.0,213.2 275.2,213.5 279.5,213.9 283.8,214.2 288.0,214.5 292.2,214.8 296.5,215.1 300.8,215.3 305.0,215.5 309.2,215.8 313.5,216.0 317.8,216.2 322.0,216.4 326.2,216.6 330.5,216.7 334.8,216.9 339.0,217.1 343.2,217.2 347.5,217.4 351.8,217.5 356.0,217.6 360.3,217.7 364.5,217.8 368.8,218.0 373.0,218.1 377.2,218.2 381.5,218.2 385.8,218.3 390.0,218.4" stroke-width="2"/>
<polyline points="50.0,135.0 54.2,139.1 58.5,143.1 62.8,146.8 67.0,150.4 71.2,153.8 75.5,157.0 79.8,160.1 84.0,163.0 88.2,165.8 92.5,168.4 96.8,171.0 101.0,173.4 105.2,175.6 109.5,177.8 113.8,179.8 118.0,181.8 122.3,183.7 126.5,185.4 130.8,187.1 135.0,188.7 139.2,190.3 143.5,191.7 147.8,193.1 152.0,194.4 156.2,195.6 160.5,196.8 164.8,198.0 169.0,199.0 173.2,200.1 177.5,201.0 181.8,202.0 186.0,202.8 190.2,203.7 194.5,204.5 198.8,205.2 203.0,205.9 207.2,206.6 211.5,207.3 215.8,207.9 220.0,208.5 224.3,209.1 228.5,209.6 232.8,210.1 237.0,210.6 241.2,211.0 245.5,211.5 249.8,211.9 254.0,212.3 258.2,212.7 262.5,213.0 266.8,213.4 271.0,213.7 275.2,214.0 279.5,214.3 283.8,214.6 288.0,214.8 292.2,215.1 296.5,215.3 300.8,215.6 305.0,215.8 309.2,216.0 313.5,216.2 317.8,216.4 322.0,216.5 326.2,216.7 330.5,216.9 334.8,217.0 339.0,217.2 343.2,217.3 347.5,217.4 351.8,217.6 356.0,217.7 360.3,217.8 364.5,217.9 368.8,218.0 373.0,218.1 377.2,218.2 381.5,218.3 385.8,218.4 390.0,218.4" stroke-width="2" stroke-dasharray="6 4"/>
<polyline points="50.0,177.5 54.2,178.6 58.5,179.6 62.8,180.7 67.0,181.7 71.2,182.8 75.5,183.8 79.8,184.9 84.0,185.9 88.2,186.9 92.5,187.9 96.8,188.9 101.0,189.9 105.2,190.8 109.5,191.8 113.8,192.7 118.0,193.6 122.3,194.5 126.5,195.4 130.8,196.3 135.0,197.1 139.2,198.0 143.5,198.8 147.8,199.6 152.0,200.3 156.2,201.1 160.5,201.8 164.8,202.5 169.0,203.2 173.2,203.8 177.5,204.5 181.8,205.1 186.0,205.7 190.2,206.3 194.5,206.9 198.8,207.4 203.0,207.9 207.2,208.5 211.5,208.9 215.8,209.4 220.0,209.9 224.3,210.3 228.5,210.7 232.8,211.1 237.0,211.5 241.2,211.9 245.5,212.3 249.8,212.6 254.0,212.9 258.2,213.2 262.5,213.6 266.8,213.8 271.0,214.1 275.2,214.4 279.5,214.6 283.8,214.9 288.0,215.1 292.2,215.4 296.5,215.6 300.8,215.8 305.0,216.0 309.2,216.2 313.5,216.3 317.8,216.5 322.0,216.7 326.2,216.8 330.5,217.0 334.8,217.1 339.0,217.3 343.2,217.4 347.5,217.5 351.8,217.6 356.0,217.7 360.3,217.8 364.5,217.9 368.8,218.0 373.0,218.1 377.2,218.2 381.5,218.3 385.8,218.4 390.0,218.5" stroke-width="2" stroke-dasharray="2 3"/>
<line x1="135" y1="220" x2="135" y2="225"/><text x="131" y="238" fill="currentColor" stroke="none">1</text>
<line x1="220" y1="220" x2="220" y2="225"/><text x="216" y="238" fill="currentColor" stroke="none">2</text>
<line x1="305" y1="220" x2="305" y2="225"/><text x="301" y="238" fill="currentColor" stroke="none">3</text>
<line x1="390" y1="220" x2="390" y2="225"/><text x="386" y="238" fill="currentColor" stroke="none">4</text>
<line x1="46" y1="135" x2="54" y2="135"/><text x="34" y="139" fill="currentColor" stroke="none">1</text>
<line x1="46" y1="50" x2="54" y2="50"/><text x="34" y="54" fill="currentColor" stroke="none">2</text>
<line x1="250" y1="40" x2="285" y2="40" stroke-width="2"/><text x="292" y="45" fill="currentColor" stroke="none">Bose–Einstein</text>
<line x1="250" y1="62" x2="285" y2="62" stroke-width="2" stroke-dasharray="6 4"/><text x="292" y="67" fill="currentColor" stroke="none">Boltzmann</text>
<line x1="250" y1="84" x2="285" y2="84" stroke-width="2" stroke-dasharray="2 3"/><text x="292" y="89" fill="currentColor" stroke="none">Fermi–Dirac</text>
</svg>
<figcaption>Fig. 5. Occupancy of a single-particle state for the Bose–Einstein, Boltzmann and Fermi–Dirac distributions. All three agree when ε − μ is several times kT.</figcaption>
</figure>

| Distribution | Occupancy | Applies to | Range of occupancy |
|---|---|---|---|
| Boltzmann | $e^{-(\epsilon - \mu)/kT}$ | Classical particles, or any gas with $V/N \gg v_Q$ | Much less than 1 in the classical limit |
| Fermi–Dirac | $\dfrac{1}{e^{(\epsilon - \mu)/kT} + 1}$ | Fermions | Between 0 and 1 |
| Bose–Einstein | $\dfrac{1}{e^{(\epsilon - \mu)/kT} - 1}$ | Bosons | Any positive value; requires $\epsilon > \mu$ |

## Degenerate Fermi gas at zero temperature

The most important application of the Fermi–Dirac distribution is to the conduction electrons in a metal. Example 4 showed that these electrons are far from the classical limit. In this section we treat them as an ideal gas of fermions (the **free electron model**) and find their distribution at absolute zero.

### The gas at absolute zero

At $T = 0$, the Fermi–Dirac distribution is a step function. Every single-particle state with energy below $\mu$ is occupied by exactly one electron, and every state above $\mu$ is empty. Physically, the electrons fill the available states one by one, starting from the lowest, as the exclusion principle allows no more than one electron per state. The energy of the highest occupied state is called the **Fermi energy**.

**Fermi energy:** The Fermi energy $\epsilon_F$ is the energy of the highest occupied single-particle state in a system of fermions at $T = 0$. It equals the chemical potential at $T = 0$:

$$
\epsilon_F = \mu(T = 0)
$$

**Degenerate gas:** A gas of fermions that is so cold, or so dense, that nearly all the states below $\epsilon_F$ are full and nearly all the states above are empty is said to be **degenerate**. Even at $T = 0$, the electrons have large kinetic energies, because the exclusion principle forces most of them into high-energy states. This is completely unlike a classical gas, in which all particles would come to rest at $T = 0$.

To find $\epsilon_F$, we must count how many single-particle states lie below a given energy.

### Density of states

**Particle in a box:** Consider an electron confined to a cubical box of side $L$ and volume $V = L^{3}$. From quantum mechanics (stated here without proof), the allowed energies are

$$
\epsilon = \frac{h^{2}}{8mL^{2}}\left(n_x^{2} + n_y^{2} + n_z^{2}\right) \tag{18}
$$

where $n_x$, $n_y$ and $n_z$ are positive integers 1, 2, 3, …. Each set of three integers is one spatial state. Each spatial state can hold two electrons, one with spin up and one with spin down.

**Counting states:** Represent each state by a point $(n_x, n_y, n_z)$ in a space with axes $n_x$, $n_y$ and $n_z$, called n-space (Fig. 6). The points form a cubic lattice with one point per unit volume. Writing $n^{2} = n_x^{2} + n_y^{2} + n_z^{2}$, equation (18) becomes $\epsilon = h^{2}n^{2}/8mL^{2}$. So all states with energy less than $\epsilon$ lie within a sphere of radius

$$
n = \sqrt{\frac{8mL^{2}\epsilon}{h^{2}}}
$$

<figure>
<svg viewBox="0 0 270 240" width="270" style="max-width:100%;height:auto" role="img" aria-label="A two-dimensional slice of n-space showing lattice points with positive n_x and n_y; the occupied states lie inside a quarter circle of radius n_max" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="40" y1="200" x2="240" y2="200"/>
<polygon points="248,200 238,195 238,205" fill="currentColor" stroke="none"/>
<line x1="40" y1="200" x2="40" y2="20"/>
<polygon points="40,12 35,22 45,22" fill="currentColor" stroke="none"/>
<text x="228" y="222" fill="currentColor" stroke="none">n<tspan font-size="10" dy="4">x</tspan><tspan dy="-4">​</tspan></text>
<text x="10" y="24" fill="currentColor" stroke="none">n<tspan font-size="10" dy="4">y</tspan><tspan dy="-4">​</tspan></text>
<circle cx="55" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="125" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="110" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="95" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="80" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="65" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="55" cy="50" r="2"/>
<circle cx="55" cy="35" r="2"/>
<circle cx="70" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="125" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="110" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="95" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="80" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="65" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="70" cy="50" r="2"/>
<circle cx="70" cy="35" r="2"/>
<circle cx="85" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="125" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="110" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="95" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="80" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="65" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="85" cy="50" r="2"/>
<circle cx="85" cy="35" r="2"/>
<circle cx="100" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="125" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="110" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="95" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="80" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="65" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="100" cy="50" r="2"/>
<circle cx="100" cy="35" r="2"/>
<circle cx="115" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="115" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="115" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="115" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="115" cy="125" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="115" cy="110" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="115" cy="95" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="115" cy="80" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="115" cy="65" r="2"/>
<circle cx="115" cy="50" r="2"/>
<circle cx="115" cy="35" r="2"/>
<circle cx="130" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="130" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="130" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="130" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="130" cy="125" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="130" cy="110" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="130" cy="95" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="130" cy="80" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="130" cy="65" r="2"/>
<circle cx="130" cy="50" r="2"/>
<circle cx="130" cy="35" r="2"/>
<circle cx="145" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="145" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="145" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="145" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="145" cy="125" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="145" cy="110" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="145" cy="95" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="145" cy="80" r="2"/>
<circle cx="145" cy="65" r="2"/>
<circle cx="145" cy="50" r="2"/>
<circle cx="145" cy="35" r="2"/>
<circle cx="160" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="160" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="160" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="160" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="160" cy="125" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="160" cy="110" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="160" cy="95" r="2"/>
<circle cx="160" cy="80" r="2"/>
<circle cx="160" cy="65" r="2"/>
<circle cx="160" cy="50" r="2"/>
<circle cx="160" cy="35" r="2"/>
<circle cx="175" cy="185" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="175" cy="170" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="175" cy="155" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="175" cy="140" r="1.8" fill="currentColor" stroke="none"/>
<circle cx="175" cy="125" r="2"/>
<circle cx="175" cy="110" r="2"/>
<circle cx="175" cy="95" r="2"/>
<circle cx="175" cy="80" r="2"/>
<circle cx="175" cy="65" r="2"/>
<circle cx="175" cy="50" r="2"/>
<circle cx="175" cy="35" r="2"/>
<circle cx="190" cy="185" r="2"/>
<circle cx="190" cy="170" r="2"/>
<circle cx="190" cy="155" r="2"/>
<circle cx="190" cy="140" r="2"/>
<circle cx="190" cy="125" r="2"/>
<circle cx="190" cy="110" r="2"/>
<circle cx="190" cy="95" r="2"/>
<circle cx="190" cy="80" r="2"/>
<circle cx="190" cy="65" r="2"/>
<circle cx="190" cy="50" r="2"/>
<circle cx="190" cy="35" r="2"/>
<circle cx="205" cy="185" r="2"/>
<circle cx="205" cy="170" r="2"/>
<circle cx="205" cy="155" r="2"/>
<circle cx="205" cy="140" r="2"/>
<circle cx="205" cy="125" r="2"/>
<circle cx="205" cy="110" r="2"/>
<circle cx="205" cy="95" r="2"/>
<circle cx="205" cy="80" r="2"/>
<circle cx="205" cy="65" r="2"/>
<circle cx="205" cy="50" r="2"/>
<circle cx="205" cy="35" r="2"/>
<circle cx="220" cy="185" r="2"/>
<circle cx="220" cy="170" r="2"/>
<circle cx="220" cy="155" r="2"/>
<circle cx="220" cy="140" r="2"/>
<circle cx="220" cy="125" r="2"/>
<circle cx="220" cy="110" r="2"/>
<circle cx="220" cy="95" r="2"/>
<circle cx="220" cy="80" r="2"/>
<circle cx="220" cy="65" r="2"/>
<circle cx="220" cy="50" r="2"/>
<circle cx="220" cy="35" r="2"/>
<path d="M 190 200 A 150 150 0 0 0 40 50" stroke-width="2"/>
<line x1="190" y1="200" x2="190" y2="207"/>
<text x="172" y="222" fill="currentColor" stroke="none">n<tspan font-size="10" dy="4">max</tspan><tspan dy="-4">​</tspan></text>
</svg>
<figcaption>Fig. 6. A slice of n-space. Each dot is one spatial state. At T = 0 the states inside one octant of a sphere of radius n max, shown here as a quarter circle, are occupied (filled dots) and the rest are empty (open dots).</figcaption>
</figure>

Since $n_x$, $n_y$ and $n_z$ are all positive, only one octant (one-eighth) of the sphere counts. The number of spatial states with energy below $\epsilon$ is the volume of this octant, and the number of electron states is twice this, because of the two spin states:

$$
N(\epsilon) = 2 \times \frac{1}{8} \times \frac{4}{3}\pi n^{3} = \frac{\pi}{3}\,n^{3} = \frac{\pi}{3}\left(\frac{8mL^{2}\epsilon}{h^{2}}\right)^{3/2}
$$

With $L^{3} = V$,

$$
N(\epsilon) = \frac{\pi}{3}\,\frac{(8m\epsilon)^{3/2}}{h^{3}}\,V \tag{19}
$$

**Density of states:** The density of states $g(\epsilon)$ is the number of single-particle states per unit energy range, so that $g(\epsilon)\,d\epsilon$ is the number of states with energies between $\epsilon$ and $\epsilon + d\epsilon$:

$$
g(\epsilon) = \frac{dN}{d\epsilon}
$$

Differentiating equation (19),

$$
g(\epsilon) = \frac{\pi}{2}\,\frac{(8m)^{3/2}}{h^{3}}\,V\,\sqrt{\epsilon} \tag{20}
$$

The density of states of a free electron gas increases as the square root of the energy (Fig. 7). There are more states at higher energies, because a larger sphere in n-space has a larger surface area.

**Number of electrons at any temperature:** The number of electrons with energies between $\epsilon$ and $\epsilon + d\epsilon$ is the number of states in that range times the occupancy of each state, $g(\epsilon)\,\overline{n}_{\text{FD}}(\epsilon)\,d\epsilon$. At $T = 0$, $\overline{n}_{\text{FD}} = 1$ up to $\epsilon_F$ and 0 above, so the filled region is the area under $g(\epsilon)$ from 0 to $\epsilon_F$.

<figure>
<svg viewBox="0 0 400 240" width="400" style="max-width:100%;height:auto" role="img" aria-label="Density of states g of epsilon rising as the square root of epsilon; the area under the curve from zero up to the Fermi energy is shaded to show the occupied states at T equals 0" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="200" x2="380" y2="200"/>
<polygon points="388,200 378,195 378,205" fill="currentColor" stroke="none"/>
<line x1="50" y1="200" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="378" y="220" fill="currentColor" stroke="none">ε</text>
<text x="20" y="20" fill="currentColor" stroke="none">g(ε)</text>
<polygon points="50,200 50,200.0 54,183.2 58,176.3 62,171.0 66,166.5 70,162.5 74,158.9 78,155.6 82,152.6 86,149.7 90,147.0 94,144.4 98,141.9 102,139.5 106,137.3 110,135.0 114,132.9 118,130.9 122,128.8 126,126.9 130,125.0 134,123.1 138,121.3 142,119.6 146,117.8 150,116.1 154,114.5 158,112.9 162,111.3 166,109.7 170,108.1 174,106.6 178,105.1 182,103.7 186,102.2 190,100.8 194,99.4 198,98.0 202,96.6 206,95.3 210,93.9 214,92.6 218,91.3 222,90.0 226,88.8 230,87.5 234,86.3 238,85.0 242,83.8 246,82.6 250,81.4 250,200" fill="currentColor" fill-opacity="0.18" stroke="none"/>
<polyline points="50,200.0 54,183.2 58,176.3 62,171.0 66,166.5 70,162.5 74,158.9 78,155.6 82,152.6 86,149.7 90,147.0 94,144.4 98,141.9 102,139.5 106,137.3 110,135.0 114,132.9 118,130.9 122,128.8 126,126.9 130,125.0 134,123.1 138,121.3 142,119.6 146,117.8 150,116.1 154,114.5 158,112.9 162,111.3 166,109.7 170,108.1 174,106.6 178,105.1 182,103.7 186,102.2 190,100.8 194,99.4 198,98.0 202,96.6 206,95.3 210,93.9 214,92.6 218,91.3 222,90.0 226,88.8 230,87.5 234,86.3 238,85.0 242,83.8 246,82.6 250,81.4 254,80.2 258,79.1 262,77.9 266,76.8 270,75.6 274,74.5 278,73.4 282,72.3 286,71.2 290,70.1 294,69.0 298,67.9 302,66.9 306,65.8 310,64.8 314,63.8 318,62.7 322,61.7 326,60.7 330,59.7 334,58.7 338,57.7 342,56.7 346,55.7 350,54.8 354,53.8 358,52.8 362,51.9 366,50.9 370,50.0" stroke-width="2"/>
<line x1="250" y1="81.4" x2="250" y2="205" stroke-dasharray="4 3"/>
<text x="244" y="220" fill="currentColor" stroke="none">ε<tspan font-size="10" dy="4">F</tspan><tspan dy="-4">​</tspan></text>
<text x="120" y="170" fill="currentColor" stroke="none">occupied</text>
<text x="292" y="170" fill="currentColor" stroke="none">empty</text>
</svg>
<figcaption>Fig. 7. The density of states of a free electron gas. At T = 0 all the states up to the Fermi energy (shaded) are occupied and all the states above it are empty.</figcaption>
</figure>

### Fermi energy

**To obtain:** An expression for the Fermi energy of $N$ free electrons in volume $V$.

At $T = 0$, the $N$ electrons exactly fill all the states up to $\epsilon_F$. Putting $N(\epsilon_F) = N$ in equation (19),

$$
N = \frac{\pi}{3}\,\frac{(8m\epsilon_F)^{3/2}}{h^{3}}\,V
$$

Solving for $\epsilon_F$,

$$
\epsilon_F = \frac{h^{2}}{8m}\left(\frac{3N}{\pi V}\right)^{2/3} \tag{21}
$$

The Fermi energy depends only on the number of electrons per unit volume, $N/V$, and not on the size of the sample. It increases as the density increases.

**Total energy at zero temperature:** The total energy of the electrons at $T = 0$ is

$$
U = \int_0^{\epsilon_F} \epsilon\,g(\epsilon)\,d\epsilon
$$

Using equation (20) with $g(\epsilon) = A\sqrt{\epsilon}$, where $A$ is a constant,

$$
U = A\int_0^{\epsilon_F} \epsilon^{3/2}\,d\epsilon = \frac{2}{5}A\,\epsilon_F^{5/2}
$$

Similarly, the number of electrons is

$$
N = A\int_0^{\epsilon_F} \epsilon^{1/2}\,d\epsilon = \frac{2}{3}A\,\epsilon_F^{3/2}
$$

Dividing,

$$
U = \frac{3}{5}\,N\epsilon_F \tag{22}
$$

So the average energy of an electron at absolute zero is $\frac{3}{5}\epsilon_F$.

**Fermi temperature and Fermi speed:** It is useful to express the Fermi energy as a temperature and as a speed:

$$
T_F = \frac{\epsilon_F}{k}, \qquad v_F = \sqrt{\frac{2\epsilon_F}{m}} \tag{23}
$$

$T_F$ is called the **Fermi temperature**. A Fermi gas is degenerate when its temperature is much less than its Fermi temperature, $T \ll T_F$. Then only electrons within a few $kT$ of $\epsilon_F$ can be thermally excited, since those deeper down have no empty states nearby to move into. This explains why the conduction electrons contribute very little to the heat capacity of a metal at room temperature, which the classical equipartition theorem could not explain.

**Example 6.** Calculate the Fermi energy, the Fermi temperature and the Fermi speed for the conduction electrons in copper. Copper has one conduction electron per atom, and $N/V = 8.47 \times 10^{28}$ m⁻³.

From equation (21),

$$
\left(\frac{3N}{\pi V}\right)^{2/3} = \left(\frac{3 \times 8.47 \times 10^{28}}{\pi}\right)^{2/3} = \left(8.09 \times 10^{28}\right)^{2/3} = 1.87 \times 10^{19}\ \text{m}^{-2}
$$

$$
\frac{h^{2}}{8m} = \frac{(6.626 \times 10^{-34})^{2}}{8 \times 9.11 \times 10^{-31}} = 6.02 \times 10^{-38}\ \text{J m}^{2}
$$

$$
\epsilon_F = (6.02 \times 10^{-38})(1.87 \times 10^{19}) = 1.13 \times 10^{-18}\ \text{J} = 7.0\ \text{eV}
$$

The Fermi temperature is

$$
T_F = \frac{\epsilon_F}{k} = \frac{7.03\ \text{eV}}{8.617 \times 10^{-5}\ \text{eV K}^{-1}} = 8.2 \times 10^{4}\ \text{K}
$$

and the Fermi speed is

$$
v_F = \sqrt{\frac{2 \times 1.13 \times 10^{-18}}{9.11 \times 10^{-31}}} = 1.6 \times 10^{6}\ \text{m s}^{-1}
$$

The Fermi temperature of copper is about 82,000 K, far above its melting point. So at room temperature, $T/T_F \approx 0.004$, and the conduction electrons form a highly degenerate Fermi gas. The fastest electrons move at about 1/200 of the speed of light even at absolute zero.

**Example 7.** Find the average energy of a conduction electron in copper at $T = 0$, and compare it with the average kinetic energy of a classical gas particle at room temperature.

From equation (22), the average energy is $\frac{3}{5}\epsilon_F = \frac{3}{5}(7.0\ \text{eV}) = 4.2$ eV. A classical particle at 300 K has average kinetic energy $\frac{3}{2}kT = \frac{3}{2}(0.0259\ \text{eV}) = 0.039$ eV. The electrons in copper at absolute zero have about 100 times more energy per particle than a classical gas at room temperature.

## Questions

### Short answer type questions

1. State the Boltzmann factor and explain its meaning.
2. Define the partition function of a system.
3. Why is the partition function described as the effective number of states available to a system?
4. What is meant by the degeneracy of an energy level? How does it enter the probability of finding a system at that energy?
5. Write the expression for the average energy of a system in terms of its partition function.
6. Write the partition function of a single dipole in an ideal two-state paramagnet.
7. State Curie's law.
8. Define the speed distribution function of a gas.
9. Why does the Maxwell speed distribution rise as $v^{2}$ at small speeds?
10. Write the expression for the Maxwell speed distribution.
11. Write expressions for the most probable speed, the average speed and the rms speed of gas molecules.
12. How does the Maxwell speed distribution change when the temperature of the gas is increased?
13. State the Gibbs factor. How does it differ from the Boltzmann factor?
14. Define the grand partition function.
15. What are bosons? Give two examples.
16. What are fermions? Give two examples.
17. State the Pauli exclusion principle.
18. Define the quantum volume of a particle. When can a gas be treated classically?
19. Write the Fermi–Dirac distribution function.
20. Write the Bose–Einstein distribution function.
21. Show that the occupancy of a state with energy equal to the chemical potential is 1/2 for fermions at any temperature.
22. Under what condition do the Fermi–Dirac and Bose–Einstein distributions reduce to the Boltzmann distribution?
23. Why must the chemical potential of a gas of bosons be less than the lowest single-particle energy?
24. Sketch the Fermi–Dirac distribution at $T = 0$ and at a temperature $T > 0$.
25. Define the Fermi energy.
26. What is meant by a degenerate Fermi gas?
27. Define the density of states.
28. Define the Fermi temperature. What is its order of magnitude for a metal?
29. What is the average energy of an electron in a free electron gas at absolute zero?

### Short essay type questions

1. Derive the Boltzmann factor for a small system in thermal contact with a large reservoir.
2. Obtain the expression for the probability of a microstate in terms of the partition function.
3. Show that the average energy of a system is given by $\overline{E} = -\partial \ln Z/\partial \beta$.
4. Using the partition function, obtain the magnetization of an ideal two-state paramagnet. Discuss its behaviour at high and low temperatures.
5. Derive the expression for the most probable speed of molecules of a gas from the Maxwell distribution.
6. Starting from the Boltzmann factor, obtain the Maxwell speed distribution. (The standard integral may be assumed.)
7. Derive the Gibbs factor for a system that can exchange energy and particles with a reservoir.
8. Distinguish between bosons and fermions.
9. Derive the Fermi–Dirac distribution function and discuss its behaviour at $T = 0$.
10. Show that the three distribution functions agree when $\epsilon - \mu \gg kT$. Explain the physical meaning of this result.
11. Obtain the expression for the density of states of a free electron gas.
12. Show that the average energy of an electron in a free electron gas at absolute zero is $\frac{3}{5}\epsilon_F$.
13. **Problem:** An atom has a ground state of energy 0 and an excited state of energy 0.05 eV. Both are non-degenerate. Find the partition function and the probability of the excited state at 300 K and at 1000 K.
14. **Problem:** The first excited level of hydrogen lies 10.2 eV above the ground state and has 4 states. Find the ratio of the number of atoms in the first excited level to the number in the ground state at 10,000 K.
15. **Problem:** Calculate the most probable speed, the average speed and the rms speed of oxygen molecules at 27 °C. Mass of an oxygen molecule $= 5.31 \times 10^{-26}$ kg.
16. **Problem:** At what temperature will the rms speed of hydrogen molecules equal the escape velocity from the earth, 11.2 km s⁻¹? Mass of a hydrogen molecule $= 3.35 \times 10^{-27}$ kg.
17. **Problem:** In a system of fermions at 500 K, find the probability that a state 0.2 eV above the chemical potential is occupied, and the probability that a state 0.2 eV below it is empty.
18. **Problem:** Sodium has one conduction electron per atom and $2.65 \times 10^{28}$ atoms per m³. Find its Fermi energy and Fermi temperature.
19. **Problem:** The Fermi energy of silver is 5.5 eV. Find the number of conduction electrons per m³ and the average energy of an electron at $T = 0$.

### Essay type questions

1. Derive the Boltzmann distribution and the partition function. Show how average values, in particular the average energy, can be obtained from the partition function. Apply the method to an ideal two-state paramagnet.
2. Derive the Maxwell speed distribution for an ideal gas. Obtain expressions for the most probable speed, the average speed and the rms speed, and discuss the effect of temperature on the distribution.
3. Derive the Gibbs factor. Using it, obtain the Fermi–Dirac and Bose–Einstein distribution functions and compare them with the Boltzmann distribution.
4. Distinguish between bosons and fermions. Explain, with the help of the quantum volume, when quantum statistics must be used, and show that the conduction electrons in a metal cannot be treated classically.
5. Obtain the density of states for a free electron gas. Using it, derive the Fermi energy and the total energy of the gas at absolute zero. Explain why conduction electrons contribute little to the heat capacity of a metal at room temperature.
6. Discuss the Fermi–Dirac distribution at $T = 0$ and at $T > 0$, with diagrams. Explain the terms Fermi energy, Fermi temperature and degenerate Fermi gas.
