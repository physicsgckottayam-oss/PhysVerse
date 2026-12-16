---
course: Electromagnetic Theory
module: 4
title: Maxwell's Equations
---

# Module 4: Maxwell's Equations

In electrostatics, we studied electric fields produced by stationary charges. In magnetostatics, we studied magnetic fields produced by steady currents. However, charges and currents may vary with time. A changing magnetic field can produce an electric field, and a changing electric field can contribute to the production of a magnetic field.

The study of electric and magnetic fields that may vary with time is called electrodynamics. Maxwell combined the fundamental laws of electricity and magnetism into four equations describing the production and behaviour of the fields. An important consequence is the existence of electromagnetic waves, which can propagate through vacuum at the speed of light.

## 4.1 Ohm's law, electromotive force and electromagnetic induction

## Ohm's law

When a potential difference is applied across a conductor, free charge carriers experience an electric force and acquire a small average velocity called drift velocity. The resulting motion constitutes an electric current.

Ohm's law states that, at constant temperature and other unchanged physical conditions, the current through an ohmic conductor is directly proportional to the potential difference across it. Thus $V\propto I$, or

$$
\boxed{V=IR}\tag{1}
$$

Here $V$ is potential difference (V), $I$ current (A) and $R$ electrical resistance ($\Omega$). Resistance describes opposition to the flow of current. For a uniform conductor of length $L$ and cross-sectional area $A$,

$$
\boxed{R=\rho_e\frac LA}\tag{2}
$$

The electrical resistivity $\rho_e$ has SI unit $\Omega\,\text m$. Its reciprocal is electrical conductivity, denoted by $\sigma$:

$$
\boxed{\sigma=\frac1{\rho_e}}\tag{3}
$$

The SI unit of conductivity is $\text{S m}^{-1}$ (siemens per metre). A high conductivity allows current to flow easily.

## Microscopic form of Ohm's law

Consider a uniform straight conductor of length $L$ and cross-sectional area $A$ with potential difference $V$ across its ends. For a uniform electric field, $E=V/L$, while current density is $J=I/A$. Substituting $R=\rho_e L/A$ in $V=IR$,

$$
\begin{aligned}V&=I\rho_e\frac LA\\\frac VL&=\rho_e\frac IA\\E&=\rho_e J\\J&=\frac1{\rho_e}E=\sigma E.\end{aligned}
$$

In an isotropic ohmic conductor, current density is along the field, so

$$
\boxed{\mathbf J=\sigma\mathbf E}\tag{4}
$$

This is the microscopic or local form of Ohm's law. It relates current density at a point to the field at that point. It applies to an isotropic material with ohmic response.

| Ordinary form | Microscopic form |
|---|---|
| $V=IR$ | $\mathbf J=\sigma\mathbf E$ |
| Relates potential difference and current. | Relates electric field and current density. |
| Describes the whole conductor. | Describes electrical behaviour at a point. |
| Resistance depends on geometry and material. | Conductivity is a material property under specified conditions. |

### Worked examples

**Example 1.** A wire of length 2 m and area $10^{-6}\ \text m^2$ has resistivity $1.7\times10^{-8}\ \Omega\,\text m$.

$$
R=\rho_e\frac LA=\frac{(1.7\times10^{-8})(2)}{10^{-6}}=\boxed{0.034\ \Omega}.
$$

**Example 2.** A material has conductivity $5\times10^6\ \text{S m}^{-1}$ and electric field $0.20\ \text{V m}^{-1}$. Its current density is

$$
J=\sigma E=(5\times10^6)(0.20)=\boxed{10^6\ \text{A m}^{-2}}.
$$

It is directed along the field.

## Electromotive force

A continuous current through a resistive closed circuit requires an energy source. In a battery, chemical forces move charges against the electrostatic force, maintaining charge separation and a potential difference between terminals.

The electromotive force (emf) of a source is the energy supplied by the source per unit charge passing through it. If energy $dW$ is supplied in moving charge $dq$,

$$
\boxed{\mathcal E=\frac{dW}{dq}}\tag{5}
$$

The SI unit is volt, $1\ \text V=1\ \text{J C}^{-1}$. Despite its name, emf is not a mechanical force.

### General expression for emf

Let $\mathbf f$ be the effective driving force per unit positive charge along a circuit. The contribution over a displacement $d\mathbf l$ is $d\mathcal E=\mathbf f\cdot d\mathbf l$. Integrating around the circuit,

$$
\boxed{\mathcal E=\oint_C\mathbf f\cdot d\mathbf l}\tag{6}
$$

Driving forces may arise from chemical processes, motion in a magnetic field or electromagnetic induction. An electrostatic field alone cannot maintain a continuous current in a resistive loop because $\oint_C\mathbf E\cdot d\mathbf l=0$.

For an electromagnetic circuit moving with local velocity $\mathbf u$, the effective force per unit charge is $\mathbf E+\mathbf u\times\mathbf B$. Hence

$$
\boxed{\mathcal E=\oint_C(\mathbf E+\mathbf u\times\mathbf B)\cdot d\mathbf l}\tag{7}
$$

For a stationary circuit $\mathbf u=\mathbf0$, and $\mathcal E=\oint_C\mathbf E\cdot d\mathbf l$. This electric field may include a nonconservative induced electric field.

| Electromotive force | Potential difference |
|---|---|
| Energy supplied per unit charge by a driving mechanism. | Difference in electric potential between two points. |
| Can maintain a current. | In electrostatics, difference of potential energy per unit charge. |
| May arise from chemical or electromagnetic processes. | Electrostatic potential difference arises from the electrostatic field. |
| SI unit volt. | SI unit volt. |

A source supplying current may have terminal potential difference different from its emf because of internal resistance.

## Motional emf

When a conductor moves through a magnetic field, its charge carriers experience the magnetic Lorentz force. Charges may separate, or a current may flow if the conductor forms a closed circuit. The emf due to motion through a magnetic field is called motional emf.

### Expression for motional emf

Consider a straight rod of length $l$, moving with uniform velocity $\mathbf v$ in a uniform field $\mathbf B$. The rod, velocity and field are mutually perpendicular. A charge $q$ experiences $\mathbf F_m=q(\mathbf v\times\mathbf B)$, of magnitude $|q|vB$. Positive and negative charges experience opposite forces.

In an open rod, the resulting charge separation creates an electric field. At equilibrium,

$$
\begin{aligned}q\mathbf E+q(\mathbf v\times\mathbf B)&=\mathbf0\\\mathbf E&=-\mathbf v\times\mathbf B.\end{aligned}
$$

Hence $E=vB$, and the magnitude of potential difference is $V=El=vBl$. The motional emf has magnitude

$$
\boxed{\mathcal E=Blv}\tag{8}
$$

For a general moving conductor,

$$
\boxed{\mathcal E_m=\int_L(\mathbf v\times\mathbf B)\cdot d\mathbf l}\tag{9}
$$

Its sign depends on the direction of integration.

### Motional emf in a closed circuit

A rod slides along stationary parallel conducting rails connected at one end. A uniform magnetic field is directed into the plane of the figure.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" style="max-width:100%;height:auto" role="img" aria-label="Conducting rod sliding to the right on stationary rails in a uniform magnetic field directed into the page. The induced current is anticlockwise." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="67" y1="42" x2="73" y2="48" stroke-opacity=".45"/><line x1="67" y1="48" x2="73" y2="42" stroke-opacity=".45"/><line x1="67" y1="78" x2="73" y2="84" stroke-opacity=".45"/><line x1="67" y1="84" x2="73" y2="78" stroke-opacity=".45"/><line x1="67" y1="114" x2="73" y2="120" stroke-opacity=".45"/><line x1="67" y1="120" x2="73" y2="114" stroke-opacity=".45"/><line x1="67" y1="150" x2="73" y2="156" stroke-opacity=".45"/><line x1="67" y1="156" x2="73" y2="150" stroke-opacity=".45"/><line x1="67" y1="186" x2="73" y2="192" stroke-opacity=".45"/><line x1="67" y1="192" x2="73" y2="186" stroke-opacity=".45"/><line x1="109" y1="42" x2="115" y2="48" stroke-opacity=".45"/><line x1="109" y1="48" x2="115" y2="42" stroke-opacity=".45"/><line x1="109" y1="78" x2="115" y2="84" stroke-opacity=".45"/><line x1="109" y1="84" x2="115" y2="78" stroke-opacity=".45"/><line x1="109" y1="114" x2="115" y2="120" stroke-opacity=".45"/><line x1="109" y1="120" x2="115" y2="114" stroke-opacity=".45"/><line x1="109" y1="150" x2="115" y2="156" stroke-opacity=".45"/><line x1="109" y1="156" x2="115" y2="150" stroke-opacity=".45"/><line x1="109" y1="186" x2="115" y2="192" stroke-opacity=".45"/><line x1="109" y1="192" x2="115" y2="186" stroke-opacity=".45"/><line x1="151" y1="42" x2="157" y2="48" stroke-opacity=".45"/><line x1="151" y1="48" x2="157" y2="42" stroke-opacity=".45"/><line x1="151" y1="78" x2="157" y2="84" stroke-opacity=".45"/><line x1="151" y1="84" x2="157" y2="78" stroke-opacity=".45"/><line x1="151" y1="114" x2="157" y2="120" stroke-opacity=".45"/><line x1="151" y1="120" x2="157" y2="114" stroke-opacity=".45"/><line x1="151" y1="150" x2="157" y2="156" stroke-opacity=".45"/><line x1="151" y1="156" x2="157" y2="150" stroke-opacity=".45"/><line x1="151" y1="186" x2="157" y2="192" stroke-opacity=".45"/><line x1="151" y1="192" x2="157" y2="186" stroke-opacity=".45"/><line x1="193" y1="42" x2="199" y2="48" stroke-opacity=".45"/><line x1="193" y1="48" x2="199" y2="42" stroke-opacity=".45"/><line x1="193" y1="78" x2="199" y2="84" stroke-opacity=".45"/><line x1="193" y1="84" x2="199" y2="78" stroke-opacity=".45"/><line x1="193" y1="114" x2="199" y2="120" stroke-opacity=".45"/><line x1="193" y1="120" x2="199" y2="114" stroke-opacity=".45"/><line x1="193" y1="150" x2="199" y2="156" stroke-opacity=".45"/><line x1="193" y1="156" x2="199" y2="150" stroke-opacity=".45"/><line x1="193" y1="186" x2="199" y2="192" stroke-opacity=".45"/><line x1="193" y1="192" x2="199" y2="186" stroke-opacity=".45"/><line x1="235" y1="42" x2="241" y2="48" stroke-opacity=".45"/><line x1="235" y1="48" x2="241" y2="42" stroke-opacity=".45"/><line x1="235" y1="78" x2="241" y2="84" stroke-opacity=".45"/><line x1="235" y1="84" x2="241" y2="78" stroke-opacity=".45"/><line x1="235" y1="114" x2="241" y2="120" stroke-opacity=".45"/><line x1="235" y1="120" x2="241" y2="114" stroke-opacity=".45"/><line x1="235" y1="150" x2="241" y2="156" stroke-opacity=".45"/><line x1="235" y1="156" x2="241" y2="150" stroke-opacity=".45"/><line x1="235" y1="186" x2="241" y2="192" stroke-opacity=".45"/><line x1="235" y1="192" x2="241" y2="186" stroke-opacity=".45"/><line x1="277" y1="42" x2="283" y2="48" stroke-opacity=".45"/><line x1="277" y1="48" x2="283" y2="42" stroke-opacity=".45"/><line x1="277" y1="78" x2="283" y2="84" stroke-opacity=".45"/><line x1="277" y1="84" x2="283" y2="78" stroke-opacity=".45"/><line x1="277" y1="114" x2="283" y2="120" stroke-opacity=".45"/><line x1="277" y1="120" x2="283" y2="114" stroke-opacity=".45"/><line x1="277" y1="150" x2="283" y2="156" stroke-opacity=".45"/><line x1="277" y1="156" x2="283" y2="150" stroke-opacity=".45"/><line x1="277" y1="186" x2="283" y2="192" stroke-opacity=".45"/><line x1="277" y1="192" x2="283" y2="186" stroke-opacity=".45"/><line x1="319" y1="42" x2="325" y2="48" stroke-opacity=".45"/><line x1="319" y1="48" x2="325" y2="42" stroke-opacity=".45"/><line x1="319" y1="78" x2="325" y2="84" stroke-opacity=".45"/><line x1="319" y1="84" x2="325" y2="78" stroke-opacity=".45"/><line x1="319" y1="114" x2="325" y2="120" stroke-opacity=".45"/><line x1="319" y1="120" x2="325" y2="114" stroke-opacity=".45"/><line x1="319" y1="150" x2="325" y2="156" stroke-opacity=".45"/><line x1="319" y1="156" x2="325" y2="150" stroke-opacity=".45"/><line x1="319" y1="186" x2="325" y2="192" stroke-opacity=".45"/><line x1="319" y1="192" x2="325" y2="186" stroke-opacity=".45"/><line x1="361" y1="42" x2="367" y2="48" stroke-opacity=".45"/><line x1="361" y1="48" x2="367" y2="42" stroke-opacity=".45"/><line x1="361" y1="78" x2="367" y2="84" stroke-opacity=".45"/><line x1="361" y1="84" x2="367" y2="78" stroke-opacity=".45"/><line x1="361" y1="114" x2="367" y2="120" stroke-opacity=".45"/><line x1="361" y1="120" x2="367" y2="114" stroke-opacity=".45"/><line x1="361" y1="150" x2="367" y2="156" stroke-opacity=".45"/><line x1="361" y1="156" x2="367" y2="150" stroke-opacity=".45"/><line x1="361" y1="186" x2="367" y2="192" stroke-opacity=".45"/><line x1="361" y1="192" x2="367" y2="186" stroke-opacity=".45"/><line x1="403" y1="42" x2="409" y2="48" stroke-opacity=".45"/><line x1="403" y1="48" x2="409" y2="42" stroke-opacity=".45"/><line x1="403" y1="78" x2="409" y2="84" stroke-opacity=".45"/><line x1="403" y1="84" x2="409" y2="78" stroke-opacity=".45"/><line x1="403" y1="114" x2="409" y2="120" stroke-opacity=".45"/><line x1="403" y1="120" x2="409" y2="114" stroke-opacity=".45"/><line x1="403" y1="150" x2="409" y2="156" stroke-opacity=".45"/><line x1="403" y1="156" x2="409" y2="150" stroke-opacity=".45"/><line x1="403" y1="186" x2="409" y2="192" stroke-opacity=".45"/><line x1="403" y1="192" x2="409" y2="186" stroke-opacity=".45"/><line x1="55" y1="65" x2="380" y2="65" /><line x1="55" y1="175" x2="380" y2="175" /><line x1="55" y1="65" x2="55" y2="175" /><rect x="279" y="55" width="10" height="130" fill="currentColor" fill-opacity=".35"/><line x1="284" y1="150" x2="284" y2="90" /><polygon points="284.00,90.00 287.67,98.22 280.33,98.22" fill="currentColor" stroke="none"/><text x="298" y="110" fill="currentColor" stroke="none" >I</text><line x1="294" y1="120" x2="394" y2="120" /><polygon points="394.00,120.00 385.78,123.67 385.78,116.33" fill="currentColor" stroke="none"/><text x="350" y="108" fill="currentColor" stroke="none" >v</text><line x1="225" y1="65" x2="145" y2="65" /><polygon points="145.00,65.00 153.22,61.33 153.22,68.67" fill="currentColor" stroke="none"/><line x1="55" y1="90" x2="55" y2="150" /><polygon points="55.00,150.00 51.33,141.78 58.67,141.78" fill="currentColor" stroke="none"/><line x1="130" y1="175" x2="215" y2="175" /><polygon points="215.00,175.00 206.78,178.67 206.78,171.33" fill="currentColor" stroke="none"/><text x="280" y="45" fill="currentColor" stroke="none" >+</text><text x="280" y="200" fill="currentColor" stroke="none" >−</text><line x1="269" y1="65" x2="249" y2="65" /><line x1="269" y1="175" x2="249" y2="175" /><line x1="254" y1="65" x2="254" y2="175" /><text x="241" y="124" fill="currentColor" stroke="none" >l</text><text x="220" y="223" fill="currentColor" stroke="none" text-anchor="middle">B into the page (×)</text></svg>
<figcaption>Fig. 1. Conducting rod sliding to the right on stationary rails in a uniform magnetic field directed into the page. The induced current is anticlockwise.</figcaption>
</figure>

When the rod moves right at speed $v$, the force on positive charges is upwards. The induced current is anticlockwise. Its emf is $Blv$. For total circuit resistance $R$,

$$
\boxed{I=\frac{Blv}{R}}\tag{10}
$$

### Energy in a motional emf arrangement

The rod experiences a magnetic force opposite to its motion, of magnitude $F_m=BIl$. To maintain constant speed an external force of equal magnitude acts in the direction of motion. The mechanical power supplied is

$$
P=F_mv=BIlv=I\mathcal E.
$$

Since $\mathcal E=IR$,

$$
\boxed{P=I^2R}\tag{11}
$$

Mechanical energy is converted into electrical energy and dissipated as heat. This does not contradict the fact that a magnetic field does no work on an individual charge: the external mechanical force supplies the energy.

**Worked example.** A rod of length $0.40$ m moves at $5\ \text{m s}^{-1}$ in a field of $0.50$ T, with rod, velocity and field mutually perpendicular. For circuit resistance $2\ \Omega$,

$$
\mathcal E=(0.50)(0.40)(5)=\boxed{1.0\ \text V},\qquad I=\frac{1.0}{2}=\boxed{0.50\ \text A}.
$$

## Electromagnetic induction

Electromagnetic induction is the production of an emf due to a change in magnetic flux linked with a circuit. It is the basis of generators and transformers.

### Magnetic flux and flux linkage

Recall the definition of magnetic flux through an oriented surface,

$$
\boxed{\Phi_B=\iint_S\mathbf B\cdot d\mathbf S}\tag{12}
$$

For a plane surface of area $A$ in a uniform field,

$$
\boxed{\Phi_B=BA\cos\theta}\tag{13}
$$

Here $\theta$ is the angle between the field and the surface normal. The SI unit is weber (Wb). Flux can change by changing field magnitude, enclosed area or orientation. For $N$ turns linked by the same flux,

$$
\boxed{\text{Flux linkage}=N\Phi_B}\tag{14}
$$

## Faraday's law of electromagnetic induction

Faraday's law states that the induced emf equals the negative rate of change of linked magnetic flux. For one turn,

$$
\boxed{\mathcal E=-\frac{d\Phi_B}{dt}}\tag{15}
$$

For $N$ turns linked by equal flux,

$$
\boxed{\mathcal E=-N\frac{d\Phi_B}{dt}}\tag{16}
$$

If the flux remains constant, the induced emf is zero. The presence of a magnetic field alone does not necessarily induce an emf.

### Lenz's law

Lenz's law states that an induced current flows in a direction such that its magnetic field opposes the change in flux responsible for producing it. The negative sign in Faraday's law represents Lenz's law.

Consider a loop in a magnetic field directed into its plane. If the field increases, the flux into the plane increases. The induced current produces a field out of the plane to oppose the increase. It is anticlockwise by the right-hand rule.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 245" width="440" style="max-width:100%;height:auto" role="img" aria-label="An increasing magnetic field into the page induces an anticlockwise electric field around a circular path. A conducting loop carries current in the same direction." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="61" y1="38" x2="69" y2="46" stroke-opacity=".4"/><line x1="61" y1="46" x2="69" y2="38" stroke-opacity=".4"/><line x1="61" y1="73" x2="69" y2="81" stroke-opacity=".4"/><line x1="61" y1="81" x2="69" y2="73" stroke-opacity=".4"/><line x1="61" y1="108" x2="69" y2="116" stroke-opacity=".4"/><line x1="61" y1="116" x2="69" y2="108" stroke-opacity=".4"/><line x1="61" y1="143" x2="69" y2="151" stroke-opacity=".4"/><line x1="61" y1="151" x2="69" y2="143" stroke-opacity=".4"/><line x1="61" y1="178" x2="69" y2="186" stroke-opacity=".4"/><line x1="61" y1="186" x2="69" y2="178" stroke-opacity=".4"/><line x1="101" y1="38" x2="109" y2="46" stroke-opacity=".4"/><line x1="101" y1="46" x2="109" y2="38" stroke-opacity=".4"/><line x1="101" y1="73" x2="109" y2="81" stroke-opacity=".4"/><line x1="101" y1="81" x2="109" y2="73" stroke-opacity=".4"/><line x1="101" y1="108" x2="109" y2="116" stroke-opacity=".4"/><line x1="101" y1="116" x2="109" y2="108" stroke-opacity=".4"/><line x1="101" y1="143" x2="109" y2="151" stroke-opacity=".4"/><line x1="101" y1="151" x2="109" y2="143" stroke-opacity=".4"/><line x1="101" y1="178" x2="109" y2="186" stroke-opacity=".4"/><line x1="101" y1="186" x2="109" y2="178" stroke-opacity=".4"/><line x1="141" y1="38" x2="149" y2="46" stroke-opacity=".4"/><line x1="141" y1="46" x2="149" y2="38" stroke-opacity=".4"/><line x1="141" y1="73" x2="149" y2="81" stroke-opacity=".4"/><line x1="141" y1="81" x2="149" y2="73" stroke-opacity=".4"/><line x1="141" y1="108" x2="149" y2="116" stroke-opacity=".4"/><line x1="141" y1="116" x2="149" y2="108" stroke-opacity=".4"/><line x1="141" y1="143" x2="149" y2="151" stroke-opacity=".4"/><line x1="141" y1="151" x2="149" y2="143" stroke-opacity=".4"/><line x1="141" y1="178" x2="149" y2="186" stroke-opacity=".4"/><line x1="141" y1="186" x2="149" y2="178" stroke-opacity=".4"/><line x1="181" y1="38" x2="189" y2="46" stroke-opacity=".4"/><line x1="181" y1="46" x2="189" y2="38" stroke-opacity=".4"/><line x1="181" y1="73" x2="189" y2="81" stroke-opacity=".4"/><line x1="181" y1="81" x2="189" y2="73" stroke-opacity=".4"/><line x1="181" y1="108" x2="189" y2="116" stroke-opacity=".4"/><line x1="181" y1="116" x2="189" y2="108" stroke-opacity=".4"/><line x1="181" y1="143" x2="189" y2="151" stroke-opacity=".4"/><line x1="181" y1="151" x2="189" y2="143" stroke-opacity=".4"/><line x1="181" y1="178" x2="189" y2="186" stroke-opacity=".4"/><line x1="181" y1="186" x2="189" y2="178" stroke-opacity=".4"/><line x1="221" y1="38" x2="229" y2="46" stroke-opacity=".4"/><line x1="221" y1="46" x2="229" y2="38" stroke-opacity=".4"/><line x1="221" y1="73" x2="229" y2="81" stroke-opacity=".4"/><line x1="221" y1="81" x2="229" y2="73" stroke-opacity=".4"/><line x1="221" y1="108" x2="229" y2="116" stroke-opacity=".4"/><line x1="221" y1="116" x2="229" y2="108" stroke-opacity=".4"/><line x1="221" y1="143" x2="229" y2="151" stroke-opacity=".4"/><line x1="221" y1="151" x2="229" y2="143" stroke-opacity=".4"/><line x1="221" y1="178" x2="229" y2="186" stroke-opacity=".4"/><line x1="221" y1="186" x2="229" y2="178" stroke-opacity=".4"/><line x1="261" y1="38" x2="269" y2="46" stroke-opacity=".4"/><line x1="261" y1="46" x2="269" y2="38" stroke-opacity=".4"/><line x1="261" y1="73" x2="269" y2="81" stroke-opacity=".4"/><line x1="261" y1="81" x2="269" y2="73" stroke-opacity=".4"/><line x1="261" y1="108" x2="269" y2="116" stroke-opacity=".4"/><line x1="261" y1="116" x2="269" y2="108" stroke-opacity=".4"/><line x1="261" y1="143" x2="269" y2="151" stroke-opacity=".4"/><line x1="261" y1="151" x2="269" y2="143" stroke-opacity=".4"/><line x1="261" y1="178" x2="269" y2="186" stroke-opacity=".4"/><line x1="261" y1="186" x2="269" y2="178" stroke-opacity=".4"/><line x1="301" y1="38" x2="309" y2="46" stroke-opacity=".4"/><line x1="301" y1="46" x2="309" y2="38" stroke-opacity=".4"/><line x1="301" y1="73" x2="309" y2="81" stroke-opacity=".4"/><line x1="301" y1="81" x2="309" y2="73" stroke-opacity=".4"/><line x1="301" y1="108" x2="309" y2="116" stroke-opacity=".4"/><line x1="301" y1="116" x2="309" y2="108" stroke-opacity=".4"/><line x1="301" y1="143" x2="309" y2="151" stroke-opacity=".4"/><line x1="301" y1="151" x2="309" y2="143" stroke-opacity=".4"/><line x1="301" y1="178" x2="309" y2="186" stroke-opacity=".4"/><line x1="301" y1="186" x2="309" y2="178" stroke-opacity=".4"/><line x1="341" y1="38" x2="349" y2="46" stroke-opacity=".4"/><line x1="341" y1="46" x2="349" y2="38" stroke-opacity=".4"/><line x1="341" y1="73" x2="349" y2="81" stroke-opacity=".4"/><line x1="341" y1="81" x2="349" y2="73" stroke-opacity=".4"/><line x1="341" y1="108" x2="349" y2="116" stroke-opacity=".4"/><line x1="341" y1="116" x2="349" y2="108" stroke-opacity=".4"/><line x1="341" y1="143" x2="349" y2="151" stroke-opacity=".4"/><line x1="341" y1="151" x2="349" y2="143" stroke-opacity=".4"/><line x1="341" y1="178" x2="349" y2="186" stroke-opacity=".4"/><line x1="341" y1="186" x2="349" y2="178" stroke-opacity=".4"/><line x1="381" y1="38" x2="389" y2="46" stroke-opacity=".4"/><line x1="381" y1="46" x2="389" y2="38" stroke-opacity=".4"/><line x1="381" y1="73" x2="389" y2="81" stroke-opacity=".4"/><line x1="381" y1="81" x2="389" y2="73" stroke-opacity=".4"/><line x1="381" y1="108" x2="389" y2="116" stroke-opacity=".4"/><line x1="381" y1="116" x2="389" y2="108" stroke-opacity=".4"/><line x1="381" y1="143" x2="389" y2="151" stroke-opacity=".4"/><line x1="381" y1="151" x2="389" y2="143" stroke-opacity=".4"/><line x1="381" y1="178" x2="389" y2="186" stroke-opacity=".4"/><line x1="381" y1="186" x2="389" y2="178" stroke-opacity=".4"/><circle cx="220" cy="120" r="77" stroke-width="2"/><line x1="240" y1="43" x2="200" y2="43" /><polygon points="200.00,43.00 208.22,39.33 208.22,46.67" fill="currentColor" stroke="none"/><line x1="297" y1="137" x2="297" y2="103" /><polygon points="297.00,103.00 300.67,111.22 293.33,111.22" fill="currentColor" stroke="none"/><line x1="200" y1="197" x2="240" y2="197" /><polygon points="240.00,197.00 231.78,200.67 231.78,193.33" fill="currentColor" stroke="none"/><line x1="143" y1="103" x2="143" y2="137" /><polygon points="143.00,137.00 139.33,128.78 146.67,128.78" fill="currentColor" stroke="none"/><text x="315" y="111" fill="currentColor" stroke="none" >E, I</text><text x="220" y="226" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">Increasing B into page; induced circulation anticlockwise</text></svg>
<figcaption>Fig. 2. An increasing magnetic field into the page induces an anticlockwise electric field around a circular path. A conducting loop carries current in the same direction.</figcaption>
</figure>

If the field into the plane decreases, the induced current is clockwise. Its field tends to oppose the decrease. Lenz's law is consistent with conservation of energy: if induced currents supported the change producing them, the change could continually increase without additional energy input.

### Worked examples

**Example 1.** Flux per turn of a 200-turn coil changes from $0.005$ Wb to $0.001$ Wb in $0.10$ s. The change is $\Delta\Phi_B=-0.004$ Wb. The magnitude of average induced emf is

$$
|\mathcal E|=N\left|\frac{\Delta\Phi_B}{\Delta t}\right|=200\frac{0.004}{0.10}=\boxed{8\ \text V}.
$$

**Example 2.** A coil of 100 turns and area $0.02\ \text m^2$ is in a perpendicular magnetic field increasing at $0.50\ \text{T s}^{-1}$. Since $\Phi_B=BA$ and area is constant,

$$
|\mathcal E|=NA\frac{dB}{dt}=(100)(0.02)(0.50)=\boxed{1.0\ \text V}.
$$

## Motional emf from Faraday's law

In Fig. 1, let the moving rod be at distance $x$ from the fixed end, and the rails be separated by $l$. The area enclosed is $A=lx$. Choose the positive surface normal along the uniform field, so $\Phi_B=Blx$. Faraday's law gives

$$
\mathcal E=-\frac d{dt}(Blx)=-Bl\frac{dx}{dt}=-Blv.
$$

The sign refers to the chosen positive orientation. Its magnitude is

$$
\boxed{|\mathcal E|=Blv}\tag{17}
$$

This agrees with the Lorentz-force result.

## Induced electric field

A stationary circuit can have an emf even without conductor motion. A changing magnetic field produces an electric field in surrounding space. This is called an induced electric field. A conducting loop allows this field to drive current, but the field exists even without a conductor.

For a stationary closed path $C$, the emf is $\oint_C\mathbf E\cdot d\mathbf l$. Faraday's law gives

$$
\boxed{\oint_C\mathbf E\cdot d\mathbf l=-\frac{d\Phi_B}{dt}}\tag{18}
$$

The closed line integral need not be zero. Thus the induced electric field is generally nonconservative; its field lines may form closed loops.

### Differential form of Faraday's law

For a stationary closed curve $C$ bounding $S$, apply Stokes' theorem to the integral law:

$$
\iint_S(\nabla\times\mathbf E)\cdot d\mathbf S=-\frac d{dt}\iint_S\mathbf B\cdot d\mathbf S.
$$

Since the surface is stationary, the time derivative can be taken inside the integral:

$$
\iint_S(\nabla\times\mathbf E)\cdot d\mathbf S=-\iint_S\frac{\partial\mathbf B}{\partial t}\cdot d\mathbf S.
$$

Combining,

$$
\iint_S\left(\nabla\times\mathbf E+\frac{\partial\mathbf B}{\partial t}\right)\cdot d\mathbf S=0.
$$

This holds for arbitrary suitably oriented surfaces, so

$$
\boxed{\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}}\tag{19}
$$

This is Faraday's law in differential form. When $\partial\mathbf B/\partial t=\mathbf0$, it reduces to the electrostatic condition $\nabla\times\mathbf E=\mathbf0$.

### Induced electric field due to a changing uniform magnetic field

Consider a uniform time-varying field along the axis of a cylindrical region, increasing into the plane of Fig. 2. At perpendicular distance $r$ within the field region, symmetry gives an induced electric field tangential to a circle of radius $r$, constant in magnitude around the circle. Choose the surface normal along the magnetic field. Then $\Phi_B=B\pi r^2$. By Faraday's law,

$$
\oint_C\mathbf E\cdot d\mathbf l=-\pi r^2\frac{dB}{dt}.
$$

If $E_t$ is the signed tangential component along the positive traversal direction, the left side is $E_t(2\pi r)$. Dividing by $2\pi r$,

$$
\boxed{E_t=-\frac r2\frac{dB}{dt}}\tag{20}
$$

$$
\boxed{E=\frac r2\left|\frac{dB}{dt}\right|}\tag{21}
$$

This applies within the uniform time-varying field region. The induced field magnitude increases linearly with distance from the axis. Its direction follows Lenz's law.

**Worked example.** For a field changing at $4\ \text{T s}^{-1}$, at $r=0.10$ m,

$$
E=\frac{0.10}{2}(4)=\boxed{0.20\ \text{V m}^{-1}}.
$$

| Electrostatic field | Induced electric field |
|---|---|
| Produced by stationary electric charges. | Associated with changing magnetic field. |
| Conservative. | Generally nonconservative. |
| $\nabla\times\mathbf E=\mathbf0$ | $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$ |
| Closed line integral zero. | Closed line integral may be nonzero. |
| No closed field lines. | Field lines may close on themselves. |
| Can be represented by $\mathbf E=-\nabla V$. | Cannot generally be represented entirely by a scalar potential. |

## 4.2 Maxwell's equations

## Maxwell's modification of Ampère's law

In magnetostatics, Ampère's law relates the curl of the magnetic field to the current density: $\nabla\times\mathbf B=\mu_0\mathbf J$. It cannot be applied without modification to general time-dependent currents. Maxwell introduced an additional term associated with a changing electric field.

### Inconsistency of the original Ampère's law

Taking divergence of the magnetostatic equation,

$$
\nabla\cdot(\nabla\times\mathbf B)=\mu_0\nabla\cdot\mathbf J.
$$

The divergence of a curl is zero, so

$$
\boxed{\nabla\cdot\mathbf J=0}\tag{22}
$$

This holds for steady currents. However, time-dependent currents may produce charge accumulation or depletion. Charge conservation is expressed by the continuity equation (derived in Unit 4.3),

$$
\boxed{\nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}=0}\tag{23}
$$

If $\partial\rho/\partial t\ne0$, then $\nabla\cdot\mathbf J\ne0$, contrary to equation (22). Thus the original Ampère's law must be modified for consistency with charge conservation.

## Charging capacitor

Consider a parallel-plate capacitor connected to a source. During charging, conduction current $I$ flows in the connecting wires, and opposite charges accumulate on the plates. No conduction current crosses the ideal insulating gap. Choose an Amperian loop $C$ around a connecting wire.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 263" width="440" style="max-width:100%;height:auto" role="img" aria-label="Charging capacitor. Surface S₁ intersects the conducting wire; S₂ passes between the plates. Both have the same boundary C, shown in cross-section." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><line x1="22" y1="125" x2="180" y2="125" stroke-width="2.5"/><line x1="260" y1="125" x2="420" y2="125" stroke-width="2.5"/><line x1="180" y1="70" x2="180" y2="180" stroke-width="4"/><line x1="260" y1="70" x2="260" y2="180" stroke-width="4"/><text x="188" y="87" fill="currentColor" stroke="none" >+</text><text x="244" y="87" fill="currentColor" stroke="none" >−</text><text x="188" y="110" fill="currentColor" stroke="none" >+</text><text x="244" y="110" fill="currentColor" stroke="none" >−</text><text x="188" y="140" fill="currentColor" stroke="none" >+</text><text x="244" y="140" fill="currentColor" stroke="none" >−</text><text x="188" y="163" fill="currentColor" stroke="none" >+</text><text x="244" y="163" fill="currentColor" stroke="none" >−</text><line x1="204" y1="100" x2="238" y2="100" /><polygon points="238.00,100.00 229.78,103.67 229.78,96.33" fill="currentColor" stroke="none"/><line x1="204" y1="125" x2="238" y2="125" /><polygon points="238.00,125.00 229.78,128.67 229.78,121.33" fill="currentColor" stroke="none"/><line x1="204" y1="150" x2="238" y2="150" /><polygon points="238.00,150.00 229.78,153.67 229.78,146.33" fill="currentColor" stroke="none"/><text x="220" y="65" fill="currentColor" stroke="none" text-anchor="middle">E</text><line x1="40" y1="115" x2="92" y2="115" /><polygon points="92.00,115.00 83.78,118.67 83.78,111.33" fill="currentColor" stroke="none"/><text x="65" y="103" fill="currentColor" stroke="none" >I</text><line x1="330" y1="115" x2="386" y2="115" /><polygon points="386.00,115.00 377.78,118.67 377.78,111.33" fill="currentColor" stroke="none"/><text x="354" y="103" fill="currentColor" stroke="none" >I</text><line x1="120" y1="35" x2="120" y2="215" stroke-dasharray="5 4" stroke-width="2"/><path d="M120 35 C145 40 220 45 220 82 L220 168 C220 205 145 210 120 215" stroke-dasharray="5 4" stroke-width="2"/><circle cx="120" cy="35" r="3" fill="currentColor"/><circle cx="120" cy="215" r="3" fill="currentColor"/><text x="102" y="28" fill="currentColor" stroke="none" >C</text><text x="101" y="230" fill="currentColor" stroke="none" >C</text><text x="87" y="78" fill="currentColor" stroke="none" >S₁</text><text x="231" y="194" fill="currentColor" stroke="none" >S₂</text><text x="220" y="249" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">Same boundary C; different spanning surfaces</text></svg>
<figcaption>Fig. 3. Charging capacitor. Surface S₁ intersects the conducting wire; S₂ passes between the plates. Both have the same boundary C, shown in cross-section.</figcaption>
</figure>

Two surfaces $S_1$ and $S_2$ have the same boundary $C$. The original law gives $\oint_C\mathbf B\cdot d\mathbf l=\mu_0 I_{\text{enc}}$.

Surface $S_1$ intersects the wire, carrying current $I$. The law would give $\mu_0 I$ for the circulation. Surface $S_2$ passes through the gap, where conduction current is zero, giving zero circulation. These different answers for the same closed line integral are physically impossible. Although no conduction current crosses the gap, its electric field changes as the capacitor charges. Maxwell recognised that this changing field must also contribute to the magnetic field.

## Displacement current

Let the vacuum capacitor plates each have area $A$ and charge magnitude $Q$. Neglect edge effects. The electric field is $E=\sigma/\varepsilon_0=Q/(\varepsilon_0A)$. The electric flux through area $A$ parallel to the plates is

$$
\Phi_E=EA=\frac Q{\varepsilon_0}.
$$

Rearranging, $Q=\varepsilon_0\Phi_E$. Differentiating with respect to time,

$$
I=\frac{dQ}{dt}=\varepsilon_0\frac{d\Phi_E}{dt}.
$$

Maxwell defined the right-hand side as the displacement current, a current-like contribution associated with changing electric flux:

$$
\boxed{I_d=\varepsilon_0\frac{d\Phi_E}{dt}}\tag{24}
$$

In the ideal charging capacitor,

$$
\boxed{I_d=I}\tag{25}
$$

No free charge need cross the vacuum gap.

### Displacement current density

The electric flux through a stationary surface is $\Phi_E=\iint_S\mathbf E\cdot d\mathbf S$. Thus

$$
I_d=\varepsilon_0\frac d{dt}\iint_S\mathbf E\cdot d\mathbf S=\iint_S\varepsilon_0\frac{\partial\mathbf E}{\partial t}\cdot d\mathbf S.
$$

Comparing with $I=\iint_S\mathbf J\cdot d\mathbf S$, define

$$
\boxed{\mathbf J_d=\varepsilon_0\frac{\partial\mathbf E}{\partial t}}\tag{26}
$$

The SI unit is $\text{A m}^{-2}$. A steady electric field has zero displacement current density.

| Conduction current | Displacement current in vacuum |
|---|---|
| Actual transport of charges. | Associated with changing electric field. |
| Current density $\mathbf J$. | $\mathbf J_d=\varepsilon_0\partial\mathbf E/\partial t$. |
| Can exist in steady conditions. | Requires a time-varying field. |
| Requires moving charge carriers. | Does not require charge carriers in vacuum. |
| Contributes to magnetic field. | Also contributes to magnetic field. |

## Ampère–Maxwell law

Maxwell included the displacement current in Ampère's law. For a stationary closed path,

$$
\boxed{\oint_C\mathbf B\cdot d\mathbf l=\mu_0(I+I_d)}\tag{27}
$$

Substitute the expression for displacement current:

$$
\boxed{\oint_C\mathbf B\cdot d\mathbf l=\mu_0I+\mu_0\varepsilon_0\frac{d\Phi_E}{dt}}\tag{28}
$$

In the ideal capacitor arrangement, the conduction current through $S_1$ and displacement current through $S_2$ have equal magnitude. The modified law therefore gives the same circulation using either surface.

### Differential form

For a stationary surface, use $I=\iint_S\mathbf J\cdot d\mathbf S$ and $I_d=\iint_S\varepsilon_0(\partial\mathbf E/\partial t)\cdot d\mathbf S$. Substitution and Stokes' theorem give

$$
\iint_S(\nabla\times\mathbf B)\cdot d\mathbf S=\mu_0\iint_S\left(\mathbf J+\varepsilon_0\frac{\partial\mathbf E}{\partial t}\right)\cdot d\mathbf S.
$$

Thus

$$
\iint_S\left(\nabla\times\mathbf B-\mu_0\mathbf J-\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}\right)\cdot d\mathbf S=0.
$$

For arbitrary suitably oriented surfaces the integrand vanishes:

$$
\boxed{\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}}\tag{29}
$$

The first term is the ordinary current contribution; the second is the changing-electric-field contribution. If $\partial\mathbf E/\partial t=\mathbf0$, the law reduces to the magnetostatic equation.

### Consistency with charge conservation

Taking the divergence of equation (29), interchanging space and time derivatives and using the divergence-of-curl identity gives

$$
0=\mu_0\nabla\cdot\mathbf J+\mu_0\varepsilon_0\frac{\partial}{\partial t}(\nabla\cdot\mathbf E).
$$

Divide by $\mu_0$ and use Gauss's law, $\nabla\cdot\mathbf E=\rho/\varepsilon_0$:

$$
0=\nabla\cdot\mathbf J+\varepsilon_0\frac{\partial}{\partial t}\left(\frac\rho{\varepsilon_0}\right).
$$

Since $\varepsilon_0$ is constant,

$$
\boxed{\nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}=0}\tag{30}
$$

The modified law is consistent with the continuity equation and charge conservation.

### Worked examples

**Example 1.** Electric flux in a vacuum capacitor changes at $2\times10^{10}\ \text{N m}^2\text{C}^{-1}\text{s}^{-1}$. Its displacement current is

$$
I_d=(8.854\times10^{-12})(2\times10^{10})=\boxed{0.1771\ \text A}.
$$

**Example 2.** Electric field in vacuum increases at $5\times10^8\ \text{V m}^{-1}\text{s}^{-1}$. Its displacement current density is

$$
J_d=(8.854\times10^{-12})(5\times10^8)=\boxed{4.427\times10^{-3}\ \text{A m}^{-2}}.
$$

## Maxwell's equations in vacuum

The fundamental laws of electricity and magnetism are combined in Maxwell's four equations. They describe the fields and their relation to charge and current distributions. In the absence of polarisable or magnetisable matter, the equations use $\varepsilon_0,\mu_0$. The charge density $\rho$ and current density $\mathbf J$ need not be zero.

### First equation: Gauss's law for electricity

$$
\boxed{\nabla\cdot\mathbf E=\frac\rho{\varepsilon_0}}\tag{31}
$$

$$
\boxed{\oiint_S\mathbf E\cdot d\mathbf S=\frac{Q_{\text{enc}}}{\varepsilon_0}}\tag{32}
$$

Total outward electric flux is determined by the enclosed charge. Positive charges are sources of electric fields; negative charges are sinks.

### Second equation: Gauss's law for magnetism

$$
\boxed{\nabla\cdot\mathbf B=0}\tag{33}
$$

$$
\boxed{\oiint_S\mathbf B\cdot d\mathbf S=0}\tag{34}
$$

The net outward magnetic flux through a closed surface is zero. The equation expresses the absence of magnetic monopoles in ordinary classical electromagnetism. Magnetic field lines have no sources or sinks.

### Third equation: Faraday's law

$$
\boxed{\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}}\tag{35}
$$

$$
\boxed{\oint_C\mathbf E\cdot d\mathbf l=-\frac d{dt}\iint_S\mathbf B\cdot d\mathbf S}\tag{36}
$$

It describes the electric field associated with a time-varying magnetic field. The negative sign expresses Lenz's law. The integral form here applies to a stationary closed curve.

### Fourth equation: Ampère–Maxwell law

$$
\boxed{\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}}\tag{37}
$$

$$
\boxed{\oint_C\mathbf B\cdot d\mathbf l=\mu_0 I_{\text{enc}}+\mu_0\varepsilon_0\frac d{dt}\iint_S\mathbf E\cdot d\mathbf S}\tag{38}
$$

Electric currents and time-varying electric fields contribute to the curl of the magnetic field. The integral form is for a stationary closed curve.

### Integral and differential forms

| Law | Differential form | Integral form |
|---|---|---|
| Gauss's law for electricity | $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ | $\oiint_S\mathbf E\cdot d\mathbf S=Q_{\text{enc}}/\varepsilon_0$ |
| Gauss's law for magnetism | $\nabla\cdot\mathbf B=0$ | $\oiint_S\mathbf B\cdot d\mathbf S=0$ |
| Faraday's law | $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$ | $\oint_C\mathbf E\cdot d\mathbf l=-d\Phi_B/dt$ |
| Ampère–Maxwell law | $\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\partial\mathbf E/\partial t$ | $\oint_C\mathbf B\cdot d\mathbf l=\mu_0I_{\text{enc}}+\mu_0\varepsilon_0d\Phi_E/dt$ |

The divergence theorem relates the integral and differential forms of the first two equations. Stokes' theorem connects the last two forms, which involve a closed curve and a surface bounded by it.

Under static conditions, both time derivatives vanish. The equations reduce to

$$
\begin{aligned}\nabla\cdot\mathbf E&=\rho/\varepsilon_0, & \nabla\times\mathbf E&=\mathbf0,\\\nabla\cdot\mathbf B&=0, & \nabla\times\mathbf B&=\mu_0\mathbf J.\end{aligned}
$$

These are the fundamental equations of electrostatics and magnetostatics. Maxwell's equations show that a changing magnetic field is associated with a nonzero electric field curl, and a changing electric field contributes to magnetic field curl. Thus the fields can propagate together as electromagnetic waves even in a region containing no charges or conduction currents.

## Maxwell's equations in matter

Materials respond to fields through polarisation and magnetisation. The use of electric displacement $\mathbf D$ and magnetic field intensity $\mathbf H$ allows equations to be expressed directly in terms of free charge and free current densities. Recall

$$
\boxed{\mathbf D=\varepsilon_0\mathbf E+\mathbf P}\tag{39}
$$

$$
\boxed{\mathbf H=\frac{\mathbf B}{\mu_0}-\mathbf M}\tag{40}
$$

Here $\mathbf P$ is electric polarisation and $\mathbf M$ is magnetisation.

### Gauss's law in matter

Using $\rho=\rho_f+\rho_b$ and $\rho_b=-\nabla\cdot\mathbf P$ in Gauss's law,

$$
\begin{aligned}\varepsilon_0\nabla\cdot\mathbf E&=\rho_f+\rho_b\\&=\rho_f-\nabla\cdot\mathbf P\\\nabla\cdot(\varepsilon_0\mathbf E+\mathbf P)&=\rho_f.\end{aligned}
$$

Therefore,

$$
\boxed{\nabla\cdot\mathbf D=\rho_f}\tag{41}
$$

Its integral form is

$$
\boxed{\oiint_S\mathbf D\cdot d\mathbf S=Q_{f,\text{enc}}}\tag{42}
$$

The outward displacement flux depends on enclosed free charge.

### Gauss's law for magnetism in matter

Magnetic materials do not alter the zero-divergence condition of $\mathbf B$:

$$
\boxed{\nabla\cdot\mathbf B=0}\tag{43}
$$

The integral form remains $\oiint_S\mathbf B\cdot d\mathbf S=0$.

### Faraday's law in matter

Faraday's law remains unchanged:

$$
\boxed{\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}}\tag{44}
$$

For a stationary surface, $\oint_C\mathbf E\cdot d\mathbf l=-d(\iint_S\mathbf B\cdot d\mathbf S)/dt$.

### Ampère–Maxwell law in matter

Total current density includes free current, magnetisation current $\mathbf J_m=\nabla\times\mathbf M$ and polarisation current. Changing polarisation involves relative displacements of bound charges, giving polarisation current density

$$
\boxed{\mathbf J_p=\frac{\partial\mathbf P}{\partial t}}\tag{45}
$$

Thus $\mathbf J=\mathbf J_f+\nabla\times\mathbf M+\partial\mathbf P/\partial t$. Dividing the Ampère–Maxwell law by $\mu_0$ and substituting,

$$
\frac1{\mu_0}\nabla\times\mathbf B=\mathbf J_f+\nabla\times\mathbf M+\frac{\partial\mathbf P}{\partial t}+\varepsilon_0\frac{\partial\mathbf E}{\partial t}.
$$

Rearranging and combining terms,

$$
\nabla\times\left(\frac{\mathbf B}{\mu_0}-\mathbf M\right)=\mathbf J_f+\frac{\partial}{\partial t}(\varepsilon_0\mathbf E+\mathbf P).
$$

Using the definitions of $\mathbf H$ and $\mathbf D$,

$$
\boxed{\nabla\times\mathbf H=\mathbf J_f+\frac{\partial\mathbf D}{\partial t}}\tag{46}
$$

Integrating over a stationary surface and applying Stokes' theorem gives

$$
\boxed{\oint_C\mathbf H\cdot d\mathbf l=I_{f,\text{enc}}+\frac d{dt}\iint_S\mathbf D\cdot d\mathbf S}\tag{47}
$$

The macroscopic displacement current density is

$$
\boxed{\mathbf J_d=\frac{\partial\mathbf D}{\partial t}}\tag{48}
$$

Since $\mathbf D=\varepsilon_0\mathbf E+\mathbf P$, this is $\mathbf J_d=\varepsilon_0\partial\mathbf E/\partial t+\partial\mathbf P/\partial t$. It includes the changing-polarisation contribution.

| Vacuum form | Macroscopic form in matter |
|---|---|
| $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ | $\nabla\cdot\mathbf D=\rho_f$ |
| $\nabla\cdot\mathbf B=0$ | $\nabla\cdot\mathbf B=0$ |
| $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$ | $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$ |
| $\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\partial\mathbf E/\partial t$ | $\nabla\times\mathbf H=\mathbf J_f+\partial\mathbf D/\partial t$ |

The definitions of $\mathbf D$ and $\mathbf H$ incorporate the bound-charge and bound-current effects. The macroscopic equations contain free charge and free current densities explicitly.

### Constitutive relations

To solve Maxwell's equations in matter, relationships between field quantities must be known. For an isotropic linear dielectric,

$$
\boxed{\mathbf D=\varepsilon\mathbf E}\tag{49}
$$

For an isotropic material of linear magnetic response,

$$
\boxed{\mathbf B=\mu\mathbf H}\tag{50}
$$

For an isotropic ohmic conductor,

$$
\boxed{\mathbf J_f=\sigma\mathbf E}\tag{51}
$$

These constitutive relations describe the electromagnetic response of the material. In vacuum, $\mathbf P=\mathbf M=\mathbf0$, giving $\mathbf D=\varepsilon_0\mathbf E$ and $\mathbf B=\mu_0\mathbf H$. Substitution reduces the equations in matter to their vacuum forms.

## 4.3 Continuity equation and electromagnetic wave equations

## Continuity equation

The principle of conservation of electric charge states that total electric charge in an isolated system remains constant. Charge within a particular region may change because charges enter or leave it. The continuity equation expresses local charge conservation mathematically.

### Derivation

Consider a fixed volume $\mathcal V$ bounded by closed surface $S$. Let $\rho(\mathbf r,t)$ denote charge density. The total charge is $Q=\iiint_{\mathcal V}\rho\,d\mathcal V$. Since the volume is fixed,

$$
\frac{dQ}{dt}=\frac d{dt}\iiint_{\mathcal V}\rho\,d\mathcal V=\iiint_{\mathcal V}\frac{\partial\rho}{\partial t}\,d\mathcal V\tag{52}
$$

The outward current is $I_{\text{out}}=\oiint_S\mathbf J\cdot d\mathbf S$. Conservation requires $dQ/dt=-I_{\text{out}}$. Thus

$$
\boxed{\frac d{dt}\iiint_{\mathcal V}\rho\,d\mathcal V+\oiint_S\mathbf J\cdot d\mathbf S=0}\tag{53}
$$

This is the integral continuity equation. Applying the divergence theorem to the surface integral,

$$
\begin{aligned}\iiint_{\mathcal V}\frac{\partial\rho}{\partial t}d\mathcal V+\iiint_{\mathcal V}\nabla\cdot\mathbf J\,d\mathcal V&=0\\\iiint_{\mathcal V}\left(\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J\right)d\mathcal V&=0.\end{aligned}
$$

Since the volume is arbitrary, the integrand vanishes:

$$
\boxed{\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J=0}\tag{54}
$$

This is the differential continuity equation. Positive divergence means net outward current, so $\partial\rho/\partial t<0$ and charge density decreases. Negative divergence means net inward current, so charge density increases. The equation connects local changes in charge density to charge flow.

For a steady distribution, $\partial\rho/\partial t=0$. The condition is

$$
\boxed{\nabla\cdot\mathbf J=0}\tag{55}
$$

For free charges and currents in matter,

$$
\boxed{\frac{\partial\rho_f}{\partial t}+\nabla\cdot\mathbf J_f=0}\tag{56}
$$

This also follows by taking the divergence of $\nabla\times\mathbf H=\mathbf J_f+\partial\mathbf D/\partial t$ and using $\nabla\cdot\mathbf D=\rho_f$.

### Worked examples

**Example 1.** The current density is $\mathbf J=3x\hat{\mathbf i}+2y\hat{\mathbf j}$ in SI units. Determine the rate of change of charge density.

$$
\nabla\cdot\mathbf J=\frac{\partial(3x)}{\partial x}+\frac{\partial(2y)}{\partial y}=3+2=5\ \text{A m}^{-3}.
$$

$$
\frac{\partial\rho}{\partial t}=-\nabla\cdot\mathbf J=\boxed{-5\ \text{C m}^{-3}\text{s}^{-1}}.
$$

Charge density decreases.

**Example 2.** For $\mathbf J=ay\hat{\mathbf i}+bx\hat{\mathbf j}$ with constant $a,b$,

$$
\nabla\cdot\mathbf J=\frac{\partial(ay)}{\partial x}+\frac{\partial(bx)}{\partial y}=0+0=0.
$$

Therefore $\partial\rho/\partial t=0$. The current is consistent with a steady charge distribution.

## Electromagnetic waves

Maxwell's equations predict that electric and magnetic fields can propagate through space as waves, called electromagnetic waves. Unlike mechanical waves, they do not require a material medium. We shall obtain their wave equations in vacuum directly from Maxwell's equations.

### Maxwell's equations in charge-free and current-free vacuum

For a vacuum region with $\rho=0$ and $\mathbf J=\mathbf0$,

$$
\boxed{\nabla\cdot\mathbf E=0}\tag{57}
$$

$$
\boxed{\nabla\cdot\mathbf B=0}\tag{58}
$$

$$
\boxed{\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}}\tag{59}
$$

$$
\boxed{\nabla\times\mathbf B=\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}}\tag{60}
$$

Time-varying electric and magnetic fields can therefore exist in regions without charge or conduction current.

## Wave equation for the electric field

Start with Faraday's law, $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$. Take the curl of both sides. For sufficiently differentiable fields, curl and time differentiation can be interchanged:

$$
\nabla\times(\nabla\times\mathbf E)=-\nabla\times\frac{\partial\mathbf B}{\partial t}=-\frac{\partial}{\partial t}(\nabla\times\mathbf B)\tag{61}
$$

Recall the curl-of-curl identity,

$$
\boxed{\nabla\times(\nabla\times\mathbf F)=\nabla(\nabla\cdot\mathbf F)-\nabla^2\mathbf F}\tag{62}
$$

where $\nabla^2\mathbf F$ is the vector Laplacian. Apply it to equation (61):

$$
\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E=-\frac{\partial}{\partial t}(\nabla\times\mathbf B).
$$

In charge-free vacuum $\nabla\cdot\mathbf E=0$, so the gradient of divergence vanishes. Substitute equation (60):

$$
\begin{aligned}-\nabla^2\mathbf E&=-\frac{\partial}{\partial t}\left(\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}\right)\\&=-\mu_0\varepsilon_0\frac{\partial^2\mathbf E}{\partial t^2}.\end{aligned}
$$

Cancelling the negative signs,

$$
\boxed{\nabla^2\mathbf E=\mu_0\varepsilon_0\frac{\partial^2\mathbf E}{\partial t^2}}\tag{63}
$$

This is the electric field wave equation in vacuum.

## Wave equation for the magnetic field

Start with equation (60), $\nabla\times\mathbf B=\mu_0\varepsilon_0\partial\mathbf E/\partial t$. Taking the curl and interchanging curl and time derivatives,

$$
\nabla\times(\nabla\times\mathbf B)=\mu_0\varepsilon_0\frac{\partial}{\partial t}(\nabla\times\mathbf E).
$$

Using the curl-of-curl identity,

$$
\nabla(\nabla\cdot\mathbf B)-\nabla^2\mathbf B=\mu_0\varepsilon_0\frac{\partial}{\partial t}(\nabla\times\mathbf E).
$$

Gauss's law for magnetism gives $\nabla\cdot\mathbf B=0$, so the first term vanishes. Using Faraday's law,

$$
\begin{aligned}-\nabla^2\mathbf B&=\mu_0\varepsilon_0\frac{\partial}{\partial t}\left(-\frac{\partial\mathbf B}{\partial t}\right)\\&=-\mu_0\varepsilon_0\frac{\partial^2\mathbf B}{\partial t^2}.\end{aligned}
$$

Cancelling the negative signs,

$$
\boxed{\nabla^2\mathbf B=\mu_0\varepsilon_0\frac{\partial^2\mathbf B}{\partial t^2}}\tag{64}
$$

Both fields satisfy wave equations of the same mathematical form.

## Speed of electromagnetic waves in vacuum

The standard three-dimensional wave equation for a scalar or vector quantity $\psi$ is

$$
\boxed{\nabla^2\psi=\frac1{v^2}\frac{\partial^2\psi}{\partial t^2}}\tag{65}
$$

where $v$ is propagation speed. Comparing with equation (63), $1/v^2=\mu_0\varepsilon_0$. Rearranging and taking the positive square root,

$$
\boxed{v=\frac1{\sqrt{\mu_0\varepsilon_0}}}\tag{66}
$$

Substituting $\mu_0\simeq4\pi\times10^{-7}\ \text{H m}^{-1}$ and $\varepsilon_0\simeq8.854\times10^{-12}\ \text{F m}^{-1}$,

$$
v=\frac1{\sqrt{(4\pi\times10^{-7})(8.854\times10^{-12})}}\simeq2.998\times10^8\ \text{m s}^{-1}.
$$

This equals the speed of light in vacuum. Therefore,

$$
\boxed{c=\frac1{\sqrt{\mu_0\varepsilon_0}}}\tag{67}
$$

The wave equations become

$$
\boxed{\nabla^2\mathbf E=\frac1{c^2}\frac{\partial^2\mathbf E}{\partial t^2}}\tag{68}
$$

$$
\boxed{\nabla^2\mathbf B=\frac1{c^2}\frac{\partial^2\mathbf B}{\partial t^2}}\tag{69}
$$

Maxwell's prediction led to the conclusion that light itself is an electromagnetic wave.

## Plane electromagnetic waves

In a plane wave, fields have the same values at a given instant at all points in a plane perpendicular to propagation. Consider a wave travelling along positive $x$. The fields depend only on $x,t$, not $y,z$. Thus

$$
\boxed{\frac{\partial^2\mathbf E}{\partial x^2}=\frac1{c^2}\frac{\partial^2\mathbf E}{\partial t^2}}\tag{70}
$$

$$
\boxed{\frac{\partial^2\mathbf B}{\partial x^2}=\frac1{c^2}\frac{\partial^2\mathbf B}{\partial t^2}}\tag{71}
$$

A sinusoidal plane electromagnetic wave propagating along positive $x$ may be represented by

$$
\boxed{\mathbf E(x,t)=E_0\cos(kx-\omega t)\hat{\mathbf j}}\tag{72}
$$

$$
\boxed{\mathbf B(x,t)=B_0\cos(kx-\omega t)\hat{\mathbf k}}\tag{73}
$$

Here $E_0,B_0$ are the electric and magnetic field amplitudes, $k=2\pi/\lambda$ is the wave number (m⁻¹), and $\omega=2\pi f$ is the angular frequency (rad/s). The wavelength is $\lambda$ and frequency is $f$. The phase velocity is

$$
\boxed{c=\frac\omega k=f\lambda}\tag{74}
$$

### Transverse nature

In the above wave, the electric field is along $y$, the magnetic field along $z$, and propagation along $x$. Both fields are transverse to propagation and perpendicular to each other.

From Maxwell's divergence equations, for fields depending only on $x,t$,

$$
\nabla\cdot\mathbf E=\frac{\partial E_x}{\partial x}=0,\qquad\nabla\cdot\mathbf B=\frac{\partial B_x}{\partial x}=0.
$$

Thus the longitudinal components cannot have the spatial variation of a travelling sinusoidal wave. In the absence of additional uniform background fields, $E_x=B_x=0$. This establishes the transverse nature of the wave.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 300" width="440" style="max-width:100%;height:auto" role="img" aria-label="Plane electromagnetic wave travelling in the positive x-direction. The signed y-component of E and z-component of B vary sinusoidally in phase, with E₀ = cB₀." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><text x="220" y="18" fill="currentColor" stroke="none" text-anchor="middle">At a fixed instant of time</text><line x1="45" y1="90" x2="420" y2="90" /><polygon points="420.00,90.00 411.78,93.67 411.78,86.33" fill="currentColor" stroke="none"/><line x1="55" y1="135" x2="55" y2="39" /><polygon points="55.00,39.00 58.67,47.22 51.33,47.22" fill="currentColor" stroke="none"/><text x="7" y="50" fill="currentColor" stroke="none" font-size="12">E/E₀</text><text x="424" y="95" fill="currentColor" stroke="none" >x</text><polyline points="55.00,90.00 56.89,87.56 58.78,85.13 60.67,82.72 62.56,80.35 64.44,78.03 66.33,75.76 68.22,73.57 70.11,71.45 72.00,69.43 73.89,67.50 75.78,65.69 77.67,63.99 79.56,62.42 81.44,60.98 83.33,59.69 85.22,58.54 87.11,57.55 89.00,56.71 90.89,56.04 92.78,55.53 94.67,55.19 96.56,55.02 98.44,55.02 100.33,55.19 102.22,55.53 104.11,56.04 106.00,56.71 107.89,57.55 109.78,58.54 111.67,59.69 113.56,60.98 115.44,62.42 117.33,63.99 119.22,65.69 121.11,67.50 123.00,69.43 124.89,71.45 126.78,73.57 128.67,75.76 130.56,78.03 132.44,80.35 134.33,82.72 136.22,85.13 138.11,87.56 140.00,90.00 141.89,92.44 143.78,94.87 145.67,97.28 147.56,99.65 149.44,101.97 151.33,104.24 153.22,106.43 155.11,108.55 157.00,110.57 158.89,112.50 160.78,114.31 162.67,116.01 164.56,117.58 166.44,119.02 168.33,120.31 170.22,121.46 172.11,122.45 174.00,123.29 175.89,123.96 177.78,124.47 179.67,124.81 181.56,124.98 183.44,124.98 185.33,124.81 187.22,124.47 189.11,123.96 191.00,123.29 192.89,122.45 194.78,121.46 196.67,120.31 198.56,119.02 200.44,117.58 202.33,116.01 204.22,114.31 206.11,112.50 208.00,110.57 209.89,108.55 211.78,106.43 213.67,104.24 215.56,101.97 217.44,99.65 219.33,97.28 221.22,94.87 223.11,92.44 225.00,90.00 226.89,87.56 228.78,85.13 230.67,82.72 232.56,80.35 234.44,78.03 236.33,75.76 238.22,73.57 240.11,71.45 242.00,69.43 243.89,67.50 245.78,65.69 247.67,63.99 249.56,62.42 251.44,60.98 253.33,59.69 255.22,58.54 257.11,57.55 259.00,56.71 260.89,56.04 262.78,55.53 264.67,55.19 266.56,55.02 268.44,55.02 270.33,55.19 272.22,55.53 274.11,56.04 276.00,56.71 277.89,57.55 279.78,58.54 281.67,59.69 283.56,60.98 285.44,62.42 287.33,63.99 289.22,65.69 291.11,67.50 293.00,69.43 294.89,71.45 296.78,73.57 298.67,75.76 300.56,78.03 302.44,80.35 304.33,82.72 306.22,85.13 308.11,87.56 310.00,90.00 311.89,92.44 313.78,94.87 315.67,97.28 317.56,99.65 319.44,101.97 321.33,104.24 323.22,106.43 325.11,108.55 327.00,110.57 328.89,112.50 330.78,114.31 332.67,116.01 334.56,117.58 336.44,119.02 338.33,120.31 340.22,121.46 342.11,122.45 344.00,123.29 345.89,123.96 347.78,124.47 349.67,124.81 351.56,124.98 353.44,124.98 355.33,124.81 357.22,124.47 359.11,123.96 361.00,123.29 362.89,122.45 364.78,121.46 366.67,120.31 368.56,119.02 370.44,117.58 372.33,116.01 374.22,114.31 376.11,112.50 378.00,110.57 379.89,108.55 381.78,106.43 383.67,104.24 385.56,101.97 387.44,99.65 389.33,97.28 391.22,94.87 393.11,92.44 395.00,90.00" stroke-width="2"/><line x1="97.5" y1="55" x2="97.5" y2="90" stroke-dasharray="3 3" stroke-opacity=".6"/><line x1="267.5" y1="55" x2="267.5" y2="90" stroke-dasharray="3 3" stroke-opacity=".6"/><line x1="45" y1="200" x2="420" y2="200" /><polygon points="420.00,200.00 411.78,203.67 411.78,196.33" fill="currentColor" stroke="none"/><line x1="55" y1="245" x2="55" y2="149" /><polygon points="55.00,149.00 58.67,157.22 51.33,157.22" fill="currentColor" stroke="none"/><text x="7" y="160" fill="currentColor" stroke="none" font-size="12">B/B₀</text><text x="424" y="205" fill="currentColor" stroke="none" >x</text><polyline points="55.00,200.00 56.89,197.56 58.78,195.13 60.67,192.72 62.56,190.35 64.44,188.03 66.33,185.76 68.22,183.57 70.11,181.45 72.00,179.43 73.89,177.50 75.78,175.69 77.67,173.99 79.56,172.42 81.44,170.98 83.33,169.69 85.22,168.54 87.11,167.55 89.00,166.71 90.89,166.04 92.78,165.53 94.67,165.19 96.56,165.02 98.44,165.02 100.33,165.19 102.22,165.53 104.11,166.04 106.00,166.71 107.89,167.55 109.78,168.54 111.67,169.69 113.56,170.98 115.44,172.42 117.33,173.99 119.22,175.69 121.11,177.50 123.00,179.43 124.89,181.45 126.78,183.57 128.67,185.76 130.56,188.03 132.44,190.35 134.33,192.72 136.22,195.13 138.11,197.56 140.00,200.00 141.89,202.44 143.78,204.87 145.67,207.28 147.56,209.65 149.44,211.97 151.33,214.24 153.22,216.43 155.11,218.55 157.00,220.57 158.89,222.50 160.78,224.31 162.67,226.01 164.56,227.58 166.44,229.02 168.33,230.31 170.22,231.46 172.11,232.45 174.00,233.29 175.89,233.96 177.78,234.47 179.67,234.81 181.56,234.98 183.44,234.98 185.33,234.81 187.22,234.47 189.11,233.96 191.00,233.29 192.89,232.45 194.78,231.46 196.67,230.31 198.56,229.02 200.44,227.58 202.33,226.01 204.22,224.31 206.11,222.50 208.00,220.57 209.89,218.55 211.78,216.43 213.67,214.24 215.56,211.97 217.44,209.65 219.33,207.28 221.22,204.87 223.11,202.44 225.00,200.00 226.89,197.56 228.78,195.13 230.67,192.72 232.56,190.35 234.44,188.03 236.33,185.76 238.22,183.57 240.11,181.45 242.00,179.43 243.89,177.50 245.78,175.69 247.67,173.99 249.56,172.42 251.44,170.98 253.33,169.69 255.22,168.54 257.11,167.55 259.00,166.71 260.89,166.04 262.78,165.53 264.67,165.19 266.56,165.02 268.44,165.02 270.33,165.19 272.22,165.53 274.11,166.04 276.00,166.71 277.89,167.55 279.78,168.54 281.67,169.69 283.56,170.98 285.44,172.42 287.33,173.99 289.22,175.69 291.11,177.50 293.00,179.43 294.89,181.45 296.78,183.57 298.67,185.76 300.56,188.03 302.44,190.35 304.33,192.72 306.22,195.13 308.11,197.56 310.00,200.00 311.89,202.44 313.78,204.87 315.67,207.28 317.56,209.65 319.44,211.97 321.33,214.24 323.22,216.43 325.11,218.55 327.00,220.57 328.89,222.50 330.78,224.31 332.67,226.01 334.56,227.58 336.44,229.02 338.33,230.31 340.22,231.46 342.11,232.45 344.00,233.29 345.89,233.96 347.78,234.47 349.67,234.81 351.56,234.98 353.44,234.98 355.33,234.81 357.22,234.47 359.11,233.96 361.00,233.29 362.89,232.45 364.78,231.46 366.67,230.31 368.56,229.02 370.44,227.58 372.33,226.01 374.22,224.31 376.11,222.50 378.00,220.57 379.89,218.55 381.78,216.43 383.67,214.24 385.56,211.97 387.44,209.65 389.33,207.28 391.22,204.87 393.11,202.44 395.00,200.00" stroke-width="2"/><line x1="97.5" y1="165" x2="97.5" y2="200" stroke-dasharray="3 3" stroke-opacity=".6"/><line x1="267.5" y1="165" x2="267.5" y2="200" stroke-dasharray="3 3" stroke-opacity=".6"/><line x1="183" y1="148" x2="268" y2="148" /><polygon points="268.00,148.00 259.78,151.67 259.78,144.33" fill="currentColor" stroke="none"/><line x1="183" y1="148" x2="98" y2="148" /><polygon points="98.00,148.00 106.22,144.33 106.22,151.67" fill="currentColor" stroke="none"/><text x="183" y="142" fill="currentColor" stroke="none" text-anchor="middle">λ</text><line x1="290" y1="263" x2="395" y2="263" /><polygon points="395.00,263.00 386.78,266.67 386.78,259.33" fill="currentColor" stroke="none"/><text x="342" y="256" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">Propagation +x</text><text x="220" y="286" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">E component along y; B component along z</text></svg>
<figcaption>Fig. 4. Plane electromagnetic wave travelling in the positive x-direction. The signed y-component of E and z-component of B vary sinusoidally in phase, with E₀ = cB₀.</figcaption>
</figure>

The direction of propagation is along $\mathbf E\times\mathbf B$ when the fields are nonzero. At positions where both momentarily vanish, the direction is understood from the surrounding wave.

### Relation between field amplitudes

Use the wave fields in equations (72) and (73). From Faraday's law, $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$. Only $E_y$ is nonzero and depends on $x$, so $(\nabla\times\mathbf E)_z=\partial E_y/\partial x$. Hence

$$
\frac{\partial E_y}{\partial x}=-\frac{\partial B_z}{\partial t}.
$$

Substitute the sinusoidal fields and differentiate:

$$
-kE_0\sin(kx-\omega t)=-\omega B_0\sin(kx-\omega t).
$$

Since this holds at every position and time, $kE_0=\omega B_0$. Using $\omega/k=c$,

$$
\boxed{\frac{E_0}{B_0}=c}\tag{75}
$$

$$
\boxed{E_0=cB_0}\tag{76}
$$

Because the fields are in phase, their instantaneous magnitudes satisfy

$$
\boxed{E=cB}\tag{77}
$$

For propagation along unit vector $\hat{\mathbf n}$,

$$
\boxed{\mathbf B=\frac1c\hat{\mathbf n}\times\mathbf E}\tag{78}
$$

### Important properties of electromagnetic waves in vacuum

1. They consist of mutually related electric and magnetic fields varying with position and time.
2. They require no material medium for propagation.
3. Their speed is $c=1/\sqrt{\mu_0\varepsilon_0}\simeq3\times10^8\ \text{m s}^{-1}$.
4. Plane electromagnetic waves are transverse.
5. Electric and magnetic fields are mutually perpendicular.
6. In a sinusoidal plane wave in vacuum, the two fields oscillate in phase.
7. Field amplitudes satisfy $E_0=cB_0$.
8. Frequency and wavelength satisfy $c=f\lambda$.
9. Propagation is along $\mathbf E\times\mathbf B$.

### Worked examples

**Example 1.** The electric field amplitude is $300\ \text{V m}^{-1}$. The magnetic field amplitude is

$$
B_0=\frac{E_0}{c}=\frac{300}{3\times10^8}=\boxed{10^{-6}\ \text T}.
$$

**Example 2.** A vacuum wave has frequency $6\times10^{14}$ Hz. Its wavelength is

$$
\lambda=\frac cf=\frac{3\times10^8}{6\times10^{14}}=5\times10^{-7}\ \text m=\boxed{500\ \text{nm}}.
$$

This is in the visible region.

**Example 3.** The electric field is $\mathbf E=600\cos(2x-6\times10^8t)\hat{\mathbf j}\ \text{V m}^{-1}$. Determine its direction of propagation, speed and magnetic field.

Comparing with equation (72), $E_0=600\ \text{V m}^{-1}$, $k=2\ \text{m}^{-1}$ and $\omega=6\times10^8\ \text{rad s}^{-1}$. The phase $kx-\omega t$ represents travel along positive $x$. The speed is

$$
v=\frac\omega k=\frac{6\times10^8}{2}=\boxed{3\times10^8\ \text{m s}^{-1}}.
$$

The magnetic field amplitude is $B_0=600/(3\times10^8)=2\times10^{-6}$ T. Since the electric field is along $y$ and propagation is along positive $x$, the magnetic field is along $z$, in phase:

$$
\boxed{\mathbf B=2\times10^{-6}\cos(2x-6\times10^8t)\hat{\mathbf k}\ \text T}.
$$

## Questions

### Short Answer Questions (3 Marks)

1. State Ohm's law and explain the quantities appearing in it.
2. Define electrical resistivity and electrical conductivity. Give their SI units.
3. Write the microscopic form of Ohm's law and explain its significance.
4. Distinguish between the ordinary and microscopic forms of Ohm's law.
5. Define electromotive force and state its SI unit.
6. Explain why electromotive force is not a mechanical force.
7. Write the general closed line integral expression for electromotive force.
8. Distinguish between electromotive force and potential difference.
9. Define motional emf.
10. Write the expression for motional emf in a straight conducting rod moving perpendicular to a uniform magnetic field.
11. Write the general expression for electromagnetic emf in a moving circuit.
12. Explain the source of electrical energy in a motional emf arrangement.
13. Define electromagnetic induction.
14. Define magnetic flux and flux linkage.
15. State Faraday's law of electromagnetic induction.
16. State Lenz's law and explain the significance of the negative sign in Faraday's law.
17. Mention three ways in which magnetic flux linked with a circuit may be changed.
18. Explain why no emf is induced when the linked magnetic flux remains constant.
19. What is an induced electric field?
20. Can an induced electric field exist without a conducting loop? Explain.
21. Distinguish between electrostatic and induced electric fields.
22. State the integral and differential forms of Faraday's law for a stationary circuit.
23. Explain the relation between the curl of electric field and a changing magnetic field.
24. Write the induced electric field within a cylindrical region containing a uniform time-varying magnetic field.
25. Explain why the original form of Ampère's law is restricted to steady current distributions.
26. Define displacement current.
27. Define displacement current density in vacuum and state its SI unit.
28. Explain how displacement current arises between the plates of a charging capacitor.
29. Distinguish between conduction current and displacement current.
30. State the Ampère–Maxwell law in integral form.
31. Write the differential form of the Ampère–Maxwell law.
32. Under what condition does the Ampère–Maxwell law reduce to the original Ampère's law?
33. Explain the physical significance of the displacement current term in Maxwell's equations.
34. State Gauss's law for electricity in integral and differential forms.
35. State Gauss's law for magnetism in integral and differential forms.
36. Explain the physical significance of $\nabla\cdot\mathbf B=0$.
37. Write Maxwell's four equations in differential form.
38. Write Maxwell's equations under static conditions.
39. Explain how Maxwell's equations establish a relationship between electric and magnetic fields.
40. Write the definitions of electric displacement and magnetic field intensity.
41. Write Maxwell's equations in matter in differential form.
42. Define polarisation current density.
43. Write displacement current density in matter and explain its two contributions.
44. State the constitutive relations for an isotropic linear dielectric, a linear magnetic material and an ohmic conductor.
45. State the principle of conservation of electric charge.
46. Write the integral and differential forms of the continuity equation.
47. Explain the physical significance of a positive divergence of current density.
48. Obtain the condition satisfied by current density for steady charge distributions.
49. Write the continuity equation for free charges in matter.
50. Define an electromagnetic wave.
51. Write Maxwell's equations in charge-free and current-free vacuum.
52. Write the wave equations for electric and magnetic fields in vacuum.
53. Write the speed of electromagnetic waves in terms of permittivity and permeability of free space.
54. Explain why electromagnetic waves are called transverse waves.
55. Write the electric and magnetic fields of a sinusoidal plane electromagnetic wave travelling along positive $x$.
56. Write the relation between electric and magnetic field amplitudes of a plane electromagnetic wave in vacuum.
57. State the direction of propagation in terms of the electric and magnetic fields.
58. Write the relationships connecting wave number, wavelength, angular frequency and frequency.
59. A conductor has conductivity $2\times10^6\ \text{S m}^{-1}$. Calculate current density when its internal field is $0.50\ \text{V m}^{-1}$.
60. A rod of length $0.20$ m moves at $4\ \text{m s}^{-1}$ perpendicular to a magnetic field of $0.50$ T. Calculate motional emf assuming the rod is perpendicular to velocity and field.
61. Flux per turn of a 50-turn coil changes by $0.02$ Wb in $0.10$ s. Calculate the magnitude of induced emf.
62. A uniform magnetic field increases at $2\ \text{T s}^{-1}$. Find induced electric field magnitude at $0.05$ m from the axis of the cylindrical field region.
63. Calculate displacement current density in vacuum when electric field changes at $10^9\ \text{V m}^{-1}\text{s}^{-1}$.
64. Calculate displacement current between plates of an ideal capacitor when the conduction current is $0.40$ A.
65. Find rate of change of charge density for $\mathbf J=2x\hat{\mathbf i}+3y\hat{\mathbf j}+4z\hat{\mathbf k}$.
66. Determine whether $\mathbf J=y\hat{\mathbf i}-x\hat{\mathbf j}$ satisfies the steady-current condition.
67. Calculate magnetic field amplitude of a wave having electric amplitude $150\ \text{V m}^{-1}$.
68. Calculate wavelength of an electromagnetic wave of frequency $3\times10^8$ Hz in vacuum.

### Short Essay Questions (5 Marks)

1. State Ohm's law and derive its microscopic form $\mathbf J=\sigma\mathbf E$.
2. Explain the concept of electromotive force and obtain its general expression as a closed line integral.
3. Explain production of motional emf in a conducting rod and derive $\mathcal E=Blv$.
4. Explain production of current in a circuit containing a sliding conducting rod. Discuss conversion of mechanical energy into electrical energy.
5. State Faraday's law. Explain the factors determining the magnitude and direction of induced emf.
6. State and explain Lenz's law with a suitable example. Discuss its connection with conservation of energy.
7. Using Faraday's law, derive motional emf in a sliding rod arrangement.
8. Explain production of induced electric field by a changing magnetic field. Distinguish it from an electrostatic field.
9. Starting from the integral form of Faraday's law, obtain its differential form.
10. Obtain the induced electric field within a cylindrical region containing a uniform time-varying magnetic field.
11. Show that the original form of Ampère's law is inconsistent with conservation of charge when charge density varies with time.
12. Explain the difficulty encountered in applying the original Ampère's law to a charging capacitor.
13. Explain displacement current and derive $I_d=\varepsilon_0d\Phi_E/dt$ using a charging capacitor.
14. Show that displacement current between the plates of an ideal charging capacitor equals conduction current in the connecting wires.
15. Obtain the integral and differential forms of the Ampère–Maxwell law.
16. Show that Maxwell's modification of Ampère's law is consistent with conservation of electric charge.
17. State Maxwell's four equations in differential form and explain their physical significance.
18. Write Maxwell's equations in integral form and explain each equation.
19. Show how Maxwell's equations reduce to the fundamental equations of electrostatics and magnetostatics under static conditions.
20. State Maxwell's equations in matter and explain the role of electric displacement and magnetic field intensity.
21. Obtain Gauss's law in matter in terms of electric displacement.
22. Starting from the Ampère–Maxwell law, obtain $\nabla\times\mathbf H=\mathbf J_f+\partial\mathbf D/\partial t$.
23. Compare Maxwell's equations in vacuum and in matter.
24. Explain the physical significance of constitutive relations connecting $\mathbf D$ with $\mathbf E$, $\mathbf B$ with $\mathbf H$ and $\mathbf J_f$ with $\mathbf E$.
25. Starting from conservation of electric charge, derive the continuity equation.
26. Explain the physical significance of the continuity equation and obtain its form for steady currents.
27. Obtain the wave equation for electric field in charge-free and current-free vacuum.
28. Obtain the wave equation for magnetic field in charge-free and current-free vacuum.
29. Starting from the electromagnetic wave equation, obtain the speed of electromagnetic waves in vacuum.
30. Explain the transverse nature of plane electromagnetic waves.
31. Obtain the relation between electric and magnetic field amplitudes in a plane wave in vacuum.
32. Explain the important properties of plane electromagnetic waves in vacuum with a suitable diagram.
33. **Problem:** A wire of length 4 m and cross-sectional area $2\times10^{-6}\ \text m^2$ has resistivity $2\times10^{-8}\ \Omega\,\text m$. Calculate resistance, conductivity and current density when $0.20$ V is applied.
34. **Problem:** A rod of length $0.50$ m moves at $6\ \text{m s}^{-1}$ in a field of $0.40$ T. Rod, velocity and field are mutually perpendicular. For circuit resistance $3\ \Omega$, calculate induced emf, current and dissipated electrical power.
35. **Problem:** A 250-turn coil of area $0.01\ \text m^2$ has its plane perpendicular to a uniform field that decreases from $0.80$ T to $0.20$ T in $0.05$ s. Calculate induced emf magnitude.
36. **Problem:** A circular coil of 100 turns and area $0.04\ \text m^2$ is in a uniform field of $0.50$ T. It rotates so the angle between normal and field changes from $0^\circ$ to $90^\circ$ in $0.20$ s. Find the magnitude of average induced emf.
37. **Problem:** A uniform field within a cylindrical region increases at $6\ \text{T s}^{-1}$. Find induced electric field at $0.05$ m and $0.10$ m from the axis, both within the field region.
38. **Problem:** Electric field between vacuum capacitor plates changes at $4\times10^9\ \text{V m}^{-1}\text{s}^{-1}$. Plate area is $0.02\ \text m^2$. Find displacement current density and total displacement current.
39. **Problem:** An ideal vacuum capacitor has plate area $0.05\ \text m^2$ and conduction current $0.20$ A during charging. Calculate rate of change of electric flux and electric field between plates.
40. **Problem:** In a homogeneous linear dielectric of relative permittivity 4, the internal field changes at $2\times10^8\ \text{V m}^{-1}\text{s}^{-1}$. Calculate displacement current density and polarisation current density.
41. **Problem:** Given $\mathbf J=ax\hat{\mathbf i}+by\hat{\mathbf j}+cz\hat{\mathbf k}$ for constant $a,b,c$, determine rate of change of charge density and the condition for constant charge density.
42. **Problem:** Given $\mathbf J=2x^2\hat{\mathbf i}+3y\hat{\mathbf j}$, calculate divergence and rate of change of charge density at $x=1$ m.
43. **Problem:** A plane wave in vacuum has wavelength 600 nm and electric amplitude $240\ \text{V m}^{-1}$. Calculate frequency, angular frequency and magnetic amplitude.
44. **Problem:** Given $\mathbf E=900\cos(4x-1.2\times10^9t)\hat{\mathbf j}\ \text{V m}^{-1}$ for a vacuum plane wave, determine wave number, angular frequency, speed and magnetic field.
45. **Problem:** A plane wave travels along positive $z$ in vacuum with $\mathbf E=E_0\cos(kz-\omega t)\hat{\mathbf i}$. Obtain the magnetic field vector and explain the relative directions of electric field, magnetic field and propagation.
