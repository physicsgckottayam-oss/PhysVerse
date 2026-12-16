---
course: Electromagnetic Theory
module: 1
title: Electrostatics
---

# Module 1: Electrostatics

Electrostatics is the branch of physics that deals with electric charges at rest and the electric fields produced by them. An electric charge produces an electric field in the space surrounding it. When another charge is placed in this field, it experiences an electric force. Instead of considering the forces between individual charges, it is often convenient to describe their interactions using electric fields and electric potentials.

## 1.1 Electrostatic field

### Electric charge and Coulomb's law

Electric charge is a fundamental property of matter responsible for electrical interactions. Like charges repel each other, whereas unlike charges attract each other. The SI unit is coulomb (C). The elementary charge is $e=1.602\times10^{-19}\ \text C$. An electron has charge $-e$ and a proton has charge $+e$.

Coulomb's law states that the magnitude of the electrostatic force between two stationary point charges is directly proportional to the product of the magnitudes of the charges and inversely proportional to the square of their separation. For charges $q_1,q_2$ separated by distance $r$ in vacuum,

$$
\boxed{F=\frac{1}{4\pi\varepsilon_0}\frac{|q_1q_2|}{r^2}}\tag{1}
$$

Here $\varepsilon_0=8.854\times10^{-12}\ \text{F m}^{-1}$ is the permittivity of free space, and $1/(4\pi\varepsilon_0)\simeq9\times10^9\ \text{N m}^2\text{C}^{-2}$. The force acts along the line joining the charges.

Let $\mathbf r_1,\mathbf r_2$ be the position vectors of the charges, $\boldsymbol{\mathcal R}=\mathbf r_2-\mathbf r_1$ the displacement from the first to the second charge, $\mathcal R=|\boldsymbol{\mathcal R}|$, and $\hat{\boldsymbol{\mathcal R}}=\boldsymbol{\mathcal R}/\mathcal R$. The force on $q_2$ due to $q_1$ is

$$
\boxed{\mathbf F_{21}=\frac{q_1q_2}{4\pi\varepsilon_0\mathcal R^2}\hat{\boldsymbol{\mathcal R}}}\tag{2}
$$

$$
\boxed{\mathbf F_{21}=\frac{q_1q_2(\mathbf r_2-\mathbf r_1)}{4\pi\varepsilon_0|\mathbf r_2-\mathbf r_1|^3}}\tag{3}
$$

If $q_1q_2>0$ the force is repulsive; if $q_1q_2<0$ it is attractive. By Newton's third law, $\mathbf F_{12}=-\mathbf F_{21}$.

**Principle of superposition.** The total force due to several charges is the vector sum of the individual forces, each calculated as if the other charges were absent.

$$
\boxed{\mathbf F=\mathbf F_1+\mathbf F_2+\cdots+\mathbf F_n}\tag{4}
$$

### Worked example

Two positive charges of $2\,\mu\text C$ and $3\,\mu\text C$ are separated by $0.30$ m. Calculate the force.

$$
F=\frac{(9\times10^9)(2\times10^{-6})(3\times10^{-6})}{(0.30)^2}=\frac{0.054}{0.09}=\boxed{0.60\ \text N}
$$

The force is repulsive.

## Electric field

The electric field at a point is defined as the electrostatic force experienced per unit positive test charge placed at that point. If a small positive test charge $q_0$ experiences force $\mathbf F$,

$$
\boxed{\mathbf E=\frac{\mathbf F}{q_0}}\tag{5}
$$

The test charge must be sufficiently small so that it does not appreciably disturb the original distribution. The field is a vector directed along the force on a positive test charge. Its SI unit is $\text{N C}^{-1}$ or $\text{V m}^{-1}$. A charge $q$ placed in the field experiences force

$$
\boxed{\mathbf F=q\mathbf E}\tag{6}
$$

### Electric field of a point charge

Let a charge $q$ be at position $\mathbf r'$ and the observation point at $\mathbf r$. Define $\boldsymbol{\mathcal R}=\mathbf r-\mathbf r'$. By Coulomb's law the force on the test charge is $qq_0\hat{\boldsymbol{\mathcal R}}/(4\pi\varepsilon_0\mathcal R^2)$. Dividing by $q_0$,

$$
\boxed{\mathbf E(\mathbf r)=\frac{q}{4\pi\varepsilon_0\mathcal R^2}\hat{\boldsymbol{\mathcal R}}}\tag{7}
$$

$$
\boxed{\mathbf E(\mathbf r)=\frac{q(\mathbf r-\mathbf r')}{4\pi\varepsilon_0|\mathbf r-\mathbf r'|^3}}\tag{8}
$$

For a charge at the origin,

$$
\boxed{\mathbf E=\frac{q}{4\pi\varepsilon_0r^2}\hat{\mathbf r}}\tag{9}
$$

The field is radially outwards for a positive charge and inwards for a negative charge. By superposition, the field of charges $q_i$ at positions $\mathbf r_i$ is

$$
\boxed{\mathbf E(\mathbf r)=\frac1{4\pi\varepsilon_0}\sum_{i=1}^n\frac{q_i(\mathbf r-\mathbf r_i)}{|\mathbf r-\mathbf r_i|^3}}\tag{10}
$$

### Worked example

Two equal positive charges of $4\,\mu\text C$ are placed at $x=-0.20$ m and $x=+0.20$ m. Find the field at the midpoint.

$$
E_1=E_2=\frac{(9\times10^9)(4\times10^{-6})}{(0.20)^2}=9\times10^5\ \text{N C}^{-1}
$$

The field due to the left charge is directed towards the right and that due to the right charge towards the left. Hence $\mathbf E=\mathbf E_1+\mathbf E_2=\boxed{\mathbf0}$.

## Continuous charge distributions

A distribution containing a large number of charges can often be treated as continuous. The charge contained in a small element is denoted by $dq$. Three types of charge density are used.

**Linear charge density** is charge per unit length:

$$
\boxed{\lambda=\frac{dq}{dl}}\tag{11}
$$

Thus $dq=\lambda\,dl$, and $Q=\int_L\lambda\,dl$. Its SI unit is $\text{C m}^{-1}$. For uniform density, $Q=\lambda L$.

**Surface charge density** is charge per unit area:

$$
\boxed{\sigma=\frac{dq}{dS}}\tag{12}
$$

Thus $dq=\sigma\,dS$, and $Q=\iint_S\sigma\,dS$. Its SI unit is $\text{C m}^{-2}$. For uniform density, $Q=\sigma S$.

**Volume charge density** is charge per unit volume:

$$
\boxed{\rho=\frac{dq}{dV}}\tag{13}
$$

Thus $dq=\rho\,dV$, and $Q=\iiint_V\rho\,dV$. Its SI unit is $\text{C m}^{-3}$. For uniform density, $Q=\rho V$.

### Electric field of a continuous charge distribution

A small element $dq$ at $\mathbf r'$ produces a field $d\mathbf E=dq\,\hat{\boldsymbol{\mathcal R}}/(4\pi\varepsilon_0\mathcal R^2)$ at $\mathbf r$. Integrating over the whole distribution,

$$
\boxed{\mathbf E(\mathbf r)=\frac1{4\pi\varepsilon_0}\int\frac{\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}\,dq}\tag{14}
$$

For line, surface and volume charge distributions respectively,

$$
\boxed{\mathbf E=\frac1{4\pi\varepsilon_0}\int_L\frac{\lambda(\mathbf r')\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}\,dl'}\tag{15}
$$

$$
\boxed{\mathbf E=\frac1{4\pi\varepsilon_0}\iint_S\frac{\sigma(\mathbf r')\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}\,dS'}\tag{16}
$$

$$
\boxed{\mathbf E=\frac1{4\pi\varepsilon_0}\iiint_V\frac{\rho(\mathbf r')\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}\,dV'}\tag{17}
$$

Primed coordinates refer to source charges, while unprimed coordinates refer to the observation point.

## Electric field on the axis of a uniformly charged ring

Consider a ring of radius $a$ carrying a total positive charge $Q$ uniformly distributed along its circumference. Let $P$ be a point on the axis at distance $z$ from the centre $O$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 246" width="420" style="max-width:100%;height:auto" role="img" aria-label="Field on the axis of a uniformly charged ring. Transverse components from opposite elements cancel." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><ellipse cx="105" cy="125" rx="36" ry="82" stroke-width="2"/><line x1="35.00" y1="125.00" x2="375.00" y2="125.00" stroke-dasharray="4 4"/><circle cx="105" cy="125" r="3" fill="currentColor" stroke="none"/><text x="90" y="143" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">O</text><circle cx="105" cy="43" r="3" fill="currentColor" stroke="none"/><circle cx="105" cy="207" r="3" fill="currentColor" stroke="none"/><text x="68" y="35" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dq</text><text x="64" y="222" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dq</text><line x1="105.00" y1="125.00" x2="105.00" y2="43.00" /><text x="91" y="90" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">a</text><line x1="105.00" y1="43.00" x2="280.00" y2="125.00" stroke-dasharray="4 3"/><line x1="105.00" y1="207.00" x2="280.00" y2="125.00" stroke-dasharray="4 3"/><circle cx="280" cy="125" r="3" fill="currentColor" stroke="none"/><text x="276" y="114" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">P</text><text x="190" y="145" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">z</text><text x="183" y="76" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">s</text><line x1="280.00" y1="125.00" x2="340.00" y2="97.00" stroke-width="2"/><polygon points="340.00,97.00 334.15,103.37 331.36,97.39" fill="currentColor" stroke="none"/><line x1="280.00" y1="125.00" x2="340.00" y2="153.00" stroke-width="2"/><polygon points="340.00,153.00 331.36,152.61 334.15,146.63" fill="currentColor" stroke="none"/><line x1="280.00" y1="125.00" x2="374.00" y2="125.00" stroke-width="2.4"/><polygon points="374.00,125.00 366.00,128.30 366.00,121.70" fill="currentColor" stroke="none"/><text x="348" y="87" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dE₂</text><text x="347" y="170" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dE₁</text><text x="378" y="119" text-anchor="start" font-size="14" fill="currentColor" stroke="none">E</text></svg>
<figcaption>Fig. 1. Field on the axis of a uniformly charged ring. Transverse components from opposite elements cancel.</figcaption>
</figure>

A small charge element $dq$ is at distance $s=\sqrt{a^2+z^2}$ from $P$. Its field has magnitude

$$
dE=\frac1{4\pi\varepsilon_0}\frac{dq}{a^2+z^2}.
$$

For every element there is an identical element diametrically opposite it. The transverse components cancel and the axial components add. If $\alpha$ is the angle with the positive axis, $\cos\alpha=z/\sqrt{a^2+z^2}$. Thus

$$
\begin{aligned}dE_z&=dE\cos\alpha\\&=\frac1{4\pi\varepsilon_0}\frac{z\,dq}{(a^2+z^2)^{3/2}}.\end{aligned}
$$

Integrating over the ring, since $a,z$ are constant and $\int dq=Q$,

$$
E_z=\frac1{4\pi\varepsilon_0}\frac{z}{(a^2+z^2)^{3/2}}\int dq
$$

$$
\boxed{\mathbf E=\frac{Qz}{4\pi\varepsilon_0(a^2+z^2)^{3/2}}\hat{\mathbf z}}\tag{18}
$$

At the centre $z=0$, so the field is zero. Far along the positive axis, $z\gg a$, and $(a^2+z^2)^{3/2}\simeq z^3$. The field becomes approximately $Q/(4\pi\varepsilon_0z^2)$, as for a point charge.

## 1.2 Divergence and curl of the electrostatic field

### Electric field lines

An electric field line is an imaginary curve drawn so that the tangent at any point gives the direction of the electric field there.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 230" width="420" style="max-width:100%;height:auto" role="img" aria-label="Electric field lines of isolated positive and negative charges. The dashed circles represent sections of spherical Gaussian surfaces." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><circle cx="110" cy="105" r="54" stroke-dasharray="5 4"/><circle cx="110" cy="105" r="12" stroke-width="1.8"/><text x="110" y="110" text-anchor="middle" font-size="16" fill="currentColor" stroke="none">+</text><line x1="126.00" y1="105.00" x2="193.00" y2="105.00" /><polygon points="193.00,105.00 185.00,108.30 185.00,101.70" fill="currentColor" stroke="none"/><line x1="121.31" y1="116.31" x2="168.69" y2="163.69" /><polygon points="168.69,163.69 160.70,160.37 165.37,155.70" fill="currentColor" stroke="none"/><line x1="110.00" y1="121.00" x2="110.00" y2="188.00" /><polygon points="110.00,188.00 106.70,180.00 113.30,180.00" fill="currentColor" stroke="none"/><line x1="98.69" y1="116.31" x2="51.31" y2="163.69" /><polygon points="51.31,163.69 54.63,155.70 59.30,160.37" fill="currentColor" stroke="none"/><line x1="94.00" y1="105.00" x2="27.00" y2="105.00" /><polygon points="27.00,105.00 35.00,101.70 35.00,108.30" fill="currentColor" stroke="none"/><line x1="98.69" y1="93.69" x2="51.31" y2="46.31" /><polygon points="51.31,46.31 59.30,49.63 54.63,54.30" fill="currentColor" stroke="none"/><line x1="110.00" y1="89.00" x2="110.00" y2="22.00" /><polygon points="110.00,22.00 113.30,30.00 106.70,30.00" fill="currentColor" stroke="none"/><line x1="121.31" y1="93.69" x2="168.69" y2="46.31" /><polygon points="168.69,46.31 165.37,54.30 160.70,49.63" fill="currentColor" stroke="none"/><text x="110" y="211" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Positive charge</text><circle cx="310" cy="105" r="54" stroke-dasharray="5 4"/><circle cx="310" cy="105" r="12" stroke-width="1.8"/><text x="310" y="110" text-anchor="middle" font-size="16" fill="currentColor" stroke="none">−</text><line x1="393.00" y1="105.00" x2="326.00" y2="105.00" /><polygon points="326.00,105.00 334.00,101.70 334.00,108.30" fill="currentColor" stroke="none"/><line x1="368.69" y1="163.69" x2="321.31" y2="116.31" /><polygon points="321.31,116.31 329.30,119.64 324.64,124.30" fill="currentColor" stroke="none"/><line x1="310.00" y1="188.00" x2="310.00" y2="121.00" /><polygon points="310.00,121.00 313.30,129.00 306.70,129.00" fill="currentColor" stroke="none"/><line x1="251.31" y1="163.69" x2="298.69" y2="116.31" /><polygon points="298.69,116.31 295.36,124.30 290.70,119.64" fill="currentColor" stroke="none"/><line x1="227.00" y1="105.00" x2="294.00" y2="105.00" /><polygon points="294.00,105.00 286.00,108.30 286.00,101.70" fill="currentColor" stroke="none"/><line x1="251.31" y1="46.31" x2="298.69" y2="93.69" /><polygon points="298.69,93.69 290.70,90.36 295.36,85.70" fill="currentColor" stroke="none"/><line x1="310.00" y1="22.00" x2="310.00" y2="89.00" /><polygon points="310.00,89.00 306.70,81.00 313.30,81.00" fill="currentColor" stroke="none"/><line x1="368.69" y1="46.31" x2="321.31" y2="93.69" /><polygon points="321.31,93.69 324.64,85.70 329.30,90.36" fill="currentColor" stroke="none"/><text x="310" y="211" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Negative charge</text></svg>
<figcaption>Fig. 2. Electric field lines of isolated positive and negative charges. The dashed circles represent sections of spherical Gaussian surfaces.</figcaption>
</figure>

1. Field lines originate from positive charges and terminate on negative charges or extend to infinity.
2. The tangent gives the direction of the field.
3. Closely spaced field lines represent stronger fields.
4. Two field lines cannot intersect where the field is nonzero, since the field cannot have two directions at one point.
5. Electrostatic field lines do not form closed loops.

Field lines are representations of the field, not physical objects.

## Electric flux

Electric flux measures the normal component of the electric field passing through a surface. For a plane of area $S$ and unit normal $\hat{\mathbf n}$ in a uniform field, its vector area is $\mathbf S=S\hat{\mathbf n}$. Thus

$$
\boxed{\Phi_E=\mathbf E\cdot\mathbf S}\tag{19}
$$

$$
\boxed{\Phi_E=ES\cos\theta}\tag{20}
$$

Here $\theta$ is the angle between the field and the normal. Flux is $ES$ when the field points along the normal, and zero when it is tangential. For a nonuniform field or curved surface, $d\mathbf S=\hat{\mathbf n}\,dS$ and $d\Phi_E=\mathbf E\cdot d\mathbf S$. Therefore,

$$
\boxed{\Phi_E=\iint_S\mathbf E\cdot d\mathbf S}\tag{21}
$$

For a closed surface use outward normals. Flux is a scalar with SI unit $\text{N m}^2\text{C}^{-1}$.

### Worked example

For $E=500\ \text{N C}^{-1}$, $S=0.20\ \text m^2$ and $\theta=60^\circ$,

$$
\Phi_E=500(0.20)\cos60^\circ=\boxed{50\ \text{N m}^2\text{C}^{-1}}.
$$

## Gauss's law

Gauss's law states that the total outward electric flux through any closed surface equals the algebraic sum of the enclosed charges divided by the permittivity of free space.

$$
\boxed{\oiint_S\mathbf E\cdot d\mathbf S=\frac{Q_{\text{enc}}}{\varepsilon_0}}\tag{22}
$$

An imaginary closed surface chosen for applying Gauss's law is called a Gaussian surface.

For a point charge $q$ at the centre of a spherical surface of radius $r$, $\mathbf E=q\hat{\mathbf r}/(4\pi\varepsilon_0r^2)$, while $d\mathbf S=\hat{\mathbf r}\,dS$. Thus

$$
\begin{aligned}\Phi_E&=\oiint_S E_r\,dS\\&=E_r(4\pi r^2)\\&=\frac{q}{4\pi\varepsilon_0r^2}(4\pi r^2).\end{aligned}
$$

$$
\boxed{\Phi_E=\frac q{\varepsilon_0}}\tag{23}
$$

The flux is independent of the radius. The same flux is obtained for any closed surface enclosing the charge: a change of surface changes its normal and the field but not the total flux. A charge outside the surface contributes zero net flux. Superposition gives $\Phi_E=(q_1+q_2+\cdots)/\varepsilon_0$.

Gauss's law holds for any closed surface. Only the enclosed charge determines the net flux, but the field at a point may be due to internal and external charges. Zero enclosed charge does not necessarily mean zero field. The law is most useful for calculating fields with spherical, cylindrical or planar symmetry.

## Divergence of the electric field

Recall the divergence theorem, $\oiint_S\mathbf E\cdot d\mathbf S=\iiint_V\nabla\cdot\mathbf E\,dV$. Since $Q_{\text{enc}}=\iiint_V\rho\,dV$, Gauss's law gives

$$
\iiint_V\nabla\cdot\mathbf E\,dV=\frac1{\varepsilon_0}\iiint_V\rho\,dV.
$$

$$
\iiint_V\left(\nabla\cdot\mathbf E-\frac\rho{\varepsilon_0}\right)dV=0.
$$

Since this holds for arbitrary volumes in a regular region, the integrand must vanish.

$$
\boxed{\nabla\cdot\mathbf E=\frac\rho{\varepsilon_0}}\tag{24}
$$

This is the differential form of Gauss's law. Positive charges are sources of field ($\nabla\cdot\mathbf E>0$), negative charges are sinks ($\nabla\cdot\mathbf E<0$), and in charge-free regions $\nabla\cdot\mathbf E=0$. The field itself need not vanish there.

## Applications of Gauss's law

Choose a Gaussian surface according to the symmetry of the distribution so that the field magnitude and its direction relative to the normal are known.

### Uniformly charged solid sphere

Consider a nonconducting sphere of radius $R$ carrying total positive charge $Q$ uniformly throughout its volume. Its charge density is

$$
\boxed{\rho=\frac{3Q}{4\pi R^3}}\tag{25}
$$

By spherical symmetry the field is radial and its magnitude depends only on the distance from the centre.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 245" width="430" style="max-width:100%;height:auto" role="img" aria-label="A uniformly charged solid sphere of radius R and a concentric Gaussian sphere of radius r (shown outside)." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><circle cx="155" cy="130" r="62" fill="currentColor" fill-opacity="0.07"/><ellipse cx="155" cy="130" rx="62" ry="19" stroke-dasharray="4 4"/><circle cx="155" cy="130" r="98" stroke-dasharray="6 4" stroke-width="1.8"/><ellipse cx="155" cy="130" rx="98" ry="30" stroke-dasharray="3 4"/><circle cx="155" cy="130" r="3" fill="currentColor" stroke="none"/><line x1="155.00" y1="130.00" x2="155.00" y2="68.00" /><text x="143" y="99" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">R</text><line x1="155.00" y1="130.00" x2="253.00" y2="130.00" /><text x="212" y="121" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">r</text><line x1="253.00" y1="130.00" x2="304.00" y2="130.00" stroke-width="2"/><polygon points="304.00,130.00 296.00,133.30 296.00,126.70" fill="currentColor" stroke="none"/><text x="310" y="119" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">E</text><text x="155" y="176" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">charge</text><line x1="225.00" y1="61.00" x2="298.00" y2="37.00" /><text x="303" y="36" text-anchor="start" font-size="12" fill="currentColor" stroke="none">Gaussian surface</text></svg>
<figcaption>Fig. 3. A uniformly charged solid sphere of radius R and a concentric Gaussian sphere of radius r (shown outside).</figcaption>
</figure>

**Outside the sphere ($r>R$).** Choose a concentric Gaussian sphere of radius $r$. The whole charge is enclosed. The field magnitude is constant and its direction is radial, so Gauss's law gives

$$
E(4\pi r^2)=\frac Q{\varepsilon_0}.
$$

$$
\boxed{\mathbf E=\frac{Q}{4\pi\varepsilon_0r^2}\hat{\mathbf r},\qquad r>R}\tag{26}
$$

**Inside the sphere ($r<R$).** The enclosed charge is $Q_{\text{enc}}=\rho(4\pi r^3/3)$. Hence

$$
\begin{aligned}E(4\pi r^2)&=\frac\rho{\varepsilon_0}\frac43\pi r^3\\E&=\frac{\rho r}{3\varepsilon_0}=\frac{Qr}{4\pi\varepsilon_0R^3}.\end{aligned}
$$

$$
\boxed{\mathbf E=\frac{Qr}{4\pi\varepsilon_0R^3}\hat{\mathbf r},\qquad r<R}\tag{27}
$$

The internal field increases linearly with distance and is zero at the centre. At $r=R$ both expressions give $E=Q/(4\pi\varepsilon_0R^2)$, so the field is continuous at the surface.

### Uniformly charged thin spherical shell

Let a thin shell of radius $R$ carry uniform charge $Q$. For a concentric Gaussian sphere outside the shell, the enclosed charge is $Q$. Applying Gauss's law gives

$$
\boxed{\mathbf E=\frac{Q}{4\pi\varepsilon_0r^2}\hat{\mathbf r},\qquad r>R}\tag{28}
$$

Inside the shell, the enclosed charge is zero. Spherical symmetry ensures that $E$ is constant on the Gaussian sphere, so $E(4\pi r^2)=0$.

$$
\boxed{\mathbf E=\mathbf0,\qquad r<R}\tag{29}
$$

Unlike the solid sphere, the field of a thin shell changes discontinuously across its surface.

### Infinitely long straight line charge

Consider an infinite straight line carrying uniform positive linear charge density $\lambda$. By cylindrical symmetry, the field is radial and has constant magnitude at a given perpendicular distance $r$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 259" width="390" style="max-width:100%;height:auto" role="img" aria-label="A coaxial Gaussian cylinder of radius r and length L around a long straight line charge." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><ellipse cx="166" cy="56" rx="64" ry="20" stroke-dasharray="5 3"/><ellipse cx="166" cy="202" rx="64" ry="20" stroke-dasharray="5 3"/><line x1="102.00" y1="56.00" x2="102.00" y2="202.00" stroke-dasharray="5 3"/><line x1="230.00" y1="56.00" x2="230.00" y2="202.00" stroke-dasharray="5 3"/><line x1="166.00" y1="17.00" x2="166.00" y2="241.00" stroke-width="3"/><text x="178" y="21" text-anchor="start" font-size="14" fill="currentColor" stroke="none">λ</text><line x1="166.00" y1="56.00" x2="230.00" y2="56.00" /><text x="198" y="48" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">r</text><line x1="230.00" y1="110.00" x2="292.00" y2="110.00" stroke-width="2"/><polygon points="292.00,110.00 284.00,113.30 284.00,106.70" fill="currentColor" stroke="none"/><line x1="102.00" y1="110.00" x2="40.00" y2="110.00" stroke-width="2"/><polygon points="40.00,110.00 48.00,106.70 48.00,113.30" fill="currentColor" stroke="none"/><text x="294" y="100" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">E</text><text x="38" y="100" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">E</text><line x1="248.00" y1="56.00" x2="248.00" y2="202.00" /><line x1="241.00" y1="56.00" x2="255.00" y2="56.00" /><line x1="241.00" y1="202.00" x2="255.00" y2="202.00" /><text x="259" y="151" text-anchor="start" font-size="14" fill="currentColor" stroke="none">L</text><text x="300" y="223" text-anchor="middle" font-size="12" fill="currentColor" stroke="none">Gaussian cylinder</text></svg>
<figcaption>Fig. 4. A coaxial Gaussian cylinder of radius r and length L around a long straight line charge.</figcaption>
</figure>

Choose a coaxial Gaussian cylinder of radius $r$ and length $L$. On its curved surface the field is parallel to the outward normal; on the flat ends it is perpendicular to the normal. Thus the flux through the ends is zero and the curved-surface flux is $E(2\pi rL)$. The enclosed charge is $\lambda L$. Gauss's law gives

$$
E(2\pi rL)=\frac{\lambda L}{\varepsilon_0}.
$$

Cancelling $L$ and rearranging,

$$
\boxed{\mathbf E=\frac{\lambda}{2\pi\varepsilon_0r}\hat{\boldsymbol\rho}}\tag{30}
$$

Here $\hat{\boldsymbol\rho}$ is the cylindrical radial unit vector. The field varies inversely with perpendicular distance. This is also an approximation near the middle of a sufficiently long wire.

### Infinite plane sheet of charge

Consider an infinite sheet of uniform positive surface charge density $\sigma$. By planar symmetry, the field is perpendicular to the sheet and has equal magnitude on both sides.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 415 242" width="415" style="max-width:100%;height:auto" role="img" aria-label="Gaussian pillbox across a uniform positively charged infinite plane sheet. Flux passes through the two flat faces." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><polygon points="65,132 266,132 343,89 142,89" fill="currentColor" fill-opacity="0.06"/><ellipse cx="199" cy="59" rx="41" ry="13" stroke-dasharray="4 3"/><ellipse cx="199" cy="171" rx="41" ry="13" stroke-dasharray="4 3"/><line x1="158.00" y1="59.00" x2="158.00" y2="171.00" stroke-dasharray="4 3"/><line x1="240.00" y1="59.00" x2="240.00" y2="171.00" stroke-dasharray="4 3"/><line x1="199.00" y1="59.00" x2="199.00" y2="20.00" stroke-width="2"/><polygon points="199.00,20.00 202.30,28.00 195.70,28.00" fill="currentColor" stroke="none"/><line x1="199.00" y1="171.00" x2="199.00" y2="215.00" stroke-width="2"/><polygon points="199.00,215.00 195.70,207.00 202.30,207.00" fill="currentColor" stroke="none"/><text x="214" y="25" text-anchor="start" font-size="14" fill="currentColor" stroke="none">E</text><text x="214" y="219" text-anchor="start" font-size="14" fill="currentColor" stroke="none">E</text><text x="199" y="56" text-anchor="middle" font-size="12" fill="currentColor" stroke="none">A</text><text x="135" y="118" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">+  +</text><text x="292" y="106" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">+  +</text><text x="89" y="152" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">σ</text><text x="267" y="55" text-anchor="start" font-size="12" fill="currentColor" stroke="none">Gaussian pillbox</text></svg>
<figcaption>Fig. 5. Gaussian pillbox across a uniform positively charged infinite plane sheet. Flux passes through the two flat faces.</figcaption>
</figure>

Choose a short Gaussian cylinder (pillbox) crossing the sheet, with flat ends of area $A$ parallel to it. The field is along the outward normal at both ends, giving flux $EA+EA=2EA$. It is tangential to the curved surface, which contributes no flux. The charge enclosed is $\sigma A$. Gauss's law gives

$$
2EA=\frac{\sigma A}{\varepsilon_0}.
$$

$$
\boxed{E=\frac{\sigma}{2\varepsilon_0}}\tag{31}
$$

For positive $\sigma$ the field points away from the sheet on both sides; for negative $\sigma$ it points towards the sheet. The magnitude is independent of distance.

### Worked examples

**Example 1.** A uniformly charged solid sphere of radius $0.10$ m carries charge $2\,\mu\text C$. Find the fields at $r=0.05$ m and $0.20$ m.

Inside: using equation (27),

$$
E=\frac{(9\times10^9)(2\times10^{-6})(0.05)}{(0.10)^3}=\boxed{9.0\times10^5\ \text{N C}^{-1}}.
$$

Outside: using equation (26),

$$
E=\frac{(9\times10^9)(2\times10^{-6})}{(0.20)^2}=\boxed{4.5\times10^5\ \text{N C}^{-1}}.
$$

Both fields are directed radially outwards.

**Example 2.** An infinitely long wire has $\lambda=2\times10^{-6}\ \text{C m}^{-1}$. Find the field at $r=0.10$ m.

$$
E=\frac\lambda{2\pi\varepsilon_0r}=\frac{(18\times10^9)(2\times10^{-6})}{0.10}=\boxed{3.6\times10^5\ \text{N C}^{-1}}.
$$

| Distribution | Field magnitude | Distance dependence |
|---|---|---|
| Point charge or outside sphere | $\lvert Q\rvert/(4\pi\varepsilon_0r^2)$ | $1/r^2$ |
| Inside uniform solid sphere | $\lvert Q\rvert r/(4\pi\varepsilon_0R^3)$ | $r$ |
| Inside uniform thin shell | $0$ | Zero |
| Infinite line | $\lvert \lambda\rvert/(2\pi\varepsilon_0r)$ | $1/r$ |
| Infinite sheet | $\lvert \sigma\rvert/(2\varepsilon_0)$ | Constant |

## Curl of the electrostatic field

Consider a point charge $q$ at the origin. Its field is $\mathbf E=q\hat{\mathbf r}/(4\pi\varepsilon_0r^2)$. In spherical coordinates the infinitesimal displacement is

$$
d\mathbf r=\hat{\mathbf r}\,dr+r\hat{\boldsymbol\theta}\,d\theta+r\sin\theta\hat{\boldsymbol\phi}\,d\phi.
$$

The radial unit vector is perpendicular to the angular unit vectors. Therefore $\mathbf E\cdot d\mathbf r=q\,dr/(4\pi\varepsilon_0r^2)$. Along a path from $A$ to $B$ that avoids the charge,

$$
\begin{aligned}\int_A^B\mathbf E\cdot d\mathbf r&=\frac q{4\pi\varepsilon_0}\int_{r_A}^{r_B}\frac{dr}{r^2}\\&=\frac q{4\pi\varepsilon_0}\left[-\frac1r\right]_{r_A}^{r_B}.\end{aligned}
$$

$$
\boxed{\int_A^B\mathbf E\cdot d\mathbf r=\frac q{4\pi\varepsilon_0}\left(\frac1{r_A}-\frac1{r_B}\right)}\tag{32}
$$

The result is independent of the path. For a closed curve, $r_A=r_B$. By superposition the result holds for a system of stationary charges:

$$
\boxed{\oint_C\mathbf E\cdot d\mathbf r=0}\tag{33}
$$

Applying Stokes' theorem, $\iint_S(\nabla\times\mathbf E)\cdot d\mathbf S=0$. Since this holds for arbitrary sufficiently small surfaces in a regular region,

$$
\boxed{\nabla\times\mathbf E=\mathbf0}\tag{34}
$$

Thus the electrostatic field is irrotational and conservative. Its fundamental differential equations are $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ and $\nabla\times\mathbf E=\mathbf0$.

## 1.3 Electric potential

### Electric potential difference

Since an electrostatic field is conservative, it can be described by a scalar potential. For a positive test charge $q_0$ moved from $A$ to $B$, the work done by the field is $W_{\text{field}}=q_0\int_A^B\mathbf E\cdot d\mathbf r$. The increase in potential energy is the negative of this work. Electric potential difference is the increase in potential energy per unit positive test charge:

$$
V_B-V_A=\frac{U_B-U_A}{q_0}.
$$

$$
\boxed{V_B-V_A=-\int_A^B\mathbf E\cdot d\mathbf r}\tag{35}
$$

Equivalently, it is the work done per unit positive charge by an external agent in moving it without changing its kinetic energy. Potential is scalar and its SI unit is volt, $1\ \text V=1\ \text{J C}^{-1}$.

### Potential at a point

For a localised charge distribution, choose $V(\infty)=0$. Then

$$
\boxed{V(\mathbf r)=-\int_\infty^{\mathbf r}\mathbf E\cdot d\mathbf r'}\tag{36}
$$

This is the work done per unit positive test charge in bringing it from infinity without changing its kinetic energy. Only potential differences have direct physical significance: adding a constant does not change the field. For an infinite line or plane, a finite reference point is generally required.

## Relation between electric field and potential

For an infinitesimal displacement, $dV=-\mathbf E\cdot d\mathbf r$. Recall that $dV=\nabla V\cdot d\mathbf r$. Comparing,

$$
(\nabla V+\mathbf E)\cdot d\mathbf r=0.
$$

As the displacement may be in any direction, $\nabla V+\mathbf E=\mathbf0$. Hence

$$
\boxed{\mathbf E=-\nabla V}\tag{37}
$$

$$
\boxed{\mathbf E=-\frac{\partial V}{\partial x}\hat{\mathbf i}-\frac{\partial V}{\partial y}\hat{\mathbf j}-\frac{\partial V}{\partial z}\hat{\mathbf k}}\tag{38}
$$

The field points towards the most rapid decrease of potential. For spherical symmetry,

$$
\boxed{\mathbf E=-\frac{dV}{dr}\hat{\mathbf r}}\tag{39}
$$

An **equipotential surface** is a surface on which the potential is constant. Since $dV=0$ along it, $\mathbf E\cdot d\mathbf r=0$. Thus the field is perpendicular to the surface wherever nonzero, and no work is done along the surface. The equipotential surfaces of a point charge are concentric spheres.

### Worked example

For $V=3x^2+2y-z$ volts, find $\mathbf E$ at $(2,1,1)$ m. Using $\mathbf E=-\nabla V$,

$$
\mathbf E=-6x\hat{\mathbf i}-2\hat{\mathbf j}+\hat{\mathbf k}.
$$

$$
\boxed{\mathbf E=-12\hat{\mathbf i}-2\hat{\mathbf j}+\hat{\mathbf k}\ \text{V m}^{-1}}
$$

## Poisson's equation and Laplace's equation

Substitute $\mathbf E=-\nabla V$ into $\nabla\cdot\mathbf E=\rho/\varepsilon_0$:

$$
-\nabla\cdot(\nabla V)=\frac\rho{\varepsilon_0}.
$$

The Laplacian is $\nabla^2V=\nabla\cdot(\nabla V)$. Therefore,

$$
\boxed{\nabla^2V=-\frac\rho{\varepsilon_0}}\tag{40}
$$

This is Poisson's equation. In Cartesian coordinates,

$$
\boxed{\frac{\partial^2V}{\partial x^2}+\frac{\partial^2V}{\partial y^2}+\frac{\partial^2V}{\partial z^2}=-\frac\rho{\varepsilon_0}}\tag{41}
$$

In a charge-free region $\rho=0$, giving Laplace's equation:

$$
\boxed{\nabla^2V=0}\tag{42}
$$

$$
\boxed{\frac{\partial^2V}{\partial x^2}+\frac{\partial^2V}{\partial y^2}+\frac{\partial^2V}{\partial z^2}=0}\tag{43}
$$

A function satisfying Laplace's equation is called harmonic. These equations determine potentials when charge distributions and suitable boundary conditions are known.

### Worked examples

**Example 1.** For $V=a(x^2+y^2+z^2)$, each second derivative is $2a$. Thus $\nabla^2V=6a$ and Poisson's equation gives $\boxed{\rho=-6a\varepsilon_0}$.

**Example 2.** For $V=a(x^2-y^2)$, the second derivatives are $2a,-2a,0$. Thus $\nabla^2V=2a-2a+0=0$. The potential satisfies Laplace's equation.

## Potential of a localised charge distribution

A localised distribution is confined to a finite region of space. Its potential is usually chosen to be zero at infinity.

For a point charge $q$ at the origin, choose a radial integration path since the field is conservative:

$$
\begin{aligned}V(r)&=-\frac q{4\pi\varepsilon_0}\int_\infty^r\frac{dr'}{r'^2}\\&=-\frac q{4\pi\varepsilon_0}\left[-\frac1{r'}\right]_\infty^r.\end{aligned}
$$

Since $1/r'\to0$ at infinity,

$$
\boxed{V(r)=\frac q{4\pi\varepsilon_0r}}\tag{44}
$$

The sign of $V$ is the sign of the charge. Potential obeys superposition and, being scalar, is added algebraically. For a system of charges,

$$
\boxed{V(\mathbf r)=\frac1{4\pi\varepsilon_0}\sum_{i=1}^n\frac{q_i}{|\mathbf r-\mathbf r_i|}}\tag{45}
$$

For a continuous distribution, $dV=dq/(4\pi\varepsilon_0\mathcal R)$, giving

$$
\boxed{V(\mathbf r)=\frac1{4\pi\varepsilon_0}\int\frac{dq}{\mathcal R}}\tag{46}
$$

For line, surface and volume distributions respectively,

$$
\boxed{V=\frac1{4\pi\varepsilon_0}\int_L\frac{\lambda(\mathbf r')}{\mathcal R}\,dl'}\tag{47}
$$

$$
\boxed{V=\frac1{4\pi\varepsilon_0}\iint_S\frac{\sigma(\mathbf r')}{\mathcal R}\,dS'}\tag{48}
$$

$$
\boxed{V=\frac1{4\pi\varepsilon_0}\iiint_V\frac{\rho(\mathbf r')}{\mathcal R}\,dV'}\tag{49}
$$

The scalar potential integral is often easier to evaluate than the field integral. Once the potential is known, the field follows from $\mathbf E=-\nabla V$.

### Potential on the axis of a uniformly charged ring

For the ring in Fig. 1, every element is at distance $\sqrt{a^2+z^2}$ from $P$. Hence

$$
V=\frac1{4\pi\varepsilon_0}\int\frac{dq}{\sqrt{a^2+z^2}}=\frac1{4\pi\varepsilon_0\sqrt{a^2+z^2}}\int dq.
$$

$$
\boxed{V(z)=\frac Q{4\pi\varepsilon_0\sqrt{a^2+z^2}}}\tag{50}
$$

At the centre, $V(0)=Q/(4\pi\varepsilon_0a)$ even though the field is zero. Using the chain rule,

$$
\begin{aligned}E_z&=-\frac{dV}{dz}\\&=-\frac Q{4\pi\varepsilon_0}\left[-\tfrac12(a^2+z^2)^{-3/2}(2z)\right]\\&=\frac{Qz}{4\pi\varepsilon_0(a^2+z^2)^{3/2}}.\end{aligned}
$$

This agrees with equation (18).

### Potential of a uniformly charged spherical shell

For a shell of radius $R$ and total charge $Q$, the field outside is $Q\hat{\mathbf r}/(4\pi\varepsilon_0r^2)$ and inside it is zero. Integrating the outside field from infinity,

$$
\boxed{V(r)=\frac Q{4\pi\varepsilon_0r},\quad r>R}\tag{51}
$$

At its surface,

$$
\boxed{V(R)=\frac Q{4\pi\varepsilon_0R}}\tag{52}
$$

Inside, $V(r)-V(R)=-\int_R^r\mathbf E\cdot d\mathbf r'=0$ since the field vanishes. Hence

$$
\boxed{V(r)=\frac Q{4\pi\varepsilon_0R},\quad r<R}\tag{53}
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 240" width="450" style="max-width:100%;height:auto" role="img" aria-label="Electric field and potential of a positively charged thin spherical shell. E jumps at r = R; V is continuous." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="43.00" y1="177.00" x2="211.00" y2="177.00" /><polygon points="211.00,177.00 203.00,180.30 203.00,173.70" fill="currentColor" stroke="none"/><line x1="43.00" y1="177.00" x2="43.00" y2="26.00" /><polygon points="43.00,26.00 46.30,34.00 39.70,34.00" fill="currentColor" stroke="none"/><text x="211" y="193" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">r</text><text x="35" y="20" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">E</text><text x="33" y="181" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">0</text><line x1="100.00" y1="177.00" x2="100.00" y2="52.00" stroke-dasharray="4 3"/><text x="100" y="195" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">R</text><line x1="39.00" y1="71.00" x2="47.00" y2="71.00" /><text x="35" y="75" text-anchor="end" font-size="12" fill="currentColor" stroke="none">E₀</text><line x1="43.00" y1="177.00" x2="100.00" y2="177.00" stroke-width="2.5"/><circle cx="100" cy="177" r="3" /><circle cx="100" cy="71" r="3" /><polyline points="100.00,71.00 101.03,74.73 102.06,78.27 103.09,81.62 104.12,84.81 105.15,87.84 106.18,90.72 107.21,93.47 108.24,96.09 109.27,98.58 110.30,100.96 111.33,103.24 112.36,105.41 113.39,107.49 114.42,109.48 115.45,111.39 116.48,113.22 117.51,114.97 118.54,116.65 119.57,118.26 120.60,119.81 121.63,121.30 122.66,122.73 123.69,124.10 124.72,125.43 125.75,126.71 126.78,127.93 127.81,129.12 128.84,130.26 129.87,131.36 130.90,132.43 131.93,133.45 132.96,134.44 133.99,135.40 135.02,136.33 136.05,137.22 137.08,138.09 138.11,138.93 139.14,139.74 140.17,140.53 141.20,141.29 142.23,142.02 143.26,142.74 144.29,143.43 145.32,144.10 146.35,144.76 147.38,145.39 148.41,146.00 149.44,146.60 150.47,147.18 151.50,147.75 152.53,148.29 153.56,148.83 154.59,149.34 155.62,149.85 156.65,150.34 157.68,150.81 158.71,151.28 159.74,151.73 160.77,152.17 161.80,152.60 162.83,153.02 163.86,153.42 164.89,153.82 165.92,154.21 166.95,154.58 167.98,154.95 169.01,155.31 170.04,155.66 171.07,156.00 172.10,156.34 173.13,156.66 174.16,156.98 175.19,157.29 176.22,157.59 177.25,157.89 178.28,158.18 179.31,158.46 180.34,158.74 181.37,159.01 182.40,159.28 183.43,159.54 184.46,159.79 185.49,160.04 186.52,160.28 187.55,160.52 188.58,160.75 189.61,160.98 190.64,161.20 191.67,161.42 192.70,161.63 193.73,161.84 194.76,162.05 195.79,162.25 196.82,162.44 197.85,162.64 198.88,162.83 199.91,163.01 200.94,163.19 201.97,163.37 203.00,163.55" stroke-width="2.2"/><text x="120" y="221" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Electric field</text><line x1="268.00" y1="177.00" x2="436.00" y2="177.00" /><polygon points="436.00,177.00 428.00,180.30 428.00,173.70" fill="currentColor" stroke="none"/><line x1="268.00" y1="177.00" x2="268.00" y2="26.00" /><polygon points="268.00,26.00 271.30,34.00 264.70,34.00" fill="currentColor" stroke="none"/><text x="436" y="193" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">r</text><text x="260" y="20" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">V</text><text x="258" y="181" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">0</text><line x1="325.00" y1="177.00" x2="325.00" y2="52.00" stroke-dasharray="4 3"/><text x="325" y="195" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">R</text><line x1="264.00" y1="71.00" x2="272.00" y2="71.00" /><text x="260" y="75" text-anchor="end" font-size="12" fill="currentColor" stroke="none">V₀</text><line x1="268.00" y1="71.00" x2="325.00" y2="71.00" stroke-width="2.5"/><polyline points="325.00,71.00 326.03,72.88 327.06,74.70 328.09,76.45 329.12,78.15 330.15,79.78 331.18,81.37 332.21,82.90 333.24,84.39 334.27,85.83 335.30,87.22 336.33,88.58 337.36,89.89 338.39,91.16 339.42,92.40 340.45,93.60 341.48,94.77 342.51,95.91 343.54,97.02 344.57,98.09 345.60,99.14 346.63,100.16 347.66,101.15 348.69,102.12 349.72,103.06 350.75,103.98 351.78,104.88 352.81,105.76 353.84,106.61 354.87,107.45 355.90,108.26 356.93,109.06 357.96,109.84 358.99,110.60 360.02,111.34 361.05,112.07 362.08,112.78 363.11,113.47 364.14,114.15 365.17,114.82 366.20,115.47 367.23,116.11 368.26,116.74 369.29,117.35 370.32,117.95 371.35,118.54 372.38,119.12 373.41,119.68 374.44,120.24 375.47,120.78 376.50,121.31 377.53,121.84 378.56,122.35 379.59,122.86 380.62,123.35 381.65,123.84 382.68,124.31 383.71,124.78 384.74,125.24 385.77,125.70 386.80,126.14 387.83,126.58 388.86,127.01 389.89,127.43 390.92,127.85 391.95,128.25 392.98,128.66 394.01,129.05 395.04,129.44 396.07,129.82 397.10,130.20 398.13,130.57 399.16,130.93 400.19,131.29 401.22,131.65 402.25,131.99 403.28,132.34 404.31,132.67 405.34,133.01 406.37,133.33 407.40,133.66 408.43,133.98 409.46,134.29 410.49,134.60 411.52,134.90 412.55,135.20 413.58,135.50 414.61,135.79 415.64,136.08 416.67,136.36 417.70,136.64 418.73,136.92 419.76,137.19 420.79,137.46 421.82,137.72 422.85,137.98 423.88,138.24 424.91,138.49 425.94,138.74 426.97,138.99 428.00,139.24" stroke-width="2.2"/><text x="345" y="221" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Electric potential</text></svg>
<figcaption>Fig. 6. Electric field and potential of a positively charged thin spherical shell. E jumps at r = R; V is continuous.</figcaption>
</figure>

The electric field is discontinuous at the shell, but the potential is continuous.

### Worked example

A shell of radius $0.20$ m carries $4\,\mu\text C$. Calculate its potential at the centre and at $r=0.50$ m.

$$
V(0)=\frac{(9\times10^9)(4\times10^{-6})}{0.20}=\boxed{1.8\times10^5\ \text V}
$$

$$
V(0.50)=\frac{(9\times10^9)(4\times10^{-6})}{0.50}=\boxed{7.2\times10^4\ \text V}
$$

## Electrostatic boundary conditions

The relations connecting fields on two sides of a boundary are called boundary conditions. Consider a surface carrying charge density $\sigma$. Let $\mathbf E_1,\mathbf E_2$ be the fields immediately on its two sides and $\hat{\mathbf n}$ the normal directed from region 1 to region 2. Resolve the field into normal and tangential components, $\mathbf E=\mathbf E^\perp+\mathbf E^\parallel$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 245" width="460" style="max-width:100%;height:auto" role="img" aria-label="Small pillbox and rectangular loop across a charged interface. The normal points from region 1 to region 2." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="25.00" y1="115.00" x2="207.00" y2="115.00" stroke-width="2"/><text x="35" y="42" text-anchor="start" font-size="14" fill="currentColor" stroke="none">Region 2</text><text x="35" y="195" text-anchor="start" font-size="14" fill="currentColor" stroke="none">Region 1</text><text x="30" y="108" text-anchor="start" font-size="14" fill="currentColor" stroke="none">σ</text><polygon points="93,76 148,76 148,154 93,154" stroke-dasharray="5 3"/><line x1="120.00" y1="76.00" x2="120.00" y2="48.00" /><polygon points="120.00,48.00 123.30,56.00 116.70,56.00" fill="currentColor" stroke="none"/><line x1="120.00" y1="154.00" x2="120.00" y2="181.00" /><polygon points="120.00,181.00 116.70,173.00 123.30,173.00" fill="currentColor" stroke="none"/><text x="131" y="48" text-anchor="start" font-size="14" fill="currentColor" stroke="none">n̂</text><text x="121" y="226" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Gaussian pillbox</text><line x1="245.00" y1="115.00" x2="432.00" y2="115.00" stroke-width="2"/><polygon points="282,88 394,88 394,142 282,142" stroke-dasharray="5 3"/><line x1="314.00" y1="88.00" x2="365.00" y2="88.00" /><polygon points="365.00,88.00 357.00,91.30 357.00,84.70" fill="currentColor" stroke="none"/><line x1="365.00" y1="142.00" x2="314.00" y2="142.00" /><polygon points="314.00,142.00 322.00,138.70 322.00,145.30" fill="currentColor" stroke="none"/><line x1="394.00" y1="100.00" x2="394.00" y2="128.00" /><polygon points="394.00,128.00 390.70,120.00 397.30,120.00" fill="currentColor" stroke="none"/><line x1="282.00" y1="130.00" x2="282.00" y2="102.00" /><polygon points="282.00,102.00 285.30,110.00 278.70,110.00" fill="currentColor" stroke="none"/><text x="338" y="76" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Δl</text><text x="338" y="162" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Δl</text><text x="338" y="226" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Electrostatic loop</text><text x="414" y="98" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">2</text><text x="414" y="137" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">1</text></svg>
<figcaption>Fig. 7. Small pillbox and rectangular loop across a charged interface. The normal points from region 1 to region 2.</figcaption>
</figure>

### Normal component

Choose a Gaussian pillbox of end area $A$ across the surface. The outward normals of its upper and lower faces are $\hat{\mathbf n}$ and $-\hat{\mathbf n}$. As its height tends to zero, the curved-surface flux vanishes for finite limiting fields. The total flux is $(\mathbf E_2-\mathbf E_1)\cdot\hat{\mathbf n} A$. The enclosed charge is $\sigma A$. Applying Gauss's law and cancelling $A$,

$$
\boxed{(\mathbf E_2-\mathbf E_1)\cdot\hat{\mathbf n}=\frac\sigma{\varepsilon_0}}\tag{54}
$$

$$
\boxed{E_{2n}-E_{1n}=\frac\sigma{\varepsilon_0}}\tag{55}
$$

The normal component is discontinuous by $\sigma/\varepsilon_0$. If $\sigma=0$, it is continuous.

### Tangential component

Choose a small rectangular closed path crossing the boundary with long sides of length $\Delta l$ parallel to the surface. Since $\oint_C\mathbf E\cdot d\mathbf r=0$, and the contributions of the two short sides vanish as the height tends to zero,

$$
E_{2t}\Delta l-E_{1t}\Delta l=0.
$$

$$
\boxed{E_{2t}=E_{1t}}\tag{56}
$$

Since this holds for any tangent direction,

$$
\boxed{\mathbf E_2^\parallel=\mathbf E_1^\parallel}\tag{57}
$$

The tangential component is continuous. Combining both conditions gives

$$
\boxed{\mathbf E_2-\mathbf E_1=\frac\sigma{\varepsilon_0}\hat{\mathbf n}}\tag{58}
$$

### Electric potential

For points on opposite sides, $V_2-V_1=-\int_1^2\mathbf E\cdot d\mathbf r$. As their separation tends to zero, the integral vanishes if the limiting fields are finite. Therefore,

$$
\boxed{V_2=V_1}\tag{59}
$$

Since $E_n=-\partial V/\partial n$, the normal field boundary condition becomes

$$
\boxed{\frac{\partial V_2}{\partial n}-\frac{\partial V_1}{\partial n}=-\frac\sigma{\varepsilon_0}}\tag{60}
$$

The potential is continuous across an ordinary surface charge, but its normal derivative may be discontinuous.

### Worked example

For $E_{1n}=2000\ \text{N C}^{-1}$ and $\sigma=8.854\times10^{-9}\ \text{C m}^{-2}$,

$$
E_{2n}=E_{1n}+\frac\sigma{\varepsilon_0}=2000+\frac{8.854\times10^{-9}}{8.854\times10^{-12}}=\boxed{3000\ \text{N C}^{-1}}.
$$

## 1.4 Work and energy in electrostatics

### Work done in moving a charge

For a charge $q$ moved from $A$ to $B$, $W_{\text{field}}=q\int_A^B\mathbf E\cdot d\mathbf r$. Using equation (35),

$$
\boxed{W_{\text{field}}=q(V_A-V_B)}\tag{61}
$$

The increase in potential energy is the negative of the work done by the field:

$$
\boxed{\Delta U=q(V_B-V_A)}\tag{62}
$$

If the charge is moved slowly without changing kinetic energy, the external work is

$$
\boxed{W_{\text{ext}}=q(V_B-V_A)}\tag{63}
$$

With infinity as the reference point,

$$
\boxed{U=qV}\tag{64}
$$

The SI unit of energy is joule (J).

**Worked example.** For $q=3\,\mu\text C$, $V_A=20$ V, $V_B=80$ V,

$$
W_{\text{ext}}=(3\times10^{-6})(80-20)=\boxed{1.8\times10^{-4}\ \text J}.
$$

The potential energy increases by the same amount.

## Energy of a discrete charge distribution

The interaction energy of a system of point charges is the work required to assemble them from infinity without changing their kinetic energy.

For two charges separated by $r_{12}$, bring $q_1$ first: no other charge is present, so $W_1=0$. Bringing $q_2$ requires work $W_2=q_2V_1$, where $V_1=q_1/(4\pi\varepsilon_0r_{12})$. Thus

$$
\boxed{U=\frac{q_1q_2}{4\pi\varepsilon_0r_{12}}}\tag{65}
$$

The interaction energy is positive for like charges and negative for unlike charges. Negative energy indicates that energy is released during assembly.

For three charges, the third is brought into the potential of the first two. Its work is $W_3=q_3(q_1/r_{13}+q_2/r_{23})/(4\pi\varepsilon_0)$. Adding $W_1,W_2,W_3$,

$$
\boxed{U=\frac1{4\pi\varepsilon_0}\left(\frac{q_1q_2}{r_{12}}+\frac{q_1q_3}{r_{13}}+\frac{q_2q_3}{r_{23}}\right)}\tag{66}
$$

For $n$ charges, each distinct pair contributes once:

$$
\boxed{U=\frac1{4\pi\varepsilon_0}\sum_{i<j}\frac{q_iq_j}{r_{ij}}}\tag{67}
$$

The potential $V_i$ at the position of $q_i$ due to all other charges is $V_i=(4\pi\varepsilon_0)^{-1}\sum_{j\ne i}q_j/r_{ij}$. Multiplying by $q_i$ and summing over $i$ counts every pair twice. To avoid double counting,

$$
\boxed{U=\frac12\sum_{i=1}^nq_iV_i}\tag{68}
$$

The potential $V_i$ excludes the charge's own potential, so this expression gives the interaction energy, not individual self-energies.

### Worked example

Three identical positive charges of $2\,\mu\text C$ occupy the vertices of an equilateral triangle of side $0.30$ m. There are three pairs.

$$
U=3\frac{(9\times10^9)(2\times10^{-6})^2}{0.30}=3(0.12)=\boxed{0.36\ \text J}.
$$

## Energy of a continuous charge distribution

Replace the summation by integration:

$$
\boxed{U=\frac12\int V\,dq}\tag{69}
$$

For volume, surface and line distributions, respectively,

$$
\boxed{U=\frac12\iiint_V\rho V\,dV}\tag{70}
$$

$$
\boxed{U=\frac12\iint_S\sigma V\,dS}\tag{71}
$$

$$
\boxed{U=\frac12\int_L\lambda V\,dl}\tag{72}
$$

The $V$ in the integrand is electric potential due to the entire distribution, whereas $dV$ is a volume element. These expressions apply when the energy integrals are finite.

### Energy of a uniformly charged spherical shell

A shell of radius $R$ carrying total charge $Q$ has constant potential $V=Q/(4\pi\varepsilon_0R)$ over its surface. Hence

$$
U=\frac12\iint_S\sigma V\,dS=\frac V2\iint_S\sigma\,dS=\frac12QV.
$$

$$
\boxed{U=\frac{Q^2}{8\pi\varepsilon_0R}}\tag{73}
$$

For a fixed charge, the energy increases as the radius decreases.

## Energy stored in an electrostatic field

Consider a localised continuous distribution of finite electrostatic energy. Its energy is $U=\frac12\iiint_V\rho V\,dV$. From Gauss's law $\rho=\varepsilon_0\nabla\cdot\mathbf E$. Substituting,

$$
U=\frac{\varepsilon_0}2\iiint_V V(\nabla\cdot\mathbf E)\,dV\tag{74}
$$

The product rule gives $\nabla\cdot(V\mathbf E)=V\nabla\cdot\mathbf E+\mathbf E\cdot\nabla V$. Since $\nabla V=-\mathbf E$,

$$
V\nabla\cdot\mathbf E=\nabla\cdot(V\mathbf E)+E^2.
$$

Substitute and apply the divergence theorem:

$$
\begin{aligned}U&=\frac{\varepsilon_0}2\iiint_V[\nabla\cdot(V\mathbf E)+E^2]dV\\&=\frac{\varepsilon_0}2\left[\iiint_V\nabla\cdot(V\mathbf E)dV+\iiint_V E^2dV\right].\end{aligned}
$$

$$
\boxed{U=\frac{\varepsilon_0}2\left[\oiint_S V\mathbf E\cdot d\mathbf S+\iiint_VE^2dV\right]}\tag{75}
$$

Extend the volume to all space. Far from a localised distribution, $V$ decreases at least as $1/r$ and $E$ at least as $1/r^2$. The area of a large spherical boundary increases as $r^2$, so the surface term falls at least as $1/r$ and tends to zero. Hence

$$
\boxed{U=\frac{\varepsilon_0}2\iiint_{\text{all space}}E^2\,dV}\tag{76}
$$

This expression suggests that energy is stored in the field throughout space. Energy per unit volume, called electrostatic energy density in vacuum, is

$$
\boxed{u_E=\frac12\varepsilon_0E^2}\tag{77}
$$

Its SI unit is $\text{J m}^{-3}$. It is non-negative. For ideal point charges, the field energy includes divergent self-energies and must not be confused with the finite interaction energy of equation (67).

**Worked example.** For $E=2\times10^5\ \text{V m}^{-1}$,

$$
u_E=\tfrac12(8.854\times10^{-12})(2\times10^5)^2=\boxed{0.1771\ \text{J m}^{-3}}.
$$

## 1.5 Conductors: Basic properties

A conductor is a material containing charge carriers that can move relatively freely under an electric field. Metals such as copper, silver and aluminium are good conductors. In electrostatic equilibrium its macroscopic charge distribution is stationary and there is no electric current.

### Electric field inside a conductor

If an electric field existed inside, free carriers would experience a force $q\mathbf E$ and move, disturbing equilibrium. The charges redistribute until

$$
\boxed{\mathbf E_{\text{inside}}=\mathbf0}\tag{78}
$$

This applies to electrostatic equilibrium, not generally to a current-carrying conductor.

### Charge density inside a conductor

Since $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ and $\mathbf E=\mathbf0$ within the material,

$$
\boxed{\rho=0}\tag{79}
$$

The net macroscopic bulk charge density is zero. Any excess charge resides on the surfaces. The conductor still contains positive and negative charges that balance one another in the bulk.

### A conductor is an equipotential body

For any points $A,B$ within a connected conductor, $V_B-V_A=-\int_A^B\mathbf E\cdot d\mathbf r=0$. Therefore

$$
\boxed{V_A=V_B}\tag{80}
$$

The potential is also continuous at the surface. The entire connected conductor is an equipotential body; its potential need not be zero.

### Electric field immediately outside a conductor

If the field had a tangential component at the surface, free charges would move along it, contrary to electrostatic equilibrium. Thus

$$
\boxed{\mathbf E^\parallel_{\text{outside}}=\mathbf0}\tag{81}
$$

Use the normal boundary condition, $(\mathbf E_2-\mathbf E_1)\cdot\hat{\mathbf n}=\sigma/\varepsilon_0$, with region 1 the conductor and region 2 vacuum. Since $\mathbf E_1=\mathbf0$ and the tangential component vanishes,

$$
\boxed{\mathbf E_{\text{outside}}=\frac\sigma{\varepsilon_0}\hat{\mathbf n}}\tag{82}
$$

The field is outward for positive surface charge and inward for negative surface charge. Unlike an isolated uniformly charged infinite sheet ($E=|\sigma|/(2\varepsilon_0)$), a conductor has zero interior field.

| Property | Result |
|---|---|
| Internal field | $\mathbf E=\mathbf0$ |
| Net bulk charge density | $\rho=0$ |
| Potential | Constant throughout a connected conductor |
| Excess charge | Resides on the surfaces |
| Tangential field at surface | Zero |
| External field immediately outside in vacuum | $\mathbf E=(\sigma/\varepsilon_0)\hat{\mathbf n}$ |

**Worked example.** If $\sigma=4.427\times10^{-8}\ \text{C m}^{-2}$,

$$
E=\frac{4.427\times10^{-8}}{8.854\times10^{-12}}=\boxed{5.0\times10^3\ \text{N C}^{-1}}.
$$

The field is normally outwards.

## Questions

### Short Answer Questions (3 Marks)

1. State Coulomb's law and write its vector form.
2. Explain the principle of superposition of electrostatic forces.
3. Define electric field. State its SI unit.
4. Write the expression for the electric field due to a point charge situated at position $\mathbf r'$.
5. Define linear, surface and volume charge densities. Give their SI units.
6. Write the integral expression for the electric field due to a continuous volume charge distribution.
7. Write the expression for the electric field on the axis of a uniformly charged circular ring.
8. Explain why the electric field at the centre of a uniformly charged ring is zero.
9. Define electric field lines and state their important properties.
10. Why cannot two electric field lines intersect?
11. Define electric flux through a surface and state its SI unit.
12. State Gauss's law in electrostatics.
13. What is a Gaussian surface? Explain its importance in calculating electric fields.
14. Does zero electric flux through a closed surface imply that the electric field is zero everywhere on the surface? Explain.
15. Write the differential form of Gauss's law and explain its physical significance.
16. Write the expressions for the electric field inside and outside a uniformly charged solid sphere.
17. Write the expressions for the electric field inside and outside a uniformly charged thin spherical shell.
18. Write the expression for the electric field due to an infinitely long straight line charge.
19. Write the expression for the electric field due to an infinite plane sheet of uniform charge.
20. Explain why the electric field of an infinite plane sheet is independent of the distance from the sheet.
21. What is the value of the curl of an electrostatic field? Explain its significance.
22. Write the two fundamental differential equations of electrostatics.
23. Define electric potential difference.
24. Define the electric potential at a point relative to infinity.
25. State the relation between electric field and electric potential.
26. Define an equipotential surface and state two of its properties.
27. Explain why no work is done by the electrostatic field in moving a charge along an equipotential surface.
28. State Poisson's equation and Laplace's equation in electrostatics.
29. Under what condition does Poisson's equation reduce to Laplace's equation?
30. Write the expression for the electric potential due to a system of point charges.
31. Write the integral expressions for the electric potential due to line, surface and volume charge distributions.
32. Write the expressions for the electric potential inside and outside a uniformly charged spherical shell.
33. Can the electric field at a point be zero while the electric potential is nonzero? Give an example.
34. State the boundary condition for the normal component of an electrostatic field across a charged surface.
35. State the boundary condition for the tangential component of an electrostatic field.
36. Explain the behaviour of electric potential across an ordinary surface charge.
37. Write the relation between work done by the electric field and electric potential difference.
38. Write the expression for the electrostatic interaction energy of two point charges.
39. Write the expression for the electrostatic energy of a system of point charges in terms of the potentials at their positions.
40. Explain the factor $1/2$ in $U=\frac12\sum_iq_iV_i$.
41. Write the expression for the electrostatic energy of a continuous volume charge distribution.
42. Define electrostatic energy density and state its SI unit.
43. Write the expression for the energy stored in an electrostatic field.
44. What is meant by electrostatic equilibrium of a conductor?
45. Explain why the electric field inside a conductor in electrostatic equilibrium is zero.
46. Explain why a conductor in electrostatic equilibrium is an equipotential body.
47. State the relation between the electric field immediately outside a conductor and its surface charge density.
48. Why must the electric field immediately outside a conductor in electrostatic equilibrium be perpendicular to its surface?
49. Calculate the force between two point charges of $1\,\mu\text C$ each, separated by $0.10$ m in vacuum.
50. Calculate the electric field at a distance of $0.20$ m from a point charge of $2\,\mu\text C$.
51. A uniform electric field of $400\ \text{N C}^{-1}$ makes an angle of $60^\circ$ with the normal to a surface of area $0.50\ \text m^2$. Calculate the electric flux.
52. Calculate the total outward electric flux through a closed surface enclosing a charge of $8.854\times10^{-9}$ C.
53. Obtain the electric field corresponding to $V=x^2+2y^2+3z^2$.
54. Show that $V=x^2-y^2$ satisfies Laplace's equation.
55. Find the electric potential at a distance of $0.30$ m from a point charge of $3\,\mu\text C$, taking the potential at infinity as zero.
56. Calculate the work done by an external agent in moving a charge of $2\,\mu\text C$ through a potential difference of $100$ V without changing its kinetic energy.
57. Calculate the electrostatic interaction energy of two positive charges of $2\,\mu\text C$ each, separated by $0.20$ m.
58. Calculate the electrostatic energy density in a uniform electric field of $10^5\ \text{V m}^{-1}$ in vacuum.

### Short Essay Questions (5 Marks)

1. State Coulomb's law and explain its vector form. Discuss the principle of superposition.
2. Define electric field and obtain the expression for the electric field due to a system of point charges.
3. Explain continuous charge distributions and obtain the expressions for electric fields due to line, surface and volume charge distributions.
4. Derive the expression for the electric field at a point on the axis of a uniformly charged circular ring.
5. Explain electric field lines and electric flux. State the expression for electric flux through a curved surface.
6. State Gauss's law and establish it for a point charge situated at the centre of a spherical Gaussian surface.
7. Obtain the differential form of Gauss's law using the divergence theorem.
8. Using Gauss's law, obtain the electric field inside and outside a uniformly charged solid sphere.
9. Obtain the electric field inside and outside a uniformly charged thin spherical shell using Gauss's law.
10. Derive the expression for the electric field due to an infinitely long straight line charge.
11. Using Gauss's law, obtain the electric field due to an infinite plane sheet of uniform charge.
12. Show that the line integral of an electrostatic field around a closed path is zero and hence establish $\nabla\times\mathbf E=\mathbf0$.
13. Define electric potential difference and derive $\mathbf E=-\nabla V$.
14. Explain equipotential surfaces. Show that the electrostatic field is perpendicular to an equipotential surface.
15. Derive Poisson's equation and obtain Laplace's equation as a special case.
16. Obtain the expression for electric potential due to an isolated point charge.
17. Obtain the expression for electric potential due to a localised continuous charge distribution.
18. Derive the expression for electric potential on the axis of a uniformly charged circular ring.
19. Obtain the expressions for electric potential inside and outside a uniformly charged spherical shell. Sketch the variation of potential with distance.
20. Derive the boundary condition for the normal component of the electric field across a charged surface.
21. Derive the boundary condition for the tangential component of the electrostatic field.
22. Explain the boundary conditions satisfied by electric potential and its normal derivative.
23. Obtain the electrostatic energy of a system of three point charges.
24. Show that the electrostatic interaction energy of a system of point charges is $U=\frac12\sum_iq_iV_i$.
25. Obtain the expression for the electrostatic energy of a uniformly charged spherical shell.
26. Starting from the expression for the energy of a continuous charge distribution, obtain $U=\frac{\varepsilon_0}{2}\iiint_{\text{all space}}E^2dV$.
27. Explain electrostatic energy density and the physical meaning of energy stored in an electric field.
28. Explain why the electric field and net volume charge density inside a conductor in electrostatic equilibrium are zero.
29. Show that a connected conductor in electrostatic equilibrium is an equipotential body.
30. Obtain the expression for the electric field immediately outside a conductor in electrostatic equilibrium.
31. Two positive charges of $2\,\mu\text C$ and $5\,\mu\text C$ are separated by $0.40$ m. Calculate the force between them and the electric field at the midpoint.
32. A uniformly charged ring of radius $0.30$ m carries total charge $2\,\mu\text C$. Calculate the electric field at an axial point $0.40$ m from its centre.
33. A uniformly charged solid sphere of radius $0.20$ m carries $8\,\mu\text C$. Calculate the electric field at distances of $0.10$ m and $0.40$ m from its centre.
34. An infinitely long straight wire has linear charge density $5\times10^{-6}\ \text{C m}^{-1}$. Calculate its electric fields at distances of $0.10$ m and $0.20$ m.
35. An infinite plane sheet has surface charge density $4\times10^{-8}\ \text{C m}^{-2}$. Calculate the magnitude and direction of the electric field on either side.
36. Given $V=2x^2+3y^2-z^2$, calculate the electric field at $(1,2,1)$ and the volume charge density.
37. A uniformly charged ring has radius $0.30$ m and total charge $6\,\mu\text C$. Calculate the potential at its centre and at an axial point $0.40$ m from its centre.
38. A thin spherical shell of radius $0.15$ m carries uniform charge $3\,\mu\text C$. Calculate the potential at the centre, surface and at $0.30$ m from the centre.
39. The normal component of the electric field in region 1 is $1500\ \text{N C}^{-1}$, along the normal from region 1 to region 2. If $\sigma=1.77\times10^{-8}\ \text{C m}^{-2}$, calculate the normal component in region 2.
40. Three charges of $1\,\mu\text C$, $2\,\mu\text C$ and $3\,\mu\text C$ are at the vertices of an equilateral triangle of side $0.20$ m. Calculate the electrostatic energy.
41. Two point charges of $+4\,\mu\text C$ and $-2\,\mu\text C$ are separated by $0.30$ m. Calculate their interaction energy and explain its sign.
42. A uniformly charged spherical shell of radius $0.10$ m carries $5\,\mu\text C$. Calculate its electric potential and electrostatic energy.
43. A uniform electric field of $3\times10^5\ \text{V m}^{-1}$ exists in a vacuum region of volume $0.20\ \text m^3$. Calculate the energy density and total energy in the region.
44. The electric field immediately outside a conductor in vacuum is $4\times10^5\ \text{N C}^{-1}$, normally outwards. Determine the surface charge density and state the field inside the conducting material.
