---
course: Essential Mathematics for Physics
module: 4
title: Line, Surface and Volume Integrals
---

# Module 4: Line, Surface and Volume Integrals

In the preceding module, we studied the differentiation of scalar and vector fields. Operations such as gradient, divergence and curl describe the local variation of fields with position.

In many physical problems, we are interested in the combined effect of a field over a curve, a surface or a region of space. For example, the work done by a force along a curved path, the electric flux through a surface and the total mass of a nonuniform solid cannot generally be obtained using simple multiplication.

Such quantities are calculated using line, surface and volume integrals. Green's theorem, the divergence theorem and Stokes' theorem establish relationships between these integrals and vector differential operators. They are particularly useful in mechanics, electromagnetism and fluid dynamics.

## 4.1 Line integrals

## Line integral of a vector field

Consider a particle moving from a point $A$ to another point $B$ along a curved path $C$. Suppose a vector field $\mathbf F$ is defined at every point along the path. Its magnitude and direction may vary from one point to another.

Divide the path into small segments, with displacement vectors $\Delta\mathbf r_i$. Let $\mathbf F_i$ be the field at a point on the $i$th segment. The scalar product $\mathbf F_i\cdot\Delta\mathbf r_i$ represents the product of the component of the field along the segment and the length of the segment. Adding these contributions and taking the limit as the segments become infinitesimally small gives

$$
\boxed{\int_C\mathbf F\cdot d\mathbf r=\lim\sum_{i=1}^N\mathbf F_i\cdot\Delta\mathbf r_i}\tag{1}
$$

The limit is taken as the maximum length of the path segments tends to zero. This expression is called the **line integral of the vector field $\mathbf F$ along the curve $C$**.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 410 225" width="410" style="max-width:100%;height:auto" role="img" aria-label="An oriented path C from A to B. The differential displacement is tangent to the path; F is the field at P." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><path d="M 47 180 C 95 180 105 100 190 100 C 250 100 282 150 360 48" stroke-width="2"/><circle cx="47" cy="180" r="3" fill="currentColor" stroke="none"/><circle cx="190" cy="100" r="3" fill="currentColor" stroke="none"/><circle cx="360" cy="48" r="3" fill="currentColor" stroke="none"/><text x="39" y="199" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">A</text><text x="185" y="88" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">P</text><text x="369" y="43" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">B</text><line x1="190.00" y1="100.00" x2="250.00" y2="100.00" stroke-width="2"/><polygon points="250.00,100.00 242.00,103.30 242.00,96.70" fill="currentColor" stroke="none"/><text x="247" y="86" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">d r</text><line x1="190.00" y1="100.00" x2="222.00" y2="39.00" stroke-width="2"/><polygon points="222.00,39.00 221.21,47.62 215.36,44.55" fill="currentColor" stroke="none"/><text x="233" y="33" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">F</text><path d="M 212 100 A 22 22 0 0 0 200.2 80.5" /><text x="220" y="78" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">α</text><text x="113" y="137" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">C</text></svg>
<figcaption>Fig. 1. An oriented path C from A to B. The differential displacement is tangent to the path; F is the field at P.</figcaption>
</figure>

If $\alpha$ is the angle between the field and the infinitesimal displacement, $\mathbf F\cdot d\mathbf r=F\,ds\cos\alpha$, where $ds=|d\mathbf r|$. Therefore,

$$
\boxed{\int_C\mathbf F\cdot d\mathbf r=\int_C F\cos\alpha\,ds}\tag{2}
$$

Only the tangential component of the field contributes. The result of the integral is a scalar.

## Cartesian expression for a line integral

Let $\mathbf F=F_x\hat{\mathbf i}+F_y\hat{\mathbf j}+F_z\hat{\mathbf k}$ and $d\mathbf r=dx\hat{\mathbf i}+dy\hat{\mathbf j}+dz\hat{\mathbf k}$. Since the Cartesian unit vectors are orthonormal, their scalar product gives $\mathbf F\cdot d\mathbf r=F_xdx+F_ydy+F_zdz$. Hence

$$
\boxed{\int_C\mathbf F\cdot d\mathbf r=\int_C(F_xdx+F_ydy+F_zdz)}\tag{3}
$$

For a curve in the $xy$-plane, $dz=0$, so

$$
\boxed{\int_C\mathbf F\cdot d\mathbf r=\int_C(F_xdx+F_ydy)}\tag{4}
$$

## Evaluation of line integrals

The path must generally be known. Represent it parametrically by $\mathbf r(t)=x(t)\hat{\mathbf i}+y(t)\hat{\mathbf j}+z(t)\hat{\mathbf k}$ for $a\le t\le b$. Substituting $d\mathbf r=\mathbf r'(t)dt$,

$$
\boxed{\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt}\tag{5}
$$

In component form,

$$
\boxed{\int_C\mathbf F\cdot d\mathbf r=\int_a^b\left(F_x\frac{dx}{dt}+F_y\frac{dy}{dt}+F_z\frac{dz}{dt}\right)dt}\tag{6}
$$

Express all the field components in terms of the parameter before integration.

### Worked example 1: Line integral along a straight line

Evaluate the line integral of $\mathbf F=x\hat{\mathbf i}+y\hat{\mathbf j}$ along the straight line from $(0,0)$ to $(2,2)$. The path is $y=x$; choose $x=t,y=t$, with $0\le t\le2$. Then $dx=dy=dt$.

$$
\begin{aligned}\int_C\mathbf F\cdot d\mathbf r&=\int_C(x\,dx+y\,dy)\\&=\int_0^2(t+t)dt\\&=[t^2]_0^2=\boxed4\end{aligned}
$$

### Worked example 2: Line integral along a curved path

Evaluate the line integral of $\mathbf F=y\hat{\mathbf i}+x^2\hat{\mathbf j}$ along $y=x^2$ from $(0,0)$ to $(1,1)$. Since $dy=2x\,dx$,

$$
\begin{aligned}\int_C\mathbf F\cdot d\mathbf r&=\int_C(y\,dx+x^2\,dy)\\&=\int_0^1(x^2+2x^3)dx\\&=\left[\frac{x^3}{3}+\frac{x^4}{2}\right]_0^1\\&=\frac13+\frac12=\boxed{\frac56}\end{aligned}
$$

## Properties of line integrals

Linearity follows from the linearity of integration:

$$
\int_C(\mathbf F+\mathbf G)\cdot d\mathbf r=\int_C\mathbf F\cdot d\mathbf r+\int_C\mathbf G\cdot d\mathbf r
$$

A constant scalar factor can be taken outside the integral. Reversing the direction of traversal changes the sign of the displacement and hence the sign of the integral along the same path:

$$
\boxed{\int_B^A\mathbf F\cdot d\mathbf r=-\int_A^B\mathbf F\cdot d\mathbf r}\tag{7}
$$

If a curve consists of successive parts $C_1$ and $C_2$,

$$
\boxed{\int_C\mathbf F\cdot d\mathbf r=\int_{C_1}\mathbf F\cdot d\mathbf r+\int_{C_2}\mathbf F\cdot d\mathbf r}\tag{8}
$$

## Dependence of a line integral on the path

A general vector field need not have the same line integral along different paths between two fixed points. Consider $\mathbf F=y\hat{\mathbf i}$ from $A(0,0)$ to $B(1,1)$.

**Path 1:** The straight line $y=x$ gives

$$
\int_{C_1}\mathbf F\cdot d\mathbf r=\int_0^1x\,dx=\left[\frac{x^2}2\right]_0^1=\boxed{\frac12}
$$

**Path 2:** Travel first along the $x$-axis to $(1,0)$, then vertically to $(1,1)$. On the first segment $y=0$, and on the second $dx=0$. Both contributions to $\int y\,dx$ vanish. Thus $\int_{C_2}\mathbf F\cdot d\mathbf r=0$.

Although the initial and final points are the same, the values are different. Fields for which the line integrals are independent of path are called conservative fields.

## Line integral around a closed curve

A curve with coinciding initial and final points is a closed curve. The line integral around it is called the circulation of a vector field:

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r}\tag{9}
$$

Reversing traversal reverses the sign.

**Worked example.** Find the circulation of $\mathbf F=-y\hat{\mathbf i}+x\hat{\mathbf j}$ around an anticlockwise circle of radius $R$ centred at the origin in the $xy$-plane. Let $x=R\cos\theta$, $y=R\sin\theta$, $0\le\theta\le2\pi$. Then $dx=-R\sin\theta\,d\theta$ and $dy=R\cos\theta\,d\theta$.

$$
\begin{aligned}\oint_C\mathbf F\cdot d\mathbf r&=\oint_C(-y\,dx+x\,dy)\\&=R^2\int_0^{2\pi}(\sin^2\theta+\cos^2\theta)d\theta\\&=R^2\int_0^{2\pi}d\theta=\boxed{2\pi R^2}\end{aligned}
$$

Clockwise traversal gives $-2\pi R^2$.

## Physical applications of line integrals

For a variable force, the work done during an infinitesimal displacement is $dW=\mathbf F\cdot d\mathbf r$. The total work is

$$
\boxed{W=\int_C\mathbf F\cdot d\mathbf r}\tag{10}
$$

Its SI unit is joule (J). For a constant force the result reduces to $\mathbf F\cdot(\mathbf r_B-\mathbf r_A)$.

In electrostatics the potential difference between two points is

$$
\boxed{V_B-V_A=-\int_A^B\mathbf E\cdot d\mathbf r}\tag{11}
$$

The minus sign indicates that potential decreases along the electric field. The SI unit is volt (V).

For a fluid velocity field $\mathbf v$, circulation is

$$
\boxed{\Gamma=\oint_C\mathbf v\cdot d\mathbf r}\tag{12}
$$

Its SI unit is $\text{m}^2\text{s}^{-1}$. It is related to the curl of the velocity through Stokes' theorem.

**Worked example.** A particle moves from $x=0$ to $x=3$ m under the force $\mathbf F=4x\hat{\mathbf i}$ in SI units. Since $d\mathbf r=dx\hat{\mathbf i}$,

$$
W=\int_0^3 4x\,dx=[2x^2]_0^3=\boxed{18\ \text{J}}
$$

## Line integrals with respect to a scalar

A scalar field $f(x,y,z)$ defined along a curve $C$ can be integrated with respect to arc length:

$$
\boxed{\int_C f\,ds}\tag{13}
$$

The length element $ds$ is positive and independent of the direction of traversal. Unlike the vector line integral, reversing traversal does not change its value.

For a parametric curve, $ds=|d\mathbf r/dt|dt$ for increasing $t$. Therefore,

$$
\boxed{\int_C f\,ds=\int_a^b f(\mathbf r(t))\left|\frac{d\mathbf r}{dt}\right|dt}\tag{14}
$$

where

$$
\left|\frac{d\mathbf r}{dt}\right|=\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2+\left(\frac{dz}{dt}\right)^2}
$$

For a plane curve $y=y(x)$ with increasing $x$, substitution of $dy=(dy/dx)dx$ into $ds=\sqrt{dx^2+dy^2}$ gives

$$
\boxed{ds=\sqrt{1+(dy/dx)^2}\,dx}\tag{15}
$$

Taking $f=1$ gives the curve length:

$$
\boxed{L=\int_C ds}\tag{16}
$$

For a thin wire of linear mass density $\lambda$ (SI unit $\text{kg m}^{-1}$), the small segment has mass $dm=\lambda ds$. The total mass is

$$
\boxed{M=\int_C\lambda\,ds}\tag{17}
$$

### Line integrals with respect to a coordinate or scalar function

A scalar field can also be integrated with respect to a coordinate, such as $\int_C f\,dx$, or with respect to a differentiable scalar function $g$. For a parametric path,

$$
\boxed{\int_C f\,dg=\int_a^b f(\mathbf r(t))\frac{d}{dt}g(\mathbf r(t))\,dt}\tag{18}
$$

Unlike arc length, $dg$ may be positive or negative.

### Worked examples

**Example 1.** Evaluate $\int_C x\,ds$ along $y=x$ from $(0,0)$ to $(2,2)$. Since $dy/dx=1$, $ds=\sqrt2\,dx$.

$$
\int_C x\,ds=\sqrt2\int_0^2 x\,dx=\sqrt2\left[\frac{x^2}2\right]_0^2=\boxed{2\sqrt2}
$$

**Example 2.** A wire along the $x$-axis from $x=0$ to $x=2$ m has density $\lambda(x)=2+x$ in SI units. Since $ds=dx$,

$$
M=\int_0^2(2+x)dx=\left[2x+\frac{x^2}2\right]_0^2=\boxed{6\ \text{kg}}
$$

| Scalar line integral with respect to arc length | Line integral of a vector field |
|---|---|
| $\int_C f\,ds$ | $\int_C\mathbf F\cdot d\mathbf r$ |
| Integrates a scalar along a curve | Integrates the tangential component of a field |
| $ds$ is non-negative | Direction of $d\mathbf r$ is significant |
| Unchanged by reversal | Changes sign upon reversal |
| Length, mass of a wire | Work, potential difference, circulation |

## Connectivity of regions

A region is connected (in the path-based sense used here for ordinary physical regions) if any two points can be joined by a continuous path lying entirely within it.

A connected region is **simply connected** if every closed curve in it can be continuously contracted to a point without leaving the region. In two dimensions such a region has no holes. Examples include the interiors of a circle and a rectangle.

A connected region is **multiply connected** if some closed curves in it cannot be contracted to a point without leaving the region. An annular region between two concentric circles is an example. A closed curve surrounding the central hole cannot be contracted to a point within the annulus.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" width="480" style="max-width:100%;height:auto" role="img" aria-label="In a simply connected region a closed loop can shrink to a point; a loop surrounding a hole cannot shrink within a multiply connected region." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><path d="M 40 111 C 40 45 93 30 147 48 C 202 65 211 124 168 165 C 119 204 42 182 40 111 Z" fill="currentColor" fill-opacity="0.06"/><ellipse cx="125" cy="110" rx="43" ry="35" stroke-dasharray="5 3"/><circle cx="125" cy="110" r="3" fill="currentColor" stroke="none"/><text x="125" y="218" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Simply connected</text><path d="M 278 110 C 278 46 332 29 385 49 C 440 69 449 126 407 168 C 355 205 278 177 278 110 Z M 340 110 A 23 23 0 1 0 386 110 A 23 23 0 1 0 340 110 Z" fill="currentColor" fill-opacity="0.06" fill-rule="evenodd"/><ellipse cx="363" cy="110" rx="47" ry="39" stroke-dasharray="5 3"/><text x="363" y="115" text-anchor="middle" font-size="12" fill="currentColor" stroke="none">hole</text><text x="363" y="218" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Multiply connected</text></svg>
<figcaption>Fig. 2. In a simply connected region a closed loop can shrink to a point; a loop surrounding a hole cannot shrink within a multiply connected region.</figcaption>
</figure>

If a continuously differentiable field is irrotational throughout a simply connected region, it is the gradient of a single-valued scalar function and its circulation around every closed curve is zero. In a multiply connected region, an irrotational field may still have nonzero circulation around a curve enclosing an excluded region. Therefore zero curl alone does not always guarantee path independence.

## 4.2 Green's theorem, conservative fields and surface integrals

## Green's theorem in a plane

Let $C$ be a positively oriented, piecewise smooth, simple closed curve enclosing a plane region $D$. Let $P(x,y)$ and $Q(x,y)$ have continuous first-order partial derivatives throughout the region and on its boundary. Then

$$
\boxed{\oint_C(P\,dx+Q\,dy)=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy}\tag{19}
$$

This is Green's theorem in circulation form. It relates a line integral along the boundary to a double integral over the enclosed region.

Positive orientation means the region lies on the left as the boundary is traversed. The outer boundary is traversed anticlockwise and, if the region has holes, the inner boundaries clockwise.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="400" style="max-width:100%;height:auto" role="img" aria-label="Positive boundary orientation for Green’s theorem: outer boundary anticlockwise, inner boundary clockwise." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><path d="M 118 112 A 82 82 0 1 0 282 112 A 82 82 0 1 0 118 112 Z M 165 112 A 35 35 0 1 0 235 112 A 35 35 0 1 0 165 112 Z" fill="currentColor" fill-opacity="0.07" fill-rule="evenodd"/><path d="M 241.0 40.985916889676034 A 82 82 0 0 0 185.76084943131173 31.24576425299894" stroke-width="2.3"/><line x1="194.62" y1="29.68" x2="185.76" y2="31.25" /><polygon points="185.76,31.25 193.07,26.61 194.21,33.11" fill="currentColor" stroke="none"/><path d="M 188.0292949836016 79.1107582724932 A 35 35 0 0 1 220.07517527228663 83.32967844988528" stroke-width="2.3"/><line x1="212.70" y1="78.17" x2="220.08" y2="83.33" /><polygon points="220.08,83.33 211.63,81.44 215.41,76.04" fill="currentColor" stroke="none"/><text x="89" y="100" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">C₁</text><text x="252" y="111" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">C₂</text><text x="200" y="171" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">D</text><text x="200" y="117" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">hole</text><text x="200" y="219" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Region D remains on the left</text></svg>
<figcaption>Fig. 3. Positive boundary orientation for Green’s theorem: outer boundary anticlockwise, inner boundary clockwise.</figcaption>
</figure>

## Proof of Green's theorem

First consider a simple region describable using vertical and horizontal strips. Let its lower and upper boundaries be $y=y_1(x)$ and $y=y_2(x)$ for $a\le x\le b$. Integrating first with respect to $y$,

$$
\begin{aligned}\iint_D\frac{\partial P}{\partial y}dx\,dy&=\int_a^b\left[\int_{y_1(x)}^{y_2(x)}\frac{\partial P}{\partial y}dy\right]dx\\&=\int_a^b[P(x,y_2)-P(x,y_1)]dx\end{aligned}\tag{20}
$$

With positive boundary orientation the lower boundary is traversed from $a$ to $b$ and the upper boundary from $b$ to $a$. Vertical segments contribute zero because $dx=0$. Thus

$$
\begin{aligned}\oint_C P\,dx&=\int_a^b P(x,y_1)dx+\int_b^aP(x,y_2)dx\\&=\int_a^b[P(x,y_1)-P(x,y_2)]dx\end{aligned}
$$

Comparing with (20),

$$
\boxed{\oint_C P\,dx=-\iint_D\frac{\partial P}{\partial y}dx\,dy}\tag{21}
$$

Similarly, use horizontal strips with boundaries $x=x_1(y)$ and $x=x_2(y)$ for $c\le y\le d$:

$$
\begin{aligned}\iint_D\frac{\partial Q}{\partial x}dx\,dy&=\int_c^d\left[\int_{x_1(y)}^{x_2(y)}\frac{\partial Q}{\partial x}dx\right]dy\\&=\int_c^d[Q(x_2,y)-Q(x_1,y)]dy\end{aligned}
$$

The right boundary is traversed upwards and the left downwards. Horizontal segments contribute zero because $dy=0$. Hence

$$
\oint_C Q\,dy=\int_c^d Q(x_2,y)dy+\int_d^c Q(x_1,y)dy
$$

Reversing the limits of the second integral and comparing,

$$
\boxed{\oint_C Q\,dy=\iint_D\frac{\partial Q}{\partial x}dx\,dy}\tag{22}
$$

Adding (21) and (22) establishes Green's theorem. More general regions can be divided into simpler regions. Integrals along common internal boundaries cancel because their orientations are opposite. Only the properly oriented boundary of the original region remains.

## Vector form of Green's theorem

Let $\mathbf F=P\hat{\mathbf i}+Q\hat{\mathbf j}$. Then $\mathbf F\cdot d\mathbf r=P\,dx+Q\,dy$, and $(\nabla\times\mathbf F)_z=\partial Q/\partial x-\partial P/\partial y$. For an upward-oriented plane surface, $d\mathbf S=\hat{\mathbf k}\,dx\,dy$. Substituting into (19),

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=\iint_D(\nabla\times\mathbf F)\cdot d\mathbf S}\tag{23}
$$

Thus circulation around a plane closed curve equals the flux of the curl through the enclosed region. This is the plane form of Stokes' theorem.

## Flux form of Green's theorem

For an anticlockwise boundary in the plane, the outward normal satisfies $\hat{\mathbf n}ds=dy\hat{\mathbf i}-dx\hat{\mathbf j}$. Thus $\mathbf F\cdot\hat{\mathbf n}\,ds=P\,dy-Q\,dx$. Applying (19),

$$
\oint_C(P\,dy-Q\,dx)=\iint_D\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}\right)dx\,dy
$$

The bracket is the two-dimensional divergence. Hence

$$
\boxed{\oint_C\mathbf F\cdot\hat{\mathbf n}\,ds=\iint_D\nabla\cdot\mathbf F\,dA}\tag{24}
$$

This is the flux form, or two-dimensional divergence theorem.

## Applications of Green's theorem

**Worked example 1.** Evaluate $\oint_C(-y\,dx+x\,dy)$ around the positive boundary of the square $0\le x\le2,0\le y\le2$. Here $P=-y$, $Q=x$; hence $\partial Q/\partial x=1$, $\partial P/\partial y=-1$.

$$
\oint_C(-y\,dx+x\,dy)=\iint_D 2\,dx\,dy=2(2\times2)=\boxed8
$$

### Calculation of the area of a plane region

Choose $P=-y/2$ and $Q=x/2$, so $\partial Q/\partial x-\partial P/\partial y=1$. Green's theorem gives

$$
\oint_C\left(-\frac y2dx+\frac x2dy\right)=\iint_D dx\,dy=A
$$

Therefore,

$$
\boxed{A=\frac12\oint_C(x\,dy-y\,dx)}\tag{25}
$$

for a positively oriented boundary.

**Worked example 2.** For a circle $x=R\cos\theta$, $y=R\sin\theta$, $0\le\theta\le2\pi$, substitute $dx=-R\sin\theta d\theta$, $dy=R\cos\theta d\theta$ into (25):

$$
A=\frac12\int_0^{2\pi}R^2(\cos^2\theta+\sin^2\theta)d\theta=\frac{R^2}2(2\pi)=\boxed{\pi R^2}
$$

## Conservative fields and potentials

A vector field is conservative if its line integral between two points is independent of the path connecting those points within its domain. Examples are electrostatic fields and gravitational force fields.

### Closed line integral of a conservative field

Consider two paths $C_1,C_2$ from $A$ to $B$. In a conservative field their line integrals are equal. Form a closed path $C$ by travelling along $C_1$ and returning along $C_2$. By the reversal property,

$$
\oint_C\mathbf F\cdot d\mathbf r=\int_{C_1}\mathbf F\cdot d\mathbf r-\int_{C_2}\mathbf F\cdot d\mathbf r
$$

Thus

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=0}\tag{26}
$$

Conversely, if every closed line integral is zero in a connected region, the line integral between two points is path independent.

## Scalar potential

A conservative field can be written in terms of a single-valued scalar function:

$$
\boxed{\mathbf F=\nabla\phi}\tag{27}
$$

Here $\phi$ is called a scalar potential under this sign convention. Since $d\phi=\nabla\phi\cdot d\mathbf r=\mathbf F\cdot d\mathbf r$, integration gives

$$
\boxed{\int_A^B\mathbf F\cdot d\mathbf r=\phi(B)-\phi(A)}\tag{28}
$$

The integral depends only on the endpoints. Thus the gradient of a single-valued scalar field is conservative.

### Physical sign convention for potentials

A conservative force is usually expressed as the negative gradient of its potential energy:

$$
\boxed{\mathbf F=-\nabla U}\tag{29}
$$

The work done from $A$ to $B$ is $W=-\int_A^B\nabla U\cdot d\mathbf r=-\int_{U_A}^{U_B}dU$. Hence

$$
\boxed{W=U_A-U_B=-\Delta U}\tag{30}
$$

The work done is the decrease in potential energy. Similarly,

$$
\boxed{\mathbf E=-\nabla V}\tag{31}
$$

relates the electrostatic field and electric potential. The difference between the mathematical and physical conventions is the choice of sign for the potential.

## Condition for a vector field to be conservative

Since $\mathbf F=\nabla\phi$, taking the curl and using the identity $\nabla\times(\nabla\phi)=\mathbf0$ gives

$$
\boxed{\nabla\times\mathbf F=\mathbf0}\tag{32}
$$

A sufficiently differentiable conservative field is irrotational. Conversely, if the field is continuously differentiable and curl-free throughout a simply connected region, it is conservative. In such a region the following conditions are equivalent: path independence, zero line integral around every closed curve, existence of a single-valued scalar potential, and zero curl. Simple connectivity is particularly important for the implication from zero curl to the other conditions.

## Determination of the scalar potential of a vector field

If $\mathbf F=\nabla\phi$, comparing Cartesian components gives

$$
\boxed{\frac{\partial\phi}{\partial x}=F_x,\quad\frac{\partial\phi}{\partial y}=F_y,\quad\frac{\partial\phi}{\partial z}=F_z}\tag{33}
$$

Integrate successively with respect to the variables. When integrating a partial derivative, the integration constant may be a function of the remaining variables.

**Worked example.** Show that $\mathbf F=2xy\hat{\mathbf i}+(x^2+2yz)\hat{\mathbf j}+y^2\hat{\mathbf k}$ is conservative and determine its potential.

First calculate the curl:

$$
\nabla\times\mathbf F=(2y-2y)\hat{\mathbf i}+(0-0)\hat{\mathbf j}+(2x-2x)\hat{\mathbf k}=\mathbf0
$$

The field is continuously differentiable throughout the simply connected region $\mathbb R^3$, so it is conservative. Let $\mathbf F=\nabla\phi$. From $\partial\phi/\partial x=2xy$,

$$
\phi=x^2y+g(y,z)
$$

Differentiating with respect to $y$ and equating to $F_y$ gives

$$
x^2+\frac{\partial g}{\partial y}=x^2+2yz\quad\Rightarrow\quad\frac{\partial g}{\partial y}=2yz
$$

Integrating, $g=y^2z+h(z)$. Therefore $\phi=x^2y+y^2z+h(z)$. Differentiating with respect to $z$ and equating to $F_z$,

$$
y^2+\frac{dh}{dz}=y^2\quad\Rightarrow\quad\frac{dh}{dz}=0
$$

Thus $h=C$, a constant, and

$$
\boxed{\phi=x^2y+y^2z+C}
$$

To evaluate the line integral from $(0,0,0)$ to $(1,2,1)$ use the potential difference: $\phi(B)=2+4+C=6+C$, $\phi(A)=C$. Hence the line integral is $\boxed6$, independent of the path.

## Surface integrals

A surface integral is an integral over a two-dimensional surface in three-dimensional space. It is useful for calculating electric and magnetic flux, fluid flow through surfaces and mass of nonuniform sheets.

## Surface element and vector area

Divide an oriented surface $S$ into small elements of area $dS$. If $\hat{\mathbf n}$ is the unit normal to an element, its vector area is

$$
\boxed{d\mathbf S=\hat{\mathbf n}\,dS}\tag{34}
$$

Its magnitude is the area of the element and its direction is normal to the surface. The orientation must be specified; the normal to a closed surface is conventionally outward. For a plane surface the normal is constant, so

$$
\boxed{\mathbf S=S\hat{\mathbf n}}\tag{35}
$$

For a curved surface, the normals generally vary and the total vector area is

$$
\boxed{\mathbf S=\iint_S\hat{\mathbf n}\,dS}\tag{36}
$$

Its magnitude need not equal the ordinary area.

## Surface element of a parametrically represented surface

Let $\mathbf r=\mathbf r(u,v)$ describe a regular surface. The small tangent displacements are $d\mathbf r_u=(\partial\mathbf r/\partial u)du$ and $d\mathbf r_v=(\partial\mathbf r/\partial v)dv$. They form the adjacent sides of an infinitesimal parallelogram. Its vector area is their cross product:

$$
\boxed{d\mathbf S=\left(\frac{\partial\mathbf r}{\partial u}\times\frac{\partial\mathbf r}{\partial v}\right)du\,dv}\tag{37}
$$

The scalar area is

$$
\boxed{dS=\left|\frac{\partial\mathbf r}{\partial u}\times\frac{\partial\mathbf r}{\partial v}\right|du\,dv}\tag{38}
$$

The order of the cross product determines the orientation; reverse the sign for the opposite normal.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 245" width="420" style="max-width:100%;height:auto" role="img" aria-label="A small surface element with tangent sides and an oriented unit normal. The flux is the normal component of F times the area." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><path d="M 48 168 Q 65 82 174 111 Q 283 138 350 66 L 380 152 Q 277 224 181 194 Q 91 175 70 223 Z" fill="currentColor" fill-opacity="0.045"/><polygon points="184,160 251,160 287,124 220,124" fill="currentColor" fill-opacity="0.10" stroke-width="1.7"/><line x1="184.00" y1="160.00" x2="251.00" y2="160.00" stroke-width="2"/><polygon points="251.00,160.00 243.00,163.30 243.00,156.70" fill="currentColor" stroke="none"/><line x1="184.00" y1="160.00" x2="220.00" y2="124.00" stroke-width="2"/><polygon points="220.00,124.00 216.68,131.99 212.01,127.32" fill="currentColor" stroke="none"/><line x1="184.00" y1="160.00" x2="184.00" y2="63.00" stroke-width="2"/><polygon points="184.00,63.00 187.30,71.00 180.70,71.00" fill="currentColor" stroke="none"/><line x1="184.00" y1="160.00" x2="121.00" y2="83.00" stroke-width="2"/><polygon points="121.00,83.00 128.62,87.10 123.51,91.28" fill="currentColor" stroke="none"/><text x="232" y="180" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">rᵤ du</text><text x="226" y="112" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">rᵥ dv</text><text x="190" y="54" text-anchor="start" font-size="14" fill="currentColor" stroke="none">n̂</text><text x="112" y="75" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">F</text><text x="272" y="143" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dS</text><text x="72" y="192" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">S</text><circle cx="184" cy="160" r="3" fill="currentColor" stroke="none"/></svg>
<figcaption>Fig. 4. A small surface element with tangent sides and an oriented unit normal. The flux is the normal component of F times the area.</figcaption>
</figure>

## Surface integrals of scalar fields

The scalar surface integral represents the sum of contributions $f\,dS$ over the surface:

$$
\boxed{\iint_S f\,dS}\tag{39}
$$

For a parametric surface with parameter region $D$,

$$
\boxed{\iint_S f\,dS=\iint_D f(\mathbf r(u,v))\left|\frac{\partial\mathbf r}{\partial u}\times\frac{\partial\mathbf r}{\partial v}\right|du\,dv}\tag{40}
$$

Taking $f=1$ gives the area:

$$
\boxed{A=\iint_S dS}\tag{41}
$$

For a thin sheet of surface mass density $\sigma$ (SI unit $\text{kg m}^{-2}$), $dm=\sigma dS$. Therefore

$$
\boxed{M=\iint_S\sigma\,dS}\tag{42}
$$

**Worked example.** A rectangular sheet occupies $0\le x\le2$, $0\le y\le1$ in the $xy$-plane, with $\sigma=x+y$ in SI units. Since $dS=dx\,dy$,

$$
\begin{aligned}M&=\int_0^2\int_0^1(x+y)dy\,dx\\&=\int_0^2\left[xy+\frac{y^2}2\right]_0^1dx\\&=\int_0^2\left(x+\frac12\right)dx\\&=\left[\frac{x^2}2+\frac x2\right]_0^2=\boxed{3\ \text{kg}}\end{aligned}
$$

## Surface integral of a vector field

For a field $\mathbf F$, the flux through a small oriented area is $d\Phi=\mathbf F\cdot d\mathbf S=F\,dS\cos\alpha$, where $\alpha$ is the angle between field and normal. Only the normal component contributes. Integrating gives

$$
\boxed{\Phi=\iint_S\mathbf F\cdot d\mathbf S}\tag{43}
$$

or

$$
\boxed{\Phi=\iint_S\mathbf F\cdot\hat{\mathbf n}\,dS}\tag{44}
$$

This flux integral is a scalar. A field component along the chosen normal gives positive flux, a component opposite gives negative flux, and a tangential field gives zero flux. Reversing orientation reverses the sign. For a closed surface with outward normals the integral is denoted

$$
\boxed{\oiint_S\mathbf F\cdot d\mathbf S}\tag{45}
$$

Positive total flux means net outward contribution; negative flux means net inward contribution.

## Evaluation of surface integrals

Substituting the parametric vector area element into the flux integral yields

$$
\boxed{\iint_S\mathbf F\cdot d\mathbf S=\iint_D\mathbf F(\mathbf r(u,v))\cdot\left(\frac{\partial\mathbf r}{\partial u}\times\frac{\partial\mathbf r}{\partial v}\right)du\,dv}\tag{46}
$$

Choose the orientation according to the required normal.

### Surface elements in Cartesian coordinates

For planes parallel to the $xy$, $yz$ and $zx$ planes, the vector area elements are $\pm\hat{\mathbf k}\,dx\,dy$, $\pm\hat{\mathbf i}\,dy\,dz$, and $\pm\hat{\mathbf j}\,dz\,dx$ respectively. For an arbitrary surface $d\mathbf S=\hat{\mathbf n}dS$, so $\mathbf F\cdot d\mathbf S=(F_xn_x+F_yn_y+F_zn_z)dS$.

### Surface represented by $z=f(x,y)$

The position vector is $\mathbf r=x\hat{\mathbf i}+y\hat{\mathbf j}+f(x,y)\hat{\mathbf k}$. Its tangent vectors are

$$
\frac{\partial\mathbf r}{\partial x}=\hat{\mathbf i}+\frac{\partial f}{\partial x}\hat{\mathbf k},\qquad\frac{\partial\mathbf r}{\partial y}=\hat{\mathbf j}+\frac{\partial f}{\partial y}\hat{\mathbf k}
$$

Taking their cross product,

$$
\frac{\partial\mathbf r}{\partial x}\times\frac{\partial\mathbf r}{\partial y}=-\frac{\partial f}{\partial x}\hat{\mathbf i}-\frac{\partial f}{\partial y}\hat{\mathbf j}+\hat{\mathbf k}
$$

The upward-oriented vector area element is

$$
\boxed{d\mathbf S=\left(-\frac{\partial f}{\partial x}\hat{\mathbf i}-\frac{\partial f}{\partial y}\hat{\mathbf j}+\hat{\mathbf k}\right)dx\,dy}\tag{47}
$$

Its magnitude is

$$
\boxed{dS=\sqrt{1+\left(\frac{\partial f}{\partial x}\right)^2+\left(\frac{\partial f}{\partial y}\right)^2}\,dx\,dy}\tag{48}
$$

### Worked example 1: Flux through a plane surface

For $\mathbf F=x\hat{\mathbf i}+y\hat{\mathbf j}+2z\hat{\mathbf k}$ through the upward-oriented rectangle $z=3$, $0\le x\le2$, $0\le y\le1$, use $d\mathbf S=\hat{\mathbf k}\,dx\,dy$. On the surface, $F_z=6$. Hence

$$
\Phi=\int_0^2\int_0^1 6\,dy\,dx=\boxed{12}
$$

### Worked example 2: Area and flux of an inclined surface

Consider $z=x+y$ above $0\le x\le1,0\le y\le1$. Calculate area and upward flux of $\mathbf F=\hat{\mathbf k}$. Here $f_x=f_y=1$. Therefore $dS=\sqrt{1+1+1}\,dx\,dy=\sqrt3\,dx\,dy$.

$$
A=\int_0^1\int_0^1\sqrt3\,dy\,dx=\boxed{\sqrt3\ \text{square units}}
$$

The vector area is $(-\hat{\mathbf i}-\hat{\mathbf j}+\hat{\mathbf k})dx\,dy$. Thus $\mathbf F\cdot d\mathbf S=dx\,dy$ and

$$
\Phi=\int_0^1\int_0^1dx\,dy=\boxed1
$$

The vertical flux depends on the projected area, not the ordinary area of the inclined surface.

## Surface elements in cylindrical and spherical coordinates

In orthogonal coordinates $q_1,q_2,q_3$, the physical lengths are $h_i dq_i$. On the coordinate surface $q_1=\text{constant}$, the tangent lengths are $h_2dq_2$ and $h_3dq_3$. Their product gives the area, so

$$
\boxed{d\mathbf S_1=\pm\hat{\mathbf e}_1h_2h_3\,dq_2\,dq_3}\tag{49}
$$

The sign is determined by orientation. Similar expressions apply to the other coordinate surfaces.

For cylindrical coordinates, $h_\rho=1$, $h_\phi=\rho$, $h_z=1$.

| Coordinate surface | Area element | Positive coordinate normal |
|---|---|---|
| $\rho=\text{constant}$ | $\rho\,d\phi\,dz$ | $\hat{\boldsymbol\rho}$ |
| $\phi=\text{constant}$ | $d\rho\,dz$ | $\hat{\boldsymbol\phi}$ |
| $z=\text{constant}$ | $\rho\,d\rho\,d\phi$ | $\hat{\mathbf z}$ |

For the curved surface of a cylinder of radius $R$,

$$
\boxed{d\mathbf S=\hat{\boldsymbol\rho}R\,d\phi\,dz}\tag{50}
$$

with outward orientation.

In spherical coordinates, $h_r=1$, $h_\theta=r$, $h_\phi=r\sin\theta$.

| Coordinate surface | Area element | Positive coordinate normal |
|---|---|---|
| $r=\text{constant}$ | $r^2\sin\theta\,d\theta\,d\phi$ | $\hat{\mathbf r}$ |
| $\theta=\text{constant}$ | $r\sin\theta\,dr\,d\phi$ | $\hat{\boldsymbol\theta}$ |
| $\phi=\text{constant}$ | $r\,dr\,d\theta$ | $\hat{\boldsymbol\phi}$ |

For a sphere of radius $R$,

$$
\boxed{d\mathbf S=\hat{\mathbf r}R^2\sin\theta\,d\theta\,d\phi}\tag{51}
$$

with outward orientation and $0\le\theta\le\pi$, $0\le\phi\le2\pi$.

**Worked example.** Calculate the area of a sphere of radius $R$:

$$
\begin{aligned}A&=\int_0^{2\pi}\int_0^\pi R^2\sin\theta\,d\theta\,d\phi\\&=R^2(2\pi)[-\cos\theta]_0^\pi\\&=R^2(2\pi)(2)=\boxed{4\pi R^2}\end{aligned}
$$

## Physical applications of surface integrals

Electric flux is

$$
\boxed{\Phi_E=\iint_S\mathbf E\cdot d\mathbf S}\tag{52}
$$

with SI unit $\text{N m}^2\text{C}^{-1}$. For a uniform field through a plane surface, $\Phi_E=ES\cos\alpha$, where $\alpha$ is the angle with the surface normal.

Magnetic flux is

$$
\boxed{\Phi_B=\iint_S\mathbf B\cdot d\mathbf S}\tag{53}
$$

Its SI unit is weber (Wb). It is important in electromagnetic induction.

For a fluid velocity field $\mathbf v$, the volume flow rate through a surface is

$$
\boxed{Q=\iint_S\mathbf v\cdot d\mathbf S}\tag{54}
$$

with SI unit $\text{m}^3\text{s}^{-1}$. If the fluid has mass density $\rho_m$, its mass flow rate is

$$
\boxed{\dot M=\iint_S\rho_m\mathbf v\cdot d\mathbf S}\tag{55}
$$

with SI unit $\text{kg s}^{-1}$.

**Worked example: Electric flux through a sphere.** Given $\mathbf E=(K/r^2)\hat{\mathbf r}$, calculate the outward flux through a sphere of radius $R$ centred at the origin. On its surface $r=R$, so

$$
\mathbf E\cdot d\mathbf S=\frac K{R^2}R^2\sin\theta\,d\theta\,d\phi=K\sin\theta\,d\theta\,d\phi
$$

$$
\Phi_E=K\int_0^{2\pi}\int_0^\pi\sin\theta\,d\theta\,d\phi=\boxed{4\pi K}
$$

The flux is independent of radius because the $1/R^2$ decrease of field magnitude is compensated by the $R^2$ increase in surface area.

## 4.3 Volume integrals and integral theorems

## Volume integrals

A volume integral is an integral throughout a three-dimensional region. Divide the volume $V$ into small volume elements $\Delta V_i$. Let $f_i$ denote the value of a scalar field at a point in element $i$. In the limit of infinitesimal elements,

$$
\boxed{\iiint_V f\,dV=\lim\sum_{i=1}^N f_i\Delta V_i}\tag{56}
$$

The limit is taken as the sizes of all the elements tend to zero.

### Volume integrals in different coordinate systems

In Cartesian coordinates,

$$
\boxed{\iiint_V f\,dV=\iiint_V f(x,y,z)dx\,dy\,dz}\tag{57}
$$

In cylindrical coordinates,

$$
\boxed{\iiint_V f\,dV=\iiint_V f(\rho,\phi,z)\rho\,d\rho\,d\phi\,dz}\tag{58}
$$

In spherical polar coordinates,

$$
\boxed{\iiint_V f\,dV=\iiint_V f(r,\theta,\phi)r^2\sin\theta\,dr\,d\theta\,d\phi}\tag{59}
$$

The limits depend on the region. For a sphere of radius $R$, use $0\le r\le R$, $0\le\theta\le\pi$ and $0\le\phi\le2\pi$.

The volume integral of a vector field is obtained by integrating its Cartesian components:

$$
\boxed{\iiint_V\mathbf F\,dV=\hat{\mathbf i}\iiint_V F_x\,dV+\hat{\mathbf j}\iiint_V F_y\,dV+\hat{\mathbf k}\iiint_V F_z\,dV}\tag{60}
$$

The result is a vector.

## Physical applications of volume integrals

Taking $f=1$ gives the volume:

$$
\boxed{V=\iiint_V dV}\tag{61}
$$

For a nonuniform solid of mass density $\rho_m$ (SI unit $\text{kg m}^{-3}$), $dm=\rho_m dV$. Its total mass is

$$
\boxed{M=\iiint_V\rho_m\,dV}\tag{62}
$$

For charge density $\rho_e$ (SI unit $\text{C m}^{-3}$), $dq=\rho_e dV$. The total electric charge is

$$
\boxed{Q=\iiint_V\rho_e\,dV}\tag{63}
$$

### Worked examples

**Example 1: Volume of a sphere.** Using spherical coordinates,

$$
\begin{aligned}V&=\int_0^{2\pi}\int_0^\pi\int_0^R r^2\sin\theta\,dr\,d\theta\,d\phi\\&=\left[\frac{r^3}3\right]_0^R[-\cos\theta]_0^\pi[\phi]_0^{2\pi}\\&=\frac{R^3}3(2)(2\pi)=\boxed{\frac43\pi R^3}\end{aligned}
$$

**Example 2: Mass of a nonuniform spherical solid.** A sphere of radius $R$ has mass density $\rho_m(r)=kr$. Then

$$
\begin{aligned}M&=\int_0^{2\pi}\int_0^\pi\int_0^R(kr)r^2\sin\theta\,dr\,d\theta\,d\phi\\&=k\left[\frac{r^4}4\right]_0^R[-\cos\theta]_0^\pi[\phi]_0^{2\pi}\\&=k\frac{R^4}4(2)(2\pi)=\boxed{\pi kR^4}\end{aligned}
$$

The SI unit of $k$ is $\text{kg m}^{-4}$, giving the correct unit of mass.

## Gauss's divergence theorem

Let $V$ be a volume enclosed by a piecewise smooth closed surface $S$, and let $\mathbf F$ have continuous first-order partial derivatives throughout the volume and on its boundary. The divergence theorem states

$$
\boxed{\oiint_S\mathbf F\cdot d\mathbf S=\iiint_V(\nabla\cdot\mathbf F)dV}\tag{64}
$$

where $d\mathbf S$ is outward-oriented. The total outward flux through a closed surface is equal to the volume integral of the divergence throughout the enclosed region.

## Proof of the divergence theorem

Consider an infinitesimal rectangular volume element of sides $dx,dy,dz$ and volume $dV=dx\,dy\,dz$. The field is $\mathbf F=F_x\hat{\mathbf i}+F_y\hat{\mathbf j}+F_z\hat{\mathbf k}$. Calculate the fluxes through its six faces.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 250" width="420" style="max-width:100%;height:auto" role="img" aria-label="A small rectangular volume. The outward normals of opposite faces have opposite directions; the flux difference gives the corresponding divergence term." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><polygon points="100,188 244,188 244,75 100,75" fill="currentColor" fill-opacity="0.035"/><polygon points="244,188 310,145 310,32 244,75" fill="currentColor" fill-opacity="0.08"/><polygon points="100,75 244,75 310,32 166,32" fill="currentColor" fill-opacity="0.045"/><line x1="100.00" y1="188.00" x2="166.00" y2="145.00" stroke-dasharray="4 4"/><line x1="166.00" y1="145.00" x2="310.00" y2="145.00" stroke-dasharray="4 4"/><line x1="166.00" y1="145.00" x2="166.00" y2="32.00" stroke-dasharray="4 4"/><line x1="133.00" y1="111.00" x2="64.00" y2="111.00" stroke-width="2"/><polygon points="64.00,111.00 72.00,107.70 72.00,114.30" fill="currentColor" stroke="none"/><line x1="277.00" y1="109.00" x2="371.00" y2="109.00" stroke-width="2"/><polygon points="371.00,109.00 363.00,112.30 363.00,105.70" fill="currentColor" stroke="none"/><text x="49" y="96" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">−î</text><text x="373" y="94" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">+î</text><text x="170" y="205" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dx</text><text x="289" y="180" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dy</text><text x="88" y="139" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dz</text><text x="174" y="132" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">dV</text><text x="170" y="233" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">Flux through the two x-normal faces</text></svg>
<figcaption>Fig. 5. A small rectangular volume. The outward normals of opposite faces have opposite directions; the flux difference gives the corresponding divergence term.</figcaption>
</figure>

The faces at $x$ and $x+dx$ have area $dy\,dz$ and outward normals $-\hat{\mathbf i}$ and $+\hat{\mathbf i}$ respectively. To leading order, their fluxes are

$$
d\Phi_{x,1}=-F_x(x,y,z)dy\,dz
$$

$$
d\Phi_{x,2}=F_x(x+dx,y,z)dy\,dz
$$

Adding,

$$
d\Phi_x=[F_x(x+dx,y,z)-F_x(x,y,z)]dy\,dz
$$

For infinitesimal $dx$, the bracket is $(\partial F_x/\partial x)dx$ to first order. Thus

$$
\boxed{d\Phi_x=\frac{\partial F_x}{\partial x}dV}\tag{65}
$$

Similarly, the net fluxes through the pairs of faces perpendicular to $y,z$ are $(\partial F_y/\partial y)dV$ and $(\partial F_z/\partial z)dV$. Adding the three contributions gives

$$
\begin{aligned}d\Phi&=d\Phi_x+d\Phi_y+d\Phi_z\\&=\left(\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}\right)dV\end{aligned}
$$

$$
\boxed{d\Phi=(\nabla\cdot\mathbf F)dV}\tag{66}
$$

Divide the entire volume into small volume elements. On common internal faces the outward normals of adjacent elements point in opposite directions, so the fluxes cancel. Only the external boundary contributes to the net flux. Taking the limit establishes (64).

## Physical significance of the divergence theorem

Divergence measures net outward flux per unit volume locally. The divergence theorem connects this local behaviour to the total outward flux through the boundary. If $\nabla\cdot\mathbf F=0$ throughout a volume where the field is regular, then

$$
\boxed{\oiint_S\mathbf F\cdot d\mathbf S=0}\tag{67}
$$

Thus the net outward flux of a solenoidal field through a closed surface is zero under these conditions.

### Worked example: Verification of the divergence theorem

Verify the theorem for $\mathbf F=x\hat{\mathbf i}+y\hat{\mathbf j}+z\hat{\mathbf k}$ over the unit cube $0\le x,y,z\le1$.

The divergence is $1+1+1=3$. Therefore the volume integral is

$$
\iiint_V(\nabla\cdot\mathbf F)dV=\int_0^1\int_0^1\int_0^1 3\,dx\,dy\,dz=\boxed3
$$

For the face $x=0$, the outward normal is $-\hat{\mathbf i}$ and the normal component is $-x=0$. For the face $x=1$, it is $+\hat{\mathbf i}$ and the normal component is $x=1$. Each face has unit area. Similarly, the fluxes through $y=0,z=0$ are zero, and through $y=1,z=1$ are each 1.

$$
\oiint_S\mathbf F\cdot d\mathbf S=0+1+0+1+0+1=\boxed3
$$

Both integrals are equal. Hence the theorem is verified.

## Physical applications of the divergence theorem

### Gauss's law in electrostatics

Gauss's law states that the total outward electric flux is the enclosed charge divided by the permittivity of free space:

$$
\boxed{\oiint_S\mathbf E\cdot d\mathbf S=\frac{Q_{\text{enc}}}{\varepsilon_0}}\tag{68}
$$

The charge is $Q_{\text{enc}}=\iiint_V\rho_e dV$. Substitute this and use the divergence theorem on the left:

$$
\iiint_V\nabla\cdot\mathbf E\,dV=\iiint_V\frac{\rho_e}{\varepsilon_0}dV
$$

$$
\iiint_V\left(\nabla\cdot\mathbf E-\frac{\rho_e}{\varepsilon_0}\right)dV=0
$$

Since this holds for an arbitrary volume within a regular region, the integrand must vanish. Thus

$$
\boxed{\nabla\cdot\mathbf E=\frac{\rho_e}{\varepsilon_0}}\tag{69}
$$

is the differential form of Gauss's law.

### Gauss's law for magnetism

The net magnetic flux through any closed surface is zero. Applying the divergence theorem to $\oiint_S\mathbf B\cdot d\mathbf S=0$ gives $\iiint_V\nabla\cdot\mathbf B\,dV=0$. Since the volume is arbitrary,

$$
\boxed{\nabla\cdot\mathbf B=0}\tag{70}
$$

This expresses the solenoidal nature of the magnetic field.

### Continuity equation for fluid flow

Consider a fixed volume containing fluid with density $\rho_m$ and velocity $\mathbf v$. The total mass is $\iiint_V\rho_m dV$. By conservation of mass, its rate of decrease equals the outward mass flow rate:

$$
\frac{d}{dt}\iiint_V\rho_m dV=-\oiint_S\rho_m\mathbf v\cdot d\mathbf S
$$

Since the volume is fixed, take the time derivative inside the integral. Use the divergence theorem on the right:

$$
\iiint_V\frac{\partial\rho_m}{\partial t}dV=-\iiint_V\nabla\cdot(\rho_m\mathbf v)dV
$$

$$
\iiint_V\left[\frac{\partial\rho_m}{\partial t}+\nabla\cdot(\rho_m\mathbf v)\right]dV=0
$$

The volume is arbitrary, so

$$
\boxed{\frac{\partial\rho_m}{\partial t}+\nabla\cdot(\rho_m\mathbf v)=0}\tag{71}
$$

This is the continuity equation expressing conservation of mass. For constant nonzero density, $\partial\rho_m/\partial t=0$ and $\nabla\cdot(\rho_m\mathbf v)=\rho_m\nabla\cdot\mathbf v$, so $\nabla\cdot\mathbf v=0$.

## Green's identities

Green's identities relate volume integrals of scalar fields and derivatives to boundary surface integrals. They follow from the divergence theorem and are useful in potential theory and other boundary-value problems.

### Green's first identity

Let $u,v$ have the required continuous derivatives in $V$ and on its boundary $S$. Apply the product rule to $\mathbf F=u\nabla v$:

$$
\boxed{\nabla\cdot(u\nabla v)=u\nabla^2v+\nabla u\cdot\nabla v}\tag{72}
$$

Integrating and using the divergence theorem gives

$$
\oiint_S u\nabla v\cdot\hat{\mathbf n}\,dS=\iiint_V(u\nabla^2v+\nabla u\cdot\nabla v)dV
$$

The derivative along the outward normal is

$$
\boxed{\frac{\partial v}{\partial n}=\nabla v\cdot\hat{\mathbf n}}\tag{73}
$$

Substituting,

$$
\boxed{\iiint_V(u\nabla^2v+\nabla u\cdot\nabla v)dV=\oiint_S u\frac{\partial v}{\partial n}dS}\tag{74}
$$

This is **Green's first identity**. Rearrangement gives the three-dimensional integration by parts formula

$$
\iiint_V\nabla u\cdot\nabla v\,dV=\oiint_S u\frac{\partial v}{\partial n}dS-\iiint_V u\nabla^2v\,dV
$$

### Green's second identity

Start with Green's first identity:

$$
\iiint_V(u\nabla^2v+\nabla u\cdot\nabla v)dV=\oiint_S u\frac{\partial v}{\partial n}dS\tag{75}
$$

Interchange $u$ and $v$:

$$
\iiint_V(v\nabla^2u+\nabla v\cdot\nabla u)dV=\oiint_S v\frac{\partial u}{\partial n}dS\tag{76}
$$

Subtract (76) from (75). The scalar product terms cancel since $\nabla u\cdot\nabla v=\nabla v\cdot\nabla u$. Thus

$$
\boxed{\iiint_V(u\nabla^2v-v\nabla^2u)dV=\oiint_S\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)dS}\tag{77}
$$

This is **Green's second identity**. If both $u$ and $v$ are harmonic throughout the volume, both Laplacians vanish and

$$
\boxed{\oiint_S\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)dS=0}\tag{78}
$$

**Worked example.** Verify Green's first identity for $u=1$, $v=r^2$ over a sphere of radius $R$. Since $\nabla u=\mathbf0$ and $\nabla^2v=6$,

$$
\iiint_V(u\nabla^2v+\nabla u\cdot\nabla v)dV=6\frac43\pi R^3=\boxed{8\pi R^3}
$$

On the sphere the outward normal is radial, so $\partial v/\partial n=dv/dr=2R$ at $r=R$. Thus

$$
\oiint_S u\frac{\partial v}{\partial n}dS=2R(4\pi R^2)=\boxed{8\pi R^3}
$$

The identity is verified.

## Stokes' theorem

Stokes' theorem relates circulation around a closed curve to the flux of curl through a surface bounded by that curve. It generalises Green's theorem to surfaces in three-dimensional space.

Let $S$ be an oriented piecewise smooth surface bounded by a closed curve $C$. If $\mathbf F$ has continuous first-order derivatives in a region containing the surface,

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S}\tag{79}
$$

where $d\mathbf S=\hat{\mathbf n}dS$. The orientation of $C$ and $S$ must be related by the right-hand rule: the thumb points along the chosen normal and the curled fingers indicate the positive boundary direction. With an upward normal, a plane boundary is traversed anticlockwise when viewed from above.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 410 245" width="410" style="max-width:100%;height:auto" role="img" aria-label="Stokes’ theorem: the orientation of the boundary C is related to the surface normal by the right-hand rule. The boundary is anticlockwise when viewed from above." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><path d="M 76 143 C 76 104 131 82 205 82 C 279 82 334 104 334 143 C 334 181 279 205 205 205 C 131 205 76 181 76 143 Z" fill="currentColor" fill-opacity="0.055" stroke-width="1.8"/><path d="M 76 143 Q 205 -4 334 143" stroke-width="1.4"/><path d="M 205 82 Q 156 98 205 205" stroke-dasharray="4 4"/><path d="M 76 143 Q 205 97 334 143" stroke-dasharray="4 4"/><line x1="205.00" y1="72.00" x2="205.00" y2="22.00" stroke-width="2"/><polygon points="205.00,22.00 208.30,30.00 201.70,30.00" fill="currentColor" stroke="none"/><text x="218" y="23" text-anchor="start" font-size="14" fill="currentColor" stroke="none">n̂</text><line x1="185.00" y1="204.00" x2="223.00" y2="204.00" stroke-width="2.3"/><polygon points="223.00,204.00 215.00,207.30 215.00,200.70" fill="currentColor" stroke="none"/><text x="205" y="225" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">C (positive direction)</text><text x="259" y="99" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">S</text></svg>
<figcaption>Fig. 6. Stokes’ theorem: the orientation of the boundary C is related to the surface normal by the right-hand rule. The boundary is anticlockwise when viewed from above.</figcaption>
</figure>

Reversing the normal requires reversing traversal; both sides change sign.

## Proof of Stokes' theorem

Consider first a small plane surface in the $xy$-plane with upward normal. Along its boundary, $\mathbf F\cdot d\mathbf r=F_xdx+F_ydy$. Applying Green's theorem,

$$
\oint_C\mathbf F\cdot d\mathbf r=\iint_S\left(\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}\right)dx\,dy
$$

The bracket is the $z$-component of $\nabla\times\mathbf F$. Since $d\mathbf S=\hat{\mathbf k}dx\,dy$, the right side is $\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S$. This establishes the theorem for a plane surface.

For a general smooth curved surface divide it into sufficiently small surface elements, each locally approximately plane with its own normal. The circulation around each element is approximately $(\nabla\times\mathbf F)\cdot\hat{\mathbf n}dS$. Adding these circulations, the common internal boundaries cancel because each is traversed in opposite directions for adjacent elements. Only the external boundary circulation remains. In the limit of infinitesimal surface elements, the sum of curl contributions becomes its surface integral. This establishes (79).

## Physical significance of Stokes' theorem

Curl describes local circulation. Stokes' theorem connects the normal component of curl over a surface to the total circulation around its boundary. If the curl is zero on a spanning surface where the field is regular,

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=0}\tag{80}
$$

The surface and boundary must lie within the region where the field is sufficiently regular. This explains the vanishing circulation of conservative fields.

### Worked example: Verification of Stokes' theorem

Let $\mathbf F=-y\hat{\mathbf i}+x\hat{\mathbf j}$ on a circular disk of radius $R$ in the $xy$-plane with upward normal.

For the boundary, take $x=R\cos\theta$, $y=R\sin\theta$ for $0\le\theta\le2\pi$. Then $dx=-R\sin\theta d\theta$ and $dy=R\cos\theta d\theta$.

$$
\begin{aligned}\oint_C\mathbf F\cdot d\mathbf r&=\int_0^{2\pi}R^2(\sin^2\theta+\cos^2\theta)d\theta\\&=\boxed{2\pi R^2}\end{aligned}
$$

The curl is $\nabla\times\mathbf F=[1-(-1)]\hat{\mathbf k}=2\hat{\mathbf k}$. Since the surface has vector area element $\hat{\mathbf k}dS$,

$$
\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S=2\iint_S dS=\boxed{2\pi R^2}
$$

Both sides are equal. Stokes' theorem is verified.

## Physical applications of Stokes' theorem

### Ampère's circuital law

For steady currents in vacuum,

$$
\boxed{\oint_C\mathbf B\cdot d\mathbf r=\mu_0 I_{\text{enc}}}\tag{81}
$$

Here $\mu_0$ is the permeability of free space, $\mathbf B$ the magnetic flux density and $I_{\text{enc}}$ the current through a surface bounded by $C$. In terms of current density $\mathbf J$, $I_{\text{enc}}=\iint_S\mathbf J\cdot d\mathbf S$. Apply Stokes' theorem to the left and substitute the surface integral on the right:

$$
\iint_S(\nabla\times\mathbf B)\cdot d\mathbf S=\mu_0\iint_S\mathbf J\cdot d\mathbf S
$$

Since $\iint_S(\nabla\times\mathbf B-\mu_0\mathbf J)\cdot d\mathbf S=0$ for arbitrary suitably oriented surfaces,

$$
\boxed{\nabla\times\mathbf B=\mu_0\mathbf J}\tag{82}
$$

This is the differential form of Ampère's law for steady currents. For time-dependent fields, the displacement-current term must also be included.

### Faraday's law of electromagnetic induction

For a stationary closed conducting path, the induced electromotive force is the negative rate of change of magnetic flux:

$$
\boxed{\oint_C\mathbf E\cdot d\mathbf r=-\frac d{dt}\iint_S\mathbf B\cdot d\mathbf S}\tag{83}
$$

Use Stokes' theorem on the left. Since the surface is stationary, take the time derivative inside the surface integral on the right:

$$
\iint_S(\nabla\times\mathbf E)\cdot d\mathbf S=-\iint_S\frac{\partial\mathbf B}{\partial t}\cdot d\mathbf S
$$

$$
\iint_S\left(\nabla\times\mathbf E+\frac{\partial\mathbf B}{\partial t}\right)\cdot d\mathbf S=0
$$

The surface is arbitrary, so

$$
\boxed{\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}}\tag{84}
$$

This is Faraday's law in differential form. In electrostatics $\partial\mathbf B/\partial t=0$, hence $\nabla\times\mathbf E=\mathbf0$. An electric field associated with time-varying magnetic flux need not be conservative.

### Circulation and vorticity in fluid flow

For fluid velocity $\mathbf v$, Stokes' theorem gives

$$
\boxed{\Gamma=\oint_C\mathbf v\cdot d\mathbf r=\iint_S(\nabla\times\mathbf v)\cdot d\mathbf S}\tag{85}
$$

The quantity $\nabla\times\mathbf v$ is the vorticity. The circulation equals the flux of vorticity. For a rigid body rotating with constant angular velocity $\boldsymbol\omega$, $\nabla\times\mathbf v=2\boldsymbol\omega$. For a plane surface of area $A$ with normal along $\boldsymbol\omega$,

$$
\boxed{\Gamma=2\omega A}\tag{86}
$$

## Integral forms of gradient, divergence and curl

The integral theorems provide alternative coordinate-independent definitions of gradient, divergence and curl, explaining their geometrical and physical meaning.

### Integral form of the gradient

Let $f$ be a differentiable scalar field, and $\mathbf a$ an arbitrary constant vector. Let $S$ enclose a small volume $\Delta V$. The product rule gives

$$
\nabla\cdot(f\mathbf a)=f(\nabla\cdot\mathbf a)+\mathbf a\cdot\nabla f=\mathbf a\cdot\nabla f
$$

because $\nabla\cdot\mathbf a=0$. Integrate over the volume and use the divergence theorem:

$$
\iiint_{\Delta V}\mathbf a\cdot\nabla f\,dV=\oiint_S f\mathbf a\cdot d\mathbf S
$$

Since $\mathbf a$ is constant, take it outside both integrals:

$$
\mathbf a\cdot\iiint_{\Delta V}\nabla f\,dV=\mathbf a\cdot\oiint_S f\,d\mathbf S
$$

The equality holds for any $\mathbf a$. Hence

$$
\boxed{\iiint_{\Delta V}\nabla f\,dV=\oiint_S f\,d\mathbf S}\tag{87}
$$

Divide by $\Delta V$. The volume integral divided by volume is the average gradient. As the region shrinks regularly to point $P$, this approaches $\nabla f(P)$, so

$$
\boxed{\nabla f(P)=\lim_{\Delta V\to0}\frac1{\Delta V}\oiint_S f\,d\mathbf S}\tag{88}
$$

This is the integral form of the gradient.

### Integral form of the divergence

From the divergence theorem,

$$
\frac1{\Delta V}\oiint_S\mathbf F\cdot d\mathbf S=\frac1{\Delta V}\iiint_{\Delta V}\nabla\cdot\mathbf F\,dV
$$

The right-hand side is the average divergence. As the region shrinks regularly to $P$, it approaches the divergence at $P$. Hence

$$
\boxed{\nabla\cdot\mathbf F(P)=\lim_{\Delta V\to0}\frac1{\Delta V}\oiint_S\mathbf F\cdot d\mathbf S}\tag{89}
$$

Divergence is the net outward flux per unit volume in the infinitesimal limit.

### Integral form of the curl: circulation form

Let a small plane surface of area $\Delta S$ with normal $\hat{\mathbf n}$ be bounded by $C$, oriented according to the right-hand rule. Stokes' theorem gives

$$
\frac1{\Delta S}\oint_C\mathbf F\cdot d\mathbf r=\frac1{\Delta S}\iint_S(\nabla\times\mathbf F)\cdot\hat{\mathbf n}\,dS
$$

As the surface shrinks regularly to $P$, the average normal component approaches the value at $P$. Hence

$$
\boxed{(\nabla\times\mathbf F)_P\cdot\hat{\mathbf n}=\lim_{\Delta S\to0}\frac1{\Delta S}\oint_C\mathbf F\cdot d\mathbf r}\tag{90}
$$

This gives the normal component of curl as circulation per unit area. For nonzero curl, its direction is the normal for which the circulation per unit area is maximum.

### Closed surface form of curl

Let $\mathbf a$ be constant. Using the divergence-of-cross-product identity,

$$
\nabla\cdot(\mathbf F\times\mathbf a)=\mathbf a\cdot(\nabla\times\mathbf F)-\mathbf F\cdot(\nabla\times\mathbf a)=\mathbf a\cdot(\nabla\times\mathbf F)
$$

Integrate and apply the divergence theorem:

$$
\iiint_{\Delta V}\mathbf a\cdot(\nabla\times\mathbf F)dV=\oiint_S(\mathbf F\times\mathbf a)\cdot d\mathbf S
$$

The scalar triple product obeys cyclic invariance, so $(\mathbf F\times\mathbf a)\cdot d\mathbf S=\mathbf a\cdot(d\mathbf S\times\mathbf F)$. Since $\mathbf a$ is constant and arbitrary,

$$
\boxed{\iiint_{\Delta V}(\nabla\times\mathbf F)dV=\oiint_S d\mathbf S\times\mathbf F}\tag{91}
$$

Divide by $\Delta V$ and shrink the region regularly to $P$:

$$
\boxed{\nabla\times\mathbf F(P)=\lim_{\Delta V\to0}\frac1{\Delta V}\oiint_S d\mathbf S\times\mathbf F}\tag{92}
$$

The order of the cross product is important.

## Comparison of the integral theorems

| Theorem | Mathematical expression | Relation established |
|---|---|---|
| Green's theorem in a plane | $\oint_C(P\,dx+Q\,dy)=\iint_D(\partial Q/\partial x-\partial P/\partial y)dA$ | Plane boundary integral to area integral |
| Gauss's divergence theorem | $\oiint_S\mathbf F\cdot d\mathbf S=\iiint_V\nabla\cdot\mathbf F\,dV$ | Closed surface flux to volume integral of divergence |
| Stokes' theorem | $\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S$ | Boundary circulation to surface integral of curl |

The divergence theorem involves a closed surface enclosing a volume; Stokes' theorem involves an oriented surface bounded by a closed curve. Green's theorem in circulation form is a special case of Stokes' theorem for a plane surface.

## Questions

### Short Answer Questions (3 Marks)

1. Define the line integral of a vector field along a curve.
2. Write the Cartesian expression for the line integral of a vector field.
3. Write the parametric expression for a line integral along a curve.
4. Explain the effect of reversing the direction of a line integral.
5. What is meant by the circulation of a vector field?
6. Explain how the work done by a variable force can be expressed as a line integral.
7. Write the relation between electric potential difference and the line integral of the electric field.
8. Define the scalar line integral with respect to arc length.
9. Write the expression for the length of a parametrically represented curve.
10. Obtain the expression for the infinitesimal arc length of a curve $y=f(x)$.
11. Write the expression for the mass of a thin nonuniform wire.
12. Distinguish between a scalar line integral with respect to arc length and the line integral of a vector field.
13. Explain the meaning of a connected region.
14. Distinguish between simply connected and multiply connected regions.
15. Explain the significance of simple connectivity in determining whether a vector field is conservative.
16. State Green's theorem in a plane.
17. Explain the positive orientation of the boundary in Green's theorem.
18. Write the vector form of Green's theorem in a plane.
19. State the flux form of Green's theorem.
20. Write the expression for the area enclosed by a plane curve using Green's theorem.
21. Define a conservative vector field.
22. Explain the meaning of path independence of a line integral.
23. State the condition satisfied by the closed line integral of a conservative field.
24. Define the scalar potential of a vector field.
25. Write the relation between a conservative force and potential energy.
26. Write the condition connecting the curl of a vector field and its conservative nature.
27. Define the vector area of a surface element.
28. Write the expression for the vector area element of a parametrically represented surface.
29. Distinguish between scalar area and vector area.
30. Define the scalar surface integral.
31. Define the flux of a vector field through a surface.
32. Explain how the orientation of a surface affects the sign of flux.
33. Write the vector area element for the surface $z=f(x,y)$, with upward orientation.
34. Write the area element of the curved surface of a cylinder.
35. Write the outward vector area element of a spherical surface.
36. Define electric flux and magnetic flux, giving their SI units.
37. Write the surface integral expression for the volume flow rate of a fluid.
38. Define a volume integral of a scalar field.
39. Write the volume elements in Cartesian, cylindrical and spherical polar coordinates.
40. Write the volume integral expressions for the total mass and total electric charge of a region.
41. State Gauss's divergence theorem.
42. Explain the physical significance of the divergence theorem.
43. What is the net outward flux of a solenoidal field through a closed surface?
44. Write the integral and differential forms of Gauss's law in electrostatics.
45. Write the integral and differential forms of Gauss's law for magnetism.
46. State the continuity equation for fluid flow and explain its physical significance.
47. State Green's first identity.
48. State Green's second identity.
49. Define the normal derivative of a scalar field.
50. State Stokes' theorem.
51. Explain the right-hand rule for the orientation of the boundary in Stokes' theorem.
52. Write the integral and differential forms of Ampère's law for steady currents.
53. Write the integral and differential forms of Faraday's law for a stationary circuit.
54. Write the relation between fluid circulation and vorticity using Stokes' theorem.
55. State the integral form of the gradient.
56. State the integral form of the divergence.
57. State the circulation form of the curl.
58. Write the closed surface integral form of curl.
59. Distinguish between the divergence theorem and Stokes' theorem.
60. Explain how Green's theorem in a plane is related to Stokes' theorem.
61. Evaluate $\int_C x\,dx$ along the $x$-axis from $x=0$ to $x=3$.
62. Find the work done by a constant force $3\hat{\mathbf i}+4\hat{\mathbf j}$ N for a displacement $2\hat{\mathbf i}+\hat{\mathbf j}$ m.
63. Determine the length element $ds$ along the line $y=2x$.
64. Determine whether $\mathbf F=x\hat{\mathbf i}+y\hat{\mathbf j}$ is conservative.
65. Find a scalar potential for $\mathbf F=2x\hat{\mathbf i}+2y\hat{\mathbf j}$.
66. Calculate the flux of a uniform field $5\hat{\mathbf k}$ through a plane surface of area 2 square units having normal $\hat{\mathbf k}$.
67. Find the upward vector area element of the surface $z=2x+y$.
68. Calculate the outward flux of $\mathbf F=x\hat{\mathbf i}+y\hat{\mathbf j}+z\hat{\mathbf k}$ through a closed surface enclosing a volume of 4 cubic units.
69. Evaluate the circulation of a constant vector field around any closed curve.
70. Calculate the curl of $\mathbf F=-2y\hat{\mathbf i}+2x\hat{\mathbf j}$ and determine its circulation around a positively oriented unit circle in the $xy$-plane.

### Short Essay Questions (5 Marks)

1. Define the line integral of a vector field. Obtain its Cartesian and parametric expressions.
2. Explain the properties of line integrals with reference to linearity, reversal of direction and addition of paths.
3. Explain, with a suitable example, why the line integral of a general vector field depends on the path.
4. Explain the physical significance of a vector line integral using work and electric potential difference.
5. Define the scalar line integral and obtain its parametric expression.
6. Explain the application of scalar line integrals to the mass of a nonuniform wire.
7. Explain simply connected and multiply connected regions with suitable diagrams. Discuss their importance in vector calculus.
8. State and prove Green's theorem in a plane for a simple region.
9. Obtain the vector form of Green's theorem and explain its physical significance.
10. Obtain the flux form of Green's theorem.
11. Using Green's theorem, obtain an expression for the area enclosed by a plane curve.
12. Explain conservative vector fields and show that the line integral of a conservative field around a closed curve is zero.
13. Explain scalar potential and establish the relation between the line integral of a conservative field and the difference in potential.
14. Explain the relation between conservative and irrotational vector fields. State the necessary condition on the region.
15. Define vector area and obtain the expression for the vector area element of a parametrically represented surface.
16. Distinguish between scalar and vector surface integrals. Explain the physical significance of flux.
17. Obtain the expression for the upward vector area element of a surface represented by $z=f(x,y)$.
18. Write the expressions for surface elements on coordinate surfaces in cylindrical coordinates.
19. Write the expressions for surface elements on coordinate surfaces in spherical polar coordinates.
20. Explain the applications of surface integrals to electric flux and magnetic flux.
21. Explain how a surface integral is used to determine the rate of fluid flow through a surface.
22. Define a volume integral. Write the volume elements in Cartesian, cylindrical and spherical polar coordinates.
23. Obtain the volume of a sphere using spherical polar coordinates.
24. State and prove Gauss's divergence theorem using an infinitesimal rectangular volume element.
25. Explain the physical significance of the divergence theorem and its application to solenoidal fields.
26. Using the divergence theorem, obtain the differential form of Gauss's law in electrostatics.
27. Obtain the differential form of Gauss's law for magnetism from its integral form.
28. Obtain the continuity equation for fluid flow using the divergence theorem.
29. Derive Green's first identity using the divergence theorem.
30. Obtain Green's second identity from Green's first identity.
31. State and establish Stokes' theorem using Green's theorem and infinitesimal surface elements.
32. Explain the geometrical and physical significance of Stokes' theorem.
33. Using Stokes' theorem, obtain the differential form of Ampère's law for steady currents.
34. Obtain the differential form of Faraday's law from its integral form for a stationary circuit.
35. Explain the relation between circulation and vorticity using Stokes' theorem.
36. Obtain the integral form of the gradient of a scalar field.
37. Obtain the integral form of the divergence of a vector field.
38. Obtain the circulation form of the curl and explain its physical significance.
39. Obtain the closed surface integral form of curl.
40. Compare Green's theorem, the divergence theorem and Stokes' theorem.
41. **Problem:** Evaluate $\int_C(y\,dx+x\,dy)$ along $y=x^2$ from $(0,0)$ to $(2,4)$.
42. **Problem:** Evaluate the line integral of $\mathbf F=y\hat{\mathbf i}+2x\hat{\mathbf j}$ from $(0,0)$ to $(1,1)$ along $y=x$ and $y=x^2$. Compare the results.
43. **Problem:** Calculate the circulation of $\mathbf F=-2y\hat{\mathbf i}+2x\hat{\mathbf j}$ around a positively oriented circle of radius 2 centred at the origin in the $xy$-plane.
44. **Problem:** Evaluate $\int_C(x+y)ds$ along the straight line joining $(0,0)$ and $(1,1)$.
45. **Problem:** A wire lies along the $x$-axis from $x=0$ to $x=3$ m. Its density is $\lambda=1+x^2$ in SI units. Calculate its total mass.
46. **Problem:** Use Green's theorem to evaluate $\oint_C(-y\,dx+x\,dy)$ around the positive boundary of $0\le x\le3,0\le y\le2$.
47. **Problem:** Use Green's theorem to evaluate $\oint_C(x^2y\,dx+xy^2\,dy)$ around the positive boundary of $0\le x\le2,0\le y\le1$.
48. **Problem:** Show that $\mathbf F=2x\hat{\mathbf i}+4y\hat{\mathbf j}+6z\hat{\mathbf k}$ is conservative and determine its scalar potential.
49. **Problem:** Determine whether $\mathbf F=(y+z)\hat{\mathbf i}+(x+z)\hat{\mathbf j}+(x+y)\hat{\mathbf k}$ is conservative. If so, find its potential.
50. **Problem:** Calculate the area of $z=2x+y$ above the unit square in the $xy$-plane.
51. **Problem:** Calculate the upward flux of $\mathbf F=x\hat{\mathbf i}+y\hat{\mathbf j}+z\hat{\mathbf k}$ through $z=2,0\le x\le3,0\le y\le2$.
52. **Problem:** Calculate the outward flux of $\mathbf F=r^2\hat{\mathbf r}$ through a sphere of radius $R$.
53. **Problem:** Obtain the volume of a right circular cylinder of radius $R$ and height $H$ using cylindrical coordinates.
54. **Problem:** A spherical solid of radius $R$ has density $\rho_m(r)=kr^2$. Obtain its total mass using a volume integral.
55. **Problem:** Use the divergence theorem to calculate the outward flux of $\mathbf F=2x\hat{\mathbf i}+3y\hat{\mathbf j}+4z\hat{\mathbf k}$ through a cube of side 2 units.
56. **Problem:** Verify the divergence theorem for $\mathbf F=2x\hat{\mathbf i}+y\hat{\mathbf j}+z\hat{\mathbf k}$ over the unit cube.
57. **Problem:** Using Stokes' theorem, evaluate the circulation of $\mathbf F=-3y\hat{\mathbf i}+3x\hat{\mathbf j}$ around a positively oriented circle of radius $R$ in the $xy$-plane.
58. **Problem:** Calculate the circulation of $\mathbf F=2xy\hat{\mathbf i}+x^2\hat{\mathbf j}$ around a closed curve bounding a plane region in the $xy$-plane. Explain the result using curl.
59. Explain the orientation of the boundary in Green's theorem for a multiply connected plane region.
60. Obtain the length of a curve using a scalar line integral. Distinguish between scalar and vector line integrals.
61. Explain the physical significance of the continuity equation for fluid flow and obtain the divergence condition for a constant-density fluid.
62. Explain the meaning of the normal derivative in Green's identities with a suitable example.
63. **Problem:** For $\mathbf F=y\hat{\mathbf i}+2x\hat{\mathbf j}$, evaluate its line integral from $(0,0)$ to $(2,2)$ along $y=x$ and along straight segments via $(2,0)$. Compare the results.
64. **Problem:** For $\mathbf F=y\hat{\mathbf i}+2x\hat{\mathbf j}$, evaluate its line integral from $(0,0)$ to $(2,2)$ along straight segments via $(0,2)$. Calculate its curl and determine whether the field is conservative.
65. **Problem:** For $\mathbf F=2xy\hat{\mathbf i}+(x^2+2y)\hat{\mathbf j}+3z^2\hat{\mathbf k}$, calculate curl and determine whether it is conservative. Find its scalar potential.
66. **Problem:** Given the scalar potential $\phi=x^2y+y^2+z^3$, evaluate the line integral of $\mathbf F=\nabla\phi$ from $(0,0,0)$ to $(1,2,1)$.
67. **Problem:** Use Green's theorem to evaluate $\oint_C(-y\,dx+x\,dy)$ around the positive boundary of $a^2\le x^2+y^2\le b^2$, where $0<a<b$.
68. **Problem:** Evaluate $\oint_C(-y\,dx+x\,dy)$ separately around the outer and inner boundaries of the annulus $a^2\le x^2+y^2\le b^2$, where $0<a<b$, using the correct orientations. Add the results.
69. **Problem:** For $z=x+y$ above $0\le x,y\le2$, obtain the upward vector area element and total surface area.
70. **Problem:** Calculate the upward flux of $\mathbf F=x\hat{\mathbf i}+y\hat{\mathbf j}+z\hat{\mathbf k}$ through $z=x+y$ above $0\le x,y\le2$.
71. **Problem:** A sphere of radius $R$ has charge density $\rho_e(r)=kr$. Calculate its total charge and hence the outward electric flux through its surface.
72. **Problem:** Verify Gauss's divergence theorem for $\mathbf F=x^2\hat{\mathbf i}+y^2\hat{\mathbf j}+z^2\hat{\mathbf k}$ over the unit cube $0\le x,y,z\le1$.
73. **Problem:** Verify the divergence theorem for $\mathbf F=r\hat{\mathbf r}$ over a sphere of radius $R$, centred at the origin.
74. **Problem:** Verify Green's first identity for $u=1$, $v=r^2$ over a sphere of radius $R$, centred at the origin.
75. **Problem:** Verify Stokes' theorem for $\mathbf F=-2y\hat{\mathbf i}+2x\hat{\mathbf j}$ over a circular surface of radius $R$ centred at the origin in the $xy$-plane, with normal along positive $z$.
76. **Problem:** For $\mathbf F=-y\hat{\mathbf i}+x\hat{\mathbf j}+2z\hat{\mathbf k}$, calculate divergence and use the divergence theorem to obtain the outward flux through a sphere of radius $R$ centred at the origin.
77. **Problem:** For $\mathbf F=-y\hat{\mathbf i}+x\hat{\mathbf j}+2z\hat{\mathbf k}$, calculate curl and use Stokes' theorem to obtain circulation around $x^2+y^2=R^2,z=0$, traversed anticlockwise as viewed from positive $z$.
