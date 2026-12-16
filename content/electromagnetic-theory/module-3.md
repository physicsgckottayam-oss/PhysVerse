---
course: Electromagnetic Theory
module: 3
title: Electric and Magnetic Fields in Matter
---

# Module 3: Electric and Magnetic Fields in Matter

When a material is placed in an electric or magnetic field, its atoms and molecules respond to the applied field. This response may produce additional electric or magnetic fields. The electrical response is described by polarisation, and the magnetic response by magnetisation. The electric displacement $\mathbf D$ and magnetic field intensity $\mathbf H$ simplify the study of fields in matter.

## 3.1 Electric field inside matter

### 3.1.1 Dielectrics and polarisation

## Dielectrics

A dielectric is an insulating material that can be polarised when placed in an electric field. Examples are glass, mica, porcelain, rubber and many plastics. Unlike conductors, dielectrics do not contain a large number of freely moving charge carriers. Their electrons are generally bound to atoms or molecules. In an electric field, positive and negative charges undergo small relative displacements. Molecules with permanent electric dipole moments may also tend to align with the applied field. These effects produce polarisation.

## Electric dipole

An electric dipole consists of two equal and opposite electric charges separated by a small distance. For charges $+q,-q$ with displacement $\mathbf d$ directed from negative to positive charge, the dipole moment is

$$
\boxed{\mathbf p=q\mathbf d}\tag{1}
$$

$$
\boxed{p=qd}\tag{2}
$$

Its direction is from negative to positive charge and its SI unit is C m. The potential at a point far from a dipole at the origin is

$$
\boxed{V(\mathbf r)=\frac{\mathbf p\cdot\hat{\mathbf r}}{4\pi\varepsilon_0r^2}}\tag{3}
$$

If $\theta$ is the angle between the dipole moment and position vector,

$$
\boxed{V(r,\theta)=\frac{p\cos\theta}{4\pi\varepsilon_0r^2}}\tag{4}
$$

This expression is valid when $r$ is much greater than the charge separation. It will be used to calculate the potential of a polarised object.

## Polar and nonpolar molecules

In a **nonpolar molecule**, the centres of positive and negative charge coincide in the absence of an external electric field. The molecule has no permanent electric dipole moment. Examples include hydrogen, nitrogen, oxygen and carbon dioxide. In an electric field, the charge centres may separate slightly, giving an induced dipole moment.

In a **polar molecule**, the centres of positive and negative charge do not coincide even in the absence of an external electric field. The molecule has a permanent dipole moment. Examples are water, ammonia and hydrogen chloride. In an ordinary polar dielectric without an applied field, the molecular dipoles are generally randomly oriented by thermal motion. Hence the material may have zero net dipole moment.

## Induced electric dipoles

Consider an initially nonpolar atom. In the absence of a field, the centre of the negative electron cloud coincides with the centre of the positive nucleus. When a field is applied, the nucleus experiences force along the field and the electron cloud experiences force opposite to it. The charge centres become slightly separated and an induced dipole moment appears.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 200" width="440" style="max-width:100%;height:auto" role="img" aria-label="Induced dipole: the negative electron cloud shifts relative to the positive nucleus, giving a dipole moment along the applied field. Displacement exaggerated." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><text x="110" y="20" fill="currentColor" stroke="none" text-anchor="middle">No applied field</text><text x="335" y="20" fill="currentColor" stroke="none" text-anchor="middle">Applied field</text><circle cx="110" cy="100" r="48" stroke-dasharray="4 3" fill="currentColor" fill-opacity="0.06"/><circle cx="110" cy="100" r="5" fill="currentColor"/><text x="120" y="105" fill="currentColor" stroke="none" >+</text><text x="72" y="168" fill="currentColor" stroke="none" font-size="12">Electron cloud</text><line x1="270" y1="40" x2="394" y2="40" /><polygon points="394.00,40.00 385.78,43.67 385.78,36.33" fill="currentColor" stroke="none"/><text x="332" y="33" fill="currentColor" stroke="none" text-anchor="middle">E</text><circle cx="313" cy="100" r="48" stroke-dasharray="4 3" fill="currentColor" fill-opacity="0.06"/><circle cx="341" cy="100" r="5" fill="currentColor"/><text x="349" y="105" fill="currentColor" stroke="none" >+</text><text x="296" y="104" fill="currentColor" stroke="none" >−</text><line x1="313" y1="165" x2="341" y2="165" /><polygon points="341.00,165.00 332.78,168.67 332.78,161.33" fill="currentColor" stroke="none"/><text x="327" y="184" fill="currentColor" stroke="none" text-anchor="middle">p</text><line x1="313" y1="109" x2="313" y2="157" stroke-dasharray="3 3"/><line x1="341" y1="109" x2="341" y2="157" stroke-dasharray="3 3"/></svg>
<figcaption>Fig. 1. Induced dipole: the negative electron cloud shifts relative to the positive nucleus, giving a dipole moment along the applied field. Displacement exaggerated.</figcaption>
</figure>

For an isotropic atom in a sufficiently weak field, the induced dipole moment is proportional to the local field:

$$
\boxed{\mathbf p=\alpha\mathbf E_{\text{local}}}\tag{5}
$$

The electric polarisability $\alpha$ describes how easily the charge distribution is distorted. Its SI unit is $\text{C m}^2\text{V}^{-1}$ (equivalently $\text{C}^2\text{m}^2\text{J}^{-1}$). The induced dipole ordinarily disappears when the field is removed.

**Worked example.** An atom of polarisability $4\times10^{-40}\ \text{C m}^2\text{V}^{-1}$ is placed in a local field of $5\times10^5\ \text{V m}^{-1}$. Its dipole moment is

$$
p=\alpha E=(4\times10^{-40})(5\times10^5)=\boxed{2\times10^{-34}\ \text{C m}}.
$$

It is directed along the field.

## Alignment of polar molecules

A permanent dipole in a uniform field experiences equal and opposite forces on its two charges. The net force is zero, but the forces generally produce a torque:

$$
\boxed{\boldsymbol\tau=\mathbf p\times\mathbf E}\tag{6}
$$

Its magnitude is $pE\sin\theta$, where $\theta$ is the angle between dipole and field. It tends to rotate the dipole into alignment with the field. The potential energy is

$$
\boxed{U=-\mathbf p\cdot\mathbf E}\tag{7}
$$

Thus $U=-pE\cos\theta$, minimum at $\theta=0$. Alignment is energetically favourable, but thermal motion tends to randomise molecular orientations. Consequently, the dipoles become preferentially, not necessarily perfectly, aligned with the field.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 220" width="440" style="max-width:100%;height:auto" role="img" aria-label="Permanent dipole moments are randomly oriented without a field and preferentially aligned with an applied field. Arrows represent dipole moments." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><text x="110" y="20" fill="currentColor" stroke="none" text-anchor="middle">Without field</text><text x="330" y="20" fill="currentColor" stroke="none" text-anchor="middle">With field</text><rect x="20" y="55" width="180" height="145" /><rect x="240" y="55" width="180" height="145" /><line x1="265" y1="40" x2="395" y2="40" /><polygon points="395.00,40.00 386.78,43.67 386.78,36.33" fill="currentColor" stroke="none"/><text x="330" y="33" fill="currentColor" stroke="none" text-anchor="middle">E</text><line x1="41.79463016144515" y1="75.96572042567944" x2="68.20536983855486" y2="94.03427957432056" /><polygon points="68.21,94.03 59.35,92.42 63.50,86.37" fill="currentColor" stroke="none"/><line x1="259.11506182633815" y1="83.0846046833773" x2="290.88493817366185" y2="86.9153953166227" /><polygon points="290.88,86.92 282.29,89.58 283.17,82.29" fill="currentColor" stroke="none"/><line x1="119.41601787608553" y1="72.06405753888656" x2="100.58398212391447" y2="97.93594246111344" /><polygon points="100.58,97.94 102.45,89.13 108.39,93.45" fill="currentColor" stroke="none"/><line x1="315.5928463623572" y1="91.95944854577968" x2="344.4071536376428" y2="78.04055145422032" /><polygon points="344.41,78.04 338.60,84.92 335.41,78.31" fill="currentColor" stroke="none"/><line x1="162.28052571359615" y1="100.76719567981536" x2="167.71947428640385" y2="69.23280432018464" /><polygon points="167.72,69.23 169.94,77.95 162.71,76.71" fill="currentColor" stroke="none"/><line x1="369.4974012526297" y1="81.04153665192763" x2="400.5025987473703" y2="88.95846334807237" /><polygon points="400.50,88.96 391.63,90.48 393.45,83.37" fill="currentColor" stroke="none"/><line x1="70.98616240437246" y1="129.33470940106736" x2="39.01383759562753" y2="130.66529059893264" /><polygon points="39.01,130.67 47.07,126.66 47.38,133.99" fill="currentColor" stroke="none"/><line x1="261.7946301614451" y1="120.96572042567944" x2="288.2053698385549" y2="139.03427957432058" /><polygon points="288.21,139.03 279.35,137.42 283.50,131.37" fill="currentColor" stroke="none"/><line x1="95.95867900975404" y1="137.67080861766726" x2="124.04132099024596" y2="122.32919138233275" /><polygon points="124.04,122.33 118.59,129.49 115.07,123.05" fill="currentColor" stroke="none"/><line x1="314.0799333555516" y1="131.59733466634924" x2="345.9200666444484" y2="128.40266533365076" /><polygon points="345.92,128.40 338.11,132.87 337.38,125.57" fill="currentColor" stroke="none"/><line x1="162.28052571359615" y1="114.23280432018464" x2="167.71947428640385" y2="145.76719567981536" /><polygon points="167.72,145.77 162.71,138.29 169.94,137.05" fill="currentColor" stroke="none"/><line x1="369.7146161739903" y1="134.72832330658144" x2="400.2853838260097" y2="125.27167669341857" /><polygon points="400.29,125.27 393.52,131.21 391.35,124.19" fill="currentColor" stroke="none"/><line x1="64.41601787608553" y1="187.93594246111343" x2="45.58398212391447" y2="162.06405753888657" /><polygon points="45.58,162.06 53.39,166.55 47.45,170.87" fill="currentColor" stroke="none"/><line x1="263.85269265044536" y1="186.47769745439237" x2="286.14730734955464" y2="163.52230254560763" /><polygon points="286.15,163.52 283.05,171.97 277.79,166.86" fill="currentColor" stroke="none"/><line x1="100.05424050766936" y1="162.46676944596027" x2="119.94575949233064" y2="187.53323055403973" /><polygon points="119.95,187.53 111.96,183.38 117.71,178.81" fill="currentColor" stroke="none"/><line x1="314.3189347545401" y1="171.82129070727902" x2="345.6810652454599" y2="178.17870929272098" /><polygon points="345.68,178.18 336.90,180.14 338.36,172.95" fill="currentColor" stroke="none"/><line x1="180.07555745069854" y1="169.64018959750553" x2="149.92444254930146" y2="180.35981040249447" /><polygon points="149.92,180.36 156.44,174.15 158.90,181.06" fill="currentColor" stroke="none"/><line x1="370.2630240959538" y1="168.7693065230616" x2="399.7369759040462" y2="181.2306934769384" /><polygon points="399.74,181.23 390.74,181.41 393.60,174.65" fill="currentColor" stroke="none"/></svg>
<figcaption>Fig. 2. Permanent dipole moments are randomly oriented without a field and preferentially aligned with an applied field. Arrows represent dipole moments.</figcaption>
</figure>

Increasing the field generally increases alignment, while increasing temperature generally reduces it.

| Polar molecules | Nonpolar molecules |
|---|---|
| Permanent dipole moment present. | No permanent dipole moment. |
| Charge centres do not coincide. | Charge centres coincide without field. |
| Applied field tends to align permanent dipoles. | Applied field induces dipoles. |
| Additional induced moments may occur. | Response mainly due to induced moments. |
| Water, ammonia. | Hydrogen, nitrogen. |

## Polarisation

A dielectric becomes polarised when its molecules acquire induced dipole moments or permanent dipoles become preferentially aligned. **Polarisation** is defined as the electric dipole moment per unit volume. If a small volume $\Delta V$ contains dipoles $\mathbf p_1,\ldots,\mathbf p_N$,

$$
\boxed{\mathbf P=\frac1{\Delta V}\sum_{i=1}^N\mathbf p_i}\tag{8}
$$

The volume contains many molecules but is small compared with the scale over which macroscopic polarisation changes. Its SI unit is $\text{C m}/\text{m}^3=\text{C m}^{-2}$.

If $n$ is the number of molecules per unit volume and $\langle\mathbf p\rangle$ the average molecular dipole moment, the total moment in $\Delta V$ is $n\Delta V\langle\mathbf p\rangle$. Dividing by volume gives

$$
\boxed{\mathbf P=n\langle\mathbf p\rangle}\tag{9}
$$

If all moments are identical,

$$
\boxed{\mathbf P=n\mathbf p}\tag{10}
$$

For identical induced dipoles, $\mathbf P=n\alpha\mathbf E_{\text{local}}$. The local field at a molecule need not equal the average macroscopic field inside the material. If $\mathbf P$ is constant throughout the material, the polarisation is uniform; otherwise it is nonuniform and written $\mathbf P(\mathbf r)$.

**Worked example.** A dielectric contains $2\times10^{28}$ molecules per cubic metre, each with induced dipole moment $3\times10^{-33}\ \text{C m}$ in the same direction.

$$
P=np=(2\times10^{28})(3\times10^{-33})=\boxed{6\times10^{-5}\ \text{C m}^{-2}}.
$$

The polarisation is directed along the moments.

## Field of a polarised object

A polarised object contains many electric dipoles. Instead of adding each dipole field separately, the object can be represented by an equivalent distribution of electric charges, called bound charges. We shall derive their expressions by calculating the potential of the polarised object.

Consider a body occupying volume $\mathcal V$ with polarisation $\mathbf P(\mathbf r')$. A small element $d\mathcal V'$ has dipole moment $d\mathbf p=\mathbf P(\mathbf r')d\mathcal V'$. At observation point $\mathbf r$, define $\boldsymbol{\mathcal R}=\mathbf r-\mathbf r'$ and $\mathcal R=|\boldsymbol{\mathcal R}|$. The potential of the element is

$$
dV=\frac1{4\pi\varepsilon_0}\frac{d\mathbf p\cdot\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}=\frac1{4\pi\varepsilon_0}\frac{\mathbf P(\mathbf r')\cdot\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}d\mathcal V'.
$$

Integrating over the body,

$$
\boxed{V(\mathbf r)=\frac1{4\pi\varepsilon_0}\iiint_{\mathcal V}\frac{\mathbf P(\mathbf r')\cdot\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}d\mathcal V'}\tag{11}
$$

Recall the gradient identity

$$
\boxed{\nabla'\left(\frac1{\mathcal R}\right)=\frac{\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}}\tag{12}
$$

Here $\nabla'$ acts on the source coordinates; hence the sign is positive. Substituting,

$$
V(\mathbf r)=\frac1{4\pi\varepsilon_0}\iiint_{\mathcal V}\mathbf P\cdot\nabla'\left(\frac1{\mathcal R}\right)d\mathcal V'\tag{13}
$$

Using the product rule $\nabla'\cdot(f\mathbf P)=f\nabla'\cdot\mathbf P+\mathbf P\cdot\nabla'f$ with $f=1/\mathcal R$,

$$
\nabla'\cdot\left(\frac{\mathbf P}{\mathcal R}\right)=\frac{\nabla'\cdot\mathbf P}{\mathcal R}+\mathbf P\cdot\nabla'\left(\frac1{\mathcal R}\right).
$$

Rearranging and substituting in (13),

$$
V=\frac1{4\pi\varepsilon_0}\left[\iiint_{\mathcal V}\nabla'\cdot\left(\frac{\mathbf P}{\mathcal R}\right)d\mathcal V'-\iiint_{\mathcal V}\frac{\nabla'\cdot\mathbf P}{\mathcal R}d\mathcal V'\right].
$$

Apply the divergence theorem to the first volume integral, where $S$ is the boundary and $\hat{\mathbf n}$ its outward normal:

$$
\iiint_{\mathcal V}\nabla'\cdot\left(\frac{\mathbf P}{\mathcal R}\right)d\mathcal V'=\oiint_S\frac{\mathbf P\cdot\hat{\mathbf n}}{\mathcal R}dS'.
$$

Therefore,

$$
\boxed{V(\mathbf r)=\frac1{4\pi\varepsilon_0}\left[\oiint_S\frac{\mathbf P\cdot\hat{\mathbf n}}{\mathcal R}dS'+\iiint_{\mathcal V}\frac{-\nabla'\cdot\mathbf P}{\mathcal R}d\mathcal V'\right]}\tag{14}
$$

Comparing with the potential of surface and volume charges, $V=(4\pi\varepsilon_0)^{-1}[\oiint_S\sigma/\mathcal R\,dS'+\iiint_{\mathcal V}\rho/\mathcal R\,d\mathcal V']$, the equivalent bound charge densities are

$$
\boxed{\sigma_b=\mathbf P\cdot\hat{\mathbf n}}\tag{15}
$$

$$
\boxed{\rho_b=-\nabla\cdot\mathbf P}\tag{16}
$$

The potential is thus

$$
\boxed{V(\mathbf r)=\frac1{4\pi\varepsilon_0}\left[\oiint_S\frac{\sigma_b}{\mathcal R}dS'+\iiint_{\mathcal V}\frac{\rho_b}{\mathcal R}d\mathcal V'\right]}\tag{17}
$$

Once the potential is known, the field follows from

$$
\boxed{\mathbf E=-\nabla V}\tag{18}
$$

Thus, ordinary electrostatic methods can be used for the equivalent bound charges.

## Bound charges

Bound charges are charges associated with polarisation. They arise from small relative displacements of positive and negative charges or the alignment of molecular dipoles, and are not generally free to move independently through the material.

The surface charge density is $\sigma_b=\mathbf P\cdot\hat{\mathbf n}$. If $\theta$ is the angle between polarisation and outward normal,

$$
\boxed{\sigma_b=P\cos\theta}\tag{19}
$$

It is positive where polarisation points outwards, negative where it points inwards and zero where polarisation is tangential.

The bound volume charge density is $\rho_b=-\nabla\cdot\mathbf P$. In Cartesian coordinates,

$$
\boxed{\rho_b=-\left(\frac{\partial P_x}{\partial x}+\frac{\partial P_y}{\partial y}+\frac{\partial P_z}{\partial z}\right)}\tag{20}
$$

For uniform polarisation the derivatives vanish, so

$$
\boxed{\rho_b=0}\tag{21}
$$

Bound surface charges may still be present.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 260" width="440" style="max-width:100%;height:auto" role="img" aria-label="A uniformly polarised slab. Opposite bound surface charges occur at the ends normal to P; the bound volume charge density is zero." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><rect x="90" y="35" width="260" height="170" fill="currentColor" fill-opacity=".04"/><text x="109" y="68" fill="currentColor" stroke="none" >−</text><text x="136" y="68" fill="currentColor" stroke="none" >+</text><line x1="122" y1="63" x2="134" y2="63" /><polygon points="134.00,63.00 125.78,66.67 125.78,59.33" fill="currentColor" stroke="none"/><text x="172" y="68" fill="currentColor" stroke="none" >−</text><text x="199" y="68" fill="currentColor" stroke="none" >+</text><line x1="185" y1="63" x2="197" y2="63" /><polygon points="197.00,63.00 188.78,66.67 188.78,59.33" fill="currentColor" stroke="none"/><text x="235" y="68" fill="currentColor" stroke="none" >−</text><text x="262" y="68" fill="currentColor" stroke="none" >+</text><line x1="248" y1="63" x2="260" y2="63" /><polygon points="260.00,63.00 251.78,66.67 251.78,59.33" fill="currentColor" stroke="none"/><text x="298" y="68" fill="currentColor" stroke="none" >−</text><text x="325" y="68" fill="currentColor" stroke="none" >+</text><line x1="311" y1="63" x2="323" y2="63" /><polygon points="323.00,63.00 314.78,66.67 314.78,59.33" fill="currentColor" stroke="none"/><text x="109" y="108" fill="currentColor" stroke="none" >−</text><text x="136" y="108" fill="currentColor" stroke="none" >+</text><line x1="122" y1="103" x2="134" y2="103" /><polygon points="134.00,103.00 125.78,106.67 125.78,99.33" fill="currentColor" stroke="none"/><text x="172" y="108" fill="currentColor" stroke="none" >−</text><text x="199" y="108" fill="currentColor" stroke="none" >+</text><line x1="185" y1="103" x2="197" y2="103" /><polygon points="197.00,103.00 188.78,106.67 188.78,99.33" fill="currentColor" stroke="none"/><text x="235" y="108" fill="currentColor" stroke="none" >−</text><text x="262" y="108" fill="currentColor" stroke="none" >+</text><line x1="248" y1="103" x2="260" y2="103" /><polygon points="260.00,103.00 251.78,106.67 251.78,99.33" fill="currentColor" stroke="none"/><text x="298" y="108" fill="currentColor" stroke="none" >−</text><text x="325" y="108" fill="currentColor" stroke="none" >+</text><line x1="311" y1="103" x2="323" y2="103" /><polygon points="323.00,103.00 314.78,106.67 314.78,99.33" fill="currentColor" stroke="none"/><text x="109" y="148" fill="currentColor" stroke="none" >−</text><text x="136" y="148" fill="currentColor" stroke="none" >+</text><line x1="122" y1="143" x2="134" y2="143" /><polygon points="134.00,143.00 125.78,146.67 125.78,139.33" fill="currentColor" stroke="none"/><text x="172" y="148" fill="currentColor" stroke="none" >−</text><text x="199" y="148" fill="currentColor" stroke="none" >+</text><line x1="185" y1="143" x2="197" y2="143" /><polygon points="197.00,143.00 188.78,146.67 188.78,139.33" fill="currentColor" stroke="none"/><text x="235" y="148" fill="currentColor" stroke="none" >−</text><text x="262" y="148" fill="currentColor" stroke="none" >+</text><line x1="248" y1="143" x2="260" y2="143" /><polygon points="260.00,143.00 251.78,146.67 251.78,139.33" fill="currentColor" stroke="none"/><text x="298" y="148" fill="currentColor" stroke="none" >−</text><text x="325" y="148" fill="currentColor" stroke="none" >+</text><line x1="311" y1="143" x2="323" y2="143" /><polygon points="323.00,143.00 314.78,146.67 314.78,139.33" fill="currentColor" stroke="none"/><text x="109" y="188" fill="currentColor" stroke="none" >−</text><text x="136" y="188" fill="currentColor" stroke="none" >+</text><line x1="122" y1="183" x2="134" y2="183" /><polygon points="134.00,183.00 125.78,186.67 125.78,179.33" fill="currentColor" stroke="none"/><text x="172" y="188" fill="currentColor" stroke="none" >−</text><text x="199" y="188" fill="currentColor" stroke="none" >+</text><line x1="185" y1="183" x2="197" y2="183" /><polygon points="197.00,183.00 188.78,186.67 188.78,179.33" fill="currentColor" stroke="none"/><text x="235" y="188" fill="currentColor" stroke="none" >−</text><text x="262" y="188" fill="currentColor" stroke="none" >+</text><line x1="248" y1="183" x2="260" y2="183" /><polygon points="260.00,183.00 251.78,186.67 251.78,179.33" fill="currentColor" stroke="none"/><text x="298" y="188" fill="currentColor" stroke="none" >−</text><text x="325" y="188" fill="currentColor" stroke="none" >+</text><line x1="311" y1="183" x2="323" y2="183" /><polygon points="323.00,183.00 314.78,186.67 314.78,179.33" fill="currentColor" stroke="none"/><line x1="180" y1="18" x2="260" y2="18" /><polygon points="260.00,18.00 251.78,21.67 251.78,14.33" fill="currentColor" stroke="none"/><text x="270" y="22" fill="currentColor" stroke="none" >P</text><line x1="90" y1="120" x2="30" y2="120" /><polygon points="30.00,120.00 38.22,116.33 38.22,123.67" fill="currentColor" stroke="none"/><text x="24" y="108" fill="currentColor" stroke="none" >n̂</text><line x1="350" y1="120" x2="410" y2="120" /><polygon points="410.00,120.00 401.78,123.67 401.78,116.33" fill="currentColor" stroke="none"/><text x="407" y="108" fill="currentColor" stroke="none" >n̂</text><text x="90" y="225" fill="currentColor" stroke="none" text-anchor="middle">σᵦ = −P</text><text x="350" y="225" fill="currentColor" stroke="none" text-anchor="middle">σᵦ = +P</text><text x="220" y="247" fill="currentColor" stroke="none" text-anchor="middle">Uniform P: ρᵦ = 0</text></svg>
<figcaption>Fig. 3. A uniformly polarised slab. Opposite bound surface charges occur at the ends normal to P; the bound volume charge density is zero.</figcaption>
</figure>

### Bound charges of a uniformly polarised slab

Consider a rectangular slab with $\mathbf P=P\hat{\mathbf i}$. Since $\mathbf P$ is constant, $\rho_b=0$. On the right face the outward normal is $+\hat{\mathbf i}$, so $\sigma_b=+P$. On the left face it is $-\hat{\mathbf i}$, so $\sigma_b=-P$. On all other faces the normal is perpendicular to polarisation, and $\sigma_b=0$.

### Total bound charge

For a finite polarised object the total bound charge is

$$
\begin{aligned}Q_b&=\iiint_{\mathcal V}\rho_b\,d\mathcal V+\oiint_S\sigma_b\,dS\\&=-\iiint_{\mathcal V}\nabla\cdot\mathbf P\,d\mathcal V+\oiint_S\mathbf P\cdot d\mathbf S.\end{aligned}
$$

By the divergence theorem these terms cancel:

$$
\boxed{Q_b=0}\tag{22}
$$

Polarisation redistributes charge without creating net charge.

### Worked examples

**Example 1.** A slab has uniform polarisation $\mathbf P=4\times10^{-6}\hat{\mathbf i}\ \text{C m}^{-2}$. Since the polarisation is constant, $\boxed{\rho_b=0}$. For the faces with outward normals $+\hat{\mathbf i}$ and $-\hat{\mathbf i}$ respectively, $\boxed{\sigma_b=+4\times10^{-6}\ \text{C m}^{-2}}$ and $\boxed{\sigma_b=-4\times10^{-6}\ \text{C m}^{-2}}$.

**Example 2.** For $\mathbf P=ax\hat{\mathbf i}+by\hat{\mathbf j}$,

$$
\rho_b=-\left[\frac{\partial(ax)}{\partial x}+\frac{\partial(by)}{\partial y}\right]=\boxed{-(a+b)}.
$$

The constants $a,b$ have unit $\text{C m}^{-3}$.

### 3.1.2 Electric displacement and linear dielectrics

## Free and bound charges

Charges supplied independently of polarisation, such as the charges deposited on capacitor plates, are called free charges. Bound charges are associated with the polarisation of the dielectric. The total volume and surface charge densities are

$$
\boxed{\rho=\rho_f+\rho_b}\tag{23}
$$

$$
\boxed{\sigma=\sigma_f+\sigma_b}\tag{24}
$$

Gauss's law for $\mathbf E$ involves total charge. To express it directly in terms of free charge, introduce electric displacement.

## Electric displacement

Electric displacement (electric flux density) is defined as

$$
\boxed{\mathbf D=\varepsilon_0\mathbf E+\mathbf P}\tag{25}
$$

Here $\mathbf E$ is the total macroscopic field and $\mathbf P$ the polarisation. Both terms have SI unit $\text{C m}^{-2}$, the unit of $\mathbf D$. In vacuum $\mathbf P=\mathbf0$, so

$$
\boxed{\mathbf D=\varepsilon_0\mathbf E}\tag{26}
$$

## Gauss's law in the presence of dielectrics

From Gauss's law for the electric field, $\varepsilon_0\nabla\cdot\mathbf E=\rho_f+\rho_b$. Substituting $\rho_b=-\nabla\cdot\mathbf P$,

$$
\begin{aligned}\varepsilon_0\nabla\cdot\mathbf E&=\rho_f-\nabla\cdot\mathbf P\\\varepsilon_0\nabla\cdot\mathbf E+\nabla\cdot\mathbf P&=\rho_f\\\nabla\cdot(\varepsilon_0\mathbf E+\mathbf P)&=\rho_f.\end{aligned}
$$

Hence,

$$
\boxed{\nabla\cdot\mathbf D=\rho_f}\tag{27}
$$

Integrating over a volume and applying the divergence theorem,

$$
\iiint_{\mathcal V}\nabla\cdot\mathbf D\,d\mathcal V=\iiint_{\mathcal V}\rho_f\,d\mathcal V=Q_{f,\text{enc}}.
$$

$$
\boxed{\oiint_S\mathbf D\cdot d\mathbf S=Q_{f,\text{enc}}}\tag{28}
$$

The outward flux of electric displacement equals the total free charge enclosed. Bound charge effects are incorporated into $\mathbf D$. With suitable symmetry, $\mathbf D$ can be found from free charges without first calculating individual bound charges. Gauss's law alone does not completely determine it for arbitrary geometries.

| Electric field $\mathbf E$ | Electric displacement $\mathbf D$ |
|---|---|
| Force per unit positive test charge. | Defined by $\varepsilon_0\mathbf E+\mathbf P$. |
| Divergence depends on total charge density. | Divergence depends on free charge density. |
| $\nabla\cdot\mathbf E=(\rho_f+\rho_b)/\varepsilon_0$ | $\nabla\cdot\mathbf D=\rho_f$ |
| SI unit V/m. | SI unit C/m². |
| In vacuum $\mathbf E=\mathbf D/\varepsilon_0$. | In vacuum $\mathbf D=\varepsilon_0\mathbf E$. |

**Worked example.** For $\mathbf E=2\times10^5\hat{\mathbf i}\ \text{V m}^{-1}$ and $\mathbf P=3\times10^{-6}\hat{\mathbf i}\ \text{C m}^{-2}$,

$$
\begin{aligned}\mathbf D&=[(8.854\times10^{-12})(2\times10^5)+3\times10^{-6}]\hat{\mathbf i}\\&=\boxed{4.7708\times10^{-6}\hat{\mathbf i}\ \text{C m}^{-2}}.\end{aligned}
$$

## Linear dielectrics and electric susceptibility

A linear dielectric has polarisation proportional to its internal electric field. An isotropic material has the same response in all directions. For an isotropic linear dielectric,

$$
\boxed{\mathbf P=\varepsilon_0\chi_e\mathbf E}\tag{29}
$$

The electric susceptibility $\chi_e$ measures the extent of polarisation:

$$
\boxed{\chi_e=\frac{P}{\varepsilon_0E}}\tag{30}
$$

It is dimensionless because $P$ and $\varepsilon_0E$ have the same units. A larger positive susceptibility produces greater polarisation for the same internal field. For vacuum $\chi_e=0$. Ordinary static linear dielectrics generally have positive susceptibility.

## Permittivity and dielectric constant

Substitute equation (29) into the definition of $\mathbf D$:

$$
\mathbf D=\varepsilon_0\mathbf E+\varepsilon_0\chi_e\mathbf E=\varepsilon_0(1+\chi_e)\mathbf E.
$$

Define permittivity

$$
\boxed{\varepsilon=\varepsilon_0(1+\chi_e)}\tag{31}
$$

Then

$$
\boxed{\mathbf D=\varepsilon\mathbf E}\tag{32}
$$

This is a constitutive relation, describing the response of the material. The SI unit of $\varepsilon$ is $\text{C V}^{-1}\text{m}^{-1}=\text{F m}^{-1}$.

Relative permittivity (dielectric constant) is the ratio of the material permittivity to that of vacuum:

$$
\boxed{\varepsilon_r=\frac\varepsilon{\varepsilon_0}}\tag{33}
$$

Substituting equation (31),

$$
\boxed{\varepsilon_r=1+\chi_e}\tag{34}
$$

$$
\boxed{\chi_e=\varepsilon_r-1}\tag{35}
$$

$$
\boxed{\varepsilon=\varepsilon_0\varepsilon_r}\tag{36}
$$

$$
\boxed{\mathbf D=\varepsilon_0\varepsilon_r\mathbf E}\tag{37}
$$

Relative permittivity is dimensionless, equals 1 in vacuum, and is generally greater than 1 for ordinary static dielectrics.

| Quantity | Relation | SI unit |
|---|---|---|
| Polarisation | $\mathbf P=\varepsilon_0\chi_e\mathbf E$ | C/m² |
| Electric displacement | $\mathbf D=\varepsilon_0\mathbf E+\mathbf P$ | C/m² |
| Susceptibility | $\chi_e=\varepsilon_r-1$ | Dimensionless |
| Permittivity | $\varepsilon=\varepsilon_0(1+\chi_e)$ | F/m |
| Relative permittivity | $\varepsilon_r=\varepsilon/\varepsilon_0$ | Dimensionless |
| Constitutive relation | $\mathbf D=\varepsilon\mathbf E$ | — |

## Application to a dielectric between parallel plates

Consider two large parallel conducting plates with fixed free surface charge densities $+\sigma_f,-\sigma_f$. The region between them is filled with a homogeneous isotropic linear dielectric of relative permittivity $\varepsilon_r$. Neglect edge effects.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 260" width="440" style="max-width:100%;height:auto" role="img" aria-label="Parallel plates with fixed free charge, before and after insertion of a linear dielectric. Bound charges reduce the electric field." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><text x="110" y="20" fill="currentColor" stroke="none" text-anchor="middle">Vacuum</text><text x="330" y="20" fill="currentColor" stroke="none" text-anchor="middle">Dielectric</text><rect x="25" y="45" width="10" height="150" fill="currentColor" fill-opacity=".25"/><rect x="185" y="45" width="10" height="150" fill="currentColor" fill-opacity=".25"/><text x="9" y="69" fill="currentColor" stroke="none" >+</text><text x="200" y="69" fill="currentColor" stroke="none" >−</text><text x="9" y="104" fill="currentColor" stroke="none" >+</text><text x="200" y="104" fill="currentColor" stroke="none" >−</text><text x="9" y="139" fill="currentColor" stroke="none" >+</text><text x="200" y="139" fill="currentColor" stroke="none" >−</text><text x="9" y="174" fill="currentColor" stroke="none" >+</text><text x="200" y="174" fill="currentColor" stroke="none" >−</text><line x1="45" y1="78" x2="175" y2="78" /><polygon points="175.00,78.00 166.78,81.67 166.78,74.33" fill="currentColor" stroke="none"/><line x1="45" y1="120" x2="175" y2="120" /><polygon points="175.00,120.00 166.78,123.67 166.78,116.33" fill="currentColor" stroke="none"/><line x1="45" y1="162" x2="175" y2="162" /><polygon points="175.00,162.00 166.78,165.67 166.78,158.33" fill="currentColor" stroke="none"/><text x="110" y="218" fill="currentColor" stroke="none" text-anchor="middle">E₀ = σf / ε₀</text><rect x="245" y="45" width="10" height="150" fill="currentColor" fill-opacity=".25"/><rect x="405" y="45" width="10" height="150" fill="currentColor" fill-opacity=".25"/><text x="229" y="69" fill="currentColor" stroke="none" >+</text><text x="420" y="69" fill="currentColor" stroke="none" >−</text><text x="229" y="104" fill="currentColor" stroke="none" >+</text><text x="420" y="104" fill="currentColor" stroke="none" >−</text><text x="229" y="139" fill="currentColor" stroke="none" >+</text><text x="420" y="139" fill="currentColor" stroke="none" >−</text><text x="229" y="174" fill="currentColor" stroke="none" >+</text><text x="420" y="174" fill="currentColor" stroke="none" >−</text><rect x="257" y="45" width="146" height="150" fill="currentColor" fill-opacity=".05"/><text x="260" y="69" fill="currentColor" stroke="none" >−</text><text x="388" y="69" fill="currentColor" stroke="none" >+</text><text x="260" y="104" fill="currentColor" stroke="none" >−</text><text x="388" y="104" fill="currentColor" stroke="none" >+</text><text x="260" y="139" fill="currentColor" stroke="none" >−</text><text x="388" y="139" fill="currentColor" stroke="none" >+</text><text x="260" y="174" fill="currentColor" stroke="none" >−</text><text x="388" y="174" fill="currentColor" stroke="none" >+</text><line x1="301" y1="78" x2="357" y2="78" /><polygon points="357.00,78.00 348.78,81.67 348.78,74.33" fill="currentColor" stroke="none"/><line x1="301" y1="120" x2="357" y2="120" /><polygon points="357.00,120.00 348.78,123.67 348.78,116.33" fill="currentColor" stroke="none"/><line x1="301" y1="162" x2="357" y2="162" /><polygon points="357.00,162.00 348.78,165.67 348.78,158.33" fill="currentColor" stroke="none"/><text x="330" y="218" fill="currentColor" stroke="none" text-anchor="middle">E = E₀ / εᵣ</text><text x="220" y="244" fill="currentColor" stroke="none" text-anchor="middle">Same free charge on the plates</text></svg>
<figcaption>Fig. 4. Parallel plates with fixed free charge, before and after insertion of a linear dielectric. Bound charges reduce the electric field.</figcaption>
</figure>

A Gaussian pillbox enclosing part of the positive plate gives $DA=\sigma_f A$. Cancelling the area,

$$
\boxed{D=\sigma_f}\tag{38}
$$

Using $D=\varepsilon E$,

$$
\boxed{E=\frac{\sigma_f}{\varepsilon}}\tag{39}
$$

$$
\boxed{E=\frac{\sigma_f}{\varepsilon_0\varepsilon_r}}\tag{40}
$$

Without the dielectric, $E_0=\sigma_f/\varepsilon_0$. Hence

$$
\boxed{E=\frac{E_0}{\varepsilon_r}}\tag{41}
$$

For fixed free charge, inserting the dielectric reduces the field by a factor equal to relative permittivity. This result applies to the specified parallel-plate arrangement, not to every possible geometry or fixed-voltage condition.

### Worked examples

**Example 1.** A linear dielectric has $\chi_e=3$. Calculate relative and absolute permittivity.

$$
\varepsilon_r=1+3=\boxed{4},\qquad\varepsilon=(8.854\times10^{-12})(4)=\boxed{3.5416\times10^{-11}\ \text{F m}^{-1}}.
$$

**Example 2.** For $\varepsilon_r=5$ and $E=2\times10^4\ \text{V m}^{-1}$,

$$
\chi_e=5-1=\boxed{4}.
$$

$$
P=(8.854\times10^{-12})(4)(2\times10^4)=\boxed{7.0832\times10^{-7}\ \text{C m}^{-2}}.
$$

$$
D=(8.854\times10^{-12})(5)(2\times10^4)=\boxed{8.854\times10^{-7}\ \text{C m}^{-2}}.
$$

Both vectors are along the electric field.

**Example 3.** Large parallel plates carry fixed free charge density magnitude $6\times10^{-6}\ \text{C m}^{-2}$. The gap is filled with dielectric of relative permittivity 3. Find displacement, field and polarisation.

$$
D=\sigma_f=\boxed{6\times10^{-6}\ \text{C m}^{-2}}.
$$

$$
E=\frac{6\times10^{-6}}{(8.854\times10^{-12})(3)}=\boxed{2.259\times10^5\ \text{V m}^{-1}}.
$$

$$
P=D-\varepsilon_0E=6\times10^{-6}-\frac{6\times10^{-6}}3=\boxed{4\times10^{-6}\ \text{C m}^{-2}}.
$$

## 3.2 Magnetic fields in matter

The magnetic response of materials arises mainly from the orbital motion and intrinsic spin of electrons, which are associated with magnetic dipole moments. Different materials exhibit different magnetic behaviour depending on their atomic structure and the interactions between their moments.

### 3.2.1 Magnetic materials and magnetisation

## Magnetic dipole moment

A small current loop behaves like a magnetic dipole. For a plane loop of area $A$ carrying current $I$, the magnetic moment is

$$
\boxed{\mathbf m=IA\hat{\mathbf n}}\tag{42}
$$

The unit normal is given by the right-hand rule: curled fingers follow the current and the thumb points along the moment. For $N$ identical turns,

$$
\boxed{\mathbf m=NIA\hat{\mathbf n}}\tag{43}
$$

The SI unit is $\text{A m}^2$. Atomic moments arise mainly from orbital and spin moments of electrons. A dipole model is sufficient for the macroscopic treatment here, although atomic behaviour requires quantum mechanics.

## Diamagnetic, paramagnetic and ferromagnetic materials

### Diamagnetic materials

Diamagnetism is the property by which a material develops a weak induced magnetic moment opposite to the applied field. The field modifies electron motion and produces an induced response opposing the field. Such materials are weakly repelled from stronger regions of a nonuniform field. In ordinary diamagnets the permanent atomic or molecular moment is usually zero. A diamagnetic contribution exists even in materials in which other magnetic effects dominate.

- Induced magnetisation is opposite to the applied field.
- Weak repulsion in nonuniform fields.
- Susceptibility is small and negative; relative permeability is slightly less than unity.
- Susceptibility is usually nearly independent of temperature.

Examples are bismuth, copper, silver, water and quartz.

### Paramagnetic materials

Paramagnetism is the property by which a material develops a weak magnetisation along an applied field. Atoms or molecules have permanent moments. In the absence of an applied field these are generally randomly oriented due to thermal motion, so net magnetisation is negligible. An applied field produces preferential alignment. Thermal motion prevents complete alignment under ordinary conditions. The material is weakly attracted towards stronger regions of a nonuniform field.

- Permanent atomic or molecular magnetic moments.
- Magnetisation along applied field.
- Small positive susceptibility; relative permeability slightly greater than unity.
- Susceptibility generally decreases as temperature increases.

Examples are aluminium, platinum, magnesium and molecular oxygen.

### Ferromagnetic materials

Ferromagnetism is the property of certain materials by which strong magnetisation can develop along an applied field. Neighbouring atomic moments interact strongly and tend to align parallel. Regions with spontaneous magnetisation form, called magnetic domains.

A **magnetic domain** is a region within which atomic moments are predominantly aligned in the same direction. Even in an unmagnetised specimen, individual domains may have strong magnetisation, but their different orientations can cancel. Under an applied field, favourably oriented domains grow at the expense of others, and moments may rotate towards the field. This produces a large net magnetisation.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 235" width="440" style="max-width:100%;height:auto" role="img" aria-label="Schematic magnetic domains in a ferromagnet. Domains aligned with the applied field grow at the expense of less favourably oriented domains." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><text x="110" y="22" fill="currentColor" stroke="none" text-anchor="middle">Unmagnetised</text><text x="330" y="22" fill="currentColor" stroke="none" text-anchor="middle">Magnetised</text><line x1="280" y1="42" x2="380" y2="42" /><polygon points="380.00,42.00 371.78,45.67 371.78,38.33" fill="currentColor" stroke="none"/><text x="330" y="35" fill="currentColor" stroke="none" text-anchor="middle" font-size="12">B applied</text><rect x="20" y="65" width="180" height="150" /><line x1="110" y1="65" x2="110" y2="215" /><line x1="20" y1="140" x2="200" y2="140" /><line x1="34.0" y1="87.5" x2="56.0" y2="87.5" /><polygon points="56.00,87.50 47.78,91.17 47.78,83.83" fill="currentColor" stroke="none"/><line x1="74.0" y1="87.5" x2="96.0" y2="87.5" /><polygon points="96.00,87.50 87.78,91.17 87.78,83.83" fill="currentColor" stroke="none"/><line x1="34.0" y1="117.5" x2="56.0" y2="117.5" /><polygon points="56.00,117.50 47.78,121.17 47.78,113.83" fill="currentColor" stroke="none"/><line x1="74.0" y1="117.5" x2="96.0" y2="117.5" /><polygon points="96.00,117.50 87.78,121.17 87.78,113.83" fill="currentColor" stroke="none"/><line x1="135.0" y1="98.5" x2="135.0" y2="76.5" /><polygon points="135.00,76.50 138.67,84.72 131.33,84.72" fill="currentColor" stroke="none"/><line x1="175.0" y1="98.5" x2="175.0" y2="76.5" /><polygon points="175.00,76.50 178.67,84.72 171.33,84.72" fill="currentColor" stroke="none"/><line x1="135.0" y1="128.5" x2="135.0" y2="106.5" /><polygon points="135.00,106.50 138.67,114.72 131.33,114.72" fill="currentColor" stroke="none"/><line x1="175.0" y1="128.5" x2="175.0" y2="106.5" /><polygon points="175.00,106.50 178.67,114.72 171.33,114.72" fill="currentColor" stroke="none"/><line x1="45.0" y1="151.5" x2="45.0" y2="173.5" /><polygon points="45.00,173.50 41.33,165.28 48.67,165.28" fill="currentColor" stroke="none"/><line x1="85.0" y1="151.5" x2="85.0" y2="173.5" /><polygon points="85.00,173.50 81.33,165.28 88.67,165.28" fill="currentColor" stroke="none"/><line x1="45.0" y1="181.5" x2="45.0" y2="203.5" /><polygon points="45.00,203.50 41.33,195.28 48.67,195.28" fill="currentColor" stroke="none"/><line x1="85.0" y1="181.5" x2="85.0" y2="203.5" /><polygon points="85.00,203.50 81.33,195.28 88.67,195.28" fill="currentColor" stroke="none"/><line x1="146.0" y1="162.5" x2="124.0" y2="162.5" /><polygon points="124.00,162.50 132.22,158.83 132.22,166.17" fill="currentColor" stroke="none"/><line x1="186.0" y1="162.5" x2="164.0" y2="162.5" /><polygon points="164.00,162.50 172.22,158.83 172.22,166.17" fill="currentColor" stroke="none"/><line x1="146.0" y1="192.5" x2="124.0" y2="192.5" /><polygon points="124.00,192.50 132.22,188.83 132.22,196.17" fill="currentColor" stroke="none"/><line x1="186.0" y1="192.5" x2="164.0" y2="192.5" /><polygon points="164.00,192.50 172.22,188.83 172.22,196.17" fill="currentColor" stroke="none"/><rect x="240" y="65" width="180" height="150" /><line x1="375" y1="65" x2="375" y2="215" /><line x1="375" y1="140" x2="420" y2="140" /><line x1="252.5" y1="90.0" x2="277.5" y2="90.0" /><polygon points="277.50,90.00 269.28,93.67 269.28,86.33" fill="currentColor" stroke="none"/><line x1="292.5" y1="90.0" x2="317.5" y2="90.0" /><polygon points="317.50,90.00 309.28,93.67 309.28,86.33" fill="currentColor" stroke="none"/><line x1="332.5" y1="90.0" x2="357.5" y2="90.0" /><polygon points="357.50,90.00 349.28,93.67 349.28,86.33" fill="currentColor" stroke="none"/><line x1="252.5" y1="125.0" x2="277.5" y2="125.0" /><polygon points="277.50,125.00 269.28,128.67 269.28,121.33" fill="currentColor" stroke="none"/><line x1="292.5" y1="125.0" x2="317.5" y2="125.0" /><polygon points="317.50,125.00 309.28,128.67 309.28,121.33" fill="currentColor" stroke="none"/><line x1="332.5" y1="125.0" x2="357.5" y2="125.0" /><polygon points="357.50,125.00 349.28,128.67 349.28,121.33" fill="currentColor" stroke="none"/><line x1="252.5" y1="160.0" x2="277.5" y2="160.0" /><polygon points="277.50,160.00 269.28,163.67 269.28,156.33" fill="currentColor" stroke="none"/><line x1="292.5" y1="160.0" x2="317.5" y2="160.0" /><polygon points="317.50,160.00 309.28,163.67 309.28,156.33" fill="currentColor" stroke="none"/><line x1="332.5" y1="160.0" x2="357.5" y2="160.0" /><polygon points="357.50,160.00 349.28,163.67 349.28,156.33" fill="currentColor" stroke="none"/><line x1="252.5" y1="195.0" x2="277.5" y2="195.0" /><polygon points="277.50,195.00 269.28,198.67 269.28,191.33" fill="currentColor" stroke="none"/><line x1="292.5" y1="195.0" x2="317.5" y2="195.0" /><polygon points="317.50,195.00 309.28,198.67 309.28,191.33" fill="currentColor" stroke="none"/><line x1="332.5" y1="195.0" x2="357.5" y2="195.0" /><polygon points="357.50,195.00 349.28,198.67 349.28,191.33" fill="currentColor" stroke="none"/><line x1="397.0" y1="101.0" x2="397.0" y2="79.0" /><polygon points="397.00,79.00 400.67,87.22 393.33,87.22" fill="currentColor" stroke="none"/><line x1="397.0" y1="131.0" x2="397.0" y2="109.0" /><polygon points="397.00,109.00 400.67,117.22 393.33,117.22" fill="currentColor" stroke="none"/><line x1="397.0" y1="154.0" x2="397.0" y2="176.0" /><polygon points="397.00,176.00 393.33,167.78 400.67,167.78" fill="currentColor" stroke="none"/><line x1="397.0" y1="184.0" x2="397.0" y2="206.0" /><polygon points="397.00,206.00 393.33,197.78 400.67,197.78" fill="currentColor" stroke="none"/></svg>
<figcaption>Fig. 5. Schematic magnetic domains in a ferromagnet. Domains aligned with the applied field grow at the expense of less favourably oriented domains.</figcaption>
</figure>

When the applied field is removed, some ferromagnets retain appreciable magnetisation, making them useful as permanent magnets. Above a characteristic temperature called the **Curie temperature**, thermal agitation destroys spontaneous ferromagnetic order and the material becomes paramagnetic.

- Strong interactions between neighbouring atomic moments.
- Domains below the Curie temperature.
- Strong attraction towards stronger regions of a nonuniform field.
- Large magnetisation; susceptibility and permeability may depend on applied field and previous history.
- May retain magnetisation after the applied field is removed.

Examples include iron, cobalt, nickel and many of their alloys.

| Property | Diamagnetic | Paramagnetic | Ferromagnetic |
|---|---|---|---|
| Response | Weak | Weak | Strong |
| Magnetisation in applied field | Opposite | Along | Generally along |
| Nonuniform field | Weak repulsion | Weak attraction | Strong attraction |
| Susceptibility | Small negative | Small positive | Often large positive, not generally constant |
| Relative permeability | Slightly below 1 | Slightly above 1 | May be much greater than 1 |
| Domains | Absent | Absent | Present below Curie temperature |
| Retained magnetisation | Generally absent | Generally absent | May be significant |
| Examples | Bismuth, copper, water | Aluminium, platinum, oxygen | Iron, cobalt, nickel |

## Magnetisation

Magnetisation is defined as the net magnetic dipole moment per unit volume of a material. For a small volume $\Delta V$ with moments $\mathbf m_i$,

$$
\boxed{\mathbf M=\frac1{\Delta V}\sum_{i=1}^N\mathbf m_i}\tag{44}
$$

Its SI unit is $\text{A m}^2/\text{m}^3=\text{A m}^{-1}$. If $n$ dipoles per unit volume have average moment $\langle\mathbf m\rangle$, the total moment in $\Delta V$ is $n\Delta V\langle\mathbf m\rangle$. Dividing by volume gives

$$
\boxed{\mathbf M=n\langle\mathbf m\rangle}\tag{45}
$$

For identical moments,

$$
\boxed{\mathbf M=n\mathbf m}\tag{46}
$$

Magnetisation is uniform when its magnitude and direction are constant throughout the volume; otherwise it is described by $\mathbf M(\mathbf r)$.

**Worked example.** A material contains $5\times10^{27}$ atoms per cubic metre, with average moment $2\times10^{-24}\ \text{A m}^2$ in a particular direction.

$$
M=(5\times10^{27})(2\times10^{-24})=\boxed{10^4\ \text{A m}^{-1}}.
$$

## Field of a magnetised object

A magnetised body contains many magnetic dipoles. Instead of adding each dipole's magnetic field separately, it may be represented by equivalent currents, called bound currents or magnetisation currents. We obtain their expressions from the vector potential.

### Magnetic vector potential of a magnetised object

For an ideal magnetic dipole $\mathbf m$, or a small loop observed at a sufficiently large distance, the vector potential is

$$
\boxed{\mathbf A=\frac{\mu_0}{4\pi}\frac{\mathbf m\times\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}}\tag{47}
$$

A magnetised body occupying volume $\mathcal V$ has magnetisation $\mathbf M(\mathbf r')$. The magnetic dipole moment of an element $d\mathcal V'$ is $d\mathbf m=\mathbf M(\mathbf r')d\mathcal V'$. Its contribution to the vector potential at $\mathbf r$ is $d\mathbf A=(\mu_0/4\pi)\,d\mathbf m\times\hat{\boldsymbol{\mathcal R}}/\mathcal R^2$. Integrating,

$$
\boxed{\mathbf A(\mathbf r)=\frac{\mu_0}{4\pi}\iiint_{\mathcal V}\frac{\mathbf M(\mathbf r')\times\hat{\boldsymbol{\mathcal R}}}{\mathcal R^2}\,d\mathcal V'}\tag{48}
$$

Recall equation (12), $\nabla'(1/\mathcal R)=\hat{\boldsymbol{\mathcal R}}/\mathcal R^2$. Substituting,

$$
\mathbf A(\mathbf r)=\frac{\mu_0}{4\pi}\iiint_{\mathcal V}\mathbf M\times\nabla'\left(\frac1{\mathcal R}\right)d\mathcal V'\tag{49}
$$

Apply the curl product rule, $\nabla'\times(f\mathbf M)=(\nabla'f)\times\mathbf M+f\nabla'\times\mathbf M$, with $f=1/\mathcal R$:

$$
\nabla'\times\left(\frac{\mathbf M}{\mathcal R}\right)=-\mathbf M\times\nabla'\left(\frac1{\mathcal R}\right)+\frac{\nabla'\times\mathbf M}{\mathcal R}.
$$

Rearranging,

$$
\mathbf M\times\nabla'\left(\frac1{\mathcal R}\right)=\frac{\nabla'\times\mathbf M}{\mathcal R}-\nabla'\times\left(\frac{\mathbf M}{\mathcal R}\right).
$$

Substituting into equation (49),

$$
\mathbf A=\frac{\mu_0}{4\pi}\left[\iiint_{\mathcal V}\frac{\nabla'\times\mathbf M}{\mathcal R}d\mathcal V'-\iiint_{\mathcal V}\nabla'\times\left(\frac{\mathbf M}{\mathcal R}\right)d\mathcal V'\right].
$$

Recall the integral identity $\iiint_{\mathcal V}\nabla'\times\mathbf F\,d\mathcal V'=\oiint_S\hat{\mathbf n}\times\mathbf F\,dS'$. Apply it to the second volume integral:

$$
\iiint_{\mathcal V}\nabla'\times\left(\frac{\mathbf M}{\mathcal R}\right)d\mathcal V'=\oiint_S\frac{\hat{\mathbf n}\times\mathbf M}{\mathcal R}dS'.
$$

Reversing the cross product changes its sign. Therefore,

$$
\boxed{\mathbf A(\mathbf r)=\frac{\mu_0}{4\pi}\left[\iiint_{\mathcal V}\frac{\nabla'\times\mathbf M}{\mathcal R}d\mathcal V'+\oiint_S\frac{\mathbf M\times\hat{\mathbf n}}{\mathcal R}dS'\right]}\tag{50}
$$

Compare this with the vector potential of volume and surface current distributions, $\mathbf A=(\mu_0/4\pi)[\iiint_{\mathcal V}\mathbf J/\mathcal R\,d\mathcal V'+\oiint_S\mathbf K/\mathcal R\,dS']$. The equivalent bound current densities are

$$
\boxed{\mathbf J_b=\nabla\times\mathbf M}\tag{51}
$$

$$
\boxed{\mathbf K_b=\mathbf M\times\hat{\mathbf n}}\tag{52}
$$

Thus the vector potential is

$$
\boxed{\mathbf A(\mathbf r)=\frac{\mu_0}{4\pi}\left[\iiint_{\mathcal V}\frac{\mathbf J_b}{\mathcal R}d\mathcal V'+\oiint_S\frac{\mathbf K_b}{\mathcal R}dS'\right]}\tag{53}
$$

The magnetic field follows from

$$
\boxed{\mathbf B=\nabla\times\mathbf A}\tag{54}
$$

Thus, ordinary magnetostatic methods can be used for the equivalent current distributions.

## Bound currents

Bound currents arise from microscopic magnetic dipole moments rather than continuous transport of free charge carriers through the material. The bound volume current density $\mathbf J_b=\nabla\times\mathbf M$ has unit $\text{A m}^{-2}$. Its Cartesian expression is

$$
\begin{aligned}\mathbf J_b={}&\left(\frac{\partial M_z}{\partial y}-\frac{\partial M_y}{\partial z}\right)\hat{\mathbf i}\\&+\left(\frac{\partial M_x}{\partial z}-\frac{\partial M_z}{\partial x}\right)\hat{\mathbf j}\\&+\left(\frac{\partial M_y}{\partial x}-\frac{\partial M_x}{\partial y}\right)\hat{\mathbf k}.\end{aligned}\tag{55}
$$

For uniform magnetisation all derivatives vanish:

$$
\boxed{\mathbf J_b=\mathbf0}\tag{56}
$$

Bound surface currents may still exist. The bound surface current density $\mathbf K_b=\mathbf M\times\hat{\mathbf n}$ has unit $\text{A m}^{-1}$. If $\theta$ is the angle between magnetisation and normal,

$$
\boxed{K_b=M\sin\theta}\tag{57}
$$

It is always tangential to the surface. It is zero when magnetisation is normal to the surface and has magnitude $M$ when magnetisation is parallel to it.

## Bound currents of a uniformly magnetised cylinder

Consider a cylinder with constant axial magnetisation $\mathbf M=M\hat{\mathbf z}$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 255" width="440" style="max-width:100%;height:auto" role="img" aria-label="Uniformly magnetised cylinder with M along its axis. The bound surface current circulates anticlockwise as viewed from the top; the bulk bound current is zero." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="13"><ellipse cx="210" cy="55" rx="90" ry="28" /><line x1="120" y1="55" x2="120" y2="185" /><line x1="300" y1="55" x2="300" y2="185" /><path d="M120 185 A90 28 0 0 0 300 185" /><path d="M120 185 A90 28 0 0 1 300 185" stroke-dasharray="4 4"/><line x1="155" y1="155" x2="155" y2="88" /><polygon points="155.00,88.00 158.67,96.22 151.33,96.22" fill="currentColor" stroke="none"/><line x1="210" y1="155" x2="210" y2="88" /><polygon points="210.00,88.00 213.67,96.22 206.33,96.22" fill="currentColor" stroke="none"/><line x1="265" y1="155" x2="265" y2="88" /><polygon points="265.00,88.00 268.67,96.22 261.33,96.22" fill="currentColor" stroke="none"/><text x="220" y="104" fill="currentColor" stroke="none" >M</text><path d="M120 90 A90 28 0 0 0 300 90" /><line x1="203" y1="118" x2="229" y2="117" /><polygon points="229.00,117.00 220.93,120.98 220.65,113.65" fill="currentColor" stroke="none"/><path d="M120 125 A90 28 0 0 0 300 125" /><line x1="203" y1="153" x2="229" y2="152" /><polygon points="229.00,152.00 220.93,155.98 220.65,148.65" fill="currentColor" stroke="none"/><path d="M120 160 A90 28 0 0 0 300 160" /><line x1="203" y1="188" x2="229" y2="187" /><polygon points="229.00,187.00 220.93,190.98 220.65,183.65" fill="currentColor" stroke="none"/><text x="311" y="155" fill="currentColor" stroke="none" >Kᵦ</text><line x1="300" y1="110" x2="355" y2="110" /><polygon points="355.00,110.00 346.78,113.67 346.78,106.33" fill="currentColor" stroke="none"/><text x="360" y="114" fill="currentColor" stroke="none" >n̂</text><text x="210" y="239" fill="currentColor" stroke="none" text-anchor="middle">Jᵦ = 0 in the bulk</text></svg>
<figcaption>Fig. 6. Uniformly magnetised cylinder with M along its axis. The bound surface current circulates anticlockwise as viewed from the top; the bulk bound current is zero.</figcaption>
</figure>

The bound volume current is zero, since $\nabla\times\mathbf M=\mathbf0$. The outward normal on the curved surface is $\hat{\boldsymbol\rho}$. Using $\hat{\mathbf z}\times\hat{\boldsymbol\rho}=\hat{\boldsymbol\phi}$,

$$
\boxed{\mathbf K_b=M\hat{\boldsymbol\phi}}\tag{58}
$$

On the plane ends, the normals are $\pm\hat{\mathbf z}$, parallel or antiparallel to $\mathbf M$. Thus the bound surface current on both ends is zero. The curved surface current resembles that of a closely wound solenoid. For an ideal infinitely long uniformly magnetised cylinder, the field due to this magnetisation is

$$
\boxed{\mathbf B=\mu_0\mathbf M}\tag{59}
$$

inside and zero outside, when no additional free current or external field is present.

### Worked examples

**Example 1.** A cylinder has uniform magnetisation $\mathbf M=800\hat{\mathbf z}\ \text{A m}^{-1}$. The bound volume current is $\boxed{\mathbf J_b=\mathbf0}$. The curved-surface current is $\mathbf K_b=800\hat{\mathbf z}\times\hat{\boldsymbol\rho}=\boxed{800\hat{\boldsymbol\phi}\ \text{A m}^{-1}}$.

**Example 2.** Given $\mathbf M=ax\hat{\mathbf j}$,

$$
\mathbf J_b=\nabla\times\mathbf M=\frac{\partial(ax)}{\partial x}\hat{\mathbf k}=\boxed{a\hat{\mathbf k}}.
$$

The constant $a$ has unit $\text{A m}^{-2}$.

## Magnetic field intensity

Magnetic fields in materials may arise from free currents, such as conduction currents in wires and coils, and bound currents due to magnetisation. The total current density is

$$
\boxed{\mathbf J=\mathbf J_f+\mathbf J_b}\tag{60}
$$

Introduce magnetic field intensity $\mathbf H$, whose curl depends on free current in magnetostatics:

$$
\boxed{\mathbf H=\frac{\mathbf B}{\mu_0}-\mathbf M}\tag{61}
$$

Its unit is $\text{A m}^{-1}$, the same as magnetisation. Rearranging,

$$
\boxed{\mathbf B=\mu_0(\mathbf H+\mathbf M)}\tag{62}
$$

This general relation applies even when magnetisation is not proportional to $\mathbf H$. In vacuum $\mathbf M=\mathbf0$, so

$$
\boxed{\mathbf B=\mu_0\mathbf H}\tag{63}
$$

## Ampère's law in magnetic materials

In magnetostatics, $\nabla\times\mathbf B=\mu_0\mathbf J=\mu_0(\mathbf J_f+\mathbf J_b)$. Substitute $\mathbf J_b=\nabla\times\mathbf M$:

$$
\begin{aligned}\frac1{\mu_0}\nabla\times\mathbf B&=\mathbf J_f+\nabla\times\mathbf M\\\nabla\times\left(\frac{\mathbf B}{\mu_0}-\mathbf M\right)&=\mathbf J_f.\end{aligned}
$$

Using equation (61),

$$
\boxed{\nabla\times\mathbf H=\mathbf J_f}\tag{64}
$$

Integrate over a surface $S$ and apply Stokes' theorem:

$$
\iint_S(\nabla\times\mathbf H)\cdot d\mathbf S=\iint_S\mathbf J_f\cdot d\mathbf S=I_{f,\text{enc}}.
$$

$$
\boxed{\oint_C\mathbf H\cdot d\mathbf l=I_{f,\text{enc}}}\tag{65}
$$

The circulation of $\mathbf H$ equals the free current passing through the bounded surface. Bound current effects are incorporated in its definition.

### Divergence of magnetic field intensity

From $\nabla\cdot\mathbf B=0$ and $\mathbf B=\mu_0(\mathbf H+\mathbf M)$,

$$
\mu_0(\nabla\cdot\mathbf H+\nabla\cdot\mathbf M)=0.
$$

$$
\boxed{\nabla\cdot\mathbf H=-\nabla\cdot\mathbf M}\tag{66}
$$

Unlike $\mathbf B$, the divergence of $\mathbf H$ need not be zero. The free currents alone do not in general determine $\mathbf H$, because its divergence also depends on magnetisation and the material geometry.

| Magnetic flux density $\mathbf B$ | Magnetic field intensity $\mathbf H$ |
|---|---|
| Determines magnetic Lorentz force. | Defined by $\mathbf B/\mu_0-\mathbf M$. |
| Curl depends on total current in magnetostatics. | Curl depends on free current. |
| $\nabla\times\mathbf B=\mu_0(\mathbf J_f+\mathbf J_b)$ | $\nabla\times\mathbf H=\mathbf J_f$ |
| Divergence zero. | Divergence need not be zero. |
| Unit T. | Unit A/m. |
| In vacuum $\mathbf B=\mu_0\mathbf H$. | In vacuum $\mathbf H=\mathbf B/\mu_0$. |

**Worked example.** At a point, $\mathbf H=1000\hat{\mathbf z}\ \text{A m}^{-1}$ and $\mathbf M=4000\hat{\mathbf z}\ \text{A m}^{-1}$. Find $\mathbf B$.

$$
\mathbf B=(4\pi\times10^{-7})(1000+4000)\hat{\mathbf z}=\boxed{6.283\times10^{-3}\hat{\mathbf z}\ \text T}.
$$

### 3.2.2 Magnetic susceptibility and permeability

## Magnetic susceptibility

Magnetic susceptibility measures the extent to which a material becomes magnetised. For an isotropic material having linear magnetic response, $\mathbf M$ is proportional to $\mathbf H$:

$$
\boxed{\mathbf M=\chi_m\mathbf H}\tag{67}
$$

$$
\boxed{\chi_m=\frac MH}\tag{68}
$$

Here $M$ is the signed component along $\mathbf H$, positive for parallel and negative for antiparallel magnetisation. Susceptibility is dimensionless. For diamagnets $\chi_m<0$; for ordinary paramagnets it is small and positive. Ferromagnets can have very large positive susceptibility, but a single constant generally cannot describe their response over the entire range of applied fields. In vacuum $\chi_m=0$.

## Magnetic permeability and relative permeability

Substitute $\mathbf M=\chi_m\mathbf H$ into equation (62):

$$
\mathbf B=\mu_0(\mathbf H+\chi_m\mathbf H)=\mu_0(1+\chi_m)\mathbf H.
$$

Define magnetic permeability,

$$
\boxed{\mu=\mu_0(1+\chi_m)}\tag{69}
$$

Hence,

$$
\boxed{\mathbf B=\mu\mathbf H}\tag{70}
$$

This is the constitutive relation for an isotropic linear magnetic response. Its SI unit is $\text{T m A}^{-1}=\text{N A}^{-2}=\text{H m}^{-1}$.

Relative permeability is the ratio of permeability to that of free space:

$$
\boxed{\mu_r=\frac\mu{\mu_0}}\tag{71}
$$

Substitution gives

$$
\boxed{\mu_r=1+\chi_m}\tag{72}
$$

$$
\boxed{\chi_m=\mu_r-1}\tag{73}
$$

$$
\boxed{\mu=\mu_0\mu_r}\tag{74}
$$

$$
\boxed{\mathbf B=\mu_0\mu_r\mathbf H}\tag{75}
$$

Relative permeability is dimensionless. It is 1 in vacuum, slightly less than 1 for ordinary diamagnets and slightly greater than 1 for ordinary paramagnets. In ferromagnets its effective value may be much greater than 1 and generally depends on the magnetic state.

## Application to a long solenoid containing a magnetic material

Consider a long solenoid of $n$ turns per unit length carrying current $I$. It is filled with homogeneous magnetic material of linear response; neglect edge effects. Use Ampère's law for $\mathbf H$ with a rectangular loop having length $l$ inside the solenoid. The external field is neglected, and the free current through the loop is $nlI$. Thus $Hl=nlI$ and

$$
\boxed{H=nI}\tag{76}
$$

For the core, $B=\mu H$, so

$$
\boxed{B=\mu nI}\tag{77}
$$

$$
\boxed{B=\mu_0\mu_r nI}\tag{78}
$$

An air-core solenoid has $B_0\simeq\mu_0nI$, so

$$
\boxed{B=\mu_rB_0}\tag{79}
$$

In this ideal arrangement, a core with relative permeability greater than unity increases the magnetic flux density. The result assumes the stated permeability applies under the operating conditions.

### Worked examples

**Example 1.** A material has $\chi_m=2\times10^{-4}$. Find relative permeability and identify the response.

$$
\mu_r=1+2\times10^{-4}=\boxed{1.0002}.
$$

The small positive susceptibility indicates a paramagnetic response.

**Example 2.** A linear material has $\mu_r=5$ and $H=800\ \text{A m}^{-1}$. Find susceptibility, magnetisation and flux density.

$$
\chi_m=5-1=\boxed{4}.
$$

$$
M=4(800)=\boxed{3200\ \text{A m}^{-1}}.
$$

$$
B=(4\pi\times10^{-7})(5)(800)=\boxed{5.027\times10^{-3}\ \text T}.
$$

**Example 3.** A long solenoid has 1000 turns per metre and carries 2 A. Its core has relative permeability 50 under the specified conditions.

$$
H=nI=1000(2)=\boxed{2000\ \text{A m}^{-1}}.
$$

$$
B=\mu_0\mu_rH=(4\pi\times10^{-7})(50)(2000)=\boxed{0.1257\ \text T}.
$$

$$
M=(\mu_r-1)H=49(2000)=\boxed{9.8\times10^4\ \text{A m}^{-1}}.
$$

## Comparison of electrical and magnetic responses of matter

Electrical response is represented by bound charges, whereas magnetic response is represented by bound currents.

| Electrical response | Magnetic response |
|---|---|
| Dipole moment $\mathbf p$ | Dipole moment $\mathbf m$ |
| Polarisation $\mathbf P$, electric dipole moment per unit volume | Magnetisation $\mathbf M$, magnetic dipole moment per unit volume |
| $\rho_b=-\nabla\cdot\mathbf P$ | $\mathbf J_b=\nabla\times\mathbf M$ |
| $\sigma_b=\mathbf P\cdot\hat{\mathbf n}$ | $\mathbf K_b=\mathbf M\times\hat{\mathbf n}$ |
| $\mathbf D=\varepsilon_0\mathbf E+\mathbf P$ | $\mathbf H=\mathbf B/\mu_0-\mathbf M$ |
| $\nabla\cdot\mathbf D=\rho_f$ | $\nabla\times\mathbf H=\mathbf J_f$ |
| $\mathbf P=\varepsilon_0\chi_e\mathbf E$ | $\mathbf M=\chi_m\mathbf H$ |
| $\varepsilon=\varepsilon_0(1+\chi_e)$ | $\mu=\mu_0(1+\chi_m)$ |
| $\varepsilon_r=1+\chi_e$ | $\mu_r=1+\chi_m$ |
| $\mathbf D=\varepsilon\mathbf E$ | $\mathbf B=\mu\mathbf H$ |

## Questions

### Short Answer Questions (3 Marks)

1. Define a dielectric. Give suitable examples.
2. Distinguish between a conductor and a dielectric.
3. Define electric dipole moment and state its SI unit.
4. Write the expression for the electric potential due to an electric dipole at a distant point.
5. Distinguish between polar and nonpolar molecules with examples.
6. Explain the formation of an induced electric dipole.
7. Define electric polarisability and state its SI unit.
8. Explain how an applied electric field produces alignment of polar molecules.
9. Write the expression for the torque and potential energy of an electric dipole in a uniform electric field.
10. Explain the effect of temperature on alignment of permanent electric dipoles.
11. Define polarisation and state its SI unit.
12. Express polarisation in terms of average molecular dipole moment.
13. Distinguish between uniform and nonuniform polarisation.
14. Write the integral expression for electric potential of a polarised object in terms of its polarisation.
15. Define bound charges.
16. Write the expressions for bound surface and volume charge densities.
17. Show that bound volume charge density of a uniformly polarised dielectric is zero.
18. Under what condition is bound surface charge density zero?
19. Explain why a uniformly polarised dielectric may possess bound surface charges even though bound volume charge density is zero.
20. Distinguish between free charges and bound charges.
21. Define electric displacement and state its SI unit.
22. Write the differential and integral forms of Gauss's law in the presence of dielectrics.
23. Explain the significance of introducing electric displacement.
24. Distinguish between electric field and electric displacement.
25. Define a linear dielectric.
26. Define electric susceptibility. Explain why it is dimensionless.
27. Define permittivity and state its SI unit.
28. Define relative permittivity or dielectric constant.
29. Write the relation between electric susceptibility and relative permittivity.
30. Write the constitutive relation connecting electric displacement and field in an isotropic linear dielectric.
31. Define magnetic dipole moment of a current-carrying loop and state its SI unit.
32. Explain the origin of atomic magnetic moments.
33. Define diamagnetism. Give two examples.
34. State the important properties of diamagnetic materials.
35. Define paramagnetism. Give suitable examples.
36. Explain why susceptibility of a paramagnetic material generally decreases with increasing temperature.
37. Define ferromagnetism. Give two examples.
38. What are magnetic domains?
39. Explain why an unmagnetised ferromagnetic specimen may have zero net magnetisation.
40. Define Curie temperature.
41. Distinguish between diamagnetic and paramagnetic materials.
42. Distinguish between paramagnetic and ferromagnetic materials.
43. Define magnetisation and state its SI unit.
44. Express magnetisation in terms of average atomic magnetic dipole moment.
45. Define bound currents.
46. Write the expressions for bound volume and surface current densities.
47. Show that bound volume current density of a uniformly magnetised material is zero.
48. Under what condition is bound surface current density zero?
49. Write the bound current densities of a uniformly magnetised cylinder having axial magnetisation.
50. Define magnetic field intensity and state its SI unit.
51. Write the relation connecting $\mathbf B$, $\mathbf H$ and $\mathbf M$.
52. Write the differential and integral forms of Ampère's law in magnetic materials.
53. Distinguish between magnetic flux density and magnetic field intensity.
54. Write the expression for divergence of magnetic field intensity.
55. Define magnetic susceptibility and state its sign for diamagnetic and paramagnetic materials.
56. Define magnetic permeability and state its SI unit.
57. Define relative permeability.
58. Write the relation between magnetic susceptibility and relative permeability.
59. State the values of electric and magnetic susceptibilities in vacuum.
60. Compare polarisation and magnetisation.
61. Calculate the induced moment of an atom having polarisability $5\times10^{-40}\ \text{C m}^2\text{V}^{-1}$ in an electric field of $2\times10^5\ \text{V m}^{-1}$.
62. A dielectric contains $3\times10^{28}$ molecules per cubic metre. The average dipole moment is $2\times10^{-33}\ \text{C m}$. Calculate its polarisation.
63. Find the bound volume charge density corresponding to $\mathbf P=2x\hat{\mathbf i}+3y\hat{\mathbf j}$.
64. A dielectric has relative permittivity 6. Calculate its electric susceptibility.
65. Calculate the permittivity of a dielectric having relative permittivity 4.
66. A linear dielectric has susceptibility 2 and internal field $10^5\ \text{V m}^{-1}$. Calculate its polarisation.
67. A coil of 20 turns, each area $0.01\ \text m^2$, carries 2 A. Calculate its magnetic dipole moment.
68. A magnetic material has $4\times10^{27}$ atoms per cubic metre. The average moment is $3\times10^{-24}\ \text{A m}^2$. Calculate its magnetisation.
69. Find bound volume current density for $\mathbf M=3x\hat{\mathbf j}$.
70. A material has relative permeability 1.0005. Calculate its susceptibility and identify the magnetic response.
71. A linear material has susceptibility 4 and field intensity $500\ \text{A m}^{-1}$. Calculate magnetisation.
72. Calculate the magnetic permeability of a material whose relative permeability is 20.

### Short Essay Questions (5 Marks)

1. Explain polar and nonpolar molecules and describe their behaviour in an applied electric field.
2. Explain the formation of induced electric dipoles. Define electric polarisability.
3. Describe alignment of polar molecules in an electric field. Explain the influence of thermal motion.
4. Define polarisation and obtain the relation between polarisation and average molecular dipole moment.
5. Starting from the potential of an electric dipole, obtain the integral expression for potential of a polarised object.
6. Obtain the expression for potential of a polarised object in terms of bound surface and volume charge densities.
7. Derive $\sigma_b=\mathbf P\cdot\hat{\mathbf n}$ and $\rho_b=-\nabla\cdot\mathbf P$ from the potential of a polarised object.
8. Obtain the bound charge densities of a uniformly polarised rectangular slab.
9. Show that total bound charge of a finite polarised object is zero.
10. Define electric displacement. Derive the differential form of Gauss's law in the presence of dielectrics.
11. Obtain the integral form of Gauss's law for electric displacement and explain its significance.
12. Explain linear dielectrics and obtain $\mathbf D=\varepsilon\mathbf E$.
13. Define electric susceptibility, permittivity and dielectric constant. Establish their relation.
14. Using Gauss's law for electric displacement, obtain the field between two large parallel charged plates containing a linear dielectric.
15. Explain the important properties of diamagnetic materials.
16. Explain paramagnetism and discuss paramagnetic materials in an applied field.
17. Explain ferromagnetism using magnetic domains.
18. Compare diamagnetic, paramagnetic and ferromagnetic materials.
19. Define magnetisation and obtain its relation to average atomic magnetic moment.
20. Obtain the integral expression for magnetic vector potential of a magnetised object in terms of its magnetisation.
21. Starting from the vector potential of a magnetised object, obtain bound surface and volume current densities.
22. Obtain bound surface and volume current densities of a uniformly magnetised cylinder.
23. Define magnetic field intensity and explain its relation to magnetic flux density and magnetisation.
24. Derive the differential form of Ampère's law in magnetic materials.
25. Obtain the integral form of Ampère's law for magnetic field intensity and explain its significance.
26. Establish $\nabla\cdot\mathbf H=-\nabla\cdot\mathbf M$ and explain its significance.
27. Define magnetic susceptibility and explain its values for diamagnetic, paramagnetic and ferromagnetic materials.
28. Define magnetic permeability and relative permeability. Derive $\mu_r=1+\chi_m$.
29. Obtain the magnetic flux density inside a long solenoid containing homogeneous linear magnetic material.
30. Compare electrical and magnetic responses of matter with reference to polarisation, magnetisation, bound charges and bound currents.
31. **Problem:** A dielectric contains $4\times10^{28}$ molecules per cubic metre, each of polarisability $3\times10^{-40}\ \text{C m}^2\text{V}^{-1}$. Assuming local field $2\times10^5\ \text{V m}^{-1}$ at every molecule, calculate induced moment and polarisation.
32. **Problem:** A rectangular slab has uniform $\mathbf P=5\times10^{-6}\hat{\mathbf k}\ \text{C m}^{-2}$. Calculate bound volume and bound surface charge densities on all faces.
33. **Problem:** Given $\mathbf P=ax\hat{\mathbf i}+by\hat{\mathbf j}+cz\hat{\mathbf k}$, determine bound volume charge density and bound surface charge density at $x=L$ with outward normal $+\hat{\mathbf i}$.
34. **Problem:** A dielectric has electric susceptibility 4 and internal field $3\times10^5\ \text{V m}^{-1}$. Calculate relative permittivity, absolute permittivity, polarisation and displacement.
35. **Problem:** At a point, $\mathbf E=10^5\hat{\mathbf i}\ \text{V m}^{-1}$ and $\mathbf P=2.6562\times10^{-6}\hat{\mathbf i}\ \text{C m}^{-2}$. Calculate electric displacement and susceptibility assuming an isotropic linear dielectric.
36. **Problem:** Large parallel plates carry free surface charge densities of magnitude $4\times10^{-6}\ \text{C m}^{-2}$. A dielectric of relative permittivity 4 fills the gap. Calculate electric displacement, field and polarisation.
37. **Problem:** A magnetic material contains $8\times10^{27}$ atoms per cubic metre, each with average moment $4\times10^{-24}\ \text{A m}^2$. Find magnetisation and total moment of a uniform specimen of volume $2\times10^{-5}\ \text m^3$.
38. **Problem:** A cylinder has uniform axial magnetisation $\mathbf M=1500\hat{\mathbf z}\ \text{A m}^{-1}$. Calculate bound volume current density and bound surface currents on curved surface and plane ends.
39. **Problem:** Given $\mathbf M=-ay\hat{\mathbf i}+ax\hat{\mathbf j}$, determine bound volume current density.
40. **Problem:** Given $\mathbf H=1200\hat{\mathbf k}\ \text{A m}^{-1}$ and $\mathbf M=4800\hat{\mathbf k}\ \text{A m}^{-1}$, calculate magnetic flux density and, assuming linear response, susceptibility and relative permeability.
41. **Problem:** A material has susceptibility $-4\times10^{-5}$. Calculate relative and absolute permeability and magnetisation in a field intensity of $2\times10^4\ \text{A m}^{-1}$. State the direction of magnetisation.
42. **Problem:** A linear material has relative permeability 8 and flux density $0.02$ T. Calculate field intensity and magnetisation.
43. **Problem:** A long solenoid has 1500 turns per metre and carries 3 A. It contains a core of relative permeability 40 under the specified conditions. Calculate field intensity, flux density and magnetisation.
44. **Problem:** A long air-core solenoid produces flux density $4\times10^{-3}$ T. A core of effective relative permeability 25 is inserted at unchanged current. Assuming the ideal long-solenoid approximation, calculate new flux density and magnetisation.
