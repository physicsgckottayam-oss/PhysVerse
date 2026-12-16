---
course: Thermal and Statistical Physics
module: 2
title: Thermodynamics
---

# Module 2: Thermodynamics

In the first module, entropy was defined as $S = k\ln\Omega$, and the second law was stated as the tendency of entropy to increase. In this module these ideas are used to give precise definitions of temperature, pressure and chemical potential, and to connect entropy with heat. The results are then applied to heat engines and refrigerators, which convert heat into work and move heat from cold to hot bodies. Finally, two new quantities, the Helmholtz and Gibbs free energies, are introduced. They tell us how much useful work a process can give and in which direction a system at constant temperature will change.

Throughout this module the sign convention of Module 1 is used: $Q$ is the heat supplied to a system and $W$ is the work done *by* the system, so that the first law reads $Q = \Delta U + W$, or $dQ = dU + P\,dV$ for a quasi-static process.

## Interactions

Two systems can interact in three ways. They can exchange energy (thermal interaction), they can exchange volume by pushing a movable wall (mechanical interaction), and they can exchange particles through a permeable wall (diffusive interaction). In each case, the combined system settles into the state of maximum total entropy. Each kind of equilibrium defines a quantity that must be equal on both sides: temperature, pressure and chemical potential respectively (Fig. 1).

<figure>
<svg viewBox="0 0 460 150" width="460" style="max-width:100%;height:auto" role="img" aria-label="Two systems A and B side by side, separated by a wall through which energy U, volume V and particles N can be exchanged" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<rect x="30" y="20" width="400" height="100" stroke-width="3"/>
<line x1="230" y1="20" x2="230" y2="120" stroke-width="3" stroke-dasharray="8 4"/>
<text x="130" y="70" fill="currentColor" stroke="none" text-anchor="middle">System A</text>
<text x="330" y="70" fill="currentColor" stroke="none" text-anchor="middle">System B</text>
<line x1="205" y1="100" x2="255" y2="100"/>
<polygon points="263,100 253,95 253,105" fill="currentColor" stroke="none"/>
<polygon points="197,100 207,95 207,105" fill="currentColor" stroke="none"/>
<text x="230" y="142" fill="currentColor" stroke="none" text-anchor="middle">exchange of energy, volume or particles</text>
</svg>
<figcaption>Fig. 1. Two systems A and B that together form an isolated system. The wall between them may allow energy, volume or particles to be exchanged.</figcaption>
</figure>

### Statistical definition of temperature

**Arrangement:** Let two systems A and B be in thermal contact, so that they can exchange energy but not volume or particles. The combined system is isolated, so its total energy is fixed:

$$
U_A + U_B = U = \text{constant}
$$

The total entropy is the sum of the entropies of the two systems (Module 1):

$$
S_{\text{total}} = S_A(U_A) + S_B(U_B)
$$

**Condition for equilibrium:** By the second law, energy flows between A and B until the total entropy is a maximum. At the maximum, a small transfer of energy $dU_A$ produces no change in $S_{\text{total}}$:

$$
\frac{dS_{\text{total}}}{dU_A} = \frac{\partial S_A}{\partial U_A} + \frac{\partial S_B}{\partial U_B}\,\frac{dU_B}{dU_A} = 0
$$

Since the total energy is fixed, $dU_B = -dU_A$, so $dU_B/dU_A = -1$. Therefore

$$
\frac{\partial S_A}{\partial U_A} = \frac{\partial S_B}{\partial U_B} \tag{1}
$$

Thus, at thermal equilibrium, the slope of the entropy–energy graph is the same for both systems (Fig. 2). But we know that two systems in thermal equilibrium have the same temperature. So the slope $\partial S/\partial U$ must be a function of temperature.

<figure>
<svg viewBox="0 0 400 250" width="400" style="max-width:100%;height:auto" role="img" aria-label="Graph of entropy against U_A: S_A rises, S_B falls, and their sum S_total has a maximum at the equilibrium value of U_A" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="220" x2="370" y2="220"/>
<polygon points="378,220 368,215 368,225" fill="currentColor" stroke="none"/>
<line x1="50" y1="220" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="345" y="240" fill="currentColor" stroke="none">U<tspan font-size="10" dy="4">A</tspan><tspan dy="-4">​</tspan></text>
<text x="30" y="24" fill="currentColor" stroke="none">S</text>
<path d="M60,200 Q110,120 340,105"/>
<path d="M60,105 Q290,120 340,200"/>
<path d="M60,140 Q200,0 340,140" stroke-width="2.5"/>
<line x1="200" y1="70" x2="200" y2="220" stroke-dasharray="4 3"/>
<text x="200" y="238" fill="currentColor" stroke="none" text-anchor="middle">equilibrium</text>
<text x="292" y="98" fill="currentColor" stroke="none">S<tspan font-size="10" dy="4">A</tspan><tspan dy="-4">​</tspan></text>
<text x="70" y="98" fill="currentColor" stroke="none">S<tspan font-size="10" dy="4">B</tspan><tspan dy="-4">​</tspan></text>
<text x="210" y="60" fill="currentColor" stroke="none">S<tspan font-size="10" dy="4">total</tspan><tspan dy="-4">​</tspan> = S<tspan font-size="10" dy="4">A</tspan><tspan dy="-4">​</tspan> + S<tspan font-size="10" dy="4">B</tspan><tspan dy="-4">​</tspan></text>
</svg>
<figcaption>Fig. 2. As energy moves into A, the entropy of A rises and that of B falls. The total entropy is maximum at equilibrium, where the two slopes are equal in size.</figcaption>
</figure>

**Direction of heat flow:** Suppose the systems are not yet in equilibrium and a small amount of energy $dU$ flows from B to A. The change in total entropy is

$$
dS_{\text{total}} = \left(\frac{\partial S_A}{\partial U_A} - \frac{\partial S_B}{\partial U_B}\right) dU
$$

By the second law this must be positive. So energy flows *into* the system with the larger value of $\partial S/\partial U$, which must be the colder system. Hence $\partial S/\partial U$ is large at low temperature and small at high temperature. The simplest choice consistent with this, and with the units of entropy (J K⁻¹), is to take it as the reciprocal of temperature.

**Definition of temperature:** The temperature of a system is defined by

$$
\frac{1}{T} = \left(\frac{\partial S}{\partial U}\right)_{V, N} \tag{2}
$$

The subscripts show that the volume and the number of particles are held fixed. In words, the temperature is the reciprocal of the rate of increase of entropy with energy. A system whose entropy increases rapidly when energy is added is cold; it readily accepts energy from its surroundings.

**Check with the ideal gas:** It can be shown that the multiplicity of a monatomic ideal gas of $N$ molecules in volume $V$ with energy $U$ has the form

$$
\Omega = f(N)\,V^{N} U^{3N/2}
$$

where $f(N)$ depends only on $N$. Hence

$$
S = k\ln\Omega = Nk\ln V + \frac{3}{2}Nk\ln U + k\ln f(N)
$$

Using equation (2),

$$
\frac{1}{T} = \frac{\partial S}{\partial U} = \frac{3}{2}\,\frac{Nk}{U}
\quad\Rightarrow\quad
U = \frac{3}{2}NkT
$$

This is the result already obtained from the equipartition theorem, which confirms that definition (2) agrees with the ordinary temperature.

### Thermodynamic relation between entropy and heat

Consider a system whose volume and number of particles are fixed. No work is done, so by the first law the heat supplied is equal to the increase in energy, $dQ = dU$. From equation (2),

$$
dS = \frac{dU}{T} = \frac{dQ}{T}
$$

This result also holds when the volume changes, provided the change is quasi-static (as shown later from the thermodynamic identity). So for any quasi-static (reversible) process,

$$
dS = \frac{dQ}{T} \tag{3}
$$

**Meaning:** The change in entropy of a system is the heat supplied to it reversibly, divided by its absolute temperature. This was the original definition of entropy given by Clausius in 1865, before its statistical meaning was known.

For a finite reversible process,

$$
\Delta S = \int_i^f \frac{dQ}{T} \tag{4}
$$

If the temperature is constant, as in an isothermal process or a phase change, $\Delta S = Q/T$.

For an irreversible process, more entropy is created than the heat alone brings in, and

$$
dS > \frac{dQ}{T} \quad (\text{irreversible process})
$$

For example, in the free expansion of a gas (Module 1) no heat enters, yet the entropy increases.

### Predicting heat capacities

If the multiplicity $\Omega$ of a system is known as a function of its energy, all its thermal properties can be found. The steps for finding the heat capacity are:

1. Find the multiplicity $\Omega$ as a function of $U$, $V$ and $N$.
2. Find the entropy $S = k\ln\Omega$.
3. Find the temperature from $1/T = (\partial S/\partial U)_{V,N}$. This gives $T$ as a function of $U$.
4. Solve for $U$ as a function of $T$.
5. Differentiate to obtain the heat capacity $C_V = (\partial U/\partial T)_{V,N}$.

For a monatomic ideal gas, steps 1 to 4 were carried out above and gave $U = \frac{3}{2}NkT$. Step 5 gives

$$
C_V = \frac{3}{2}Nk
$$

This agrees with the equipartition result of Module 1. For other systems, such as solids at low temperature, the same steps give results that equipartition cannot, and they agree with experiment.

### Measuring entropies

In practice, entropy changes are found from measured heat capacities. If a body is heated at constant volume, the heat supplied for a temperature rise $dT$ is $dQ = C_V\,dT$. From equation (3),

$$
dS = \frac{C_V\,dT}{T}
$$

Integrating from $T_i$ to $T_f$,

$$
\Delta S = \int_{T_i}^{T_f} \frac{C_V}{T}\,dT \tag{5}
$$

If the heating is done at constant pressure, $C_V$ is replaced by $C_P$. When the heat capacity is nearly constant over the range of temperature,

$$
\Delta S = C\ln\frac{T_f}{T_i} \tag{6}
$$

**Phase change:** During melting or boiling the temperature stays constant, so a mass $m$ with latent heat $L$ has an entropy change

$$
\Delta S = \frac{mL}{T} \tag{7}
$$

**Absolute entropy and the third law:** To find the total entropy of a body, rather than a change, equation (5) is integrated from absolute zero. This requires the following result.

**Third law of thermodynamics:** The entropy of a system approaches zero (or a constant minimum value) as its temperature approaches absolute zero.

The reason is that at $T = 0$ a system settles into its lowest-energy state, which usually has only one microstate, so $\Omega = 1$ and $S = 0$. For the integral in equation (5) to remain finite, the heat capacity must also tend to zero as $T \to 0$. Then

$$
S(T) = \int_0^{T} \frac{C(T')}{T'}\,dT'
$$

where $T'$ is used as the variable of integration.

### Macroscopic view of entropy

Equation (3) allows entropy to be understood without counting microstates. Consider heat $Q$ flowing from a hot reservoir at temperature $T_h$ to a cold reservoir at $T_c$. The reservoirs are large, so their temperatures do not change. The entropy changes are

$$
\Delta S_h = -\frac{Q}{T_h}, \qquad \Delta S_c = +\frac{Q}{T_c}
$$

The total change is

$$
\Delta S_{\text{total}} = Q\left(\frac{1}{T_c} - \frac{1}{T_h}\right) \tag{8}
$$

Since $T_h > T_c$, $\Delta S_{\text{total}}$ is positive. The cold body gains more entropy than the hot body loses, because the same heat is divided by a smaller temperature. A flow of heat from cold to hot would decrease the total entropy and so cannot happen by itself. This is the macroscopic form of the second law: heat flows spontaneously from hot to cold.

From the macroscopic point of view, entropy is the quantity that is carried by heat, in the amount $Q/T$, and that is created in every irreversible process but never destroyed.

### Worked examples

**Example 1.** Find the change in entropy when 1 kg of water is heated from 20 °C to 80 °C. Specific heat of water $= 4186$ J kg⁻¹ K⁻¹.

*Given:* $C = mc = 4186$ J K⁻¹, $T_i = 293.15$ K, $T_f = 353.15$ K.

From equation (6),

$$
\Delta S = C\ln\frac{T_f}{T_i} = 4186\ln\frac{353.15}{293.15} = 4186 \times 0.186 = 779\ \text{J K}^{-1}
$$

**Example 2.** Find the change in entropy when 1 kg of ice melts at 0 °C. Latent heat of fusion $= 3.33 \times 10^{5}$ J kg⁻¹.

From equation (7),

$$
\Delta S = \frac{mL}{T} = \frac{(1)(3.33 \times 10^{5})}{273.15} = 1.22 \times 10^{3}\ \text{J K}^{-1}
$$

**Example 3.** 1000 J of heat flows from a reservoir at 500 K to a reservoir at 300 K. Find the change in entropy of the universe.

From equation (8),

$$
\Delta S_{\text{total}} = 1000\left(\frac{1}{300} - \frac{1}{500}\right) = 3.33 - 2.00 = 1.33\ \text{J K}^{-1}
$$

The entropy of the universe increases, so the process is irreversible.

### Mechanical equilibrium and pressure

**Arrangement:** Now let the wall between A and B be movable as well as diathermic, so that the two systems can exchange both energy and volume. The total volume $V_A + V_B$ is fixed.

**Condition for equilibrium:** Total entropy is maximum with respect to both $U_A$ and $V_A$. The condition for $U_A$ gives equal temperatures, as before. The condition for $V_A$ is found in the same way. Since $dV_B = -dV_A$,

$$
\frac{\partial S_{\text{total}}}{\partial V_A} = \frac{\partial S_A}{\partial V_A} - \frac{\partial S_B}{\partial V_B} = 0
$$

$$
\frac{\partial S_A}{\partial V_A} = \frac{\partial S_B}{\partial V_B}
$$

At equilibrium the wall stops moving, which happens when the pressures on its two sides are equal. Since the temperatures are also equal, the quantity $T(\partial S/\partial V)$ must be the pressure. The factor $T$ is needed to give the correct units (N m⁻² = J m⁻³).

**Definition of pressure:**

$$
P = T\left(\frac{\partial S}{\partial V}\right)_{U, N} \tag{9}
$$

**Check with the ideal gas:** From $S = Nk\ln V + \frac{3}{2}Nk\ln U + k\ln f(N)$,

$$
P = T\,\frac{\partial S}{\partial V} = T\,\frac{Nk}{V}
\quad\Rightarrow\quad
PV = NkT
$$

So the ideal gas law follows from the multiplicity of the gas and definition (9).

### Fundamental thermodynamic identity

For a fixed number of particles $N$, entropy is a function of energy and volume, $S = S(U, V)$. A small change in $S$ is therefore

$$
dS = \left(\frac{\partial S}{\partial U}\right)_V dU + \left(\frac{\partial S}{\partial V}\right)_U dV
$$

Using equation (2), $(\partial S/\partial U)_V = 1/T$, and equation (9), $(\partial S/\partial V)_U = P/T$:

$$
dS = \frac{1}{T}\,dU + \frac{P}{T}\,dV
$$

Multiplying by $T$,

$$
T\,dS = dU + P\,dV \tag{10}
$$

or

$$
dU = T\,dS - P\,dV \tag{11}
$$

Equation (11) is called the **fundamental thermodynamic identity** (or the combined form of the first and second laws). It relates changes in the state functions $U$, $S$ and $V$, so it holds for any change between two equilibrium states, whether the actual process is reversible or not.

**Comparison with the first law:** For a quasi-static process, the first law is $dQ = dU + P\,dV$. Comparing with equation (10) gives $dQ = T\,dS$, which is equation (3). So the relation between entropy and heat holds for all quasi-static processes, even when the volume changes. In equation (11), $T\,dS$ is the heat supplied and $P\,dV$ is the work done by the system.

**Example 4.** One mole of an ideal gas expands isothermally and quasi-statically at 300 K to twice its volume. Find the change in its entropy and the heat absorbed.

For an ideal gas at constant temperature, $dU = 0$. Equation (10) gives

$$
dS = \frac{P\,dV}{T} = \frac{Nk}{V}\,dV
$$

Integrating from $V$ to $2V$,

$$
\Delta S = Nk\ln 2 = R\ln 2 = (8.314)(0.693) = 5.76\ \text{J K}^{-1}
$$

The heat absorbed is $Q = T\,\Delta S = (300)(5.76) = 1.73 \times 10^{3}$ J. The entropy change is the same as in the free expansion of Module 1, because entropy is a state function and the initial and final states are the same. In the free expansion, however, no heat is absorbed; the entropy is created inside the gas.

### Diffusive equilibrium and chemical potential

**Arrangement:** Finally, let the wall between A and B also allow particles of one kind to pass through it. The total number of particles $N_A + N_B$ is fixed, and $dN_B = -dN_A$.

**Condition for equilibrium:** Maximizing the total entropy with respect to $N_A$, in the same way as before, gives

$$
\frac{\partial S_A}{\partial N_A} = \frac{\partial S_B}{\partial N_B}
$$

Since $T_A = T_B$ at equilibrium, we may multiply both sides by $-T$.

**Definition of chemical potential:** The chemical potential $\mu$ of a system is defined by

$$
\mu = -T\left(\frac{\partial S}{\partial N}\right)_{U, V} \tag{12}
$$

Diffusive equilibrium therefore requires

$$
\mu_A = \mu_B
$$

The unit of chemical potential is the joule (energy per particle).

**Direction of particle flow:** If $dN$ particles move from B to A, the total entropy changes by

$$
dS_{\text{total}} = \left(\frac{\partial S_A}{\partial N_A} - \frac{\partial S_B}{\partial N_B}\right) dN = \frac{\mu_B - \mu_A}{T}\,dN
$$

This is positive only if $\mu_B > \mu_A$. So particles flow from the region of higher chemical potential to the region of lower chemical potential. The minus sign in definition (12) is chosen to make this true, just as heat flows from higher to lower temperature. For a gas, the chemical potential increases with concentration, so particles diffuse from regions of high concentration to regions of low concentration.

**General thermodynamic identity:** When the number of particles can also change, $S = S(U, V, N)$, and the same steps as above give

$$
dS = \frac{1}{T}\,dU + \frac{P}{T}\,dV - \frac{\mu}{T}\,dN
$$

$$
dU = T\,dS - P\,dV + \mu\,dN \tag{13}
$$

From equation (13), at constant $S$ and $V$, $\mu = (\partial U/\partial N)_{S,V}$. So the chemical potential is the increase in energy when one particle is added to the system while its entropy and volume are kept fixed.

### Comparison of the three kinds of equilibrium

| Interaction | Quantity exchanged | Condition for equilibrium | Defining relation |
|---|---|---|---|
| Thermal | Energy $U$ | $T_A = T_B$ | $\frac{1}{T} = \left(\frac{\partial S}{\partial U}\right)_{V,N}$ |
| Mechanical | Volume $V$ | $P_A = P_B$ | $P = T\left(\frac{\partial S}{\partial V}\right)_{U,N}$ |
| Diffusive | Particles $N$ | $\mu_A = \mu_B$ | $\mu = -T\left(\frac{\partial S}{\partial N}\right)_{U,V}$ |

In each case the quantity flows so as to increase the total entropy: energy from high to low $T$, volume towards the side of higher $P$, and particles from high to low $\mu$.

## Engines and Refrigerators

### Heat engines

**Heat engine:** A heat engine is a device that absorbs heat from a hot body and converts part of it into work, working in a cycle.

Every heat engine has three parts (Fig. 3):

1. a **hot reservoir** (source) at temperature $T_h$, from which heat $Q_h$ is absorbed in each cycle,
2. a **working substance**, such as steam or air, which absorbs the heat, does work $W$ and returns to its initial state at the end of each cycle,
3. a **cold reservoir** (sink) at temperature $T_c$, to which the unused heat $Q_c$ is rejected.

Here $Q_h$ and $Q_c$ are taken as positive quantities. Because the working substance returns to its initial state, its internal energy does not change over a cycle, and by the first law

$$
W = Q_h - Q_c \tag{14}
$$

<figure>
<svg viewBox="0 0 360 290" width="360" style="max-width:100%;height:auto" role="img" aria-label="Heat engine diagram: hot reservoir at T_h at top, heat Q_h flows down to the engine, work W leaves to the right, heat Q_c flows down to the cold reservoir at T_c" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<rect x="70" y="10" width="200" height="44"/>
<text x="108" y="37" fill="currentColor" stroke="none">Hot reservoir, T<tspan font-size="10" dy="4">h</tspan><tspan dy="-4">​</tspan></text>
<circle cx="170" cy="145" r="36"/>
<text x="170" y="150" fill="currentColor" stroke="none" text-anchor="middle">Engine</text>
<rect x="70" y="236" width="200" height="44"/>
<text x="108" y="263" fill="currentColor" stroke="none">Cold reservoir, T<tspan font-size="10" dy="4">c</tspan><tspan dy="-4">​</tspan></text>
<line x1="170" y1="54" x2="170" y2="100"/>
<polygon points="170,109 165,99 175,99" fill="currentColor" stroke="none"/>
<text x="180" y="88" fill="currentColor" stroke="none">Q<tspan font-size="10" dy="4">h</tspan><tspan dy="-4">​</tspan></text>
<line x1="170" y1="181" x2="170" y2="226"/>
<polygon points="170,235 165,225 175,225" fill="currentColor" stroke="none"/>
<text x="180" y="212" fill="currentColor" stroke="none">Q<tspan font-size="10" dy="4">c</tspan><tspan dy="-4">​</tspan></text>
<line x1="206" y1="145" x2="300" y2="145"/>
<polygon points="309,145 299,140 299,150" fill="currentColor" stroke="none"/>
<text x="260" y="136" fill="currentColor" stroke="none">W</text>
</svg>
<figcaption>Fig. 3. Energy flow in a heat engine. In each cycle the engine absorbs heat from the hot reservoir, does work and rejects the remaining heat to the cold reservoir.</figcaption>
</figure>

**Efficiency:** The efficiency $e$ of a heat engine is the ratio of the work done to the heat absorbed from the hot reservoir:

$$
e = \frac{W}{Q_h} = \frac{Q_h - Q_c}{Q_h} = 1 - \frac{Q_c}{Q_h} \tag{15}
$$

If $Q_c$ could be made zero, the efficiency would be 1 (100%). The second law shows that this is impossible.

### Maximum efficiency of a heat engine

**To obtain:** The upper limit of the efficiency of an engine working between reservoirs at $T_h$ and $T_c$.

In each cycle the working substance returns to its initial state, so its entropy does not change. Entropy is carried by heat: the hot reservoir loses entropy $Q_h/T_h$ and the cold reservoir gains entropy $Q_c/T_c$ (equation 3, with the reservoirs at constant temperature). Work carries no entropy. By the second law, the total entropy of the universe cannot decrease in a cycle:

$$
\frac{Q_c}{T_c} - \frac{Q_h}{T_h} \geq 0
$$

Rearranging,

$$
\frac{Q_c}{Q_h} \geq \frac{T_c}{T_h}
$$

Substituting in equation (15),

$$
e \leq 1 - \frac{T_c}{T_h} \tag{16}
$$

**Meaning:** No engine working between $T_h$ and $T_c$ can have an efficiency greater than $1 - T_c/T_h$. The engine must reject some heat to the cold reservoir, because only then can it get rid of the entropy brought in with $Q_h$. To obtain a high efficiency, $T_h$ should be as high as possible and $T_c$ as low as possible. The efficiency could be 1 only if $T_c = 0$, which is impossible.

This result is another form of the **Kelvin–Planck statement** of the second law: no engine working in a cycle can convert heat from a single reservoir completely into work.

The equality in equation (16) holds only when no new entropy is created, that is, when every step of the cycle is reversible. Such an ideal engine is the Carnot engine.

### Carnot cycle

The Carnot cycle, proposed by Sadi Carnot in 1824, is an ideal reversible cycle that achieves the maximum efficiency. Its working substance is taken here as an ideal gas enclosed in a cylinder with a frictionless piston. The cycle has four reversible steps (Fig. 4).

<figure>
<svg viewBox="0 0 400 270" width="400" style="max-width:100%;height:auto" role="img" aria-label="PV diagram of the Carnot cycle: isothermal expansion 1 to 2 at T_h, adiabatic expansion 2 to 3, isothermal compression 3 to 4 at T_c, adiabatic compression 4 to 1" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="230" x2="370" y2="230"/>
<polygon points="378,230 368,225 368,235" fill="currentColor" stroke="none"/>
<line x1="50" y1="230" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="360" y="250" fill="currentColor" stroke="none">V</text>
<text x="30" y="24" fill="currentColor" stroke="none">P</text>
<path d="M90,45 Q140,85 220,98 Q260,150 330,178 Q240,170 175,152 Q120,110 90,45 Z" fill="currentColor" fill-opacity="0.12" stroke="none"/>
<path d="M90,45 Q140,85 220,98"/>
<path d="M220,98 Q260,150 330,178"/>
<path d="M330,178 Q240,170 175,152"/>
<path d="M175,152 Q120,110 90,45"/>
<polygon points="160,83 149,83 152,75" fill="currentColor" stroke="none"/>
<polygon points="270,145 262,137 260,147" fill="currentColor" stroke="none"/>
<polygon points="250,166 260,163 258,173" fill="currentColor" stroke="none"/>
<polygon points="128,103 127,114 136,108" fill="currentColor" stroke="none"/>
<circle cx="90" cy="45" r="3" fill="currentColor"/><text x="76" y="42" fill="currentColor" stroke="none">1</text>
<circle cx="220" cy="98" r="3" fill="currentColor"/><text x="226" y="92" fill="currentColor" stroke="none">2</text>
<circle cx="330" cy="178" r="3" fill="currentColor"/><text x="338" y="182" fill="currentColor" stroke="none">3</text>
<circle cx="175" cy="152" r="3" fill="currentColor"/><text x="162" y="170" fill="currentColor" stroke="none">4</text>
<text x="150" y="70" fill="currentColor" stroke="none">T<tspan font-size="10" dy="4">h</tspan><tspan dy="-4">​</tspan>, Q<tspan font-size="10" dy="4">h</tspan><tspan dy="-4">​</tspan> in</text>
<text x="230" y="205" fill="currentColor" stroke="none">T<tspan font-size="10" dy="4">c</tspan><tspan dy="-4">​</tspan>, Q<tspan font-size="10" dy="4">c</tspan><tspan dy="-4">​</tspan> out</text>
<text x="190" y="135" fill="currentColor" stroke="none">W</text>
<text x="276" y="132" fill="currentColor" stroke="none">adiabatic</text>
<text x="56" y="110" fill="currentColor" stroke="none">adiabatic</text>
</svg>
<figcaption>Fig. 4. The Carnot cycle on a PV diagram (not to scale). 1→2 isothermal expansion at the higher temperature, 2→3 adiabatic expansion, 3→4 isothermal compression at the lower temperature, 4→1 adiabatic compression. The enclosed area is the net work done in one cycle.</figcaption>
</figure>

**Step 1→2: Isothermal expansion at $T_h$.** The gas is kept in contact with the hot reservoir and expands slowly from $V_1$ to $V_2$. Its temperature stays at $T_h$, so its internal energy does not change, and the heat absorbed equals the work done (Module 1):

$$
Q_h = NkT_h\ln\frac{V_2}{V_1}
$$

**Step 2→3: Adiabatic expansion.** The gas is insulated and continues to expand slowly from $V_2$ to $V_3$. It does work at the cost of its internal energy, and its temperature falls from $T_h$ to $T_c$. No heat is exchanged.

**Step 3→4: Isothermal compression at $T_c$.** The gas is placed in contact with the cold reservoir and compressed slowly from $V_3$ to $V_4$. Work is done on the gas and an equal amount of heat is rejected:

$$
Q_c = NkT_c\ln\frac{V_3}{V_4}
$$

**Step 4→1: Adiabatic compression.** The gas is insulated again and compressed slowly from $V_4$ to $V_1$. Its temperature rises from $T_c$ back to $T_h$, completing the cycle.

**Efficiency of the Carnot engine:** For the two adiabatic steps, $TV^{\gamma - 1} = \text{constant}$ (Module 1):

$$
T_h V_2^{\gamma - 1} = T_c V_3^{\gamma - 1}
\qquad\text{and}\qquad
T_h V_1^{\gamma - 1} = T_c V_4^{\gamma - 1}
$$

Dividing the first equation by the second,

$$
\left(\frac{V_2}{V_1}\right)^{\gamma - 1} = \left(\frac{V_3}{V_4}\right)^{\gamma - 1}
\quad\Rightarrow\quad
\frac{V_2}{V_1} = \frac{V_3}{V_4}
$$

So the logarithms in $Q_h$ and $Q_c$ are equal, and they cancel in the ratio:

$$
\frac{Q_c}{Q_h} = \frac{NkT_c\ln(V_3/V_4)}{NkT_h\ln(V_2/V_1)} = \frac{T_c}{T_h} \tag{17}
$$

Substituting in equation (15), the efficiency of the Carnot engine is

$$
e_{\text{Carnot}} = 1 - \frac{T_c}{T_h} \tag{18}
$$

This is exactly the maximum efficiency allowed by the second law, equation (16). Equation (17) also shows that $Q_h/T_h = Q_c/T_c$: the entropy taken from the hot reservoir equals the entropy given to the cold reservoir, so no entropy is created, as expected for a reversible cycle.

**Carnot's theorem:** No engine working between two given reservoirs can be more efficient than a reversible (Carnot) engine working between the same reservoirs. All reversible engines working between the same two temperatures have the same efficiency, whatever their working substance.

**Practical limitations:** A real Carnot engine is not practical. The isothermal steps require heat to flow across a very small temperature difference, which takes a very long time, so the engine would deliver almost no power. Real engines work faster and less efficiently. The Carnot efficiency is nevertheless the standard against which all real engines are compared.

### Refrigerators

**Refrigerator:** A refrigerator is a device that, working in a cycle, removes heat from a cold body and gives it to a hot body, using work supplied from outside.

A refrigerator is a heat engine run in reverse (Fig. 5). In each cycle it absorbs heat $Q_c$ from the cold reservoir (the inside of the refrigerator), work $W$ is done on it (by the electric motor of the compressor), and it rejects heat $Q_h$ to the hot reservoir (the room). By the first law,

$$
Q_h = Q_c + W \tag{19}
$$

<figure>
<svg viewBox="0 0 360 290" width="360" style="max-width:100%;height:auto" role="img" aria-label="Refrigerator diagram: heat Q_c flows up from the cold reservoir at T_c into the refrigerator, work W enters from the right, heat Q_h flows up to the hot reservoir at T_h" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<rect x="70" y="10" width="200" height="44"/>
<text x="108" y="37" fill="currentColor" stroke="none">Hot reservoir, T<tspan font-size="10" dy="4">h</tspan><tspan dy="-4">​</tspan></text>
<circle cx="170" cy="145" r="36"/>
<text x="170" y="150" fill="currentColor" stroke="none" text-anchor="middle" font-size="11">Refrigerator</text>
<rect x="70" y="236" width="200" height="44"/>
<text x="108" y="263" fill="currentColor" stroke="none">Cold reservoir, T<tspan font-size="10" dy="4">c</tspan><tspan dy="-4">​</tspan></text>
<line x1="170" y1="109" x2="170" y2="63"/>
<polygon points="170,54 165,64 175,64" fill="currentColor" stroke="none"/>
<text x="180" y="88" fill="currentColor" stroke="none">Q<tspan font-size="10" dy="4">h</tspan><tspan dy="-4">​</tspan></text>
<line x1="170" y1="236" x2="170" y2="190"/>
<polygon points="170,181 165,191 175,191" fill="currentColor" stroke="none"/>
<text x="180" y="212" fill="currentColor" stroke="none">Q<tspan font-size="10" dy="4">c</tspan><tspan dy="-4">​</tspan></text>
<line x1="309" y1="145" x2="215" y2="145"/>
<polygon points="206,145 216,140 216,150" fill="currentColor" stroke="none"/>
<text x="260" y="136" fill="currentColor" stroke="none">W</text>
</svg>
<figcaption>Fig. 5. Energy flow in a refrigerator. Work done on the refrigerator removes heat from the cold reservoir and rejects a larger amount of heat to the hot reservoir.</figcaption>
</figure>

**Coefficient of performance:** The performance of a refrigerator is measured by its coefficient of performance (COP), the ratio of the heat removed from the cold reservoir to the work supplied:

$$
\text{COP} = \frac{Q_c}{W} = \frac{Q_c}{Q_h - Q_c} = \frac{1}{Q_h/Q_c - 1} \tag{20}
$$

Unlike efficiency, the COP can be greater than 1.

**Maximum COP:** In each cycle the cold reservoir loses entropy $Q_c/T_c$ and the hot reservoir gains entropy $Q_h/T_h$. The second law requires

$$
\frac{Q_h}{T_h} - \frac{Q_c}{T_c} \geq 0
\quad\Rightarrow\quad
\frac{Q_h}{Q_c} \geq \frac{T_h}{T_c}
$$

Substituting in equation (20),

$$
\text{COP} \leq \frac{1}{T_h/T_c - 1} = \frac{T_c}{T_h - T_c} \tag{21}
$$

The equality holds for a reversible refrigerator, which is a Carnot cycle run backwards. The COP becomes small when the temperature difference $T_h - T_c$ is large: it is hard to keep things very cold.

If $W$ were zero, heat would flow from cold to hot by itself, and the COP would be infinite. Equation (21) shows this is impossible. This is the **Clausius statement** of the second law: no device working in a cycle can transfer heat from a colder body to a hotter body without work being done on it.

**Heat pump:** A heat pump is a refrigerator used to warm a building by taking heat from the cold air outside and delivering it inside. Its useful output is $Q_h$, so its coefficient of performance is $Q_h/W$, with maximum value $T_h/(T_h - T_c)$.

### Worked examples

**Example 5.** A power station uses steam at 800 K and rejects heat to a river at 300 K. Find its maximum possible efficiency.

From equation (18),

$$
e_{\text{max}} = 1 - \frac{T_c}{T_h} = 1 - \frac{300}{800} = 0.625 = 62.5\%
$$

Real power stations reach only about 40%, because their cycles are not reversible.

**Example 6.** A Carnot engine absorbs 1000 J of heat from a reservoir at 500 K and rejects heat to a reservoir at 300 K. Find the work done and the heat rejected in one cycle.

The efficiency is $e = 1 - 300/500 = 0.40$. So

$$
W = eQ_h = (0.40)(1000) = 400\ \text{J}, \qquad Q_c = Q_h - W = 600\ \text{J}
$$

Check: $Q_h/T_h = 1000/500 = 2.0$ J K⁻¹ and $Q_c/T_c = 600/300 = 2.0$ J K⁻¹, so no entropy is created.

**Example 7.** The inside of a kitchen refrigerator is at $-18$ °C and the room is at 25 °C. Find the maximum possible coefficient of performance.

$T_c = 255$ K and $T_h = 298$ K. From equation (21),

$$
\text{COP}_{\text{max}} = \frac{T_c}{T_h - T_c} = \frac{255}{298 - 255} = \frac{255}{43} = 5.9
$$

So at best, 5.9 J of heat can be removed from the inside for each joule of electrical work.

## Free Energy and Chemical Potential

### Helmholtz and Gibbs free energies

Many processes in the laboratory take place not in isolated systems but in systems kept at constant temperature by their surroundings, and often also at constant (atmospheric) pressure. For such systems two new state functions are useful.

**Helmholtz free energy:** The Helmholtz free energy $F$ of a system is defined as

$$
F = U - TS \tag{22}
$$

**Gibbs free energy:** The Gibbs free energy $G$ of a system is defined as

$$
G = U - TS + PV = H - TS = F + PV \tag{23}
$$

where $H = U + PV$ is the enthalpy (Module 1). Both $F$ and $G$ are measured in joules. Since $U$, $T$, $S$, $P$ and $V$ are state variables, $F$ and $G$ are state functions.

**Meaning:** Suppose a system is to be created out of nothing in an environment at constant temperature $T$. Enthalpy and internal energy were described in Module 1 as the energy needed to create the system. But the environment can supply some of this energy as heat. The most heat that can enter the system reversibly is $Q = T\,\Delta S = TS$. So the work that must actually be supplied to create the system is $U - TS = F$. If the environment is also at constant pressure, the work $PV$ needed to make room for the system must be added, giving $G = U - TS + PV$. Conversely, if the system is destroyed, $F$ or $G$ is the work that can be recovered. This is why they are called *free* energies: they are the part of the energy that is available to do work.

The four energy-like functions are related as follows:

| Function | Definition | Natural conditions |
|---|---|---|
| Internal energy | $U$ | constant $S$, $V$ |
| Enthalpy | $H = U + PV$ | constant $S$, $P$ |
| Helmholtz free energy | $F = U - TS$ | constant $T$, $V$ |
| Gibbs free energy | $G = U - TS + PV$ | constant $T$, $P$ |

### Free energy as available work

**To show:** In a process at constant temperature, the work done by the system cannot be greater than the decrease in its Helmholtz free energy.

Consider a change at constant temperature $T$, the system being in contact with a reservoir at $T$. From the definition $F = U - TS$,

$$
\Delta F = \Delta U - T\,\Delta S
$$

By the first law, $\Delta U = Q - W$, where $W$ is the work done by the system. Hence

$$
\Delta F = Q - W - T\,\Delta S
$$

The heat entering the system satisfies $Q \leq T\,\Delta S$, with equality for a reversible process (equation 3 and the inequality for irreversible processes). Therefore $Q - T\,\Delta S \leq 0$, and

$$
W \leq -\Delta F \quad (\text{constant } T) \tag{24}
$$

**Meaning:** At constant temperature, the maximum work that can be obtained from a system is equal to the decrease in its Helmholtz free energy. The maximum is reached in a reversible process. Some of the decrease in energy $-\Delta U$ cannot be turned into work, because heat must be exchanged with the reservoir to account for the change in entropy.

**At constant temperature and pressure:** If the pressure is also constant, part of the work is the expansion work $P\,\Delta V$ done in pushing back the atmosphere, which is not useful. Let $W_{\text{other}}$ be the remaining (non-expansion) work, for example electrical work, so that $W = P\,\Delta V + W_{\text{other}}$. Since $\Delta G = \Delta F + P\,\Delta V$ at constant pressure, the same steps give

$$
W_{\text{other}} \leq -\Delta G \quad (\text{constant } T \text{ and } P) \tag{25}
$$

So the decrease in Gibbs free energy is the maximum useful (non-expansion) work that can be obtained from a process at constant temperature and pressure. This is the quantity of interest in chemical reactions, batteries and fuel cells.

**Example 8.** In a hydrogen fuel cell, hydrogen and oxygen combine to form water at 298 K and 1 atm. For one mole of water formed, the enthalpy decreases by 286 kJ and the Gibbs free energy decreases by 237 kJ. Find the maximum electrical work obtainable and the heat that must be given out.

From equation (25), the maximum electrical work is

$$
W_{\text{other}} = -\Delta G = 237\ \text{kJ}
$$

If the reaction simply burns the hydrogen, 286 kJ of heat is released. In the fuel cell, only 237 kJ can be taken out as electrical work. The rest,

$$
-\Delta H - (-\Delta G) = 286 - 237 = 49\ \text{kJ}
$$

must be given out as heat, because the entropy of the system decreases, with $-T\Delta S = 49$ kJ, and this entropy must be passed to the surroundings with heat. The maximum efficiency of the fuel cell is $237/286 = 0.83$, or 83%. A fuel cell is not limited by the Carnot efficiency, since it does not first turn the energy into heat.

### Thermodynamic identities involving free energies

The fundamental identity (13) gives the change in $U$:

$$
dU = T\,dS - P\,dV + \mu\,dN
$$

Similar identities for $H$, $F$ and $G$ follow from their definitions.

**Enthalpy:** From $H = U + PV$, $dH = dU + P\,dV + V\,dP$. Substituting $dU$,

$$
dH = T\,dS + V\,dP + \mu\,dN \tag{26}
$$

**Helmholtz free energy:** From $F = U - TS$, using the product rule $d(TS) = T\,dS + S\,dT$,

$$
dF = dU - T\,dS - S\,dT
$$

Substituting $dU$, the $T\,dS$ terms cancel:

$$
dF = -S\,dT - P\,dV + \mu\,dN \tag{27}
$$

**Gibbs free energy:** From $G = F + PV$, $dG = dF + P\,dV + V\,dP$. Substituting $dF$, the $P\,dV$ terms cancel:

$$
dG = -S\,dT + V\,dP + \mu\,dN \tag{28}
$$

**Partial derivatives:** Each identity shows which variables a function naturally depends on, and gives other quantities as partial derivatives. From equation (27), $F$ is a natural function of $T$, $V$ and $N$, and

$$
S = -\left(\frac{\partial F}{\partial T}\right)_{V,N}, \qquad
P = -\left(\frac{\partial F}{\partial V}\right)_{T,N}, \qquad
\mu = \left(\frac{\partial F}{\partial N}\right)_{T,V}
$$

From equation (28), $G$ is a natural function of $T$, $P$ and $N$, and

$$
S = -\left(\frac{\partial G}{\partial T}\right)_{P,N}, \qquad
V = \left(\frac{\partial G}{\partial P}\right)_{T,N}, \qquad
\mu = \left(\frac{\partial G}{\partial N}\right)_{T,P}
$$

These relations are used whenever $F$ or $G$ is known as a function of its natural variables; all other properties can then be found by differentiation. Note that the chemical potential can be written in four equivalent ways:

$$
\mu = \left(\frac{\partial U}{\partial N}\right)_{S,V} = \left(\frac{\partial H}{\partial N}\right)_{S,P} = \left(\frac{\partial F}{\partial N}\right)_{T,V} = \left(\frac{\partial G}{\partial N}\right)_{T,P}
$$

### Free energy as a force toward equilibrium

For an isolated system, the second law says that entropy tends to increase. What is the corresponding rule for a system kept at constant temperature by a reservoir?

**Arrangement:** Let a system be in thermal contact with a large reservoir at temperature $T$. The system and the reservoir together form an isolated system. First let the volume and number of particles of the system be fixed, so that only energy is exchanged.

**Total entropy change:** Suppose the system absorbs energy $dU$ from the reservoir. The reservoir loses energy $dU$ at constant temperature, so its entropy changes by

$$
dS_R = -\frac{dU}{T}
$$

The total entropy change is

$$
dS_{\text{total}} = dS + dS_R = dS - \frac{dU}{T} = -\frac{1}{T}\left(dU - T\,dS\right)
$$

At constant $T$, $dU - T\,dS = dF$. Therefore

$$
dS_{\text{total}} = -\frac{dF}{T} \tag{29}
$$

**Meaning:** An increase in the total entropy of the universe corresponds to a decrease in the Helmholtz free energy of the system. So, at constant temperature and volume, a system changes in such a way that its Helmholtz free energy decreases, and it is in equilibrium when $F$ is a minimum. All information about the reservoir has disappeared from the result; we need look only at the system.

**At constant pressure:** If the system can also exchange volume with its surroundings at constant pressure $P$, the reservoir's entropy changes by $dS_R = -(dU + P\,dV)/T$, and the same steps give

$$
dS_{\text{total}} = -\frac{dG}{T} \tag{30}
$$

So at constant temperature and pressure, a system tends to decrease its Gibbs free energy, and it is in equilibrium when $G$ is a minimum.

| Conditions | Tendency of the system | At equilibrium |
|---|---|---|
| Isolated: constant $U$, $V$, $N$ | $S$ increases | $S$ maximum |
| Constant $T$, $V$, $N$ | $F$ decreases | $F$ minimum |
| Constant $T$, $P$, $N$ | $G$ decreases | $G$ minimum |

**Interpretation:** Since $F = U - TS$, $F$ can decrease either by a decrease in energy $U$ or by an increase in entropy $S$. At low temperature the $TS$ term is small and the system tends to its lowest energy; this is why water freezes into an ordered crystal at low temperature. At high temperature the $TS$ term dominates and the system tends to the state of highest entropy, so ice melts and water boils. The free energy describes this competition between energy and entropy, and the system settles where the balance is best.

### Extensive and intensive quantities

The quantities met so far fall into two classes. To decide which class a quantity belongs to, imagine two identical copies of a system in equilibrium placed side by side and combined into one system.

**Extensive quantity:** A quantity that doubles when the system is doubled is called extensive. Examples: volume $V$, number of particles $N$, mass, internal energy $U$, entropy $S$, enthalpy $H$, Helmholtz free energy $F$, Gibbs free energy $G$ and heat capacity $C$.

**Intensive quantity:** A quantity that remains unchanged when the system is doubled is called intensive. Examples: temperature $T$, pressure $P$, chemical potential $\mu$, density, specific heat and molar heat capacity.

These classes obey simple rules, which are useful for checking equations:

1. The product of an intensive and an extensive quantity is extensive, for example $PV$ and $TS$.
2. The ratio of two extensive quantities is intensive, for example density $M/V$ and $\mu = \partial G/\partial N$.
3. The product of two extensive quantities is neither extensive nor intensive, and does not normally appear in thermodynamics.
4. Only quantities of the same kind can be added or equated. Each term in an equation such as $G = U - TS + PV$ must be of the same kind; here every term is extensive.

### Gibbs free energy and chemical potential

**To prove:** For a system of one kind of particle, $G = N\mu$.

From equation (28), at constant temperature and pressure,

$$
dG = \mu\,dN \qquad (\text{constant } T, P)
$$

So the chemical potential is the increase in Gibbs free energy per particle added at constant $T$ and $P$.

Now build up the system by adding particles one at a time, keeping $T$ and $P$ fixed. The chemical potential is intensive, so it depends only on $T$ and $P$ (and not on the size of the system). It therefore stays constant while particles are added. Each particle added increases $G$ by the same amount $\mu$, so after $N$ particles have been added,

$$
G = \int_0^{N} \mu\,dN = N\mu
$$

$$
G = N\mu \qquad\text{or}\qquad \mu = \frac{G}{N} \tag{31}
$$

**Meaning:** The chemical potential of a pure substance is its Gibbs free energy per particle. This gives a simple meaning to an otherwise abstract quantity.

This argument works for $G$ but not for $F$. The natural variables of $F$ are $T$, $V$ and $N$, and $V$ is extensive, so adding particles at constant $T$ and $V$ changes the density and therefore changes $\mu$. Hence $F \neq N\mu$ in general.

**Mixtures:** If a system contains several kinds of particles, numbered $1, 2, \ldots$, each has its own chemical potential, and

$$
G = N_1\mu_1 + N_2\mu_2 + \cdots = \sum_i N_i\mu_i
$$

**Application to phase equilibrium:** Consider water and its vapour at the same temperature and pressure. If molecules move from the phase of higher $\mu$ to the phase of lower $\mu$, the Gibbs free energy decreases, as equation (30) requires. Molecules continue to move in this way until the chemical potentials, that is, the Gibbs free energies per molecule, of the two phases are equal. So two phases of a substance can exist together in equilibrium only when

$$
\mu_{\text{liquid}} = \mu_{\text{vapour}}
$$

This condition fixes the pressure at which a liquid boils at a given temperature.

## Questions

### Short answer type questions

1. Give the statistical definition of temperature.
2. Two systems in thermal contact exchange energy. What is the condition for thermal equilibrium in terms of entropy?
3. Show that heat flows from a system with higher temperature to a system with lower temperature.
4. Write the relation between the change in entropy and the heat supplied in a reversible process.
5. How is the entropy change of a substance measured from its heat capacity?
6. State the third law of thermodynamics. What does it imply about heat capacities at low temperature?
7. Show that the entropy of the universe increases when heat flows from a hot body to a cold body.
8. Give the statistical definition of pressure.
9. Write the fundamental thermodynamic identity and explain each term.
10. Define chemical potential. What is its unit?
11. What is the condition for diffusive equilibrium? In which direction do particles flow?
12. What is a heat engine? Define its efficiency.
13. Why must a heat engine reject some heat to a cold reservoir?
14. Write the expression for the efficiency of a Carnot engine. On what does it depend?
15. State Carnot's theorem.
16. Why is a Carnot engine not used in practice?
17. Define the coefficient of performance of a refrigerator. Can it be greater than 1?
18. Write the maximum coefficient of performance of a refrigerator working between $T_c$ and $T_h$.
19. What is a heat pump?
20. Define Helmholtz free energy and Gibbs free energy.
21. Why are $F$ and $G$ called free energies?
22. Write the thermodynamic identity for $dF$ and for $dG$.
23. Show that $S = -(\partial F/\partial T)_{V,N}$ and $P = -(\partial F/\partial V)_{T,N}$.
24. What happens to the Helmholtz free energy of a system kept at constant temperature and volume as it approaches equilibrium?
25. Distinguish between extensive and intensive quantities with examples.
26. Show that the chemical potential of a pure substance is its Gibbs free energy per particle.
27. What is the condition for two phases of a substance to be in equilibrium?

### Short essay type questions

1. Starting from the condition of maximum entropy for two systems exchanging energy, obtain the statistical definition of temperature. Show that heat flows from hot to cold.
2. Using $\Omega = f(N)V^{N}U^{3N/2}$ for a monatomic ideal gas, show that $U = \frac{3}{2}NkT$ and $PV = NkT$.
3. Explain how the heat capacity of a system can be predicted from its multiplicity. Illustrate with the ideal gas.
4. Explain how entropies are measured using heat capacities. State the third law of thermodynamics.
5. Obtain the statistical definition of pressure from the condition of mechanical equilibrium, and derive the fundamental thermodynamic identity $dU = T\,dS - P\,dV$.
6. Explain diffusive equilibrium and define chemical potential. Show that particles flow from higher to lower chemical potential.
7. Using the second law, show that the efficiency of a heat engine cannot exceed $1 - T_c/T_h$.
8. Using the second law, obtain the maximum coefficient of performance of a refrigerator.
9. Starting from $F = U - TS$ and $G = U - TS + PV$, derive the thermodynamic identities for $dF$ and $dG$ and obtain $S$, $P$, $V$ and $\mu$ as partial derivatives.
10. Show that at constant temperature the work done by a system cannot exceed the decrease in its Helmholtz free energy.
11. Show that a system in contact with a reservoir at constant temperature and volume tends to minimize its Helmholtz free energy.
12. Show that $G = N\mu$ for a system of one kind of particle. Why is $F \neq N\mu$?
13. **Problem:** Find the change in entropy when 500 g of water at 20 °C is heated to 100 °C and then completely converted into steam at 100 °C. Specific heat of water = 4186 J kg⁻¹ K⁻¹; latent heat of vaporization = $2.26 \times 10^{6}$ J kg⁻¹.
14. **Problem:** 2000 J of heat flows by conduction from a body at 400 K to a body at 300 K. Find the change in entropy of each body and of the universe.
15. **Problem:** A Carnot engine works between 227 °C and 27 °C and absorbs 5000 J of heat from the hot reservoir in each cycle. Find its efficiency, the work done per cycle and the heat rejected.
16. **Problem:** An engine working between 600 K and 300 K is claimed to absorb 1000 J and do 600 J of work in each cycle. Is the claim possible? Explain.
17. **Problem:** A refrigerator keeps its inside at 0 °C in a room at 30 °C. Find its maximum coefficient of performance and the minimum work needed to remove 10 kJ of heat from the inside.
18. **Problem:** One mole of an ideal gas is compressed isothermally and reversibly at 300 K to half its volume. Find the change in its entropy and in its Helmholtz free energy.

### Essay type questions

1. Discuss two systems interacting thermally, mechanically and diffusively. Obtain the statistical definitions of temperature, pressure and chemical potential, and derive the thermodynamic identity $dU = T\,dS - P\,dV + \mu\,dN$.
2. Obtain the relation between entropy and heat. Explain how entropies are measured, and discuss the macroscopic view of entropy with the example of heat flow between two reservoirs.
3. What is a heat engine? Obtain the maximum efficiency of a heat engine from the second law. Describe the Carnot cycle with a PV diagram and derive its efficiency for an ideal gas.
4. What is a refrigerator? Define its coefficient of performance and obtain its maximum value. Explain how the Kelvin–Planck and Clausius statements of the second law follow from the entropy statement.
5. Define Helmholtz and Gibbs free energies. Show that they represent available work, derive the thermodynamic identities involving them, and explain why a system at constant temperature and pressure tends to minimize its Gibbs free energy.
6. Explain extensive and intensive quantities. Derive the relation $G = N\mu$, and use it to obtain the condition for equilibrium between two phases.
