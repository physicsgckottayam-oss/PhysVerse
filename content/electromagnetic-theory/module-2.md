---
course: Electromagnetic Theory
module: 2
title: Magnetostatics
---

# Module 2: Magnetostatics

Moving electric charges produce magnetic fields. A magnetic field can exert forces on moving charges and current-carrying conductors. Magnetostatics is the branch of physics that deals with magnetic fields produced by steady electric currents, which do not change with time. Just as Coulomb's law and Gauss's law are used to study electrostatic fields, the Biot–Savart law and Ampère's law are used to study magnetostatic fields.

## 2.1 Lorentz force law, magnetic fields and currents

### Magnetic field and magnetic force

A magnetic field is produced by moving charges, electric currents and magnetic materials. It is represented by the vector $\mathbf B$, called magnetic flux density. Its SI unit is tesla (T). The tangent to a magnetic field line gives the direction of the field. Magnetic field lines have no starting or ending points within space; they may form closed curves or extend indefinitely.

A particle of charge $q$ moving with velocity $\mathbf v$ in a magnetic field experiences the force

$$
\boxed{\mathbf F_m=q(\mathbf v\times\mathbf B)}\tag{1}
$$

$$
\boxed{F_m=|q|vB\sin\theta}\tag{2}
$$

Here $\theta$ is the angle between the velocity and field. The direction is given by the right-hand rule for the cross product, reversed for a negative charge. The force is perpendicular to both $\mathbf v$ and $\mathbf B$. It is zero for motion parallel or antiparallel to the field or for a stationary charge, and maximum ($|q|vB$) for perpendicular motion.

For perpendicular motion $B=F_m/(|q|v)$, so $1\ \text T=1\ \text{N A}^{-1}\text{m}^{-1}=1\ \text{Wb m}^{-2}$.

## Lorentz force law

When both electric and magnetic fields are present, the electric force $q\mathbf E$ and magnetic force $q(\mathbf v\times\mathbf B)$ add. The total force is given by the **Lorentz force law**:

$$
\boxed{\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)}\tag{3}
$$

The electric force acts along or opposite to the electric field according to the sign of the charge. The magnetic force is perpendicular to the instantaneous velocity.

### Work done by a magnetic field

The instantaneous rate of doing work is $dW/dt=\mathbf F\cdot\mathbf v$. For the magnetic force,

$$
\frac{dW}{dt}=q(\mathbf v\times\mathbf B)\cdot\mathbf v.
$$

The cross product is perpendicular to $\mathbf v$, so its dot product with $\mathbf v$ is zero.

$$
\boxed{\frac{dW}{dt}=0}\tag{4}
$$

A magnetic field does no work on an individual moving charge. It can change the direction of motion but cannot change speed or kinetic energy.

| Electric force | Magnetic force |
|---|---|
| $q\mathbf E$ | $q(\mathbf v\times\mathbf B)$ |
| Acts on stationary and moving charges. | Acts only on moving charges. |
| Independent of velocity. | Depends on velocity. |
| Along or opposite to field. | Perpendicular to velocity and field. |
| Can change kinetic energy. | Cannot change kinetic energy. |

## Motion of a charged particle in a uniform magnetic field

Consider a nonrelativistic particle of mass $m$ and charge $q$ moving with speed $v$ perpendicular to a uniform field $\mathbf B$. Since the magnetic force is perpendicular to velocity, it changes the direction of motion without changing speed. The resulting path is circular.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" width="400" style="max-width:100%;height:auto" role="img" aria-label="Circular motion of a positive charge in a uniform magnetic field directed out of the page. The force is towards the centre." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><circle cx="50" cy="35" r="7" /><circle cx="50" cy="35" r="3" fill="currentColor" stroke="none"/><circle cx="50" cy="95" r="7" /><circle cx="50" cy="95" r="3" fill="currentColor" stroke="none"/><circle cx="50" cy="155" r="7" /><circle cx="50" cy="155" r="3" fill="currentColor" stroke="none"/><circle cx="50" cy="215" r="7" /><circle cx="50" cy="215" r="3" fill="currentColor" stroke="none"/><circle cx="110" cy="35" r="7" /><circle cx="110" cy="35" r="3" fill="currentColor" stroke="none"/><circle cx="110" cy="95" r="7" /><circle cx="110" cy="95" r="3" fill="currentColor" stroke="none"/><circle cx="110" cy="155" r="7" /><circle cx="110" cy="155" r="3" fill="currentColor" stroke="none"/><circle cx="110" cy="215" r="7" /><circle cx="110" cy="215" r="3" fill="currentColor" stroke="none"/><circle cx="170" cy="35" r="7" /><circle cx="170" cy="35" r="3" fill="currentColor" stroke="none"/><circle cx="170" cy="95" r="7" /><circle cx="170" cy="95" r="3" fill="currentColor" stroke="none"/><circle cx="170" cy="155" r="7" /><circle cx="170" cy="155" r="3" fill="currentColor" stroke="none"/><circle cx="170" cy="215" r="7" /><circle cx="170" cy="215" r="3" fill="currentColor" stroke="none"/><circle cx="230" cy="35" r="7" /><circle cx="230" cy="35" r="3" fill="currentColor" stroke="none"/><circle cx="230" cy="95" r="7" /><circle cx="230" cy="95" r="3" fill="currentColor" stroke="none"/><circle cx="230" cy="155" r="7" /><circle cx="230" cy="155" r="3" fill="currentColor" stroke="none"/><circle cx="230" cy="215" r="7" /><circle cx="230" cy="215" r="3" fill="currentColor" stroke="none"/><circle cx="290" cy="35" r="7" /><circle cx="290" cy="35" r="3" fill="currentColor" stroke="none"/><circle cx="290" cy="95" r="7" /><circle cx="290" cy="95" r="3" fill="currentColor" stroke="none"/><circle cx="290" cy="155" r="7" /><circle cx="290" cy="155" r="3" fill="currentColor" stroke="none"/><circle cx="290" cy="215" r="7" /><circle cx="290" cy="215" r="3" fill="currentColor" stroke="none"/><circle cx="350" cy="35" r="7" /><circle cx="350" cy="35" r="3" fill="currentColor" stroke="none"/><circle cx="350" cy="95" r="7" /><circle cx="350" cy="95" r="3" fill="currentColor" stroke="none"/><circle cx="350" cy="155" r="7" /><circle cx="350" cy="155" r="3" fill="currentColor" stroke="none"/><circle cx="350" cy="215" r="7" /><circle cx="350" cy="215" r="3" fill="currentColor" stroke="none"/><circle cx="200" cy="130" r="68" stroke-width="2" stroke-dasharray="5 3"/><circle cx="200" cy="130" r="3" fill="currentColor" stroke="none"/><text x="188" y="145" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">O</text><line x1="200.00" y1="130.00" x2="200.00" y2="62.00" /><text x="188" y="101" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">r</text><circle cx="200" cy="62" r="7" fill="white"/><text x="186" y="53" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">+q</text><line x1="200.00" y1="62.00" x2="282.00" y2="62.00" stroke-width="2"/><polygon points="282.00,62.00 274.00,65.30 274.00,58.70" fill="currentColor" stroke="none"/><text x="286" y="53" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">v</text><line x1="200.00" y1="70.00" x2="200.00" y2="116.00" stroke-width="2"/><polygon points="200.00,116.00 196.70,108.00 203.30,108.00" fill="currentColor" stroke="none"/><text x="214" y="104" text-anchor="start" font-size="14" fill="currentColor" stroke="none">F</text><text x="200" y="253" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">B out of the page (⊙)</text></svg>
<figcaption>Fig. 1. Circular motion of a positive charge in a uniform magnetic field directed out of the page. The force is towards the centre.</figcaption>
</figure>

The magnetic force provides the centripetal force:

$$
|q|vB=\frac{mv^2}{r}.
$$

Cancelling $v$ and rearranging,

$$
\boxed{r=\frac{mv}{|q|B}}\tag{5}
$$

The radius increases with mass and speed and decreases with field strength. Charges of opposite sign but equal mass and speed circulate in opposite directions with equal radii.

The time period is $T=2\pi r/v$. Substituting the radius,

$$
\boxed{T=\frac{2\pi m}{|q|B}}\tag{6}
$$

The frequency and angular frequency are

$$
\boxed{f=\frac{|q|B}{2\pi m}}\tag{7}
$$

$$
\boxed{\omega=\frac{|q|B}{m}}\tag{8}
$$

For motion at an angle $\theta$ to the field, resolve velocity into $v_\parallel=v\cos\theta$ and $v_\perp=v\sin\theta$. The parallel component remains unchanged, while the perpendicular component produces circular motion. Their combination is a helix about the field direction, of radius

$$
\boxed{r=\frac{mv_\perp}{|q|B}}\tag{9}
$$

### Worked examples

**Example 1.** A proton of charge $1.602\times10^{-19}$ C moves at $2\times10^6\ \text{m s}^{-1}$ perpendicular to a field of $0.50$ T.

$$
F_m=qvB=(1.602\times10^{-19})(2\times10^6)(0.50)=\boxed{1.602\times10^{-13}\ \text N}.
$$

**Example 2.** An electron of mass $9.11\times10^{-31}$ kg moves at $10^6\ \text{m s}^{-1}$ perpendicular to a field of $0.01$ T.

$$
r=\frac{m_ev}{eB}=\frac{(9.11\times10^{-31})(10^6)}{(1.602\times10^{-19})(0.01)}=\boxed{5.69\times10^{-4}\ \text m}.
$$

The radius is $0.569$ mm.

## Electric current

Electric current is the rate of flow of electric charge through a cross-section:

$$
\boxed{I=\frac{dq}{dt}}\tag{10}
$$

Its SI unit is ampere (A). The conventional current direction is the direction of positive charge flow, opposite to electron motion in a metallic conductor.

A steady current is independent of time. In magnetostatics there is no accumulation or depletion of charge at any point, and the magnetic field is independent of time.

### Line current, surface current and volume current

In a very thin wire, current is treated as a line current $I$. A small vector element $d\mathbf l$ is directed along conventional current; $I\,d\mathbf l$ is called a current element, with unit A m.

Surface current density $\mathbf K$ is current per unit width perpendicular to its direction along the surface. For a uniform current flowing across width $w$,

$$
\boxed{K=\frac Iw}\tag{11}
$$

The unit is $\text{A m}^{-1}$. If a surface has signed moving charge density $\sigma$ and velocity $\mathbf v$, in time $dt$ the charge crossing width $w$ is $dq=\sigma wv\,dt$. Thus $I=\sigma wv$ and $K=\sigma v$ in the signed direction of motion. In vector form,

$$
\boxed{\mathbf K=\sigma\mathbf v}\tag{12}
$$

Volume current density $\mathbf J$ is current per unit cross-sectional area perpendicular to flow. For uniform normal current,

$$
\boxed{J=\frac IA}\tag{13}
$$

Its SI unit is $\text{A m}^{-2}$. If the volume density of moving charges is $\rho$, the charges travel a distance $vdt$ in time $dt$. Through area $A$ the charge crossing is $dq=\rho Av\,dt$, giving $I=\rho Av$. Dividing by $A$ gives the signed current density. In vector form,

$$
\boxed{\mathbf J=\rho\mathbf v}\tag{14}
$$

If there are $n$ carriers per unit volume, each of charge $q$, then $\rho=nq$ and

$$
\boxed{\mathbf J=nq\mathbf v}\tag{15}
$$

For electrons $q=-e$, so conventional current density is opposite to their velocity. Add individual current densities if several types of carriers are present.

### Current through an arbitrary surface

For an oriented element $d\mathbf S=\hat{\mathbf n}dS$, the current is $dI=\mathbf J\cdot d\mathbf S$. Therefore,

$$
\boxed{I=\iint_S\mathbf J\cdot d\mathbf S}\tag{16}
$$

For a steady current, the total outward current from a closed volume is zero. Using the divergence theorem,

$$
\oiint_S\mathbf J\cdot d\mathbf S=\iiint_V\nabla\cdot\mathbf J\,dV=0.
$$

Since this holds for arbitrary volumes,

$$
\boxed{\nabla\cdot\mathbf J=0}\tag{17}
$$

The steady current density is solenoidal. This is the steady-current form of charge conservation.

| Distribution | Quantity | SI unit |
|---|---|---|
| Line | $I$ | A |
| Surface | $\mathbf K$ | A/m |
| Volume | $\mathbf J$ | A/m² |

**Worked example.** A wire of cross-sectional area $2\times10^{-6}\ \text m^2$ carries 4 A. For uniform current density, $J=4/(2\times10^{-6})=\boxed{2\times10^6\ \text{A m}^{-2}}$.

## Magnetic force on a current-carrying conductor

For a thin wire of cross-sectional area $A$, a small length $dl$ contains $nA\,dl$ moving carriers. Each experiences $q(\mathbf v\times\mathbf B)$. The total magnetic force is

$$
\begin{aligned}d\mathbf F&=nA\,dl\,q(\mathbf v\times\mathbf B)\\&=(nq\mathbf v)A\,dl\times\mathbf B\\&=(\mathbf J A\,dl)\times\mathbf B.\end{aligned}
$$

Since $\mathbf J A\,dl=I\,d\mathbf l$, where the vector length is along conventional current,

$$
\boxed{d\mathbf F=I\,d\mathbf l\times\mathbf B}\tag{18}
$$

For a straight wire in a uniform field, integrate over the wire. Since the field is constant and $\int_Ld\mathbf l=\mathbf L$,

$$
\boxed{\mathbf F=I(\mathbf L\times\mathbf B)}\tag{19}
$$

$$
\boxed{F=BIL\sin\theta}\tag{20}
$$

Here $\theta$ is the angle between the current and field. For arbitrary line, surface and volume currents,

$$
\boxed{\mathbf F=I\int_Ld\mathbf l\times\mathbf B}\tag{21}
$$

$$
\boxed{\mathbf F=\iint_S(\mathbf K\times\mathbf B)\,dS}\tag{22}
$$

$$
\boxed{\mathbf F=\iiint_V(\mathbf J\times\mathbf B)\,dV}\tag{23}
$$

The magnetic force per unit volume is

$$
\boxed{\mathbf f_m=\mathbf J\times\mathbf B}\tag{24}
$$

**Worked example.** A straight wire of length $0.40$ m carries 5 A perpendicular to a $0.20$ T field. The force is $F=(0.20)(5)(0.40)=\boxed{0.40\ \text N}$, perpendicular to both the conductor and the field.

## 2.2 Biot–Savart law and magnetic field of steady currents

## Biot–Savart law

Consider a thin wire carrying steady current $I$. A small current element $I\,d\mathbf l'$ is at source position $\mathbf r'$. The observation point is $\mathbf r$. Define $\boldsymbol{\mathcal R}=\mathbf r-\mathbf r'$, $\mathcal R=|\boldsymbol{\mathcal R}|$, and $\hat{\boldsymbol{\mathcal R}}=\boldsymbol{\mathcal R}/\mathcal R$.

According to the Biot–Savart law, the magnetic field contribution of this element is

$$
\boxed{d\mathbf B=\frac{\mu_0}{4\pi}\frac{I\,d\mathbf l'\times\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}}\tag{25}
$$

The permeability of free space is approximately $\mu_0=4\pi\times10^{-7}\ \text{H m}^{-1}=4\pi\times10^{-7}\ \text{N A}^{-2}$. The magnitude is

$$
\boxed{dB=\frac{\mu_0}{4\pi}\frac{I\,dl'\sin\theta}{\mathcal R^2}}\tag{26}
$$

The angle $\theta$ is between the current element and displacement. The field direction is perpendicular to their plane according to the right-hand rule.

By superposition, integrate over the wire:

$$
\boxed{\mathbf B(\mathbf r)=\frac{\mu_0 I}{4\pi}\int_L\frac{d\mathbf l'\times\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}}\tag{27}
$$

$$
\boxed{\mathbf B(\mathbf r)=\frac{\mu_0 I}{4\pi}\int_L\frac{d\mathbf l'\times(\mathbf r-\mathbf r')}{|\mathbf r-\mathbf r'|^3}}\tag{28}
$$

Primed coordinates refer to the sources. For surface and volume currents replace $I\,d\mathbf l'$ by $\mathbf K\,dS'$ or $\mathbf J\,dV'$:

$$
\boxed{\mathbf B=\frac{\mu_0}{4\pi}\iint_S\frac{\mathbf K(\mathbf r')\times\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}\,dS'}\tag{29}
$$

$$
\boxed{\mathbf B=\frac{\mu_0}{4\pi}\iiint_V\frac{\mathbf J(\mathbf r')\times\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}\,dV'}\tag{30}
$$

These expressions apply to steady currents.

| Coulomb's law for electric field | Biot–Savart law for magnetic field |
|---|---|
| Source is charge. | Source is steady current. |
| Element $dq$. | Element $I\,dl'$. |
| Constant $1/(4\pi\varepsilon_0)$. | Constant $\mu_0/(4\pi)$. |
| Magnitude proportional to $1/\mathcal R^2$. | Magnitude proportional to $\sin\theta/\mathcal R^2$. |
| Along or opposite to displacement. | Perpendicular to current element and displacement. |

## Magnetic field due to a straight current-carrying wire

A straight wire lies along the $z$-axis and carries steady current $I$ in the positive $z$-direction. Point $P$ is at perpendicular distance $s$ from the wire, on the positive $x$-axis. The foot of the perpendicular is the origin $O$. The lower and upper ends of the segment have coordinates $-a$ and $b$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 250" width="430" style="max-width:100%;height:auto" role="img" aria-label="Biot–Savart law for a straight wire carrying current upwards. P is a perpendicular distance s from the wire; the field contribution at P is into the page." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="105.00" y1="32.00" x2="105.00" y2="220.00" stroke-width="3"/><line x1="105.00" y1="212.00" x2="105.00" y2="177.00" stroke-width="2"/><polygon points="105.00,177.00 108.30,185.00 101.70,185.00" fill="currentColor" stroke="none"/><text x="88" y="195" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">I</text><text x="93" y="31" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">b</text><text x="89" y="235" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">−a</text><circle cx="105" cy="153" r="3" fill="currentColor" stroke="none"/><text x="91" y="166" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">O</text><line x1="105.00" y1="153.00" x2="295.00" y2="153.00" stroke-dasharray="4 3"/><text x="200" y="169" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">s</text><circle cx="295" cy="153" r="3" fill="currentColor" stroke="none"/><text x="307" y="158" text-anchor="start" font-size="14" fill="currentColor" stroke="none">P</text><circle cx="105" cy="80" r="3" fill="currentColor" stroke="none"/><line x1="105.00" y1="89.00" x2="105.00" y2="65.00" stroke-width="2.6"/><polygon points="105.00,65.00 108.30,73.00 101.70,73.00" fill="currentColor" stroke="none"/><text x="91" y="75" text-anchor="end" font-size="14" fill="currentColor" stroke="none">dl′</text><line x1="75.00" y1="80.00" x2="75.00" y2="153.00" /><line x1="70.00" y1="80.00" x2="80.00" y2="80.00" /><line x1="70.00" y1="153.00" x2="80.00" y2="153.00" /><text x="65" y="119" text-anchor="end" font-size="14" fill="currentColor" stroke="none">z′</text><line x1="105.00" y1="80.00" x2="295.00" y2="153.00" stroke-width="1.8"/><polygon points="295.00,153.00 286.35,153.21 288.72,147.05" fill="currentColor" stroke="none"/><text x="205" y="106" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">ℛ</text><circle cx="295" cy="188" r="7" /><line x1="292.00" y1="185.00" x2="298.00" y2="191.00" /><line x1="292.00" y1="191.00" x2="298.00" y2="185.00" /><text x="309" y="193" text-anchor="start" font-size="12" fill="currentColor" stroke="none">dB into page</text><line x1="105.00" y1="32.00" x2="105.00" y2="10.00" /><polygon points="105.00,10.00 108.30,18.00 101.70,18.00" fill="currentColor" stroke="none"/><text x="119" y="18" text-anchor="start" font-size="14" fill="currentColor" stroke="none">z</text></svg>
<figcaption>Fig. 2. Biot–Savart law for a straight wire carrying current upwards. P is a perpendicular distance s from the wire; the field contribution at P is into the page.</figcaption>
</figure>

The source element is at $\mathbf r'=z'\hat{\mathbf k}$ and the observation point at $\mathbf r=s\hat{\mathbf i}$. Thus

$$
\boldsymbol{\mathcal R}=s\hat{\mathbf i}-z'\hat{\mathbf k},\qquad \mathcal R=\sqrt{s^2+z'^2}.
$$

Since $d\mathbf l'=dz'\hat{\mathbf k}$, the Biot–Savart law gives

$$
\begin{aligned}d\mathbf B&=\frac{\mu_0 I}{4\pi}\frac{dz'\hat{\mathbf k}\times(s\hat{\mathbf i}-z'\hat{\mathbf k})}{(s^2+z'^2)^{3/2}}\\&=\frac{\mu_0 I}{4\pi}\frac{s\,dz'}{(s^2+z'^2)^{3/2}}\hat{\mathbf j}.\end{aligned}
$$

All contributions are in the same direction. Integrate from $-a$ to $b$:

$$
\mathbf B=\frac{\mu_0Is}{4\pi}\int_{-a}^b\frac{dz'}{(s^2+z'^2)^{3/2}}\hat{\mathbf j}.
$$

Using $\int dx/(c^2+x^2)^{3/2}=x/(c^2\sqrt{c^2+x^2})$,

$$
\begin{aligned}\mathbf B&=\frac{\mu_0Is}{4\pi}\left[\frac{z'}{s^2\sqrt{s^2+z'^2}}\right]_{-a}^b\hat{\mathbf j}\\&=\frac{\mu_0Is}{4\pi}\left[\frac b{s^2\sqrt{s^2+b^2}}+\frac a{s^2\sqrt{s^2+a^2}}\right]\hat{\mathbf j}.\end{aligned}
$$

$$
\boxed{\mathbf B=\frac{\mu_0 I}{4\pi s}\left(\frac a{\sqrt{s^2+a^2}}+\frac b{\sqrt{s^2+b^2}}\right)\hat{\mathbf j}}\tag{31}
$$

This is the field contribution of the straight segment. For a complete steady-current circuit, the remaining portions must also be included.

### Infinitely long straight wire

As $a,b\to\infty$, each ratio in brackets tends to 1. Hence

$$
\boxed{B=\frac{\mu_0 I}{2\pi s}}\tag{32}
$$

$$
\boxed{\mathbf B=\frac{\mu_0 I}{2\pi s}\hat{\boldsymbol\phi}}\tag{33}
$$

Here $\hat{\boldsymbol\phi}$ is the azimuthal unit vector. The field lines are concentric circles around the wire. By the right-hand grip rule, the thumb points along conventional current and curled fingers give the direction of the magnetic field. The magnitude varies inversely with perpendicular distance.

### Worked examples

**Example 1.** A long wire carries 10 A. At perpendicular distance $0.05$ m,

$$
B=\frac{\mu_0 I}{2\pi s}=\frac{(2\times10^{-7})(10)}{0.05}=\boxed{4\times10^{-5}\ \text T}.
$$

**Example 2.** A segment of length $0.60$ m carries 5 A. Find its field contribution at a point $0.40$ m from its midpoint. Here $a=b=0.30$ m and $s=0.40$ m.

$$
\begin{aligned}B&=\frac{10^{-7}(5)}{0.40}\left(\frac{0.30}{\sqrt{0.16+0.09}}+\frac{0.30}{\sqrt{0.16+0.09}}\right)\\&=(1.25\times10^{-6})(1.2)\\&=\boxed{1.50\times10^{-6}\ \text T}.\end{aligned}
$$

## Magnetic force between parallel currents

For two long parallel wires separated by $d$, carrying currents $I_1,I_2$, the first produces $B_1=\mu_0 I_1/(2\pi d)$ at the second. This is perpendicular to the second wire, so the force on length $L$ is $F_2=I_2LB_1$. Substitution and division by $L$ give

$$
\boxed{\frac FL=\frac{\mu_0 I_1I_2}{2\pi d}}\tag{34}
$$

The expression gives magnitude for positive current magnitudes. By the right-hand rule, currents in the same direction attract; currents in opposite directions repel.

**Worked example.** With currents 4 A and 6 A in the same direction separated by $0.10$ m,

$$
\frac FL=\frac{(2\times10^{-7})(4)(6)}{0.10}=\boxed{4.8\times10^{-5}\ \text{N m}^{-1}}.
$$

The force is attractive.

## Magnetic flux

Magnetic flux measures the normal component of the magnetic field passing through a surface. For an oriented element $d\mathbf S=\hat{\mathbf n}dS$, $d\Phi_B=\mathbf B\cdot d\mathbf S$. Therefore,

$$
\boxed{\Phi_B=\iint_S\mathbf B\cdot d\mathbf S}\tag{35}
$$

For a uniform field and plane surface of area $S$,

$$
\boxed{\Phi_B=BS\cos\theta}\tag{36}
$$

Here $\theta$ is the angle between field and normal. The unit is weber (Wb), with $1\ \text{Wb}=1\ \text{T m}^2$.

## Divergence of the magnetic field

Isolated magnetic poles have not been observed. Cutting a magnet produces smaller magnets with both poles. Magnetic field lines do not begin or end on isolated magnetic charges, and the net outward flux through a closed surface is zero:

$$
\boxed{\oiint_S\mathbf B\cdot d\mathbf S=0}\tag{37}
$$

This is Gauss's law for magnetism. Applying the divergence theorem gives $\iiint_V\nabla\cdot\mathbf B\,dV=0$. Since the volume is arbitrary,

$$
\boxed{\nabla\cdot\mathbf B=0}\tag{38}
$$

The magnetic field is solenoidal. Zero net magnetic flux does not imply a zero magnetic field at every point on the surface.

### Divergence from the Biot–Savart law

For a regular steady volume current,

$$
\mathbf B=\frac{\mu_0}{4\pi}\iiint_V\mathbf J(\mathbf r')\times\frac{\boldsymbol{\mathcal R}}{\mathcal R^3}\,dV'.
$$

Recall $\nabla\cdot(\mathbf A\times\mathbf C)=\mathbf C\cdot(\nabla\times\mathbf A)-\mathbf A\cdot(\nabla\times\mathbf C)$. Here $\nabla$ acts only on observation coordinates. Thus $\nabla\times\mathbf J(\mathbf r')=\mathbf0$. Also $\boldsymbol{\mathcal R}/\mathcal R^3=-\nabla(1/\mathcal R)$, whose curl is zero. Applying the divergence identity to the integrand, both terms vanish and $\nabla\cdot\mathbf B=0$.

## Ampère's circuital law

Ampère's law states that the closed line integral of the magnetic field is equal to the permeability of free space multiplied by the net steady current through a surface bounded by the path.

$$
\boxed{\oint_C\mathbf B\cdot d\mathbf l=\mu_0 I_{\text{enc}}}\tag{39}
$$

The imaginary closed path is called an Amperian loop. The positive current direction and direction of traversal are related by the right-hand rule.

### Verification for a long straight current

For a straight infinite wire, $B=\mu_0I/(2\pi s)$ by the Biot–Savart law. Choose a circular path of radius $s$ centred on the wire, perpendicular to it.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 270" width="390" style="max-width:100%;height:auto" role="img" aria-label="Circular Amperian path around a long straight current. The magnetic field is tangential in the anticlockwise direction for current out of the page." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><circle cx="190" cy="120" r="85" stroke-width="2"/><circle cx="190" cy="120" r="51" stroke-dasharray="4 3"/><circle cx="190" cy="120" r="7" /><circle cx="190" cy="120" r="3" fill="currentColor" stroke="none"/><text x="190" y="144" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">I</text><line x1="190.00" y1="120.00" x2="275.00" y2="120.00" /><text x="234" y="111" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">s</text><line x1="210.00" y1="35.00" x2="170.00" y2="35.00" stroke-width="2"/><polygon points="170.00,35.00 178.00,31.70 178.00,38.30" fill="currentColor" stroke="none"/><line x1="275.00" y1="140.00" x2="275.00" y2="100.00" stroke-width="2"/><polygon points="275.00,100.00 278.30,108.00 271.70,108.00" fill="currentColor" stroke="none"/><line x1="170.00" y1="205.00" x2="210.00" y2="205.00" stroke-width="2"/><polygon points="210.00,205.00 202.00,208.30 202.00,201.70" fill="currentColor" stroke="none"/><line x1="105.00" y1="100.00" x2="105.00" y2="140.00" stroke-width="2"/><polygon points="105.00,140.00 101.70,132.00 108.30,132.00" fill="currentColor" stroke="none"/><text x="290" y="92" text-anchor="start" font-size="14" fill="currentColor" stroke="none">B, dl</text><text x="190" y="233" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Circular Amperian path</text><text x="190" y="255" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Current out of the page</text></svg>
<figcaption>Fig. 3. Circular Amperian path around a long straight current. The magnetic field is tangential in the anticlockwise direction for current out of the page.</figcaption>
</figure>

The field is tangential and constant in magnitude, so

$$
\oint_C\mathbf B\cdot d\mathbf l=B\oint_Cdl=B(2\pi s)=\frac{\mu_0I}{2\pi s}(2\pi s)=\mu_0I.
$$

The law is generally valid for steady currents, not only for a straight wire.

### Differential form

Since $I_{\text{enc}}=\iint_S\mathbf J\cdot d\mathbf S$, Stokes' theorem gives

$$
\begin{aligned}\iint_S(\nabla\times\mathbf B)\cdot d\mathbf S&=\mu_0\iint_S\mathbf J\cdot d\mathbf S\\\iint_S(\nabla\times\mathbf B-\mu_0\mathbf J)\cdot d\mathbf S&=0.\end{aligned}
$$

For arbitrary suitably oriented surfaces in a regular region, the integrand must vanish:

$$
\boxed{\nabla\times\mathbf B=\mu_0\mathbf J}\tag{40}
$$

The curl of the magnetic field is determined by local current density. In current-free regions its curl vanishes, though the field need not vanish. Currents both inside and outside the loop can contribute to the local field, but only the enclosed current determines circulation. Ampère's law is useful when symmetry allows the field to be taken outside the integral. The time-dependent case requires an additional term.

## 2.3 Applications of Ampère's law and magnetic vector potential

### Long straight current

Choose the circular Amperian path of radius $s$ in Fig. 3. By cylindrical symmetry the field is tangential and constant along the loop. Therefore,

$$
\oint_C\mathbf B\cdot d\mathbf l=B(2\pi s)=\mu_0I.
$$

$$
\boxed{B=\frac{\mu_0I}{2\pi s}}\tag{41}
$$

The vector field is $\mathbf B=(\mu_0I/2\pi s)\hat{\boldsymbol\phi}$. This agrees with the Biot–Savart result, but is obtained more simply.

### Magnetic field inside and outside a long cylindrical conductor

Consider an infinitely long solid cylindrical conductor of radius $R$ with total current $I$ uniformly distributed over its cross-section. The current density is $J=I/(\pi R^2)$. Choose a circular Amperian path of radius $s$.

Outside ($s>R$), the enclosed current is $I$. Thus $B(2\pi s)=\mu_0 I$ and

$$
\boxed{B=\frac{\mu_0I}{2\pi s},\quad s>R}\tag{42}
$$

Inside ($s<R$), the enclosed current is $I_{\text{enc}}=J\pi s^2=Is^2/R^2$. Hence

$$
B(2\pi s)=\mu_0I\frac{s^2}{R^2}.
$$

$$
\boxed{B=\frac{\mu_0Is}{2\pi R^2},\quad s<R}\tag{43}
$$

The internal field increases linearly from zero at the axis. Both expressions at the surface give

$$
\boxed{B=\frac{\mu_0I}{2\pi R}}\tag{44}
$$

The field is continuous at the surface when no separate surface current is present.

**Worked example.** A conductor of radius $0.02$ m carries 20 A uniformly. Find the field at $s=0.01$ m and $s=0.04$ m.

$$
B_{\text{inside}}=\frac{(2\times10^{-7})(20)(0.01)}{(0.02)^2}=\boxed{1.0\times10^{-4}\ \text T}.
$$

$$
B_{\text{outside}}=\frac{(2\times10^{-7})(20)}{0.04}=\boxed{1.0\times10^{-4}\ \text T}.
$$

## Magnetic field due to a long solenoid

A solenoid consists of many closely spaced turns of insulated wire wound in the form of a cylinder. For a long solenoid the interior field is nearly uniform and parallel to its axis, away from the ends. The external field is very weak and is zero for an ideal infinitely long solenoid.

Consider an air-core solenoid of length $L$, $N$ turns and steady current $I$. Its number of turns per unit length is

$$
\boxed{n=\frac NL}\tag{45}
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 242" width="400" style="max-width:100%;height:auto" role="img" aria-label="Long solenoid in longitudinal section. The rectangular Amperian loop a–b–c–d has one long side inside and one outside." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="45.00" y1="92.00" x2="350.00" y2="92.00" stroke-dasharray="3 4"/><line x1="45.00" y1="190.00" x2="350.00" y2="190.00" stroke-dasharray="3 4"/><circle cx="50" cy="92" r="7" /><circle cx="50" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="50" cy="190" r="7" /><line x1="47.00" y1="187.00" x2="53.00" y2="193.00" /><line x1="47.00" y1="193.00" x2="53.00" y2="187.00" /><circle cx="80" cy="92" r="7" /><circle cx="80" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="80" cy="190" r="7" /><line x1="77.00" y1="187.00" x2="83.00" y2="193.00" /><line x1="77.00" y1="193.00" x2="83.00" y2="187.00" /><circle cx="110" cy="92" r="7" /><circle cx="110" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="110" cy="190" r="7" /><line x1="107.00" y1="187.00" x2="113.00" y2="193.00" /><line x1="107.00" y1="193.00" x2="113.00" y2="187.00" /><circle cx="140" cy="92" r="7" /><circle cx="140" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="140" cy="190" r="7" /><line x1="137.00" y1="187.00" x2="143.00" y2="193.00" /><line x1="137.00" y1="193.00" x2="143.00" y2="187.00" /><circle cx="170" cy="92" r="7" /><circle cx="170" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="170" cy="190" r="7" /><line x1="167.00" y1="187.00" x2="173.00" y2="193.00" /><line x1="167.00" y1="193.00" x2="173.00" y2="187.00" /><circle cx="200" cy="92" r="7" /><circle cx="200" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="200" cy="190" r="7" /><line x1="197.00" y1="187.00" x2="203.00" y2="193.00" /><line x1="197.00" y1="193.00" x2="203.00" y2="187.00" /><circle cx="230" cy="92" r="7" /><circle cx="230" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="230" cy="190" r="7" /><line x1="227.00" y1="187.00" x2="233.00" y2="193.00" /><line x1="227.00" y1="193.00" x2="233.00" y2="187.00" /><circle cx="260" cy="92" r="7" /><circle cx="260" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="260" cy="190" r="7" /><line x1="257.00" y1="187.00" x2="263.00" y2="193.00" /><line x1="257.00" y1="193.00" x2="263.00" y2="187.00" /><circle cx="290" cy="92" r="7" /><circle cx="290" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="290" cy="190" r="7" /><line x1="287.00" y1="187.00" x2="293.00" y2="193.00" /><line x1="287.00" y1="193.00" x2="293.00" y2="187.00" /><circle cx="320" cy="92" r="7" /><circle cx="320" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="320" cy="190" r="7" /><line x1="317.00" y1="187.00" x2="323.00" y2="193.00" /><line x1="317.00" y1="193.00" x2="323.00" y2="187.00" /><circle cx="350" cy="92" r="7" /><circle cx="350" cy="92" r="3" fill="currentColor" stroke="none"/><circle cx="350" cy="190" r="7" /><line x1="347.00" y1="187.00" x2="353.00" y2="193.00" /><line x1="347.00" y1="193.00" x2="353.00" y2="187.00" /><line x1="60.00" y1="115.00" x2="337.00" y2="115.00" stroke-width="1.6"/><polygon points="337.00,115.00 329.00,118.30 329.00,111.70" fill="currentColor" stroke="none"/><line x1="60.00" y1="141.00" x2="337.00" y2="141.00" stroke-width="1.6"/><polygon points="337.00,141.00 329.00,144.30 329.00,137.70" fill="currentColor" stroke="none"/><line x1="60.00" y1="166.00" x2="337.00" y2="166.00" stroke-width="1.6"/><polygon points="337.00,166.00 329.00,169.30 329.00,162.70" fill="currentColor" stroke="none"/><polygon points="120,43 270,43 270,141 120,141" stroke-dasharray="6 4" stroke-width="2"/><line x1="180.00" y1="141.00" x2="220.00" y2="141.00" stroke-width="2.8"/><polygon points="220.00,141.00 212.00,144.30 212.00,137.70" fill="currentColor" stroke="none"/><line x1="220.00" y1="43.00" x2="180.00" y2="43.00" stroke-width="2"/><polygon points="180.00,43.00 188.00,39.70 188.00,46.30" fill="currentColor" stroke="none"/><text x="120" y="32" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">d</text><text x="270" y="32" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">c</text><text x="120" y="158" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">a</text><text x="270" y="158" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">b</text><text x="195" y="158" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">l</text><text x="345" y="131" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">B</text><text x="195" y="22" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">B ≈ 0 outside</text><text x="195" y="222" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">⊙ current out; ⊗ current in</text></svg>
<figcaption>Fig. 4. Long solenoid in longitudinal section. The rectangular Amperian loop a–b–c–d has one long side inside and one outside.</figcaption>
</figure>

Choose a rectangular Amperian loop $abcd$ with long sides of length $l$ parallel to the axis, one inside and one outside. Apply Ampère's law:

$$
\oint_C\mathbf B\cdot d\mathbf l=\int_a^b\mathbf B\cdot d\mathbf l+\int_b^c\mathbf B\cdot d\mathbf l+\int_c^d\mathbf B\cdot d\mathbf l+\int_d^a\mathbf B\cdot d\mathbf l.
$$

Along $ab$ the field is constant and parallel to displacement, giving $Bl$. The sides $bc$ and $da$ are perpendicular to the field and contribute zero. Along $cd$ the external field is neglected. Thus the line integral is $Bl$. The number of turns passing through the loop is $nl$, and the enclosed current is $nlI$. Therefore,

$$
Bl=\mu_0nlI.
$$

Cancelling $l$,

$$
\boxed{B=\mu_0nI}\tag{46}
$$

$$
\boxed{B=\frac{\mu_0NI}{L}}\tag{47}
$$

The field direction is determined by the right-hand grip rule. These results apply approximately well inside a solenoid whose length is much greater than its diameter.

**Worked example.** An air-core solenoid of length $0.50$ m has 1000 turns and current 2 A. Its turn density is $n=1000/0.50=2000\ \text{m}^{-1}$. Therefore,

$$
B=(4\pi\times10^{-7})(2000)(2)=\boxed{5.03\times10^{-3}\ \text T}.
$$

## Comparison of electrostatics and magnetostatics

Electrostatic fields are produced by stationary charges. Magnetostatic fields are produced by steady currents. The basic equations and properties are compared below.

| Electrostatics | Magnetostatics |
|---|---|
| Sources: stationary electric charges. | Sources: steady currents. |
| Field $\mathbf E$; Coulomb's law. | Field $\mathbf B$; Biot–Savart law. |
| $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ | $\nabla\cdot\mathbf B=0$ |
| $\nabla\times\mathbf E=\mathbf0$ | $\nabla\times\mathbf B=\mu_0\mathbf J$ |
| Closed line integral zero. | Closed line integral $\mu_0I_{\text{enc}}$. |
| Outward flux depends on enclosed charge. | Outward flux through a closed surface zero. |
| Field lines have sources or sinks. | Field lines have no sources or sinks. |
| Scalar potential: $\mathbf E=-\nabla V$. | Vector potential: $\mathbf B=\nabla\times\mathbf A$. |

## Magnetic vector potential

Since the magnetic field is solenoidal, it can be represented in ordinary physical regions as the curl of a vector field. Recall $\nabla\cdot(\nabla\times\mathbf A)=0$. Define

$$
\boxed{\mathbf B=\nabla\times\mathbf A}\tag{48}
$$

The vector $\mathbf A$ is called the magnetic vector potential. Its unit follows from the curl having dimensions of inverse length: $[A]=\text{T m}=\text{Wb m}^{-1}$.

### Magnetic vector potential of a steady current distribution

For a localised steady volume current, the Biot–Savart law gives

$$
\mathbf B(\mathbf r)=\frac{\mu_0}{4\pi}\iiint_V\frac{\mathbf J(\mathbf r')\times\boldsymbol{\mathcal R}}{\mathcal R^3}\,dV'\tag{49}
$$

where $\boldsymbol{\mathcal R}=\mathbf r-\mathbf r'$. Recall $\nabla(1/\mathcal R)=-\boldsymbol{\mathcal R}/\mathcal R^3$. Hence

$$
\frac{\mathbf J\times\boldsymbol{\mathcal R}}{\mathcal R^3}=-\mathbf J\times\nabla(1/\mathcal R)=\nabla(1/\mathcal R)\times\mathbf J.
$$

The identity $\nabla\times(f\mathbf C)=(\nabla f)\times\mathbf C+f\nabla\times\mathbf C$ applies. Since $\mathbf J(\mathbf r')$ depends only on source coordinates, its curl with respect to observation coordinates is zero. Therefore,

$$
\nabla\times\left(\frac{\mathbf J(\mathbf r')}{\mathcal R}\right)=\nabla(1/\mathcal R)\times\mathbf J(\mathbf r').
$$

Substitute this expression and take the curl outside the integral:

$$
\mathbf B(\mathbf r)=\nabla\times\left[\frac{\mu_0}{4\pi}\iiint_V\frac{\mathbf J(\mathbf r')}{\mathcal R}\,dV'\right].
$$

Comparing with equation (48),

$$
\boxed{\mathbf A(\mathbf r)=\frac{\mu_0}{4\pi}\iiint_V\frac{\mathbf J(\mathbf r')}{|\mathbf r-\mathbf r'|}\,dV'}\tag{50}
$$

Similarly for a surface current,

$$
\boxed{\mathbf A(\mathbf r)=\frac{\mu_0}{4\pi}\iint_S\frac{\mathbf K(\mathbf r')}{\mathcal R}\,dS'}\tag{51}
$$

For a line current,

$$
\boxed{\mathbf A(\mathbf r)=\frac{\mu_0I}{4\pi}\int_L\frac{d\mathbf l'}{\mathcal R}}\tag{52}
$$

These resemble the electric scalar potential integral, but use a vector current density rather than scalar charge density.

### Nonuniqueness of magnetic vector potential

If $\mathbf A'=\mathbf A+\nabla\chi$, where $\chi$ is a sufficiently differentiable scalar function, then

$$
\nabla\times\mathbf A'=\nabla\times\mathbf A+\nabla\times(\nabla\chi)=\nabla\times\mathbf A.
$$

The second term is zero because the curl of a gradient is zero. Thus the transformation

$$
\boxed{\mathbf A'=\mathbf A+\nabla\chi}\tag{53}
$$

leaves the magnetic field unchanged. It is called a gauge transformation. A convenient vector potential may be chosen to simplify calculations.

**Worked example.** Given $\mathbf A=Bx\hat{\mathbf j}$, with constant $B$, calculate the field.

$$
\mathbf B=\nabla\times\mathbf A=\begin{vmatrix}\hat{\mathbf i}&\hat{\mathbf j}&\hat{\mathbf k}\\\partial_x&\partial_y&\partial_z\\0&Bx&0\end{vmatrix}=\frac{\partial(Bx)}{\partial x}\hat{\mathbf k}=\boxed{B\hat{\mathbf k}}.
$$

This is a uniform field along positive $z$.

### Relation between magnetic vector potential and flux

Substitute $\mathbf B=\nabla\times\mathbf A$ in the flux integral. By Stokes' theorem,

$$
\Phi_B=\iint_S\mathbf B\cdot d\mathbf S=\iint_S(\nabla\times\mathbf A)\cdot d\mathbf S.
$$

$$
\boxed{\Phi_B=\oint_C\mathbf A\cdot d\mathbf l}\tag{54}
$$

Here $C$ is the oriented boundary of $S$.

## Magnetostatic boundary conditions

Consider a surface separating regions 1 and 2, carrying steady surface current density $\mathbf K$. The limiting magnetic fields are $\mathbf B_1,\mathbf B_2$, and the unit normal $\hat{\mathbf n}$ points from region 1 to region 2. Resolve each field into normal and tangential components.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 235" width="450" style="max-width:100%;height:auto" role="img" aria-label="Boundary conditions across a surface current K out of the page. The normal points from region 1 to region 2; the loop normal points out of the page." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="20.00" y1="112.00" x2="205.00" y2="112.00" stroke-width="2"/><polygon points="80,72 145,72 145,152 80,152" stroke-dasharray="5 4"/><line x1="112.00" y1="72.00" x2="112.00" y2="43.00" /><polygon points="112.00,43.00 115.30,51.00 108.70,51.00" fill="currentColor" stroke="none"/><line x1="112.00" y1="152.00" x2="112.00" y2="182.00" /><polygon points="112.00,182.00 108.70,174.00 115.30,174.00" fill="currentColor" stroke="none"/><text x="124" y="43" text-anchor="start" font-size="14" fill="currentColor" stroke="none">n̂</text><text x="36" y="52" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">2</text><text x="36" y="188" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">1</text><text x="112" y="216" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Gaussian pillbox</text><line x1="235.00" y1="112.00" x2="430.00" y2="112.00" stroke-width="2"/><circle cx="335" cy="112" r="7" /><circle cx="335" cy="112" r="3" fill="currentColor" stroke="none"/><text x="348" y="130" text-anchor="start" font-size="14" fill="currentColor" stroke="none">K</text><polygon points="275,80 395,80 395,144 275,144" stroke-dasharray="5 4"/><line x1="315.00" y1="144.00" x2="365.00" y2="144.00" /><polygon points="365.00,144.00 357.00,147.30 357.00,140.70" fill="currentColor" stroke="none"/><line x1="365.00" y1="80.00" x2="315.00" y2="80.00" /><polygon points="315.00,80.00 323.00,76.70 323.00,83.30" fill="currentColor" stroke="none"/><line x1="395.00" y1="126.00" x2="395.00" y2="98.00" /><polygon points="395.00,98.00 398.30,106.00 391.70,106.00" fill="currentColor" stroke="none"/><line x1="275.00" y1="98.00" x2="275.00" y2="126.00" /><polygon points="275.00,126.00 271.70,118.00 278.30,118.00" fill="currentColor" stroke="none"/><text x="335" y="68" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">l</text><text x="335" y="165" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">l</text><text x="245" y="52" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">2</text><text x="245" y="188" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">1</text><text x="335" y="216" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Amperian loop</text></svg>
<figcaption>Fig. 5. Boundary conditions across a surface current K out of the page. The normal points from region 1 to region 2; the loop normal points out of the page.</figcaption>
</figure>

### Normal component

Choose a small Gaussian pillbox with end areas $A$. The outward normals of its two flat faces are $\hat{\mathbf n}$ and $-\hat{\mathbf n}$. As its height tends to zero, the curved-surface flux vanishes for finite fields. Gauss's law for magnetism gives

$$
(\mathbf B_2-\mathbf B_1)\cdot\hat{\mathbf n}A=0.
$$

$$
\boxed{(\mathbf B_2-\mathbf B_1)\cdot\hat{\mathbf n}=0}\tag{55}
$$

$$
\boxed{B_{2n}=B_{1n}}\tag{56}
$$

The normal component is continuous even in the presence of a surface current.

### Tangential component

Choose a narrow rectangular Amperian loop crossing the surface, with long sides of length $l$ parallel to it. Let $\hat{\mathbf t}$ be the direction of traversal of the lower side. The loop normal is $\hat{\mathbf m}=\hat{\mathbf t}\times\hat{\mathbf n}$. As the height tends to zero, the short-side integrals vanish and the line integral is $(\mathbf B_1-\mathbf B_2)\cdot\hat{\mathbf t}l$. The current through the loop is $(\mathbf K\cdot\hat{\mathbf m})l$. Ampère's law gives

$$
(\mathbf B_1-\mathbf B_2)\cdot\hat{\mathbf t}l=\mu_0\mathbf K\cdot(\hat{\mathbf t}\times\hat{\mathbf n})l.
$$

Cancel $l$ and use the cyclic property of the scalar triple product:

$$
\begin{aligned}(\mathbf B_1-\mathbf B_2)\cdot\hat{\mathbf t}&=\mu_0(\hat{\mathbf n}\times\mathbf K)\cdot\hat{\mathbf t}\\(\mathbf B_2-\mathbf B_1)\cdot\hat{\mathbf t}&=\mu_0(\mathbf K\times\hat{\mathbf n})\cdot\hat{\mathbf t}.\end{aligned}
$$

Since this holds for any tangent direction,

$$
\boxed{\mathbf B_2^\parallel-\mathbf B_1^\parallel=\mu_0(\mathbf K\times\hat{\mathbf n})}\tag{57}
$$

Because the surface current is perpendicular to the normal, the magnitude of the discontinuity is

$$
\boxed{|\mathbf B_2^\parallel-\mathbf B_1^\parallel|=\mu_0K}\tag{58}
$$

If $\mathbf K=\mathbf0$, the tangential component is continuous. Combining with the normal condition,

$$
\boxed{\mathbf B_2-\mathbf B_1=\mu_0(\mathbf K\times\hat{\mathbf n})}\tag{59}
$$

Equivalently,

$$
\boxed{\hat{\mathbf n}\times(\mathbf B_2-\mathbf B_1)=\mu_0\mathbf K}\tag{60}
$$

Here $\mathbf K$ is the total surface current density.

**Worked example.** In the $xy$-plane, $\mathbf K=500\hat{\mathbf i}\ \text{A m}^{-1}$. Below the surface, $\mathbf B_1=2\times10^{-4}\hat{\mathbf j}\ \text T$. Find the field above. The normal is $\hat{\mathbf k}$.

$$
\begin{aligned}\mathbf B_2-\mathbf B_1&=\mu_0(500\hat{\mathbf i}\times\hat{\mathbf k})\\&=-500\mu_0\hat{\mathbf j}\\\mathbf B_2&=[2\times10^{-4}-500(4\pi\times10^{-7})]\hat{\mathbf j}\\&=\boxed{-4.283\times10^{-4}\hat{\mathbf j}\ \text T}.\end{aligned}
$$

### Comparison of electrostatic and magnetostatic boundary conditions

| Component | Electrostatic field | Magnetostatic field |
|---|---|---|
| Normal | Discontinuous with surface charge. | Continuous. |
| Condition | $E_{2n}-E_{1n}=\sigma/\varepsilon_0$ | $B_{2n}-B_{1n}=0$ |
| Tangential | Continuous. | Discontinuous with surface current. |
| Condition | $\mathbf E_2^\parallel=\mathbf E_1^\parallel$ | $\mathbf B_2^\parallel-\mathbf B_1^\parallel=\mu_0(\mathbf K\times\hat{\mathbf n})$ |

## Questions

### Short Answer Questions (3 Marks)

1. Define magnetostatics.
2. Write the expression for the magnetic force on a moving electric charge. Explain the symbols.
3. State the Lorentz force law.
4. Define the SI unit of magnetic field.
5. Under what conditions is the magnetic force on a moving charged particle zero?
6. Under what condition is the magnetic force on a moving charged particle maximum?
7. Show that a magnetic field does no work on a moving charged particle.
8. Distinguish between electric force and magnetic force.
9. Write the expression for the radius of the circular path of a charged particle moving perpendicular to a uniform magnetic field.
10. Write the expressions for the time period and angular frequency of a charged particle moving in a uniform magnetic field.
11. Explain why a charged particle moving at an angle to a uniform magnetic field follows a helical path.
12. Define electric current and state its SI unit.
13. What is meant by a steady current?
14. Define a current element.
15. Define surface current density and state its SI unit.
16. Define volume current density and state its SI unit.
17. Write the relation between current density, number density of charge carriers and their velocity.
18. Write the surface integral expression for current passing through a surface.
19. State the divergence condition satisfied by steady volume current density.
20. Write the expression for the magnetic force on a current element.
21. Write the expression for the force on a straight current-carrying conductor in a uniform magnetic field.
22. Write the expressions for the magnetic force on surface and volume current distributions.
23. Define magnetic force density.
24. State the Biot–Savart law.
25. Explain the direction of the magnetic field produced by a current element.
26. Write the integral expression for the magnetic field produced by a steady line current.
27. Write the Biot–Savart law for a volume current distribution.
28. Distinguish between Coulomb's law and the Biot–Savart law.
29. Write the expression for the magnetic field due to an infinitely long straight current.
30. Explain the right-hand grip rule.
31. Write the expression for the magnetic force per unit length between two parallel current-carrying wires.
32. Under what conditions do parallel current-carrying wires attract or repel each other?
33. Define magnetic flux and state its SI unit.
34. State Gauss's law for magnetism.
35. Write the differential form of Gauss's law for magnetism and explain its physical significance.
36. Explain why the magnetic field is solenoidal.
37. State Ampère's circuital law.
38. What is an Amperian loop?
39. Write the differential form of Ampère's law for steady currents.
40. Does zero circulation of magnetic field around a closed path imply that the field is zero everywhere along the path? Explain.
41. Write the expressions for the magnetic field inside and outside a long cylindrical conductor carrying uniformly distributed current.
42. Define a solenoid. Write the expression for the magnetic field inside a long air-core solenoid.
43. Write the two fundamental differential equations of magnetostatics.
44. Define magnetic vector potential and state its SI unit.
45. Write the integral expression for the magnetic vector potential of a localised volume current distribution.
46. Explain why the magnetic vector potential is not unique.
47. What is meant by a gauge transformation of magnetic vector potential?
48. Write the relation between magnetic flux and the line integral of magnetic vector potential.
49. State the boundary condition for the normal component of the magnetic field.
50. State the boundary condition for the tangential component of the magnetic field across a surface current.
51. Compare the normal boundary conditions of electric and magnetic fields.
52. Compare the tangential boundary conditions of electric and magnetic fields.
53. A charge of $2\,\mu\text C$ moves with speed $10^4\ \text{m s}^{-1}$ perpendicular to a magnetic field of $0.20$ T. Calculate the magnetic force.
54. A straight conductor of length $0.50$ m carries 4 A perpendicular to a magnetic field of $0.10$ T. Calculate the magnetic force.
55. A wire of cross-sectional area $4\times10^{-6}\ \text m^2$ carries 8 A. Calculate the current density.
56. Calculate the magnetic field at a perpendicular distance of $0.10$ m from a long straight wire carrying 5 A.
57. Calculate the field inside a long air-core solenoid with 1000 turns per metre and current 2 A.
58. Obtain the magnetic field corresponding to $\mathbf A=3x\hat{\mathbf j}$.

### Short Essay Questions (5 Marks)

1. State and explain the Lorentz force law. Discuss the differences between electric and magnetic forces.
2. Show that a magnetic field cannot change the kinetic energy of a moving charged particle.
3. Obtain the radius of the circular path of a charged particle moving perpendicular to a uniform magnetic field. Hence obtain its time period.
4. Explain the motion of a charged particle entering a uniform magnetic field at an angle to the field.
5. Explain line current, surface current density and volume current density.
6. Obtain the relation $\mathbf J=nq\mathbf v$ for moving charge carriers.
7. Obtain the expression for current passing through an arbitrary surface in terms of current density.
8. Show that current density of a steady current distribution has zero divergence.
9. Derive the expression for the magnetic force on a straight current-carrying conductor placed in a uniform magnetic field.
10. State the Biot–Savart law. Write its integral expressions for line, surface and volume current distributions.
11. Using the Biot–Savart law, derive the magnetic field due to a straight current-carrying wire segment.
12. Obtain the magnetic field due to an infinitely long straight current using the Biot–Savart law.
13. Derive the magnetic force per unit length between two long parallel current-carrying wires.
14. State Gauss's law for magnetism and obtain its differential form.
15. Show, using the Biot–Savart law, that the magnetic field of a steady current distribution is solenoidal.
16. State Ampère's circuital law and verify it for an infinitely long straight wire.
17. Obtain the differential form of Ampère's law using Stokes' theorem.
18. Using Ampère's law, obtain the magnetic field due to an infinitely long straight current.
19. Obtain the magnetic field inside and outside a long cylindrical conductor carrying uniformly distributed current.
20. Using Ampère's law, derive the magnetic field inside a long air-core solenoid.
21. Compare the fundamental equations of electrostatics and magnetostatics.
22. Explain magnetic vector potential and its relation to the magnetic field.
23. Starting from the Biot–Savart law, obtain the magnetic vector potential of a localised steady current distribution.
24. Show that adding the gradient of a scalar function to the magnetic vector potential does not change the magnetic field.
25. Obtain the relation between magnetic flux through a surface and the line integral of magnetic vector potential around its boundary.
26. Derive the boundary condition for the normal component of magnetic field.
27. Derive the boundary condition for the tangential component of magnetic field across a surface current.
28. Compare the boundary conditions satisfied by electrostatic and magnetostatic fields.
29. A proton moves with speed $3\times10^6\ \text{m s}^{-1}$ perpendicular to a field of $0.20$ T. Calculate the magnetic force and radius of its circular path.
30. An electron moves with speed $2\times10^6\ \text{m s}^{-1}$ perpendicular to a uniform field of $0.05$ T. Calculate the radius and time period.
31. A conductor has cross-sectional area $2\times10^{-6}\ \text m^2$ and $8\times10^{28}$ free electrons per cubic metre. For steady current 4 A, calculate the current density and magnitude of electron drift velocity.
32. A straight conductor of length $0.60$ m carrying 5 A makes an angle of $30^\circ$ to a uniform field of $0.40$ T. Calculate the magnitude of the magnetic force.
33. A straight segment of length $0.80$ m carries 4 A. Calculate its contribution to the magnetic field at a perpendicular distance of $0.30$ m from its midpoint.
34. Two long parallel wires separated by $0.20$ m carry 5 A and 8 A in opposite directions. Calculate the force per unit length and state whether attractive or repulsive.
35. A long cylindrical conductor of radius $0.04$ m carries uniformly distributed current 30 A. Calculate the magnetic field at distances $0.02$ m and $0.08$ m from its axis.
36. A long air-core solenoid of length $0.80$ m has 1600 turns and carries 3 A. Calculate the field inside.
37. An air-core solenoid has 1500 turns per metre. Determine the current required to produce a magnetic field of $0.01$ T inside it.
38. Given $\mathbf A=-y\hat{\mathbf i}+x\hat{\mathbf j}$, obtain the magnetic field and verify that its divergence is zero.
39. Given $\mathbf A=x^2\hat{\mathbf j}$, calculate the magnetic field and its curl. Hence determine the corresponding current density in magnetostatics.
40. A plane surface in the $xy$-plane carries $\mathbf K=200\hat{\mathbf i}\ \text{A m}^{-1}$. Obtain the difference between the magnetic fields immediately above and below the surface. State the condition for their normal components.
