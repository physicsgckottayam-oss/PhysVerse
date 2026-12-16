---
course: Thermal and Statistical Physics
module: 1
title: Energy in Thermal Physics and Second Law
---

# Module 1: Energy in Thermal Physics and Second Law

Thermal physics is the study of systems that contain a very large number of particles, such as a gas in a cylinder, a cup of water or a block of metal. It deals with temperature, heat, work and energy, and with the way these quantities change when a system is heated, compressed or allowed to expand. There are two ways of studying such systems. **Thermodynamics** describes them using a few measurable quantities such as pressure, volume and temperature, without asking what the particles are doing. **Statistical mechanics** starts from the behaviour of the individual particles and uses probability to obtain the properties of the whole system.

This module begins with the basic ideas of thermodynamics: temperature, the ideal gas, equipartition of energy, heat, work, the first law of thermodynamics, heat capacities, latent heat and enthalpy. It then introduces the statistical ideas of microstates, macrostates and multiplicity, using two-state systems as examples. These ideas lead to the definition of entropy and to the second law of thermodynamics.

## Definitions of thermodynamic terms

The following terms are used throughout thermal physics. They should be learnt carefully, since they are often asked as definitions in examinations.

1. **Thermodynamic system:** A definite quantity of matter, or a definite region of space, chosen for study is called a thermodynamic system. A gas enclosed in a cylinder fitted with a piston is a common example.
2. **Surroundings:** Everything outside the system that can exchange energy or matter with it is called the surroundings.
3. **Boundary:** The real or imaginary surface that separates the system from its surroundings is called the boundary. It may be fixed or movable.
4. **Isolated system:** A system that exchanges neither energy nor matter with its surroundings is called an isolated system.
5. **Closed system:** A system that can exchange energy, but not matter, with its surroundings is called a closed system.
6. **Open system:** A system that can exchange both energy and matter with its surroundings is called an open system.
7. **Adiabatic wall:** A wall that does not allow heat to pass through it is called an adiabatic wall. A thermos flask is a good approximation.
8. **Diathermic wall:** A wall that allows heat to pass through it freely is called a diathermic wall. A thin metal sheet is an example.
9. **Thermodynamic variables (state variables):** Measurable macroscopic quantities such as pressure $P$, volume $V$, temperature $T$ and number of particles $N$, which describe the condition of a system, are called thermodynamic variables or thermodynamic coordinates.
10. **Extensive variable:** A variable whose value is proportional to the amount of matter in the system is called extensive. Volume, mass, internal energy and entropy are extensive.
11. **Intensive variable:** A variable whose value does not depend on the amount of matter in the system is called intensive. Pressure, temperature and density are intensive.
12. **Thermodynamic state:** The condition of a system described by a definite set of values of its thermodynamic variables is called its thermodynamic state.
13. **Thermodynamic equilibrium:** A system is in thermodynamic equilibrium when its thermodynamic variables do not change with time. This requires mechanical equilibrium (no unbalanced forces), thermal equilibrium (same temperature throughout and with the surroundings) and chemical equilibrium (no net chemical reaction or flow of matter).
14. **Equation of state:** A relation between the thermodynamic variables of a system in equilibrium, such as $f(P, V, T) = 0$, is called its equation of state. The ideal gas law $PV = nRT$ is an example.
15. **State function:** A quantity whose value depends only on the state of the system, and not on how the system reached that state, is called a state function. Internal energy, enthalpy and entropy are state functions. Heat and work are not.
16. **Thermodynamic process:** Any change of a system from one equilibrium state to another is called a thermodynamic process.
17. **Quasi-static process:** A process that takes place so slowly that the system passes through a continuous series of equilibrium states is called a quasi-static process.
18. **Reversible process:** A process that can be reversed in such a way that both the system and the surroundings return exactly to their original states is called a reversible process.
19. **Irreversible process:** A process that cannot be reversed in this way is called an irreversible process. All natural processes are irreversible.
20. **Isothermal process:** A process that takes place at constant temperature is called an isothermal process.
21. **Adiabatic process:** A process in which no heat enters or leaves the system is called an adiabatic process.
22. **Isobaric process:** A process that takes place at constant pressure is called an isobaric process.
23. **Isochoric process:** A process that takes place at constant volume is called an isochoric (or isometric) process.
24. **Cyclic process:** A process in which the system returns to its initial state at the end is called a cyclic process.
25. **Heat reservoir:** A body so large that it can give out or take in any amount of heat without any change in its temperature is called a heat reservoir. The atmosphere and the ocean are approximate examples.

<figure>
<svg viewBox="0 0 420 220" width="420" style="max-width:100%;height:auto" role="img" aria-label="A system enclosed by a boundary, surrounded by the surroundings, with heat Q and work W crossing the boundary" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<rect x="10" y="10" width="400" height="200" stroke-dasharray="6 4"/>
<rect x="140" y="60" width="140" height="100" stroke-width="3"/>
<text x="210" y="105" fill="currentColor" stroke="none" text-anchor="middle">System</text>
<text x="210" y="125" fill="currentColor" stroke="none" text-anchor="middle">(P, V, T)</text>
<text x="210" y="190" fill="currentColor" stroke="none" text-anchor="middle">Surroundings</text>
<text x="290" y="55" fill="currentColor" stroke="none">Boundary</text>
<line x1="40" y1="110" x2="132" y2="110"/>
<polygon points="140,110 130,105 130,115" fill="currentColor" stroke="none"/>
<text x="60" y="100" fill="currentColor" stroke="none">Heat Q</text>
<line x1="288" y1="110" x2="372" y2="110"/>
<polygon points="380,110 370,105 370,115" fill="currentColor" stroke="none"/>
<text x="300" y="100" fill="currentColor" stroke="none">Work W</text>
</svg>
<figcaption>Fig. 1. A thermodynamic system, its boundary and its surroundings. Heat and work are the two ways in which energy crosses the boundary.</figcaption>
</figure>

## Thermal equilibrium and temperature

### Thermal equilibrium

When a hot cup of tea is left on a table, it cools until it is as warm as the room. When ice is put into water, the water cools and the ice warms. In each case energy flows from the hotter body to the colder one until the flow stops. Two bodies are said to be in **thermal contact** when energy can flow between them as heat.

**Thermal equilibrium:** Two bodies in thermal contact are in thermal equilibrium when there is no longer any net flow of heat between them.

The time taken to reach equilibrium is called the **relaxation time**. It may be a few seconds for a small object in water and many hours for a large building.

### Temperature

The quantity that becomes equal for two bodies in thermal equilibrium is called temperature.

**Temperature:** Temperature is the property of a body that determines whether or not it is in thermal equilibrium with other bodies. A body at higher temperature tends to give up energy to a body at lower temperature.

The SI unit of temperature is the kelvin (K). The absolute (Kelvin) temperature $T$ is related to the Celsius temperature $t$ by

$$
T = t + 273.15
$$

Temperature in all the equations of thermal physics must be expressed in kelvin.

### Zeroth law of thermodynamics

**Zeroth law of thermodynamics:** If two bodies A and B are each in thermal equilibrium with a third body C, then A and B are in thermal equilibrium with each other.

The zeroth law makes the idea of temperature meaningful. The body C acts as a thermometer. If C shows the same reading when placed in contact with A and with B, then A and B have the same temperature, and no heat will flow when they are placed in contact.

## The ideal gas

### Ideal gas law

Experiments show that many gases at low density obey a simple equation of state, called the **ideal gas law**:

$$
PV = nRT \tag{1}
$$

Here $P$ is the pressure in pascal (Pa), $V$ is the volume in m³, $n$ is the number of moles, $T$ is the absolute temperature in K, and $R$ is the **universal gas constant**,

$$
R = 8.314\ \text{J mol}^{-1}\ \text{K}^{-1}
$$

One mole contains Avogadro's number $N_A = 6.022 \times 10^{23}$ of molecules. If the gas contains $N$ molecules, then $n = N/N_A$, and equation (1) becomes

$$
PV = NkT \tag{2}
$$

where $k = R/N_A = 1.381 \times 10^{-23}\ \text{J K}^{-1}$ is **Boltzmann's constant**. In statistical physics it is more natural to count molecules than moles, so equation (2) is used more often.

A gas that obeys equation (2) exactly is called an **ideal gas**. Its molecules are treated as point particles that exert no forces on one another except during collisions. Real gases behave nearly ideally at low pressure and high temperature, when the molecules are far apart.

### Microscopic model of an ideal gas

The ideal gas law can be connected with the motion of the molecules. This shows what temperature means at the molecular level.

**To obtain:** The relation between the pressure of an ideal gas and the kinetic energy of its molecules.

**Arrangement:** Consider first a single molecule of mass $m$ moving inside a cylinder of length $L$ and cross-sectional area $A$, closed at one end by a piston (Fig. 2). Take the $x$ axis along the length of the cylinder. Let $v_x$ be the $x$ component of the velocity of the molecule. Assume that collisions with the walls are perfectly elastic.

<figure>
<svg viewBox="0 0 440 180" width="440" style="max-width:100%;height:auto" role="img" aria-label="A molecule moving with velocity v_x inside a cylinder of length L and area A, bouncing off a piston" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="40" y1="40" x2="340" y2="40"/>
<line x1="40" y1="130" x2="340" y2="130"/>
<line x1="40" y1="40" x2="40" y2="130"/>
<rect x="340" y="34" width="16" height="102" fill="currentColor" fill-opacity="0.25"/>
<line x1="356" y1="85" x2="410" y2="85"/>
<text x="362" y="75" fill="currentColor" stroke="none">piston</text>
<circle cx="160" cy="85" r="5" fill="currentColor"/>
<line x1="168" y1="85" x2="232" y2="85"/>
<polygon points="240,85 230,80 230,90" fill="currentColor" stroke="none"/>
<text x="196" y="76" fill="currentColor" stroke="none">vₓ</text>
<text x="150" y="105" fill="currentColor" stroke="none">m</text>
<line x1="40" y1="155" x2="340" y2="155"/>
<polygon points="40,155 50,150 50,160" fill="currentColor" stroke="none"/>
<polygon points="340,155 330,150 330,160" fill="currentColor" stroke="none"/>
<text x="190" y="172" fill="currentColor" stroke="none" text-anchor="middle">L</text>
<text x="56" y="62" fill="currentColor" stroke="none">area A</text>
<line x1="20" y1="20" x2="70" y2="20"/>
<polygon points="78,20 68,15 68,25" fill="currentColor" stroke="none"/>
<text x="10" y="16" fill="currentColor" stroke="none">x</text>
</svg>
<figcaption>Fig. 2. A molecule of mass m moving inside a cylinder of length L, closed by a piston of area A.</figcaption>
</figure>

**Derivation:** When the molecule strikes the piston, its $x$ velocity changes from $+v_x$ to $-v_x$. The change in its momentum is

$$
\Delta p_x = (-m v_x) - (m v_x) = -2 m v_x
$$

By Newton's third law, the molecule gives a momentum $2 m v_x$ to the piston in each collision.

After striking the piston, the molecule travels to the other end and back, a distance $2L$, before striking the piston again. The time between successive collisions with the piston is

$$
\Delta t = \frac{2L}{v_x}
$$

The average force exerted by the molecule on the piston is the momentum given per unit time:

$$
\overline{F} = \frac{2 m v_x}{\Delta t} = \frac{2 m v_x}{2L/v_x} = \frac{m v_x^2}{L}
$$

The pressure is force per unit area. Using $AL = V$,

$$
P = \frac{\overline{F}}{A} = \frac{m v_x^2}{AL} = \frac{m v_x^2}{V}
$$

Now suppose there are $N$ molecules with different velocities. Each contributes in the same way, so the total pressure is the sum of the individual contributions:

$$
PV = m\left(v_{1x}^2 + v_{2x}^2 + \cdots + v_{Nx}^2\right) = N m \overline{v_x^2}
$$

where $\overline{v_x^2}$ is the average of $v_x^2$ over all molecules. (Collisions between molecules only exchange momentum among them, so they do not change this result.)

$$
PV = N m \overline{v_x^2} \tag{3}
$$

**Meaning of temperature:** Comparing equation (3) with the ideal gas law $PV = NkT$ gives

$$
m \overline{v_x^2} = kT
\quad\text{or}\quad
\frac{1}{2} m \overline{v_x^2} = \frac{1}{2} kT
$$

The molecules move at random, so no direction is special, and $\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2}$. Since $v^2 = v_x^2 + v_y^2 + v_z^2$, we have $\overline{v^2} = 3\overline{v_x^2}$. Hence the average translational kinetic energy of a molecule is

$$
\overline{K}_{\text{trans}} = \frac{1}{2} m \overline{v^2} = \frac{3}{2} kT \tag{4}
$$

Equation (4) shows that the absolute temperature is a measure of the average translational kinetic energy of the molecules. It does not depend on the mass of the molecule.

The **root-mean-square (rms) speed** of the molecules follows from equation (4):

$$
v_{\text{rms}} = \sqrt{\overline{v^2}} = \sqrt{\frac{3kT}{m}} \tag{5}
$$

### Worked examples

**Example 1.** How many molecules are there in 1 litre of air at 300 K and atmospheric pressure, $1.013 \times 10^{5}$ Pa?

*Given:* $P = 1.013 \times 10^{5}$ Pa, $V = 1\ \text{L} = 10^{-3}$ m³, $T = 300$ K.

From $PV = NkT$,

$$
N = \frac{PV}{kT} = \frac{(1.013 \times 10^{5})(10^{-3})}{(1.381 \times 10^{-23})(300)} = 2.45 \times 10^{22}
$$

**Example 2.** Find the average translational kinetic energy and the rms speed of nitrogen molecules at 300 K. The mass of a nitrogen molecule is $4.65 \times 10^{-26}$ kg.

The average translational kinetic energy is

$$
\overline{K}_{\text{trans}} = \frac{3}{2} kT = \frac{3}{2}(1.381 \times 10^{-23})(300) = 6.21 \times 10^{-21}\ \text{J}
$$

The rms speed is

$$
v_{\text{rms}} = \sqrt{\frac{3kT}{m}} = \sqrt{\frac{3(1.381 \times 10^{-23})(300)}{4.65 \times 10^{-26}}} = 517\ \text{m s}^{-1}
$$

## Equipartition of energy

### Degrees of freedom

Equation (4) shows that each of the three translational motions, along $x$, $y$ and $z$, has an average energy $\frac{1}{2}kT$. A molecule can also store energy in other ways, for example as rotational kinetic energy or as vibrational energy. Each independent way in which a molecule can store energy is called a **degree of freedom**.

More precisely, the equipartition theorem applies to every term in the energy that is proportional to the square of a coordinate or a velocity. Such a term is called a **quadratic degree of freedom**. Examples are $\frac{1}{2}mv_x^2$ for translation, $\frac{1}{2}I\omega^2$ for rotation, and $\frac{1}{2}k_s x^2$ for the potential energy of a spring of force constant $k_s$.

### Equipartition theorem

**Equipartition theorem:** At temperature $T$, the average energy of each quadratic degree of freedom of a system in thermal equilibrium is $\frac{1}{2}kT$.

If a system contains $N$ molecules and each molecule has $f$ quadratic degrees of freedom, its total thermal energy is

$$
U_{\text{thermal}} = N f \cdot \frac{1}{2} kT = \frac{f}{2} NkT \tag{6}
$$

The theorem holds only at temperatures high enough for the energy levels to be treated as continuous. It is a result of classical physics.

### Degrees of freedom of common systems

- **Monatomic gas** (helium, argon): each atom has only translational kinetic energy, so $f = 3$ and $U = \frac{3}{2}NkT$.
- **Diatomic gas** (nitrogen, oxygen): in addition to 3 translational degrees of freedom, the molecule can rotate about two axes perpendicular to its length. Rotation about its own axis stores negligible energy. Hence $f = 5$ and $U = \frac{5}{2}NkT$ near room temperature.
- **Vibration of a diatomic molecule** adds 2 more degrees of freedom (kinetic and potential energy of vibration). Vibration is not excited at room temperature for most gases. Such motions are said to be **frozen out**, a quantum effect.
- **Elementary solid:** each atom vibrates about its mean position in three directions. Each direction has kinetic and potential energy, so $f = 6$ and $U = 3NkT$.

The thermal energy is only a part of the total energy of a system. The total energy also includes rest energy, chemical energy and so on. These do not change when the temperature changes slightly, so in thermal physics we are usually interested only in changes of energy.

**Example 3.** Find the thermal energy of one mole of nitrogen gas at 300 K.

Nitrogen is diatomic, so $f = 5$. With $Nk = nR = R$ for one mole,

$$
U = \frac{5}{2} RT = \frac{5}{2}(8.314)(300) = 6.24 \times 10^{3}\ \text{J}
$$

## Heat and work

### Internal energy

**Internal energy:** The total energy contained in a system, that is, the sum of the kinetic and potential energies of all its particles, is called its internal energy. It is denoted by $U$.

Internal energy is a state function. For an ideal gas, the molecules do not exert forces on one another, so $U$ is only kinetic energy and depends only on temperature, as equation (6) shows.

### Heat

**Heat:** Heat is energy that flows from one body to another because of a difference in temperature. It is denoted by $Q$.

Heat flows by conduction (molecular contact), convection (bulk motion of a fluid) and radiation (electromagnetic waves).

### Work

**Work:** Work is energy that enters or leaves a system by any means other than a temperature difference. It is denoted by $W$.

Examples are pushing a piston, stirring a liquid and passing an electric current through a resistor in the system.

The SI unit of both heat and work is the joule (J). An older unit of heat is the calorie: $1\ \text{cal} = 4.186$ J.

Heat and work are both energy *in transit*. They are not contained in a body. It is meaningless to speak of the heat in a body or the work in a body; a body contains internal energy. For this reason heat and work are not state functions. Their values depend on the path followed between two states.

## First law of thermodynamics

### Statement

When heat $Q$ is supplied to a system, part of it may increase the internal energy and the rest may be used by the system to do work on the surroundings. Energy is neither created nor destroyed.

**First law of thermodynamics:** The heat supplied to a system is equal to the sum of the increase in its internal energy and the work done by the system.

$$
Q = \Delta U + W \tag{7}
$$

**Sign convention:** $Q$ is positive when heat is supplied to the system and negative when heat is given out. $W$ is positive when work is done by the system (for example, when a gas expands) and negative when work is done on the system (when a gas is compressed).

Some books, including Schroeder's, take $W$ as the work done *on* the system. The first law then reads $\Delta U = Q + W$. Both forms express the same law; only the sign of $W$ differs.

For a very small change, the first law is written as

$$
dQ = dU + dW \tag{8}
$$

Here $dU$ is a small change in a state function, while $dQ$ and $dW$ are only small amounts of heat and work, since $Q$ and $W$ are not state functions.

The first law is the law of conservation of energy applied to thermal processes. It shows that a machine which produces work continuously without taking in energy (a **perpetual motion machine of the first kind**) is impossible.

### Application to simple processes

| Process | Condition | First law becomes |
|---|---|---|
| Isochoric | $W = 0$ | $Q = \Delta U$ |
| Isothermal (ideal gas) | $\Delta U = 0$ | $Q = W$ |
| Adiabatic | $Q = 0$ | $W = -\Delta U$ |
| Cyclic | $\Delta U = 0$ | $Q = W$ |
| Isobaric | $W = P\,\Delta V$ | $Q = \Delta U + P\,\Delta V$ |

In an adiabatic expansion the gas does work at the cost of its internal energy, so it cools. In an adiabatic compression it is heated.

## Compression work

### Work done on a gas by a piston

**To obtain:** An expression for the work done when the volume of a gas changes.

**Arrangement:** Consider a gas in a cylinder fitted with a frictionless piston of area $A$ (Fig. 3). Let $P$ be the pressure of the gas. Assume the piston moves slowly, so that the gas stays in equilibrium and its pressure is uniform at every instant. Such a process is quasi-static.

<figure>
<svg viewBox="0 0 440 170" width="440" style="max-width:100%;height:auto" role="img" aria-label="Gas at pressure P in a cylinder; piston of area A pushed in through a small distance dx by force F" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="40" y1="40" x2="330" y2="40"/>
<line x1="40" y1="130" x2="330" y2="130"/>
<line x1="40" y1="40" x2="40" y2="130"/>
<rect x="250" y="34" width="16" height="102" fill="currentColor" fill-opacity="0.25"/>
<rect x="266" y="34" width="16" height="102" stroke-dasharray="4 3"/>
<text x="120" y="80" fill="currentColor" stroke="none">Gas</text>
<text x="120" y="100" fill="currentColor" stroke="none">P, V</text>
<line x1="380" y1="85" x2="290" y2="85"/>
<polygon points="282,85 292,80 292,90" fill="currentColor" stroke="none"/>
<text x="384" y="90" fill="currentColor" stroke="none">F</text>
<line x1="250" y1="150" x2="282" y2="150"/>
<line x1="250" y1="144" x2="250" y2="156"/><line x1="282" y1="144" x2="282" y2="156"/>
<text x="262" y="166" fill="currentColor" stroke="none" text-anchor="middle">dx</text>
<text x="200" y="28" fill="currentColor" stroke="none">area A</text>
</svg>
<figcaption>Fig. 3. Gas at pressure P in a cylinder. The piston of area A moves through a small distance dx.</figcaption>
</figure>

**Derivation:** The force exerted by the gas on the piston is $F = PA$. Let the piston move out through a small distance $dx$ as the gas expands. The work done by the gas is

$$
dW = F\,dx = PA\,dx
$$

But $A\,dx$ is the increase in volume, $dV$. Therefore

$$
dW = P\,dV \tag{9}
$$

When the volume changes from $V_i$ to $V_f$, the total work done by the gas is

$$
W = \int_{V_i}^{V_f} P\,dV \tag{10}
$$

When the gas is compressed, $dV$ is negative and $W$ is negative: work is done on the gas. The work done on the gas is

$$
W_{\text{on}} = -\int_{V_i}^{V_f} P\,dV \tag{11}
$$

Equation (10) is valid only for quasi-static processes. If the piston is pushed in very fast, the gas near the piston is compressed more than the rest. The pressure is then not uniform and the work cannot be calculated from the gas pressure $P$.

With equation (9), the first law for a quasi-static process becomes

$$
dQ = dU + P\,dV \tag{12}
$$

### PV diagram

The state of a fixed amount of gas can be shown as a point on a graph of $P$ against $V$, called a **PV diagram** (indicator diagram). A quasi-static process is shown as a curve. By equation (10), the work done by the gas is the **area under the curve** between $V_i$ and $V_f$ (Fig. 4).

<figure>
<svg viewBox="0 0 400 260" width="400" style="max-width:100%;height:auto" role="img" aria-label="PV diagram: a curve from state i to state f, the area under the curve shaded and labelled W" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="220" x2="370" y2="220"/>
<polygon points="378,220 368,215 368,225" fill="currentColor" stroke="none"/>
<line x1="50" y1="220" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="360" y="240" fill="currentColor" stroke="none">V</text>
<text x="30" y="24" fill="currentColor" stroke="none">P</text>
<path d="M110,60 L110,220 L310,220 L310,170 Q200,120 110,60 Z" fill="currentColor" fill-opacity="0.15" stroke="none"/>
<path d="M110,60 Q200,120 310,170"/>
<circle cx="110" cy="60" r="3" fill="currentColor"/>
<circle cx="310" cy="170" r="3" fill="currentColor"/>
<text x="96" y="54" fill="currentColor" stroke="none">i</text>
<text x="316" y="164" fill="currentColor" stroke="none">f</text>
<line x1="110" y1="60" x2="110" y2="220" stroke-dasharray="4 3"/>
<line x1="310" y1="170" x2="310" y2="220" stroke-dasharray="4 3"/>
<text x="110" y="238" fill="currentColor" stroke="none" text-anchor="middle">V<tspan font-size="10" dy="4">i</tspan></text>
<text x="310" y="238" fill="currentColor" stroke="none" text-anchor="middle">V<tspan font-size="10" dy="4">f</tspan></text>
<text x="200" y="195" fill="currentColor" stroke="none" text-anchor="middle">W = ∫ P dV</text>
</svg>
<figcaption>Fig. 4. The work done by a gas in a quasi-static process equals the area under the curve on the PV diagram.</figcaption>
</figure>

Since different paths between the same two states enclose different areas, the work done depends on the path. In a cyclic process, the net work done is the area enclosed by the closed curve.

## Compression of an ideal gas

Two important ways of compressing a gas are isothermal compression and adiabatic compression.

### Isothermal compression

In an **isothermal compression**, the gas is compressed slowly while in thermal contact with a heat reservoir, so that its temperature $T$ stays constant. For an ideal gas, $P = NkT/V$, so the PV curve is a hyperbola, $PV = \text{constant}$, called an **isotherm**.

**To obtain:** The work done on an ideal gas when it is compressed isothermally from volume $V_i$ to $V_f$.

Start from equation (11) and substitute $P = NkT/V$:

$$
W_{\text{on}} = -\int_{V_i}^{V_f} \frac{NkT}{V}\,dV
$$

$N$, $k$ and $T$ are constants and can be taken outside the integral. Using $\int dV/V = \ln V$,

$$
W_{\text{on}} = -NkT\left[\ln V\right]_{V_i}^{V_f} = -NkT\left(\ln V_f - \ln V_i\right)
$$

$$
W_{\text{on}} = NkT \ln\frac{V_i}{V_f} \tag{13}
$$

For compression $V_f < V_i$, so $W_{\text{on}}$ is positive, as expected.

**Heat given out:** The temperature of the ideal gas is constant, so its internal energy does not change, $\Delta U = 0$. The first law $Q = \Delta U + W$ then gives $Q = W = -W_{\text{on}}$:

$$
Q = -NkT \ln\frac{V_i}{V_f} \tag{14}
$$

$Q$ is negative: heat equal to the work done on the gas flows out of the gas into the reservoir.

For an isothermal *expansion*, the same expressions apply with $V_f > V_i$. The gas then does work $NkT\ln(V_f/V_i)$ and absorbs an equal amount of heat.

### Adiabatic compression

In an **adiabatic compression**, no heat enters or leaves the gas, either because the cylinder is insulated or because the compression is too fast for heat to flow. The work done on the gas increases its internal energy, so the gas becomes hotter.

**To obtain:** The relation between $P$ and $V$ for a quasi-static adiabatic process of an ideal gas.

**Step 1: First law.** For an adiabatic process $dQ = 0$. Equation (12) gives

$$
dU = -P\,dV
$$

**Step 2: Internal energy.** From equipartition, equation (6), $U = \frac{f}{2}NkT$. Hence

$$
dU = \frac{f}{2}Nk\,dT
$$

**Step 3: Combine.** Equating the two expressions for $dU$,

$$
\frac{f}{2}Nk\,dT = -P\,dV
$$

Substitute $P = NkT/V$ from the ideal gas law:

$$
\frac{f}{2}Nk\,dT = -\frac{NkT}{V}\,dV
$$

Cancel $Nk$ and divide both sides by $T$:

$$
\frac{f}{2}\,\frac{dT}{T} = -\frac{dV}{V}
$$

**Step 4: Integrate** from the initial state $(V_i, T_i)$ to the final state $(V_f, T_f)$:

$$
\frac{f}{2}\ln\frac{T_f}{T_i} = -\ln\frac{V_f}{V_i}
$$

Using $a\ln x = \ln x^{a}$,

$$
\ln\left(\frac{T_f}{T_i}\right)^{f/2} = \ln\frac{V_i}{V_f}
$$

so that $V_f T_f^{f/2} = V_i T_i^{f/2}$, that is,

$$
V T^{f/2} = \text{constant} \tag{15}
$$

**Step 5: Change to P and V.** From the ideal gas law, $T = PV/Nk$. Substituting in equation (15),

$$
V\left(\frac{PV}{Nk}\right)^{f/2} = \text{constant}
$$

Since $Nk$ is constant, this gives $V^{(f+2)/2}P^{f/2} = \text{constant}$. Raising both sides to the power $2/f$,

$$
P V^{\gamma} = \text{constant} \tag{16}
$$

where

$$
\gamma = \frac{f+2}{f} \tag{17}
$$

is called the **adiabatic exponent**. For a monatomic gas $\gamma = 5/3$, and for a diatomic gas $\gamma = 7/5 = 1.4$. Equation (15) can also be written as $TV^{\gamma - 1} = \text{constant}$.

<figure>
<svg viewBox="0 0 400 260" width="400" style="max-width:100%;height:auto" role="img" aria-label="PV diagram showing two isotherms at temperatures T1 and T2 and a steeper adiabat running from the lower isotherm to the higher one" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="220" x2="370" y2="220"/>
<polygon points="378,220 368,215 368,225" fill="currentColor" stroke="none"/>
<line x1="50" y1="220" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="360" y="240" fill="currentColor" stroke="none">V</text>
<text x="30" y="24" fill="currentColor" stroke="none">P</text>
<polyline points="89,135 95,144 100,150 106,156 112,161 118,165 124,168 130,172 136,174 141,177 147,179 153,181 159,182 165,184 171,185 176,186 182,188 188,189 194,190 200,191 206,191 212,192 217,193 223,194 229,194 235,195 241,196 247,196 253,197 258,197 264,198 270,198 276,198 282,199 288,199 294,200 299,200 305,200 311,201 317,201 323,201 329,201 334,202 340,202 346,202 352,202" stroke-dasharray="6 4"/>
<polyline points="89,55 95,72 100,86 106,97 112,107 118,115 124,122 130,128 136,133 141,138 147,142 153,146 159,149 165,152 171,155 176,158 182,160 188,162 194,164 200,166 206,168 212,170 217,171 223,172 229,174 235,175 241,176 247,177 253,178 258,179 264,180 270,181 276,182 282,183 288,184 294,184 299,185 305,186 311,186 317,187 323,187 329,188 334,189 340,189 346,190 352,190" stroke-dasharray="6 4"/>
<polyline points="87,40 92,66 98,87 104,103 110,115 115,126 121,135 127,142 133,148 138,154 144,158 150,162 156,166 161,169 167,172 173,175 179,177 184,179 190,181 196,183 202,184 207,186 213,187 219,188 225,190 230,191 236,192 242,193 248,193 253,194 259,195 265,196 271,196 276,197 282,198 288,198 294,199 299,199 305,200 311,200 317,201 322,201 328,201 334,202 340,202 346,202" stroke-width="2.5"/>
<circle cx="92" cy="64" r="3.5" fill="currentColor"/>
<circle cx="332" cy="202" r="3.5" fill="currentColor"/>
<text x="358" y="208" fill="currentColor" stroke="none">T₁</text>
<text x="358" y="195" fill="currentColor" stroke="none">T₂</text>
<line x1="220" y1="56" x2="250" y2="56" stroke-dasharray="6 4"/>
<text x="258" y="60" fill="currentColor" stroke="none">isotherm</text>
<line x1="220" y1="78" x2="250" y2="78" stroke-width="2.5"/>
<text x="258" y="82" fill="currentColor" stroke="none">adiabat</text>
</svg>
<figcaption>Fig. 5. An adiabat is steeper than an isotherm. During adiabatic compression the gas moves from a lower isotherm (T₁) to a higher one (T₂), so its temperature rises.</figcaption>
</figure>

**Comparison of slopes:** For an isotherm, $PV = \text{constant}$, so $dP/dV = -P/V$. For an adiabat, $PV^{\gamma} = \text{constant}$, so $dP/dV = -\gamma P/V$. Since $\gamma > 1$, the adiabat is steeper than the isotherm at any point (Fig. 5).

### Work done in an adiabatic process

The work done by the gas in an adiabatic change from $(P_i, V_i)$ to $(P_f, V_f)$ is found from equation (10) with $P = K/V^{\gamma}$, where $K = P_iV_i^{\gamma} = P_fV_f^{\gamma}$:

$$
W = \int_{V_i}^{V_f} \frac{K}{V^{\gamma}}\,dV = K\left[\frac{V^{1-\gamma}}{1-\gamma}\right]_{V_i}^{V_f} = \frac{K V_f^{1-\gamma} - K V_i^{1-\gamma}}{1-\gamma}
$$

Since $K V_f^{1-\gamma} = P_f V_f$ and $K V_i^{1-\gamma} = P_i V_i$,

$$
W = \frac{P_i V_i - P_f V_f}{\gamma - 1} \tag{18}
$$

For compression, $P_f V_f > P_i V_i$ and $W$ is negative, meaning work is done on the gas.

### Worked examples

**Example 4.** One mole of an ideal gas at 300 K is compressed isothermally from 20 litres to 10 litres. Find the work done on the gas and the heat given out.

From equation (13), with $Nk = R$ for one mole,

$$
W_{\text{on}} = RT\ln\frac{V_i}{V_f} = (8.314)(300)\ln 2 = (8.314)(300)(0.693) = 1.73 \times 10^{3}\ \text{J}
$$

Since $\Delta U = 0$, the gas gives out heat equal to the work done on it, $1.73 \times 10^{3}$ J.

**Example 5.** In a diesel engine, air at 300 K is compressed adiabatically to one-twentieth of its original volume. Find the final temperature. Take air to be diatomic.

For diatomic air $f = 5$, so $\gamma = 7/5$ and $\gamma - 1 = 0.4$. From $TV^{\gamma - 1} = \text{constant}$,

$$
T_f = T_i\left(\frac{V_i}{V_f}\right)^{\gamma - 1} = (300)(20)^{0.4} = (300)(3.31) = 994\ \text{K}
$$

This temperature is high enough to ignite the fuel sprayed into the cylinder, so a diesel engine needs no spark plug.

## Heat capacities

### Heat capacity and specific heat

**Heat capacity:** The heat capacity $C$ of a body is the amount of heat needed to raise its temperature by one kelvin:

$$
C = \frac{Q}{\Delta T} \tag{19}
$$

Its unit is J K⁻¹. Heat capacity is an extensive quantity. The heat capacity per unit mass is called the **specific heat** $c$ (unit J kg⁻¹ K⁻¹), and the heat capacity per mole is called the **molar heat capacity** (unit J mol⁻¹ K⁻¹).

The heat needed to produce a given rise of temperature depends on what happens to the body while it is heated, because some of the heat may be used to do work. Two conditions are important: constant volume and constant pressure.

### Heat capacity at constant volume

If the volume is kept constant, the work $P\,dV$ is zero, and by the first law all the heat goes into internal energy, $Q = \Delta U$. The **heat capacity at constant volume** is therefore

$$
C_V = \left(\frac{\partial U}{\partial T}\right)_V \tag{20}
$$

The subscript $V$ shows that the volume is held fixed while the derivative is taken. (A partial derivative $\partial/\partial T$ is used because $U$ may depend on more than one variable.)

For a system obeying the equipartition theorem, $U = \frac{f}{2}NkT$, so

$$
C_V = \frac{f}{2}Nk \tag{21}
$$

For one mole, $Nk = R$, and so:

- monatomic gas: $C_V = \frac{3}{2}R = 12.5\ \text{J mol}^{-1}\ \text{K}^{-1}$
- diatomic gas: $C_V = \frac{5}{2}R = 20.8\ \text{J mol}^{-1}\ \text{K}^{-1}$
- elementary solid: $C_V = 3R = 24.9\ \text{J mol}^{-1}\ \text{K}^{-1}$

The result for solids is the **rule of Dulong and Petit**: the molar heat capacity of most solids at room temperature is about $3R$. At low temperatures, heat capacities fall below these values because some degrees of freedom are frozen out.

### Heat capacity at constant pressure

If the pressure is kept constant, the body usually expands as it is heated and does work $P\,\Delta V$ on the surroundings. More heat is then needed for the same rise in temperature. From the first law, $Q = \Delta U + P\,\Delta V$, so the **heat capacity at constant pressure** is

$$
C_P = \left(\frac{\partial U}{\partial T}\right)_P + P\left(\frac{\partial V}{\partial T}\right)_P \tag{22}
$$

The first term is the heat needed to raise the internal energy. The second term is the extra heat needed to do the work of expansion.

### Mayer's relation for an ideal gas

**To prove:** For an ideal gas, $C_P - C_V = Nk$.

For an ideal gas the internal energy depends only on temperature, so $U$ changes by the same amount for a given $\Delta T$ whether the volume or the pressure is kept constant:

$$
\left(\frac{\partial U}{\partial T}\right)_P = \left(\frac{\partial U}{\partial T}\right)_V = C_V
$$

From the ideal gas law, $V = NkT/P$. At constant pressure,

$$
\left(\frac{\partial V}{\partial T}\right)_P = \frac{Nk}{P}
$$

Substituting both results in equation (22),

$$
C_P = C_V + P \cdot \frac{Nk}{P} = C_V + Nk
$$

$$
C_P - C_V = Nk = nR \tag{23}
$$

For one mole, $C_P - C_V = R$. This is known as **Mayer's relation**. For solids and liquids the expansion is very small, so $C_P$ and $C_V$ are nearly equal.

### Ratio of heat capacities

From equations (21) and (23), $C_P = \frac{f}{2}Nk + Nk = \frac{f+2}{2}Nk$. Hence

$$
\frac{C_P}{C_V} = \frac{f+2}{f} = \gamma
$$

This is the same $\gamma$ that appeared in the adiabatic relation $PV^{\gamma} = \text{constant}$.

| Gas | $f$ | $C_V$ (molar) | $C_P$ (molar) | $\gamma$ |
|---|---|---|---|---|
| Monatomic | 3 | $\frac{3}{2}R$ | $\frac{5}{2}R$ | $\frac{5}{3} = 1.67$ |
| Diatomic | 5 | $\frac{5}{2}R$ | $\frac{7}{2}R$ | $\frac{7}{5} = 1.40$ |

### Worked example

**Example 6.** Two moles of helium are heated from 300 K to 400 K. Find the heat required (a) at constant volume and (b) at constant pressure.

Helium is monatomic, so the molar heat capacities are $C_V = \frac{3}{2}R = 12.47$ and $C_P = \frac{5}{2}R = 20.79$ J mol⁻¹ K⁻¹. Here $n = 2$ and $\Delta T = 100$ K.

(a) At constant volume,

$$
Q_V = nC_V\,\Delta T = (2)(12.47)(100) = 2.49 \times 10^{3}\ \text{J}
$$

(b) At constant pressure,

$$
Q_P = nC_P\,\Delta T = (2)(20.79)(100) = 4.16 \times 10^{3}\ \text{J}
$$

The extra $1.66 \times 10^{3}$ J at constant pressure equals $nR\,\Delta T$, the work done by the gas in expanding.

## Latent heat

When ice melts at 0 °C or water boils at 100 °C, heat is absorbed but the temperature does not rise. The heat is used to change the phase. In such a case the heat capacity is effectively infinite, and a different quantity is used.

**Latent heat:** The latent heat $L$ of a substance is the amount of heat needed to change the phase of unit mass of the substance completely, at constant temperature and pressure:

$$
L = \frac{Q}{m} \tag{24}
$$

The unit of latent heat is J kg⁻¹. At atmospheric pressure, the latent heat of fusion of ice is 333 J g⁻¹, that is, $3.33 \times 10^{5}$ J kg⁻¹. The latent heat of vaporization of water at 100 °C is 2260 J g⁻¹, that is, $2.26 \times 10^{6}$ J kg⁻¹.

It is understood that the pressure is constant (normally 1 atm) during the phase change and that no work other than the usual work of expansion is done. Under these conditions, latent heat is the change in a state function called enthalpy, discussed next.

## Enthalpy

### Definition

When a process takes place at constant pressure, the system usually changes its volume and so does work on the surroundings, pushing the atmosphere away. It is convenient to include this work in a single quantity.

**Enthalpy:** The enthalpy $H$ of a system is defined as

$$
H = U + PV \tag{25}
$$

Enthalpy is the energy needed to create the system out of nothing and place it in an environment at pressure $P$: the energy $U$ of the system plus the work $PV$ needed to push the surroundings away to make room for it. Since $U$, $P$ and $V$ are state variables, $H$ is a state function. Its unit is the joule.

### Change of enthalpy at constant pressure

**To show:** At constant pressure, the change in enthalpy equals the heat supplied (when no work other than expansion work is done).

At constant pressure, a change in $H$ is

$$
\Delta H = \Delta U + P\,\Delta V
$$

From the first law, $Q = \Delta U + W$, and the work of expansion at constant pressure is $W = P\,\Delta V$. Therefore

$$
\Delta H = Q \quad (\text{constant } P) \tag{26}
$$

So heat supplied at constant pressure increases the enthalpy, just as heat supplied at constant volume increases the internal energy. For this reason, the latent heat of a phase change and the heat of a chemical reaction at atmospheric pressure are changes in enthalpy, and tables list them as such.

### Heat capacity in terms of enthalpy

Comparing equation (26) with equation (22), the heat capacity at constant pressure can be written as

$$
C_P = \left(\frac{\partial H}{\partial T}\right)_P \tag{27}
$$

This is similar to $C_V = (\partial U/\partial T)_V$. Internal energy is the natural quantity at constant volume, and enthalpy is the natural quantity at constant pressure.

### Worked examples

**Example 7.** How much heat is needed to change 1 g of ice at 0 °C into steam at 100 °C? Take the specific heat of water as 4.186 J g⁻¹ K⁻¹.

The heat is needed in three stages:

- melting the ice at 0 °C: $Q_1 = mL_f = (1)(333) = 333$ J
- heating the water from 0 °C to 100 °C: $Q_2 = mc\,\Delta T = (1)(4.186)(100) = 418.6$ J
- boiling the water at 100 °C: $Q_3 = mL_v = (1)(2260) = 2260$ J

Total heat:

$$
Q = Q_1 + Q_2 + Q_3 = 333 + 418.6 + 2260 = 3.01 \times 10^{3}\ \text{J}
$$

**Example 8.** The enthalpy of vaporization of water at 100 °C and 1 atm is 40.7 kJ per mole. How much of this energy goes into internal energy, and how much into pushing back the atmosphere?

The volume of the vapour is much larger than that of the liquid, so $\Delta V \approx V_{\text{vapour}}$. Treating the vapour as an ideal gas, for one mole,

$$
P\,\Delta V \approx PV_{\text{vapour}} = RT = (8.314)(373) = 3.10 \times 10^{3}\ \text{J}
$$

Then

$$
\Delta U = \Delta H - P\,\Delta V = 40.7 - 3.1 = 37.6\ \text{kJ}
$$

So about 92% of the heat breaks the bonds between molecules and increases the internal energy; only about 8% is used in pushing back the atmosphere.

## Two-state systems

### Why a statistical approach is needed

The first law tells us that energy is conserved, but it does not tell us *which way* a process goes. Heat flows from a hot body to a cold body and never the other way by itself, although either direction would conserve energy. A gas fills its whole container and never collects in one corner by itself. To understand why, we must count the number of ways in which the particles of a system can arrange themselves. The simplest systems for counting are **two-state systems**, in which each particle can be in only one of two states.

### Microstates and macrostates

Consider tossing three coins, labelled 1, 2 and 3. Each coin can show heads (H) or tails (T). The possible outcomes are listed below.

| Number of heads | Outcomes | Number of outcomes |
|---|---|---|
| 3 | HHH | 1 |
| 2 | HHT, HTH, THH | 3 |
| 1 | HTT, THT, TTH | 3 |
| 0 | TTT | 1 |

Two kinds of description are possible.

**Microstate:** A microstate is a complete specification of the state of every individual particle of the system. For the coins, HTH is a microstate: it states that coin 1 is heads, coin 2 is tails and coin 3 is heads.

**Macrostate:** A macrostate is a description of the system in terms of its overall (macroscopic) properties only, without stating the state of each particle. For the coins, "two heads" is a macrostate.

In thermal physics, a microstate specifies the state of every molecule, while a macrostate is specified by quantities such as $U$, $V$ and $N$ that can be measured.

### Multiplicity

**Multiplicity:** The number of microstates corresponding to a given macrostate is called the multiplicity of that macrostate. It is denoted by $\Omega$ (omega).

For three coins, $\Omega(3) = 1$, $\Omega(2) = 3$, $\Omega(1) = 3$ and $\Omega(0) = 1$, where the argument is the number of heads. The total number of microstates is $\Omega(\text{all}) = 2^{3} = 8$.

### Probability of a microstate and of a macrostate

If the coins are fair, each of the 8 microstates is equally likely. The probability of any particular microstate is therefore

$$
\text{probability of a microstate} = \frac{1}{\Omega(\text{all})} = \frac{1}{8}
$$

The probability of a macrostate is the number of microstates in it divided by the total number:

$$
\text{probability of a macrostate} = \frac{\Omega(\text{macrostate})}{\Omega(\text{all})} \tag{28}
$$

For example, the probability of getting two heads is $3/8$. The macrostates with one or two heads are more probable than those with zero or three, simply because they contain more microstates.

### Multiplicity for N coins

For $N$ coins, the total number of microstates is $2^{N}$. The multiplicity of the macrostate with $n$ heads is the number of ways of choosing which $n$ of the $N$ coins show heads. This is the binomial coefficient

$$
\Omega(N, n) = \frac{N!}{n!\,(N-n)!} = \binom{N}{n} \tag{29}
$$

which is read as N choose n. Here $N! = N(N-1)(N-2)\cdots 1$, and $0! = 1$.

**Explanation:** The first head can be any of the $N$ coins, the second any of the remaining $N-1$, and so on, giving $N(N-1)\cdots(N-n+1) = N!/(N-n)!$ choices. But the order in which the $n$ heads are chosen does not matter, so we divide by the $n!$ possible orderings.

**Example 9.** One hundred fair coins are tossed. Find (a) the probability of a particular microstate, (b) the multiplicity of the macrostate with 50 heads, and (c) the probability of getting exactly 50 heads.

(a) The total number of microstates is $2^{100} = 1.27 \times 10^{30}$. The probability of any particular microstate, say all heads, is

$$
\frac{1}{2^{100}} = 7.9 \times 10^{-31}
$$

(b) The multiplicity of the 50-head macrostate is

$$
\Omega(100, 50) = \frac{100!}{50!\,50!} = 1.01 \times 10^{29}
$$

(c) The probability of exactly 50 heads is

$$
\frac{\Omega(100, 50)}{2^{100}} = \frac{1.01 \times 10^{29}}{1.27 \times 10^{30}} = 0.080
$$

Getting all heads is practically impossible, while about 8% of all tosses give exactly 50 heads.

## The two-state paramagnet

### The model

A **paramagnet** is a material whose atoms behave like tiny magnetic dipoles (small bar magnets). In the absence of a magnetic field the dipoles point in random directions. In an external magnetic field they tend to line up with the field.

In the simplest model, called the **ideal two-state paramagnet**, each dipole can point only parallel to the field ("up") or antiparallel to it ("down"), and the dipoles do not interact with one another (Fig. 6). This is a two-state system, like a set of coins.

<figure>
<svg viewBox="0 0 420 170" width="420" style="max-width:100%;height:auto" role="img" aria-label="A row of magnetic dipoles in an upward magnetic field B, some pointing up and some down" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="40" y1="140" x2="40" y2="40"/>
<polygon points="40,30 35,42 45,42" fill="currentColor" stroke="none"/>
<text x="24" y="28" fill="currentColor" stroke="none">B</text>
<line x1="90" y1="120" x2="90" y2="62"/>
<polygon points="90,52 85,64 95,64" fill="currentColor" stroke="none"/>
<line x1="135" y1="120" x2="135" y2="62"/>
<polygon points="135,52 130,64 140,64" fill="currentColor" stroke="none"/>
<line x1="180" y1="52" x2="180" y2="110"/>
<polygon points="180,120 175,108 185,108" fill="currentColor" stroke="none"/>
<line x1="225" y1="120" x2="225" y2="62"/>
<polygon points="225,52 220,64 230,64" fill="currentColor" stroke="none"/>
<line x1="270" y1="52" x2="270" y2="110"/>
<polygon points="270,120 265,108 275,108" fill="currentColor" stroke="none"/>
<line x1="315" y1="120" x2="315" y2="62"/>
<polygon points="315,52 310,64 320,64" fill="currentColor" stroke="none"/>
<line x1="360" y1="120" x2="360" y2="62"/>
<polygon points="360,52 355,64 365,64" fill="currentColor" stroke="none"/>
<text x="140" y="150" fill="currentColor" stroke="none" text-anchor="middle">up: energy −μB</text>
<text x="310" y="150" fill="currentColor" stroke="none" text-anchor="middle">down: energy +μB</text>
</svg>
<figcaption>Fig. 6. An ideal two-state paramagnet in a magnetic field B. Each dipole points either up (parallel to B) or down (antiparallel to B).</figcaption>
</figure>

### Energy of the paramagnet

The energy of a magnetic dipole of moment $\mu$ in a field $B$ is $-\mu B\cos\theta$, where $\theta$ is the angle between the dipole and the field. Hence

- an up dipole, with $\theta = 0$, has energy $-\mu B$,
- a down dipole, with $\theta = 180^\circ$, has energy $+\mu B$.

Let the paramagnet contain $N$ dipoles, of which $N_{\uparrow}$ point up and $N_{\downarrow}$ point down, so that $N_{\uparrow} + N_{\downarrow} = N$. The total energy is

$$
U = \mu B\,(N_{\downarrow} - N_{\uparrow}) = \mu B\,(N - 2N_{\uparrow}) \tag{30}
$$

The total magnetic moment, called the **magnetization**, is

$$
M = \mu\,(N_{\uparrow} - N_{\downarrow}) = -\frac{U}{B}
$$

### Multiplicity of the paramagnet

A microstate of the paramagnet states the direction of every dipole. A macrostate is specified by the total energy $U$, or equivalently by $N_{\uparrow}$. The multiplicity is the number of ways of choosing which $N_{\uparrow}$ of the $N$ dipoles point up:

$$
\Omega(N_{\uparrow}) = \frac{N!}{N_{\uparrow}!\,N_{\downarrow}!} = \frac{N!}{N_{\uparrow}!\,(N-N_{\uparrow})!} \tag{31}
$$

This is the same as equation (29) for coins. The macrostate with all dipoles up has the lowest energy, $-N\mu B$, and only one microstate. Macrostates with about half the dipoles up have energy near zero and by far the largest multiplicity.

**Example 10.** A paramagnet has 4 dipoles in a field $B$. Find the energy and multiplicity of each macrostate.

Using $U = \mu B(N - 2N_{\uparrow})$ with $N = 4$ and $\Omega = 4!/[N_{\uparrow}!(4 - N_{\uparrow})!]$:

| $N_{\uparrow}$ | $N_{\downarrow}$ | $U$ | $\Omega$ |
|---|---|---|---|
| 4 | 0 | $-4\mu B$ | 1 |
| 3 | 1 | $-2\mu B$ | 4 |
| 2 | 2 | $0$ | 6 |
| 1 | 3 | $+2\mu B$ | 4 |
| 0 | 4 | $+4\mu B$ | 1 |

The total number of microstates is $1 + 4 + 6 + 4 + 1 = 16 = 2^{4}$.

## Interacting systems

### Fundamental assumption: equal a priori probability

For coins we assumed that every microstate is equally likely. For a physical system we need a similar assumption. Consider an isolated system with fixed energy, volume and number of particles. Its particles keep exchanging energy among themselves, so the system keeps moving from one microstate to another, all with the same total energy. These are called the **accessible microstates**.

**Principle of equal a priori probability (fundamental assumption of statistical mechanics):** In an isolated system in thermal equilibrium, all accessible microstates are equally probable.

"A priori" means "before investigation": there is no reason to prefer one accessible microstate over another. The principle cannot be proved in general, but all its consequences agree with experiment. It follows that the probability of a macrostate is proportional to its multiplicity, as in equation (28).

### Two interacting paramagnets

Now consider two paramagnets A and B placed in thermal contact, so that they can exchange energy, while the combined system is isolated. Since energy is exchanged by flipping dipoles, the total number of down dipoles $q = q_A + q_B$ is fixed, where $q_A$ and $q_B$ are the numbers of down dipoles in A and B.

Take $N_A = N_B = 4$ and $q = 4$. Each value of $q_A$ is a macrostate of the combined system. For each microstate of A, B can be in any of its own microstates, so the multiplicity of the combined system is the product

$$
\Omega_{\text{total}} = \Omega_A \times \Omega_B \tag{32}
$$

Using equation (31) for each paramagnet:

| $q_A$ | $q_B$ | $\Omega_A$ | $\Omega_B$ | $\Omega_{\text{total}}$ |
|---|---|---|---|---|
| 0 | 4 | 1 | 1 | 1 |
| 1 | 3 | 4 | 4 | 16 |
| 2 | 2 | 6 | 6 | 36 |
| 3 | 1 | 4 | 4 | 16 |
| 4 | 0 | 1 | 1 | 1 |

The total number of accessible microstates of the combined system is $1 + 16 + 36 + 16 + 1 = 70$. By the principle of equal a priori probability, each of these 70 microstates is equally likely. The macrostate $q_A = 2$, in which the energy is shared equally, has probability $36/70 = 0.51$, while the macrostate $q_A = 0$ has probability only $1/70 = 0.014$ (Fig. 7).

<figure>
<svg viewBox="0 0 380 230" width="380" style="max-width:100%;height:auto" role="img" aria-label="Bar graph of total multiplicity against q_A: 1, 16, 36, 16, 1 for q_A from 0 to 4" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<line x1="50" y1="190" x2="350" y2="190"/>
<line x1="50" y1="190" x2="50" y2="20"/>
<polygon points="50,12 45,22 55,22" fill="currentColor" stroke="none"/>
<text x="60" y="20" fill="currentColor" stroke="none">Ω<tspan font-size="10" dy="4">total</tspan></text>
<rect x="80" y="186" width="30" height="4" fill="currentColor" fill-opacity="0.3"/>
<rect x="135" y="122" width="30" height="68" fill="currentColor" fill-opacity="0.3"/>
<rect x="190" y="37" width="30" height="153" fill="currentColor" fill-opacity="0.3"/>
<rect x="245" y="122" width="30" height="68" fill="currentColor" fill-opacity="0.3"/>
<rect x="300" y="186" width="30" height="4" fill="currentColor" fill-opacity="0.3"/>
<text x="95" y="180" fill="currentColor" stroke="none" text-anchor="middle">1</text>
<text x="150" y="116" fill="currentColor" stroke="none" text-anchor="middle">16</text>
<text x="205" y="31" fill="currentColor" stroke="none" text-anchor="middle">36</text>
<text x="260" y="116" fill="currentColor" stroke="none" text-anchor="middle">16</text>
<text x="315" y="180" fill="currentColor" stroke="none" text-anchor="middle">1</text>
<text x="95" y="206" fill="currentColor" stroke="none" text-anchor="middle">0</text>
<text x="150" y="206" fill="currentColor" stroke="none" text-anchor="middle">1</text>
<text x="205" y="206" fill="currentColor" stroke="none" text-anchor="middle">2</text>
<text x="260" y="206" fill="currentColor" stroke="none" text-anchor="middle">3</text>
<text x="315" y="206" fill="currentColor" stroke="none" text-anchor="middle">4</text>
<text x="205" y="225" fill="currentColor" stroke="none" text-anchor="middle">q<tspan font-size="10" dy="4">A</tspan></text>
</svg>
<figcaption>Fig. 7. Multiplicity of the combined system of two paramagnets (4 dipoles each, 4 down dipoles in all) for each way of sharing the energy.</figcaption>
</figure>

### Large systems

When the number of particles is increased, the peak in the multiplicity becomes very much sharper. For two paramagnets of 50 dipoles each, with $q = 50$, the macrostate $q_A = 25$ alone has probability 0.16, and 97% of all microstates have $q_A$ between 20 and 30. The probability of $q_A = 0$ is only about $10^{-29}$.

For a real system with $N \sim 10^{23}$ particles, the width of the peak, compared with its position, is of the order of $1/\sqrt{N} \sim 10^{-11}$. The combined system is then practically certain to be found in, or extremely close to, the macrostate of maximum multiplicity. Deviations from it are far too small to measure.

This explains the one-way behaviour of thermal processes. When two bodies are placed in thermal contact, energy flows between them, and the combined system moves from its initial macrostate to the macrostate of greatest multiplicity. Once there, it stays there. That final macrostate is thermal equilibrium. The flow of heat from hot to cold is simply the system moving towards the most probable macrostate.

## Very large numbers

Thermal physics deals with three kinds of numbers.

- **Small numbers** are ordinary numbers such as 6, 23 or 1000.
- **Large numbers** are numbers such as Avogadro's number, $6 \times 10^{23}$. They are usually obtained by multiplying small numbers together, for example the number of molecules in a gas.
- **Very large numbers** are numbers such as $10^{10^{23}}$. They are obtained by raising a small number to the power of a large number, for example the multiplicity $2^{N}$ of a system of $N \sim 10^{23}$ particles.

Very large numbers behave in an unusual way. Multiplying a very large number by a large number makes almost no difference. For example,

$$
10^{23} \times 10^{10^{23}} = 10^{10^{23} + 23} \approx 10^{10^{23}}
$$

because $23$ is negligible compared with $10^{23}$. So when we work with very large numbers, factors that are only large numbers can often be ignored.

Very large numbers are easier to handle through their logarithms. The natural logarithm of a very large number is a large number. For example, $\ln 10^{10^{23}} = 10^{23}\ln 10 = 2.3 \times 10^{23}$. This is why entropy, defined below, uses the logarithm of the multiplicity.

## Stirling's approximation

The multiplicities in equations (29) and (31) contain factorials of large numbers, which are very difficult to calculate directly. They are evaluated using **Stirling's approximation**:

$$
N! \approx N^{N} e^{-N} \sqrt{2\pi N} \tag{33}
$$

The approximation becomes more accurate as $N$ increases. For $N = 10$, equation (33) gives $3.599 \times 10^{6}$, while the exact value is $3.629 \times 10^{6}$, an error of less than 1%.

Taking the natural logarithm of equation (33) gives $\ln N! \approx N\ln N - N + \frac{1}{2}\ln(2\pi N)$. When $N$ is large, the last term is very small compared with the others and can be dropped:

$$
\ln N! \approx N\ln N - N \tag{34}
$$

**Example 11.** Use Stirling's approximation to find $\ln 100!$.

From equation (34),

$$
\ln 100! \approx 100\ln 100 - 100 = 100(4.605) - 100 = 360.5
$$

The exact value is 363.7, so even for $N = 100$ the simple form is accurate to about 1%. Equation (33) in full gives 363.7.

**Example 12.** Show that for a large two-state system with $N$ particles, the multiplicity of the macrostate with $N/2$ particles in each state is approximately $2^{N}$, to the accuracy of equation (34).

From equation (29),

$$
\ln\Omega = \ln N! - 2\ln\left(\frac{N}{2}\right)!
$$

Using equation (34) for each factorial,

$$
\ln\Omega \approx N\ln N - N - 2\left[\frac{N}{2}\ln\frac{N}{2} - \frac{N}{2}\right]
$$

$$
\ln\Omega \approx N\ln N - N - N\ln\frac{N}{2} + N = N\ln\frac{N}{N/2} = N\ln 2
$$

Hence $\Omega \approx 2^{N}$. Almost all of the $2^{N}$ microstates lie close to the half-and-half macrostate; the factors left out by equation (34) are only large numbers.

## Entropy

### Definition of entropy

The multiplicity of a macroscopic system is a very large number, and the multiplicity of a combined system is the product of the separate multiplicities, as in equation (32). It is convenient to work with the logarithm of the multiplicity instead.

**Entropy:** The entropy $S$ of a system in a given macrostate is defined as Boltzmann's constant times the natural logarithm of the multiplicity of that macrostate:

$$
S = k\ln\Omega \tag{35}
$$

This relation, due to Boltzmann, connects a macroscopic quantity, entropy, with the microscopic count of microstates. The unit of entropy is J K⁻¹, the same as that of $k$.

### Properties of entropy

1. **Entropy is a measure of the number of microstates.** The larger the multiplicity, the larger the entropy. Loosely, entropy measures the disorder of a system: a disordered arrangement can be realised in many more ways than an ordered one.
2. **Entropy is additive.** For two systems A and B, $\Omega_{\text{total}} = \Omega_A\Omega_B$. Since the logarithm of a product is the sum of the logarithms,

$$
S_{\text{total}} = k\ln(\Omega_A\Omega_B) = k\ln\Omega_A + k\ln\Omega_B = S_A + S_B \tag{36}
$$

So entropy is an extensive quantity, like energy and volume.

3. **Entropy is a state function.** It depends only on the macrostate, through $\Omega$, and not on how the system reached it.
4. **Entropy has manageable values.** The very large number $\Omega$ becomes a moderate number when we take its logarithm and multiply by the small number $k$.

### Worked examples

**Example 13.** Find the entropy of a paramagnet of 100 dipoles in the macrostate with 50 dipoles up.

From Example 9, $\Omega = 1.01 \times 10^{29}$, so $\ln\Omega = 66.8$. Then

$$
S = k\ln\Omega = (1.381 \times 10^{-23})(66.8) = 9.22 \times 10^{-22}\ \text{J K}^{-1}
$$

**Example 14 (free expansion).** A gas of $N$ molecules is confined to one half of an insulated box by a partition. The partition is removed and the gas expands freely to fill the whole box (Fig. 8). Find the change in entropy.

<figure>
<svg viewBox="0 0 440 150" width="440" style="max-width:100%;height:auto" role="img" aria-label="Free expansion: gas in the left half of a box with a partition, then filling the whole box after the partition is removed" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="13">
<rect x="20" y="20" width="170" height="90" stroke-width="3"/>
<line x1="105" y1="20" x2="105" y2="110" stroke-width="3"/>
<circle cx="40" cy="40" r="3" fill="currentColor"/><circle cx="70" cy="55" r="3" fill="currentColor"/><circle cx="50" cy="80" r="3" fill="currentColor"/><circle cx="88" cy="90" r="3" fill="currentColor"/><circle cx="85" cy="35" r="3" fill="currentColor"/><circle cx="35" cy="100" r="3" fill="currentColor"/>
<text x="62" y="130" fill="currentColor" stroke="none" text-anchor="middle">gas</text>
<text x="148" y="130" fill="currentColor" stroke="none" text-anchor="middle">vacuum</text>
<line x1="200" y1="65" x2="232" y2="65"/>
<polygon points="240,65 230,60 230,70" fill="currentColor" stroke="none"/>
<rect x="250" y="20" width="170" height="90" stroke-width="3"/>
<circle cx="270" cy="40" r="3" fill="currentColor"/><circle cx="320" cy="60" r="3" fill="currentColor"/><circle cx="290" cy="90" r="3" fill="currentColor"/><circle cx="360" cy="35" r="3" fill="currentColor"/><circle cx="395" cy="80" r="3" fill="currentColor"/><circle cx="345" cy="98" r="3" fill="currentColor"/>
<text x="335" y="130" fill="currentColor" stroke="none" text-anchor="middle">after the partition is removed</text>
</svg>
<figcaption>Fig. 8. Free expansion of a gas into a vacuum. The volume available to each molecule doubles.</figcaption>
</figure>

Before expansion, each molecule can be anywhere in the volume $V$. After expansion, each molecule has twice as much volume available, and so twice as many possible positions. The number of positions available to one molecule is proportional to the volume, so for $N$ independent molecules the multiplicity is proportional to $V^{N}$. Doubling the volume multiplies the multiplicity by $2^{N}$:

$$
\Omega_f = 2^{N}\,\Omega_i
$$

The change in entropy is

$$
\Delta S = k\ln\Omega_f - k\ln\Omega_i = k\ln\frac{\Omega_f}{\Omega_i} = k\ln 2^{N} = Nk\ln 2
$$

For one mole, $Nk = R$, so

$$
\Delta S = R\ln 2 = (8.314)(0.693) = 5.76\ \text{J K}^{-1}
$$

No heat enters the gas and no work is done, so its energy and temperature do not change. Yet its entropy increases. The gas will never return to one half of the box by itself, because that macrostate has $2^{N}$ times fewer microstates. In general, for an expansion from $V_i$ to $V_f$ at constant energy, $\Delta S = Nk\ln(V_f/V_i)$.

## Second law of thermodynamics

### Statement in terms of entropy

We have seen that a system left to itself moves towards the macrostate of greatest multiplicity and then stays there. Since entropy is $k\ln\Omega$, this means that the entropy increases until it reaches its maximum value.

**Second law of thermodynamics:** The entropy of an isolated system never decreases. It increases in any spontaneous process and remains constant once the system reaches equilibrium:

$$
\Delta S \geq 0 \quad (\text{isolated system}) \tag{37}
$$

**Explanation:** The second law is a law of probability, not an absolute law like the conservation of energy. A decrease in the entropy of an isolated system is not strictly impossible. But for a system of about $10^{23}$ particles, the probability of any measurable decrease is so small that it would never be observed, even in a time much longer than the age of the universe. For practical purposes the law is exact.

**Consequences:**

1. **Direction of heat flow.** When two bodies at different temperatures are in contact, the total entropy is greatest when energy is shared in the equilibrium way. So heat flows from the hotter body to the colder body until their temperatures become equal, and never the other way by itself.
2. **Arrow of time.** The second law gives a direction to natural processes. A film of a gas spreading out looks natural; the same film run backwards, with the gas collecting in one corner, does not.
3. **Equilibrium.** An isolated system is in equilibrium when its entropy is maximum.

The entropy of a part of a system can decrease, as when water freezes in a refrigerator. But this is always accompanied by a larger increase in the entropy of the surroundings, so the total entropy increases.

### Other statements of the second law

The second law was first stated in terms of heat engines and refrigerators, which are studied in the next module. Two classical statements are often asked in examinations:

**Kelvin–Planck statement:** It is impossible to construct a device which, working in a cycle, takes heat from a single reservoir and converts it completely into work.

**Clausius statement:** It is impossible to construct a device which, working in a cycle, transfers heat from a colder body to a hotter body without any other effect.

Both statements follow from the entropy statement, and the three are equivalent.

## Reversible and irreversible processes

### Reversible process

**Reversible process:** A process is reversible if it can be retraced in the opposite direction, so that the system and its surroundings pass through the same states in reverse order and both return exactly to their initial states.

**Conditions for reversibility:**

1. The process must be quasi-static, so that the system is in equilibrium at every stage.
2. There must be no friction, viscosity, electrical resistance or other dissipative effect, which would turn work into heat.
3. Heat must flow only between bodies whose temperatures differ by an infinitesimal amount.

A reversible process is an idealisation. It can be approached but never exactly achieved, since a truly quasi-static process would take infinite time. Examples that are nearly reversible are the very slow isothermal or adiabatic compression of a gas by a frictionless piston, and the slow melting of ice in contact with water at 0 °C.

In terms of entropy, a reversible process is one in which the total entropy of the system and its surroundings does not change:

$$
\Delta S_{\text{total}} = 0 \quad (\text{reversible process})
$$

### Irreversible process

**Irreversible process:** A process that cannot be retraced so that both the system and the surroundings return to their original states is called irreversible.

All natural processes are irreversible. Examples include:

- flow of heat from a hot body to a cold body through a finite temperature difference,
- free expansion of a gas into a vacuum,
- mixing of two different gases,
- conversion of work into heat by friction,
- passage of an electric current through a resistor (Joule heating),
- a sudden (fast) compression or expansion of a gas.

In an irreversible process, the total entropy of the system and its surroundings increases:

$$
\Delta S_{\text{total}} > 0 \quad (\text{irreversible process})
$$

The increase in entropy shows that the multiplicity of the combined system has grown. Returning to the initial state would require the system to move to a macrostate of much lower multiplicity, which never happens by itself. This is why such processes are irreversible.

### Comparison of reversible and irreversible processes

| Reversible process | Irreversible process |
|---|---|
| Can be retraced exactly in the reverse direction. | Cannot be retraced exactly. |
| Takes place infinitely slowly (quasi-static). | Takes place at a finite speed. |
| The system is in equilibrium at every stage. | The system is not in equilibrium at intermediate stages. |
| No dissipative effects such as friction. | Dissipative effects are usually present. |
| Heat flows across an infinitesimal temperature difference. | Heat flows across a finite temperature difference. |
| Total entropy remains constant. | Total entropy increases. |
| Can be shown by a continuous curve on a PV diagram. | Intermediate states cannot be shown on a PV diagram. |
| An idealisation. | All natural processes. |

## Questions

### Short answer type questions

1. Distinguish between an isolated system, a closed system and an open system.
2. What are intensive and extensive variables? Give two examples of each.
3. What is meant by thermodynamic equilibrium? What conditions must be satisfied for it?
4. What is a state function? Is heat a state function? Explain.
5. Distinguish between adiabatic and diathermic walls.
6. What is a quasi-static process?
7. State the zeroth law of thermodynamics. How does it lead to the concept of temperature?
8. Write the ideal gas law in terms of the number of molecules. Define each symbol.
9. Show that the average translational kinetic energy of a molecule of an ideal gas is proportional to its absolute temperature.
10. State the equipartition theorem. What is a quadratic degree of freedom?
11. How many degrees of freedom does a diatomic gas molecule have at room temperature? Why is vibration not counted?
12. Distinguish between heat and work.
13. State the first law of thermodynamics and explain the sign convention for heat and work.
14. Why does a gas cool when it expands adiabatically?
15. Show that the work done by a gas in a quasi-static process is equal to the area under the curve on a PV diagram.
16. Define heat capacity at constant volume and heat capacity at constant pressure. Why is $C_P$ greater than $C_V$ for a gas?
17. State the rule of Dulong and Petit.
18. Define latent heat. Give its SI unit.
19. Define enthalpy. Show that the change in enthalpy at constant pressure equals the heat supplied.
20. Distinguish between a microstate and a macrostate with an example.
21. Define multiplicity. What is the multiplicity of the macrostate with 2 heads when 4 coins are tossed?
22. State the principle of equal a priori probability.
23. Write Stirling's approximation for $N!$ and for $\ln N!$.
24. Write Boltzmann's relation between entropy and multiplicity. What is the unit of entropy?
25. Show that entropy is an additive quantity.
26. State the second law of thermodynamics in terms of entropy.
27. State the Kelvin–Planck and Clausius statements of the second law.
28. What is a reversible process? State the conditions for a process to be reversible.
29. Give four examples of irreversible processes.

### Short essay type questions

1. Using a simple model of a molecule moving in a cylinder, show that $PV = Nm\overline{v_x^2}$ for an ideal gas. Hence show that the average translational kinetic energy of a molecule is $\frac{3}{2}kT$.
2. State the equipartition theorem. Using it, find the thermal energy and the molar heat capacity at constant volume of (a) a monatomic gas, (b) a diatomic gas and (c) an elementary solid.
3. Derive an expression for the work done on an ideal gas when it is compressed isothermally from volume $V_i$ to $V_f$. How much heat flows out of the gas?
4. Derive an expression for the work done by an ideal gas in a quasi-static adiabatic expansion from $(P_i, V_i)$ to $(P_f, V_f)$.
5. Show that for an ideal gas $C_P - C_V = Nk$, and that $C_P/C_V = (f+2)/f$.
6. Explain the concept of enthalpy. Show that $C_P = (\partial H/\partial T)_P$.
7. Explain the ideal two-state paramagnet. Obtain expressions for its energy and for the multiplicity of a macrostate with $N_{\uparrow}$ dipoles up.
8. Two paramagnets A and B, each of 4 dipoles, share 4 down dipoles between them. Tabulate the multiplicity of each macrostate of the combined system. What is the most probable macrostate and its probability?
9. Explain why the entropy of a gas increases in a free expansion. Show that the entropy change is $Nk\ln 2$ when the volume doubles.
10. Compare reversible and irreversible processes.
11. **Problem:** Calculate the rms speed of oxygen molecules at 27 °C. The molar mass of oxygen is 32 g mol⁻¹.
12. **Problem:** Two moles of an ideal gas at 300 K expand isothermally to three times their initial volume. Find the work done by the gas and the heat absorbed.
13. **Problem:** A diatomic gas at 27 °C is compressed adiabatically to one-eighth of its original volume. Find its final temperature.
14. **Problem:** Find the heat needed to convert 10 g of ice at 0 °C into steam at 100 °C. Latent heat of fusion of ice is 333 J g⁻¹, latent heat of vaporization of water is 2260 J g⁻¹ and the specific heat of water is 4.186 J g⁻¹ K⁻¹.
15. **Problem:** Ten fair coins are tossed. Find the probability of getting (a) all heads and (b) exactly five heads.
16. **Problem:** Use Stirling's approximation to calculate $\ln 50!$ and compare it with the exact value, 148.5.
17. **Problem:** One mole of an ideal gas expands freely into a vacuum so that its volume becomes four times the original volume. Find the change in its entropy.

### Essay type questions

1. State and explain the first law of thermodynamics. Derive an expression for compression work and apply it to obtain the work done in the isothermal compression of an ideal gas. Show that for a quasi-static adiabatic process of an ideal gas $PV^{\gamma} = \text{constant}$, and explain why an adiabat is steeper than an isotherm.
2. Define heat capacity at constant volume and at constant pressure. Obtain the relation between them for an ideal gas. Use the equipartition theorem to find their values for monatomic and diatomic gases. Explain latent heat and enthalpy, and show that the heat supplied at constant pressure equals the change in enthalpy.
3. Explain the concepts of microstate, macrostate and multiplicity using a two-state system. Discuss the ideal two-state paramagnet. Explain, with an example of two interacting systems, how the principle of equal a priori probability leads to a most probable macrostate, and why the peak becomes very sharp for large systems.
4. Define entropy in terms of multiplicity. Show that entropy is additive. State and explain the second law of thermodynamics, and use it to explain the direction of heat flow and the free expansion of a gas.
5. Explain reversible and irreversible processes with examples. State the conditions for reversibility. How does the entropy of the universe change in each type of process? Compare the two types of process.
