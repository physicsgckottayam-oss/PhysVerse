---
course: Essential Mathematics for Physics
module: 1
title: Concepts of Vector Algebra
---

# Module 1: Concepts of Vector Algebra

Many physical quantities, such as displacement, velocity, acceleration and force, possess both magnitude and direction. Vector algebra provides a mathematical method for representing these quantities and performing calculations involving them.

The concept of a vector can also be extended beyond ordinary three-dimensional space. In advanced physics, functions, sets of numbers and quantum mechanical states can be treated as vectors belonging to suitable vector spaces.

This module develops the algebra of ordinary vectors, their geometrical and physical applications, and the fundamental concepts of vector spaces, inner products and linear operators.

## Review of basic vector algebra

### Scalars and vectors

A physical quantity that can be completely specified by its magnitude alone is called a **scalar**. Examples are mass, time, temperature, energy and electric charge.

A physical quantity that possesses both magnitude and direction and obeys the laws of vector addition is called a **vector**. Examples are displacement, velocity, acceleration, force and momentum.

A vector is usually represented by a letter with an arrow above it, such as $\vec A$, or by a bold letter, such as $\mathbf A$. Its magnitude is denoted by $|\mathbf A|=A$. Geometrically, a vector is represented by a directed line segment. The length represents its magnitude and the arrowhead indicates its direction.

Two free vectors are equal if they have the same magnitude and direction, irrespective of their positions. The negative of $\mathbf A$ has the same magnitude but opposite direction: $\mathbf A+(-\mathbf A)=\mathbf0$. The zero vector has magnitude zero and no definite direction.

A vector having unit magnitude is called a unit vector. A unit vector along a nonzero vector $\mathbf A$ is

$$
\boxed{\hat{\mathbf A}=\frac{\mathbf A}{|\mathbf A|}}
$$

Thus $\mathbf A=A\hat{\mathbf A}$. The unit vectors along the positive $x,y,z$ axes are $\hat{\mathbf i},\hat{\mathbf j},\hat{\mathbf k}$, respectively.

## Addition and subtraction of vectors

According to the **triangle law of vector addition**, if two vectors are represented by two sides of a triangle taken in order, their resultant is represented by the third side taken from the initial point of the first vector to the final point of the second vector.

According to the **parallelogram law of vector addition**, if two vectors acting at a point are represented by the adjacent sides of a parallelogram, their resultant is represented by the diagonal passing through that point.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 220" width="440" style="max-width:100%;height:auto" role="img" aria-label="Parallelogram law of vector addition" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="15"><line x1="75" y1="175" x2="240" y2="175" stroke-width="2"/><polygon points="240.00,175.00 230.00,179.50 230.00,170.50" fill="currentColor" stroke="none"/><line x1="75" y1="175" x2="150" y2="65" stroke-width="2"/><polygon points="150.00,65.00 148.08,75.80 140.65,70.73" fill="currentColor" stroke="none"/><line x1="75" y1="175" x2="315" y2="65" stroke-width="2"/><polygon points="315.00,65.00 307.78,73.26 304.03,65.08" fill="currentColor" stroke="none"/><line x1="240" y1="175" x2="315" y2="65" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="150" y1="65" x2="315" y2="65" stroke-width="1.7" stroke-dasharray="5 4"/><text x="158" y="196" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">A</text><text x="91" y="112" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">B</text><text x="220" y="91" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">A + B</text><text x="63" y="192" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">O</text><circle cx="75" cy="175" r="3" fill="currentColor" stroke="none"/></svg>
<figcaption>Fig. 1. Parallelogram law of vector addition.</figcaption>
</figure>

If $\theta$ is the angle between $\mathbf A$ and $\mathbf B$, the magnitude of their resultant is

$$
R=\sqrt{A^2+B^2+2AB\cos\theta}
$$

Vector addition obeys the commutative and associative laws:

$$
\mathbf A+\mathbf B=\mathbf B+\mathbf A
$$

$$
(\mathbf A+\mathbf B)+\mathbf C=\mathbf A+(\mathbf B+\mathbf C)
$$

Vector subtraction is obtained by adding the negative of the second vector to the first:

$$
\boxed{\mathbf A-\mathbf B=\mathbf A+(-\mathbf B)}
$$

## Components of a vector

In three-dimensional Cartesian coordinates,

$$
\boxed{\mathbf A=A_x\hat{\mathbf i}+A_y\hat{\mathbf j}+A_z\hat{\mathbf k}}\tag{1}
$$

where $A_x,A_y,A_z$ are the Cartesian components. Its magnitude is

$$
\boxed{A=\sqrt{A_x^2+A_y^2+A_z^2}}\tag{2}
$$

Addition and subtraction are performed component by component. Multiplication by a scalar $m$ multiplies each component by $m$ and the magnitude by $|m|$. If $m<0$, the direction is reversed.

### Position and displacement vectors

The vector drawn from the origin to a point $P(x,y,z)$ is its position vector:

$$
\boxed{\mathbf r=x\hat{\mathbf i}+y\hat{\mathbf j}+z\hat{\mathbf k}}\tag{3}
$$

For points $P,Q$ with position vectors $\mathbf r_1,\mathbf r_2$, the displacement is $\overrightarrow{PQ}=\mathbf r_2-\mathbf r_1$ and the distance is $d=|\mathbf r_2-\mathbf r_1|$.

### Worked example

Find the magnitude of $\mathbf A=2\hat{\mathbf i}-3\hat{\mathbf j}+6\hat{\mathbf k}$ and a unit vector along it.

$$
A=\sqrt{2^2+(-3)^2+6^2}=\sqrt{49}=7
$$

$$
\boxed{\hat{\mathbf A}=\frac{2\hat{\mathbf i}-3\hat{\mathbf j}+6\hat{\mathbf k}}7}
$$

## Scalar product of two vectors

The scalar product, or dot product, of two vectors is the product of their magnitudes and the cosine of the angle between them:

$$
\boxed{\mathbf A\cdot\mathbf B=AB\cos\theta}\tag{4}
$$

The result is a scalar. The Cartesian unit vectors have unit scalar products with themselves and zero scalar products with each other. Expanding the scalar product of the Cartesian components therefore gives

$$
\boxed{\mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z}\tag{5}
$$

The scalar product is commutative and distributive. Also $\mathbf A\cdot\mathbf A=A^2$. For perpendicular nonzero vectors the scalar product is zero. For parallel vectors it is $AB$ or $-AB$, according to their relative directions.

### Angle between two vectors

$$
\boxed{\cos\theta=\frac{\mathbf A\cdot\mathbf B}{|\mathbf A||\mathbf B|}}\tag{6}
$$

### Projection of a vector

Consider two vectors inclined at an angle $\theta$. The component of $\mathbf B$ along $\mathbf A$ is $B\cos\theta$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 220" width="440" style="max-width:100%;height:auto" role="img" aria-label="Components of B parallel and perpendicular to A" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="15"><line x1="65" y1="165" x2="330" y2="165" stroke-width="2"/><polygon points="330.00,165.00 320.00,169.50 320.00,160.50" fill="currentColor" stroke="none"/><line x1="65" y1="165" x2="225" y2="55" stroke-width="2"/><polygon points="225.00,55.00 219.31,64.37 214.21,56.96" fill="currentColor" stroke="none"/><line x1="225" y1="55" x2="225" y2="165" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="225" y1="153" x2="237" y2="153" stroke-width="1.7"/><line x1="237" y1="153" x2="237" y2="165" stroke-width="1.7"/><text x="330" y="151" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">A</text><text x="230" y="43" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">B</text><text x="146" y="188" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">B cos θ</text><text x="239" y="117" fill="currentColor" stroke="none" text-anchor="start" font-size="15">B sin θ</text><text x="55" y="181" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">O</text><path d="M105 165 A40 40 0 0 0 98 142"/><text x="112" y="151" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">θ</text><circle cx="225" cy="165" r="3" fill="currentColor" stroke="none"/></svg>
<figcaption>Fig. 2. Components of B parallel and perpendicular to A.</figcaption>
</figure>

Since $\mathbf A\cdot\mathbf B=AB\cos\theta$, the scalar projection is

$$
\boxed{B_\parallel=\mathbf B\cdot\hat{\mathbf A}}\tag{7}
$$

Multiplying by $\hat{\mathbf A}=\mathbf A/A$ gives the vector projection:

$$
\boxed{\mathbf B_\parallel=\frac{\mathbf A\cdot\mathbf B}{\mathbf A\cdot\mathbf A}\mathbf A}\tag{8}
$$

The perpendicular component is

$$
\boxed{\mathbf B_\perp=\mathbf B-\mathbf B_\parallel}\tag{9}
$$

## Physical significance of the scalar product

**Work done by a force:** For a constant force $\mathbf F$ and displacement $\mathbf s$,

$$
W=\mathbf F\cdot\mathbf s=Fs\cos\theta
$$

Only the component of the force along the displacement contributes. If the force is perpendicular to the displacement, $W=0$. The SI unit is joule (J).

**Power:** The rate at which work is done by a force on a particle moving with velocity $\mathbf v$ is $P=\mathbf F\cdot\mathbf v$. Its SI unit is watt (W).

**Electric flux:** For a uniform field passing through a plane surface, $\Phi_E=\mathbf E\cdot\mathbf S$, where $\mathbf S$ is the area vector normal to the surface.

### Worked examples

**Example 1.** Find the angle between $\mathbf A=\hat{\mathbf i}+\hat{\mathbf j}$ and $\mathbf B=\hat{\mathbf i}+\hat{\mathbf k}$.

$$
\mathbf A\cdot\mathbf B=1,\qquad A=B=\sqrt2
$$

$$
\cos\theta=\frac1{\sqrt2\sqrt2}=\frac12,\qquad\boxed{\theta=60^\circ}
$$

**Example 2.** A force $\mathbf F=3\hat{\mathbf i}+4\hat{\mathbf j}$ N produces a displacement $\mathbf s=2\hat{\mathbf i}-\hat{\mathbf j}$ m.

$$
W=\mathbf F\cdot\mathbf s=3(2)+4(-1)=6-4=\boxed{2\ \text{J}}
$$

## Vector product of two vectors

The vector product, or cross product, is a vector whose magnitude is the product of the magnitudes of the two vectors and the sine of the angle between them. Its direction is perpendicular to their plane.

$$
\boxed{\mathbf A\times\mathbf B=AB\sin\theta\,\hat{\mathbf n}}\tag{10}
$$

The direction is determined by the right-hand rule: curl the fingers of the right hand from $\mathbf A$ towards $\mathbf B$ through the smaller angle; the thumb points along $\mathbf A\times\mathbf B$.

The Cartesian unit vectors satisfy $\hat{\mathbf i}\times\hat{\mathbf j}=\hat{\mathbf k}$, $\hat{\mathbf j}\times\hat{\mathbf k}=\hat{\mathbf i}$ and $\hat{\mathbf k}\times\hat{\mathbf i}=\hat{\mathbf j}$. Reversing the order changes the sign. The cross product of any vector with itself is zero.

$$
\boxed{\mathbf A\times\mathbf B=\begin{vmatrix}\hat{\mathbf i}&\hat{\mathbf j}&\hat{\mathbf k}\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}}\tag{11}
$$

Expanding,

$$
\begin{aligned}\mathbf A\times\mathbf B={}&(A_yB_z-A_zB_y)\hat{\mathbf i}\\&+(A_zB_x-A_xB_z)\hat{\mathbf j}\\&+(A_xB_y-A_yB_x)\hat{\mathbf k}\end{aligned}
$$

The vector product is anticommutative, distributive and not generally associative. It is zero for parallel or antiparallel vectors; its magnitude is $AB$ for perpendicular vectors.

## Geometrical significance of the vector product

The parallelogram formed by $\mathbf A,\mathbf B$ has base $A$ and perpendicular height $B\sin\theta$. Its area is $AB\sin\theta$.

$$
\boxed{\text{Area of parallelogram}=|\mathbf A\times\mathbf B|}\tag{12}
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 220" width="440" style="max-width:100%;height:auto" role="img" aria-label="Cross product normal to the parallelogram of A and B (right-handed orientation)" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="15"><polygon points="115,180 320,180 410,115 205,115" fill="currentColor" fill-opacity="0.055"/><line x1="115" y1="180" x2="320" y2="180" stroke-width="2"/><polygon points="320.00,180.00 310.00,184.50 310.00,175.50" fill="currentColor" stroke="none"/><line x1="115" y1="180" x2="205" y2="115" stroke-width="2"/><polygon points="205.00,115.00 199.53,124.50 194.26,117.21" fill="currentColor" stroke="none"/><line x1="115" y1="180" x2="115" y2="35" stroke-width="2"/><polygon points="115.00,35.00 119.50,45.00 110.50,45.00" fill="currentColor" stroke="none"/><text x="300" y="202" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">A</text><text x="204" y="106" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">B</text><text x="125" y="25" fill="currentColor" stroke="none" text-anchor="start" font-size="15">A × B</text><text x="265" y="151" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">Area = |A × B|</text><text x="101" y="196" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">O</text><circle cx="115" cy="180" r="3" fill="currentColor" stroke="none"/></svg>
<figcaption>Fig. 3. Cross product normal to the parallelogram of A and B (right-handed orientation).</figcaption>
</figure>

The area of the triangle formed by the vectors is half this area:

$$
\boxed{\text{Area of triangle}=\frac12|\mathbf A\times\mathbf B|}\tag{13}
$$

For triangle vertices with position vectors $\mathbf p,\mathbf q,\mathbf r$, the area is $S=\frac12| (\mathbf q-\mathbf p)\times(\mathbf r-\mathbf p)|$.

## Physical significance of the vector product

**Torque:** The turning effect of a force about a point is $\boldsymbol\tau=\mathbf r\times\mathbf F$, with magnitude $rF\sin\theta$. Its SI unit is N m. Only the perpendicular component of force contributes.

**Angular momentum:** $\mathbf L=\mathbf r\times\mathbf p$ for a particle with linear momentum $\mathbf p$. Its SI unit is $\text{kg m}^2\text{s}^{-1}$.

**Magnetic force:** $\mathbf F=q(\mathbf v\times\mathbf B)$ for a charge $q$ moving with velocity $\mathbf v$ in a magnetic field $\mathbf B$. The magnetic force is perpendicular to the velocity, so $\mathbf F\cdot\mathbf v=0$ and a magnetic field alone does no work on the particle.

### Worked examples

**Example 1.** Calculate the cross product of $\mathbf A=(1,2,3)$ and $\mathbf B=(2,-1,1)$.

$$
\begin{aligned}\mathbf A\times\mathbf B&=\begin{vmatrix}\hat{\mathbf i}&\hat{\mathbf j}&\hat{\mathbf k}\\1&2&3\\2&-1&1\end{vmatrix}\\&=(2+3)\hat{\mathbf i}+(6-1)\hat{\mathbf j}+(-1-4)\hat{\mathbf k}\\&=5\hat{\mathbf i}+5\hat{\mathbf j}-5\hat{\mathbf k}\end{aligned}
$$

The area of the parallelogram is $\sqrt{25+25+25}=\boxed{5\sqrt3}$ square units.

**Example 2.** A force $4\hat{\mathbf j}$ N acts at a position $0.5\hat{\mathbf i}$ m. The torque is

$$
\boldsymbol\tau=(0.5\hat{\mathbf i})\times(4\hat{\mathbf j})=\boxed{2\hat{\mathbf k}\ \text{N m}}
$$

| Scalar product | Vector product |
|---|---|
| Scalar result | Vector result |
| $AB\cos\theta$ | $AB\sin\theta\,\hat{\mathbf n}$ |
| Commutative | Anticommutative |
| Zero for perpendicular vectors | Zero for parallel vectors |
| Projection | Area |
| Work, power, flux | Torque, angular momentum, magnetic force |

## Scalar triple product

The scalar triple product is

$$
\boxed{\mathbf A\cdot(\mathbf B\times\mathbf C)}\tag{14}
$$

Its result is a scalar, sometimes denoted by $[\mathbf A,\mathbf B,\mathbf C]$. In Cartesian form,

$$
\boxed{\mathbf A\cdot(\mathbf B\times\mathbf C)=\begin{vmatrix}A_x&A_y&A_z\\B_x&B_y&B_z\\C_x&C_y&C_z\end{vmatrix}}\tag{15}
$$

The value is unchanged under cyclic interchange:

$$
\mathbf A\cdot(\mathbf B\times\mathbf C)=\mathbf B\cdot(\mathbf C\times\mathbf A)=\mathbf C\cdot(\mathbf A\times\mathbf B)\tag{16}
$$

Interchanging any two vectors reverses its sign.

## Geometrical significance of the scalar triple product

Consider a parallelepiped formed by three non-coplanar vectors $\mathbf A,\mathbf B,\mathbf C$. Its base has area $S=|\mathbf A\times\mathbf B|$, and a unit normal is $\hat{\mathbf n}=(\mathbf A\times\mathbf B)/|\mathbf A\times\mathbf B|$. Its perpendicular height is $h=|\mathbf C\cdot\hat{\mathbf n}|$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 220" width="440" style="max-width:100%;height:auto" role="img" aria-label="Parallelepiped and perpendicular height for the scalar triple product" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="15"><polygon points="80,182 240,182 315,128 155,128" fill="currentColor" fill-opacity="0.055"/><polygon points="115,94 275,94 350,40 190,40"/><line x1="240" y1="182" x2="275" y2="94" stroke-width="1.7"/><line x1="155" y1="128" x2="190" y2="40" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="315" y1="128" x2="350" y2="40" stroke-width="1.7"/><line x1="80" y1="182" x2="115" y2="94" stroke-width="2"/><polygon points="115.00,94.00 115.49,104.96 107.12,101.63" fill="currentColor" stroke="none"/><line x1="80" y1="182" x2="240" y2="182" stroke-width="2"/><polygon points="240.00,182.00 230.00,186.50 230.00,177.50" fill="currentColor" stroke="none"/><line x1="80" y1="182" x2="155" y2="128" stroke-width="2"/><polygon points="155.00,128.00 149.51,137.49 144.26,130.19" fill="currentColor" stroke="none"/><line x1="80" y1="182" x2="80" y2="94" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="80" y1="94" x2="115" y2="94" stroke-width="1.7" stroke-dasharray="5 4"/><text x="158" y="202" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">A</text><text x="153" y="157" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">B</text><text x="105" y="117" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">C</text><text x="65" y="140" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">h</text><text x="250" y="155" fill="currentColor" stroke="none" text-anchor="middle" font-size="13">base area</text><text x="225" y="22" fill="currentColor" stroke="none" text-anchor="middle" font-size="14">Volume = base area × h</text></svg>
<figcaption>Fig. 4. Parallelepiped and perpendicular height for the scalar triple product.</figcaption>
</figure>

The volume is

$$
\begin{aligned}V&=Sh\\&=|\mathbf A\times\mathbf B|\left|\mathbf C\cdot\frac{\mathbf A\times\mathbf B}{|\mathbf A\times\mathbf B|}\right|\\&=|\mathbf C\cdot(\mathbf A\times\mathbf B)|\end{aligned}
$$

Using the cyclic property,

$$
\boxed{V=|\mathbf A\cdot(\mathbf B\times\mathbf C)|}\tag{17}
$$

The sign of the scalar triple product indicates orientation; its magnitude gives ordinary positive volume. The result is useful for crystalline unit cells. For coplanar vectors the volume is zero, giving the condition

$$
\boxed{\mathbf A\cdot(\mathbf B\times\mathbf C)=0}\tag{18}
$$

### Worked example

For $\mathbf A=(1,1,0)$, $\mathbf B=(0,1,1)$ and $\mathbf C=(1,0,1)$,

$$
V=\left|\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}\right|=|1(1-0)-1(0-1)|=\boxed{2\ \text{cubic units}}
$$

## Vector triple product

The vector triple product involves two successive vector products. Its result is a vector and the brackets are important. The BAC–CAB rule is

$$
\boxed{\mathbf A\times(\mathbf B\times\mathbf C)=\mathbf B(\mathbf A\cdot\mathbf C)-\mathbf C(\mathbf A\cdot\mathbf B)}\tag{19}
$$

Similarly,

$$
\boxed{(\mathbf A\times\mathbf B)\times\mathbf C=\mathbf B(\mathbf A\cdot\mathbf C)-\mathbf A(\mathbf B\cdot\mathbf C)}\tag{20}
$$

The first expression lies in the plane of $\mathbf B$ and $\mathbf C$ when these are nonparallel. The two expressions are not generally equal.

### Physical significance

For a rigid body rotating with constant angular velocity $\boldsymbol\omega$, the velocity of a point is $\mathbf v=\boldsymbol\omega\times\mathbf r$. Its acceleration is $\mathbf a=\boldsymbol\omega\times\mathbf v$. Substituting and applying BAC–CAB,

$$
\begin{aligned}\mathbf a&=\boldsymbol\omega\times(\boldsymbol\omega\times\mathbf r)\\&=\boldsymbol\omega(\boldsymbol\omega\cdot\mathbf r)-\mathbf r(\boldsymbol\omega\cdot\boldsymbol\omega)\end{aligned}
$$

$$
\boxed{\mathbf a=\boldsymbol\omega(\boldsymbol\omega\cdot\mathbf r)-\omega^2\mathbf r}\tag{21}
$$

If $\mathbf r$ is perpendicular to the axis, $\boldsymbol\omega\cdot\mathbf r=0$ and $\mathbf a=-\omega^2\mathbf r$, directed towards the centre of the circular path.

### Worked example

Given $\mathbf A=(1,1,0)$, $\mathbf B=(2,0,1)$ and $\mathbf C=(0,1,1)$, evaluate the vector triple product. Here $\mathbf A\cdot\mathbf C=1$ and $\mathbf A\cdot\mathbf B=2$.

$$
\mathbf A\times(\mathbf B\times\mathbf C)=\mathbf B-2\mathbf C=\boxed{2\hat{\mathbf i}-2\hat{\mathbf j}-\hat{\mathbf k}}
$$

## Equations of lines, planes and spheres

### Equation of a straight line

Consider a line through a fixed point $A$ of position vector $\mathbf a$, parallel to a nonzero vector $\mathbf b$. For any point $P$ on the line with position vector $\mathbf r$, the displacement $\mathbf r-\mathbf a$ is parallel to $\mathbf b$. Hence $\mathbf r-\mathbf a=\lambda\mathbf b$, where $\lambda$ is a real parameter.

$$
\boxed{\mathbf r=\mathbf a+\lambda\mathbf b}\tag{22}
$$

For two distinct points with position vectors $\mathbf a,\mathbf c$, the direction vector is $\mathbf c-\mathbf a$:

$$
\boxed{\mathbf r=\mathbf a+\lambda(\mathbf c-\mathbf a)}\tag{23}
$$

With $\mathbf a=(x_0,y_0,z_0)$ and $\mathbf b=(l,m,n)$, equating Cartesian components gives $x=x_0+\lambda l$, $y=y_0+\lambda m$, $z=z_0+\lambda n$. Eliminating $\lambda$,

$$
\boxed{\frac{x-x_0}{l}=\frac{y-y_0}{m}=\frac{z-z_0}{n}}\tag{24}
$$

If a direction component is zero, the corresponding coordinate is constant and the parametric form may be used.

### Worked example

For the line through $A(1,2,3)$ and $B(3,1,5)$, the direction vector is $(2,-1,2)$. Thus

$$
\boxed{\mathbf r=(1,2,3)+\lambda(2,-1,2)}
$$

$$
\boxed{\frac{x-1}{2}=\frac{y-2}{-1}=\frac{z-3}{2}}
$$

## Equation of a plane

Let a plane pass through a point with position vector $\mathbf a$ and have nonzero normal vector $\mathbf n$. For any point $\mathbf r$ in the plane, $\mathbf r-\mathbf a$ is perpendicular to $\mathbf n$.

$$
\boxed{(\mathbf r-\mathbf a)\cdot\mathbf n=0}\tag{25}
$$

Expanding and rearranging,

$$
\boxed{\mathbf r\cdot\mathbf n=\mathbf a\cdot\mathbf n}\tag{26}
$$

For $\mathbf n=(l,m,n)$, $\mathbf a=(x_0,y_0,z_0)$, the equation becomes $l(x-x_0)+m(y-y_0)+n(z-z_0)=0$. Hence

$$
\boxed{lx+my+nz=D}\tag{27}
$$

where $D=lx_0+my_0+nz_0$. For three non-collinear points with position vectors $\mathbf a,\mathbf b,\mathbf c$, two tangent vectors are $\mathbf b-\mathbf a$ and $\mathbf c-\mathbf a$. Their cross product is normal to the plane. Thus

$$
\boxed{(\mathbf r-\mathbf a)\cdot[(\mathbf b-\mathbf a)\times(\mathbf c-\mathbf a)]=0}\tag{28}
$$

### Worked example

The plane through $(1,0,2)$ with normal $(2,-1,3)$ has equation

$$
2(x-1)-y+3(z-2)=0
$$

$$
\boxed{2x-y+3z=8}
$$

## Equation of a sphere

A sphere is the set of all points at a fixed distance $R$ from its centre $\mathbf a$. Thus $|\mathbf r-\mathbf a|=R$. Squaring,

$$
\boxed{(\mathbf r-\mathbf a)\cdot(\mathbf r-\mathbf a)=R^2}\tag{29}
$$

For centre $(x_0,y_0,z_0)$ this becomes

$$
\boxed{(x-x_0)^2+(y-y_0)^2+(z-z_0)^2=R^2}\tag{30}
$$

For a sphere centred at the origin, $x^2+y^2+z^2=R^2$.

**Worked example.** Centre $(2,-1,3)$ and radius 4 give $(x-2)^2+(y+1)^2+(z-3)^2=16$.

## Using vectors to find distances

### Distance of a point from a straight line

Consider the line $\mathbf r=\mathbf a+\lambda\mathbf b$ and a point $P$ with position vector $\mathbf p$. Let $H$ be the foot of the perpendicular from $P$ to the line. The shortest distance is $d=PH$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 220" width="440" style="max-width:100%;height:auto" role="img" aria-label="Perpendicular distance from a point to a line" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="15"><line x1="35" y1="167" x2="390" y2="167" stroke-width="1.7"/><line x1="130" y1="167" x2="355" y2="167" stroke-width="2"/><polygon points="355.00,167.00 345.00,171.50 345.00,162.50" fill="currentColor" stroke="none"/><line x1="130" y1="167" x2="245" y2="47" stroke-width="2"/><polygon points="245.00,47.00 241.33,57.33 234.83,51.11" fill="currentColor" stroke="none"/><line x1="245" y1="47" x2="245" y2="167" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="233" y1="167" x2="233" y2="155" stroke-width="1.7"/><line x1="233" y1="155" x2="245" y2="155" stroke-width="1.7"/><circle cx="130" cy="167" r="3" fill="currentColor" stroke="none"/><circle cx="245" cy="47" r="3" fill="currentColor" stroke="none"/><circle cx="245" cy="167" r="3" fill="currentColor" stroke="none"/><text x="130" y="189" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">A</text><text x="245" y="189" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">H</text><text x="245" y="36" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">P</text><text x="355" y="152" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">b</text><text x="260" y="110" fill="currentColor" stroke="none" text-anchor="start" font-size="15">d</text><text x="167" y="95" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">AP</text><text x="390" y="189" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">line</text></svg>
<figcaption>Fig. 5. Perpendicular distance from a point to a line.</figcaption>
</figure>

If $\theta$ is the angle between $\mathbf p-\mathbf a$ and $\mathbf b$, then $d=|\mathbf p-\mathbf a|\sin\theta$. By the definition of cross product,

$$
|(\mathbf p-\mathbf a)\times\mathbf b|=|\mathbf p-\mathbf a||\mathbf b|\sin\theta=d|\mathbf b|
$$

Hence

$$
\boxed{d=\frac{|(\mathbf p-\mathbf a)\times\mathbf b|}{|\mathbf b|}}\tag{31}
$$

### Distance of a point from a plane

The shortest distance from $P$ to a plane through $\mathbf a$ with normal $\mathbf n$ is the magnitude of the projection of $\mathbf p-\mathbf a$ onto the unit normal.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 220" width="440" style="max-width:100%;height:auto" role="img" aria-label="Point-to-plane distance measured along the normal" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="15"><polygon points="48,188 290,188 395,108 153,108" fill="currentColor" fill-opacity="0.055"/><line x1="110" y1="173" x2="230" y2="141" stroke-width="2"/><polygon points="230.00,141.00 221.50,147.92 219.18,139.23" fill="currentColor" stroke="none"/><line x1="110" y1="173" x2="230" y2="42" stroke-width="2"/><polygon points="230.00,42.00 226.56,52.41 219.93,46.33" fill="currentColor" stroke="none"/><line x1="230" y1="141" x2="230" y2="42" stroke-width="2"/><polygon points="230.00,42.00 234.50,52.00 225.50,52.00" fill="currentColor" stroke="none"/><circle cx="110" cy="173" r="3" fill="currentColor" stroke="none"/><circle cx="230" cy="141" r="3" fill="currentColor" stroke="none"/><circle cx="230" cy="42" r="3" fill="currentColor" stroke="none"/><text x="99" y="194" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">A</text><text x="243" y="154" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">H</text><text x="230" y="30" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">P</text><text x="246" y="87" fill="currentColor" stroke="none" text-anchor="start" font-size="15">d (along n)</text><text x="355" y="174" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">plane</text><text x="143" y="103" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">AP</text></svg>
<figcaption>Fig. 6. Point-to-plane distance measured along the normal.</figcaption>
</figure>

$$
\boxed{d=| (\mathbf p-\mathbf a)\cdot\hat{\mathbf n}|=\frac{|(\mathbf p-\mathbf a)\cdot\mathbf n|}{|\mathbf n|}}\tag{32}
$$

For the plane $lx+my+nz=D$ and point $(x_1,y_1,z_1)$,

$$
\boxed{d=\frac{|lx_1+my_1+nz_1-D|}{\sqrt{l^2+m^2+n^2}}}\tag{33}
$$

### Shortest distance between two skew lines

Skew lines neither intersect nor are parallel. For lines $\mathbf r_1=\mathbf a_1+\lambda\mathbf b_1$, $\mathbf r_2=\mathbf a_2+\mu\mathbf b_2$, a vector along their common perpendicular is $\mathbf b_1\times\mathbf b_2$. The distance is the magnitude of the projection of $\mathbf a_2-\mathbf a_1$ onto that direction:

$$
\boxed{d=\frac{|(\mathbf a_2-\mathbf a_1)\cdot(\mathbf b_1\times\mathbf b_2)|}{|\mathbf b_1\times\mathbf b_2|}}\tag{34}
$$

For parallel lines, use the distance of a point on one line from the other.

### Worked examples

**Example 1.** Distance of $(2,3,0)$ from $\mathbf r=\lambda(1,1,0)$: $\mathbf p\times\mathbf b=(0,0,-1)$ and $|\mathbf b|=\sqrt2$. Hence $d=1/\sqrt2\approx0.707$ units.

**Example 2.** Distance of $(1,2,3)$ from $2x-y+2z=3$:

$$
d=\frac{|2-2+6-3|}{\sqrt{4+1+4}}=\frac33=\boxed{1\ \text{unit}}
$$

## Reciprocal vectors

Reciprocal vectors allow us to determine components relative to a nonorthogonal basis. Let $\mathbf a,\mathbf b,\mathbf c$ be three linearly independent vectors, so their scalar triple product $V=\mathbf a\cdot(\mathbf b\times\mathbf c)$ is nonzero.

$$
\boxed{\mathbf a^*=\frac{\mathbf b\times\mathbf c}{V}}\tag{35}
$$

$$
\boxed{\mathbf b^*=\frac{\mathbf c\times\mathbf a}{V}}\tag{36}
$$

$$
\boxed{\mathbf c^*=\frac{\mathbf a\times\mathbf b}{V}}\tag{37}
$$

The scalar product $\mathbf a\cdot\mathbf a^*=V/V=1$. Since $\mathbf b\times\mathbf c$ is perpendicular to $\mathbf b$ and $\mathbf c$, $\mathbf b\cdot\mathbf a^*=\mathbf c\cdot\mathbf a^*=0$. Cyclic interchange gives the other relations.

| Scalar product | $\mathbf a^*$ | $\mathbf b^*$ | $\mathbf c^*$ |
|---|---:|---:|---:|
| $\mathbf a$ | 1 | 0 | 0 |
| $\mathbf b$ | 0 | 1 | 0 |
| $\mathbf c$ | 0 | 0 | 1 |

In compact notation,

$$
\boxed{\mathbf a_i\cdot\mathbf a_j^*=\delta_{ij}}\tag{38}
$$

where the Kronecker delta $\delta_{ij}=1$ if $i=j$, and 0 otherwise.

### Resolving a vector using reciprocal vectors

Suppose $\mathbf R=\alpha\mathbf a+\beta\mathbf b+\gamma\mathbf c$. Taking the scalar product with $\mathbf a^*$ gives $\mathbf R\cdot\mathbf a^*=\alpha(1)+\beta(0)+\gamma(0)=\alpha$. Similarly $\beta=\mathbf R\cdot\mathbf b^*$ and $\gamma=\mathbf R\cdot\mathbf c^*$.

$$
\boxed{\begin{aligned}\mathbf R={}&(\mathbf R\cdot\mathbf a^*)\mathbf a\\&+(\mathbf R\cdot\mathbf b^*)\mathbf b\\&+(\mathbf R\cdot\mathbf c^*)\mathbf c\end{aligned}}\tag{39}
$$

This result is useful in crystallography and nonorthogonal coordinate systems.

### Worked example

Let $\mathbf a=\hat{\mathbf i}$, $\mathbf b=\hat{\mathbf i}+\hat{\mathbf j}$ and $\mathbf c=\hat{\mathbf k}$. Then $\mathbf b\times\mathbf c=\hat{\mathbf i}-\hat{\mathbf j}$ and $V=1$. Hence

$$
\boxed{\mathbf a^*=\hat{\mathbf i}-\hat{\mathbf j},\quad\mathbf b^*=\hat{\mathbf j},\quad\mathbf c^*=\hat{\mathbf k}}
$$

For example, $\mathbf b\cdot\mathbf a^*=1-1=0$.

## Vector spaces

A vector space is a collection of elements, called vectors, on which vector addition and scalar multiplication are defined and which obey the usual algebraic laws of these operations. The scalars may be real or complex numbers, giving real and complex vector spaces respectively.

For vectors $\mathbf u,\mathbf v,\mathbf w$ and scalars $a,b$, both $\mathbf u+\mathbf v$ and $a\mathbf u$ must belong to the space (closure). The other properties are

$$
\begin{aligned}\mathbf u+\mathbf v&=\mathbf v+\mathbf u\\(\mathbf u+\mathbf v)+\mathbf w&=\mathbf u+(\mathbf v+\mathbf w)\\\mathbf u+\mathbf0&=\mathbf u\\\mathbf u+(-\mathbf u)&=\mathbf0\\a(b\mathbf u)&=(ab)\mathbf u\\1\mathbf u&=\mathbf u\\a(\mathbf u+\mathbf v)&=a\mathbf u+a\mathbf v\\(a+b)\mathbf u&=a\mathbf u+b\mathbf u\end{aligned}
$$

Examples include ordinary three-dimensional vectors, ordered sets of $n$ real or complex numbers ($\mathbb R^n$ or $\mathbb C^n$), polynomials of degree at most two and continuous functions on a specified interval. Addition and scalar multiplication of polynomials or functions preserve the corresponding space. For example, the zero polynomial acts as the zero vector.

In physics, a system of several particles can be described by vectors in a higher-dimensional space. Quantum states are represented by vectors in a complex vector space. The concept of a vector is not restricted to ordinary geometrical direction.

## Linear combination of vectors

An expression

$$
\boxed{\mathbf v=c_1\mathbf v_1+c_2\mathbf v_2+\cdots+c_n\mathbf v_n}\tag{40}
$$

is a linear combination of the vectors $\mathbf v_i$, with scalar coefficients $c_i$. The collection of all possible linear combinations of a set of vectors is called its **span**. For example, the span of $\hat{\mathbf i},\hat{\mathbf j}$ is the $xy$-plane.

## Linear dependence and independence

A set is linearly independent if

$$
c_1\mathbf v_1+\cdots+c_n\mathbf v_n=\mathbf0
$$

implies

$$
\boxed{c_1=c_2=\cdots=c_n=0}\tag{41}
$$

If a nontrivial solution exists, the vectors are linearly dependent. In an independent set no vector can be expressed as a linear combination of the remaining vectors. For example, $(1,1)$ and $(2,2)$ are dependent because $2(1,1)-(2,2)=(0,0)$. Two nonzero parallel vectors are dependent; three vectors in three-dimensional space are dependent if their scalar triple product is zero.

## Basis vectors and dimension

A set of linearly independent vectors that spans a vector space is called a **basis**. Every vector can be written uniquely as

$$
\boxed{\mathbf v=\sum_{i=1}^n c_i\mathbf e_i}\tag{42}
$$

where $c_i$ are its components in the given basis. The number of vectors in a finite basis is the dimension of the space. The Cartesian unit vectors form a basis of $\mathbb R^3$. The functions $1,x,x^2$ form a basis of the space of polynomials of degree at most two, which has dimension three. A vector space may have many bases. The vector remains the same when its components change with the choice of basis.

### Worked example

Express $(5,1)$ using $\mathbf f_1=(1,1)$ and $\mathbf f_2=(1,-1)$. Let $(5,1)=a\mathbf f_1+b\mathbf f_2=(a+b,a-b)$. Hence $a+b=5$ and $a-b=1$. Adding gives $2a=6$, so $a=3$ and $b=2$.

$$
\boxed{\mathbf v=3\mathbf f_1+2\mathbf f_2}
$$

## Inner product

The inner product generalises the scalar product and permits the introduction of lengths and orthogonality in a vector space. For real vectors the standard inner product is

$$
\boxed{\langle\mathbf u,\mathbf v\rangle=\sum_{i=1}^n u_iv_i}\tag{43}
$$

For complex vectors, using the convention that the first argument is conjugated,

$$
\boxed{\langle\mathbf u,\mathbf v\rangle=\sum_{i=1}^n u_i^*v_i}\tag{44}
$$

The conjugate of $a+ib$ is $a-ib$. Thus $\langle\mathbf u,\mathbf u\rangle=\sum_i|u_i|^2\ge0$. The inner product obeys conjugate symmetry, linearity in its second argument, conjugate linearity in its first argument and positive definiteness:

$$
\begin{aligned}\langle\mathbf u,\mathbf v\rangle&=\langle\mathbf v,\mathbf u\rangle^*\\\langle\mathbf u,a\mathbf v+b\mathbf w\rangle&=a\langle\mathbf u,\mathbf v\rangle+b\langle\mathbf u,\mathbf w\rangle\\\langle a\mathbf u+b\mathbf v,\mathbf w\rangle&=a^*\langle\mathbf u,\mathbf w\rangle+b^*\langle\mathbf v,\mathbf w\rangle\end{aligned}
$$

The inner product of a vector with itself is zero only for the zero vector. A vector space equipped with an inner product is called an inner product space.

### Inner product of functions

For suitable complex functions on $[a,b]$,

$$
\boxed{\langle f,g\rangle=\int_a^b f^*(x)g(x)\,dx}\tag{45}
$$

For real functions the conjugate is unnecessary. This inner product is widely used for wave functions in quantum mechanics.

### Worked examples

**Example 1.** For $\mathbf u=(1,i)$ and $\mathbf v=(2,1+i)$,

$$
\langle\mathbf u,\mathbf v\rangle=2-i(1+i)=2-i-i^2=\boxed{3-i}
$$

**Example 2.** For $f(x)=1$ and $g(x)=x$ on $[-1,1]$,

$$
\langle f,g\rangle=\int_{-1}^1x\,dx=\left[\frac{x^2}{2}\right]_{-1}^1=0
$$

The two functions are orthogonal.

## Norm of a vector

The generalisation of the magnitude or length of a vector is its norm:

$$
\boxed{\|\mathbf v\|=\sqrt{\langle\mathbf v,\mathbf v\rangle}}\tag{46}
$$

For complex vectors $\|\mathbf v\|=\sqrt{\sum_i|v_i|^2}$. Dividing a nonzero vector by its norm gives a vector of unit norm. This process is normalisation.

$$
\boxed{\mathbf e=\frac{\mathbf v}{\|\mathbf v\|}}\tag{47}
$$

For a function, $\|f\|=\sqrt{\int_a^b |f(x)|^2 dx}$.

## Inequalities in vector spaces

**Cauchy–Schwarz inequality:** The magnitude of the inner product does not exceed the product of the norms.

$$
\boxed{|\langle\mathbf u,\mathbf v\rangle|\le\|\mathbf u\|\|\mathbf v\|}\tag{48}
$$

$$
|\langle\mathbf u,\mathbf v\rangle|^2\le\langle\mathbf u,\mathbf u\rangle\langle\mathbf v,\mathbf v\rangle\tag{49}
$$

Equality holds for linearly dependent vectors. This inequality is important in the treatment of quantum uncertainty relations.

**Triangle inequality:**

$$
\boxed{\|\mathbf u+\mathbf v\|\le\|\mathbf u\|+\|\mathbf v\|}\tag{50}
$$

The length of one side of a triangle cannot exceed the sum of the lengths of the other two sides.

**Reverse triangle inequality:**

$$
\boxed{|\|\mathbf u\|-\|\mathbf v\||\le\|\mathbf u-\mathbf v\|}\tag{51}
$$

### Worked example

For $\mathbf u=(1,2)$, $\mathbf v=(2,1)$, the inner product is 4 and both norms are $\sqrt5$. Therefore $4\le5$, verifying Cauchy–Schwarz. Also $\mathbf u+\mathbf v=(3,3)$ and $\|\mathbf u+\mathbf v\|=3\sqrt2\le2\sqrt5$, verifying the triangle inequality.

## Linear operators

An operator is a mathematical rule acting on a vector or function to produce another mathematical object. An operator $T$ is linear if it is additive and homogeneous, that is,

$$
T(\mathbf u+\mathbf v)=T(\mathbf u)+T(\mathbf v),\qquad T(a\mathbf u)=aT(\mathbf u)
$$

Combining these conditions,

$$
\boxed{T(a\mathbf u+b\mathbf v)=aT(\mathbf u)+bT(\mathbf v)}\tag{52}
$$

Examples include multiplication by a constant, differentiation and projection onto a fixed direction. For differentiation, $D(af+bg)=aDf+bDg$. For projection onto a unit vector $\mathbf e$, $P(\mathbf v)=\langle\mathbf e,\mathbf v\rangle\mathbf e$. Linearity of the inner product in its second argument gives $P(a\mathbf u+b\mathbf v)=aP(\mathbf u)+bP(\mathbf v)$.

A linear operator satisfies $T(0\mathbf v)=0T(\mathbf v)$, hence

$$
\boxed{T(\mathbf0)=\mathbf0}\tag{53}
$$

This condition is necessary but not sufficient for linearity. Rotations, reflections and differential operators are important examples in physics. In quantum mechanics the one-dimensional momentum operator $\hat p_x=-i\hbar\,d/dx$ is linear.

### Worked example

Determine whether $T(x,y)=(2x+y,x-y)$ is linear. For $\mathbf u=(x_1,y_1)$ and $\mathbf v=(x_2,y_2)$,

$$
\begin{aligned}T(a\mathbf u+b\mathbf v)={}&(2ax_1+2bx_2+ay_1+by_2,\\&ax_1+bx_2-ay_1-by_2)\\={}&aT(\mathbf u)+bT(\mathbf v)\end{aligned}
$$

Thus $T$ is linear. In contrast, $T(x,y)=(x+1,y)$ is not linear because $T(0,0)=(1,0)\ne(0,0)$.

## Orthogonality and orthonormality

Two nonzero vectors are orthogonal if

$$
\boxed{\langle\mathbf u,\mathbf v\rangle=0}\tag{54}
$$

A set of mutually orthogonal nonzero vectors is linearly independent. An orthogonal set in which every vector has unit norm is called orthonormal:

$$
\boxed{\langle\mathbf e_i,\mathbf e_j\rangle=\delta_{ij}}\tag{55}
$$

An orthonormal set spanning the space is an orthonormal basis. If $\mathbf v=\sum_i c_i\mathbf e_i$, taking the inner product with $\mathbf e_j$ gives

$$
\langle\mathbf e_j,\mathbf v\rangle=\sum_i c_i\langle\mathbf e_j,\mathbf e_i\rangle=\sum_i c_i\delta_{ji}=c_j
$$

$$
\boxed{c_j=\langle\mathbf e_j,\mathbf v\rangle}\tag{56}
$$

$$
\boxed{\mathbf v=\sum_i\langle\mathbf e_i,\mathbf v\rangle\mathbf e_i}\tag{57}
$$

For functions, the orthogonality condition is

$$
\boxed{\int_a^b f^*(x)g(x)\,dx=0}\tag{58}
$$

and the orthonormality condition is

$$
\boxed{\int_a^b\phi_m^*(x)\phi_n(x)\,dx=\delta_{mn}}\tag{59}
$$

**Worked example.** The vectors $(1,1)$ and $(1,-1)$ have inner product $1-1=0$ and norm $\sqrt2$ each. Their orthonormal forms are $\mathbf e_1=(1,1)/\sqrt2$ and $\mathbf e_2=(1,-1)/\sqrt2$.

## Gram–Schmidt orthogonalisation procedure

The process of converting a linearly independent set into a mutually orthogonal set spanning the same space is called orthogonalisation.

For independent vectors $\mathbf v_1,\ldots,\mathbf v_n$, retain the first vector:

$$
\boxed{\mathbf u_1=\mathbf v_1}\tag{60}
$$

Subtract the projection of $\mathbf v_2$ along $\mathbf u_1$:

$$
\boxed{\mathbf u_2=\mathbf v_2-\frac{\langle\mathbf u_1,\mathbf v_2\rangle}{\langle\mathbf u_1,\mathbf u_1\rangle}\mathbf u_1}\tag{61}
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 220" width="440" style="max-width:100%;height:auto" role="img" aria-label="Gram–Schmidt: removing the projection of v₂ along u₁" fill="none" stroke="currentColor" stroke-width="1.5" font-family="sans-serif" font-size="15"><line x1="70" y1="174" x2="335" y2="174" stroke-width="2"/><polygon points="335.00,174.00 325.00,178.50 325.00,169.50" fill="currentColor" stroke="none"/><line x1="70" y1="174" x2="237" y2="55" stroke-width="2"/><polygon points="237.00,55.00 231.47,64.47 226.24,57.14" fill="currentColor" stroke="none"/><line x1="70" y1="174" x2="237" y2="174" stroke-width="3"/><polygon points="237.00,174.00 227.00,178.50 227.00,169.50" fill="currentColor" stroke="none"/><line x1="70" y1="174" x2="70" y2="55" stroke-width="2"/><polygon points="70.00,55.00 74.50,65.00 65.50,65.00" fill="currentColor" stroke="none"/><line x1="237" y1="55" x2="237" y2="174" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="237" y1="55" x2="70" y2="55" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="237" y1="162" x2="249" y2="162" stroke-width="1.7"/><line x1="249" y1="162" x2="249" y2="174" stroke-width="1.7"/><text x="335" y="161" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">u₁</text><text x="238" y="43" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">v₂</text><text x="153" y="195" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">projection</text><text x="55" y="49" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">u₂</text><text x="250" y="111" fill="currentColor" stroke="none" text-anchor="start" font-size="15">u₂</text><text x="56" y="192" fill="currentColor" stroke="none" text-anchor="middle" font-size="15">O</text></svg>
<figcaption>Fig. 7. Gram–Schmidt: removing the projection of v₂ along u₁.</figcaption>
</figure>

Taking the inner product with $\mathbf u_1$,

$$
\begin{aligned}\langle\mathbf u_1,\mathbf u_2\rangle&=\langle\mathbf u_1,\mathbf v_2\rangle-\frac{\langle\mathbf u_1,\mathbf v_2\rangle}{\langle\mathbf u_1,\mathbf u_1\rangle}\langle\mathbf u_1,\mathbf u_1\rangle\\&=0\end{aligned}
$$

To construct the third vector, subtract both previously obtained projections:

$$
\boxed{\begin{aligned}\mathbf u_3=\mathbf v_3&-\frac{\langle\mathbf u_1,\mathbf v_3\rangle}{\langle\mathbf u_1,\mathbf u_1\rangle}\mathbf u_1\\&-\frac{\langle\mathbf u_2,\mathbf v_3\rangle}{\langle\mathbf u_2,\mathbf u_2\rangle}\mathbf u_2\end{aligned}}\tag{62}
$$

The general expression is

$$
\boxed{\mathbf u_k=\mathbf v_k-\sum_{j=1}^{k-1}\frac{\langle\mathbf u_j,\mathbf v_k\rangle}{\langle\mathbf u_j,\mathbf u_j\rangle}\mathbf u_j}\tag{63}
$$

Since the original vectors are independent, none of the resulting orthogonal vectors is zero. Normalise each to obtain an orthonormal set:

$$
\boxed{\mathbf e_k=\frac{\mathbf u_k}{\|\mathbf u_k\|}}\tag{64}
$$

### Worked examples

**Example 1.** Orthogonalise $(1,1)$ and $(1,0)$. First $\mathbf u_1=(1,1)$. Then

$$
\mathbf u_2=(1,0)-\frac12(1,1)=\left(\frac12,-\frac12\right)
$$

The norms are $\sqrt2$ and $1/\sqrt2$ respectively. The required orthonormal basis is

$$
\boxed{\mathbf e_1=\frac{(1,1)}{\sqrt2},\qquad\mathbf e_2=\frac{(1,-1)}{\sqrt2}}
$$

**Example 2.** Apply Gram–Schmidt to $(1,1,0)$, $(1,0,1)$ and $(1,0,0)$.

$$
\mathbf u_1=(1,1,0)
$$

$$
\mathbf u_2=(1,0,1)-\frac12(1,1,0)=\left(\frac12,-\frac12,1\right)
$$

Multiply $\mathbf u_2$ by 2 for convenience, giving $(1,-1,2)$. Then

$$
\begin{aligned}\mathbf u_3&=(1,0,0)-\frac12(1,1,0)-\frac16(1,-1,2)\\&=\left(\frac13,-\frac13,-\frac13\right)\end{aligned}
$$

Multiply by 3, giving $(1,-1,-1)$. The norms of the three rescaled vectors are $\sqrt2,\sqrt6,\sqrt3$. The orthonormal basis is

$$
\boxed{\mathbf e_1=\frac{(1,1,0)}{\sqrt2},\quad\mathbf e_2=\frac{(1,-1,2)}{\sqrt6},\quad\mathbf e_3=\frac{(1,-1,-1)}{\sqrt3}}
$$

## Questions

### Short Answer Questions (3 Marks)

1. Distinguish between scalars and vectors with suitable physical examples.
2. Define a unit vector. Obtain the unit vector along a given nonzero vector.
3. State the parallelogram law of vector addition.
4. Define the scalar product of two vectors. State its important properties.
5. Obtain the expression for the angle between two vectors using their scalar product.
6. Distinguish between the scalar projection and vector projection of a vector.
7. Explain the physical significance of the scalar product using the concept of work.
8. Define the vector product of two vectors. Explain the right-hand rule.
9. Write the Cartesian expression for the vector product of two vectors.
10. Explain the geometrical significance of the vector product.
11. Write the expressions for torque, angular momentum and magnetic force in vector form.
12. Distinguish between scalar and vector products.
13. Define the scalar triple product. State its cyclic property.
14. Explain the geometrical significance of the scalar triple product.
15. Write the condition for three vectors to be coplanar.
16. State the BAC–CAB rule for the vector triple product.
17. Explain the geometrical significance of the vector triple product.
18. Write the vector equation of a straight line passing through a given point and parallel to a given vector.
19. Write the vector equation of a plane passing through a given point and having a specified normal vector.
20. Write the vector and Cartesian equations of a sphere.
21. Write the expression for the perpendicular distance of a point from a straight line.
22. Write the expression for the perpendicular distance of a point from a plane.
23. What are skew lines? Write the expression for the shortest distance between them.
24. Define reciprocal vectors.
25. State the important properties of reciprocal vectors.
26. Define the Kronecker delta.
27. What is a vector space? Give two examples other than ordinary geometrical vectors.
28. Explain the meaning of closure under vector addition and scalar multiplication.
29. Define a linear combination and the span of a set of vectors.
30. Distinguish between linearly dependent and linearly independent vectors.
31. Define basis and dimension of a vector space.
32. Explain why the components of a vector depend on the choice of basis.
33. Define the inner product of two complex vectors.
34. State the important properties of an inner product.
35. Write the expression for the inner product of two functions.
36. Define the norm of a vector and explain normalisation.
37. State the Cauchy–Schwarz inequality.
38. State the triangle inequality and explain its geometrical significance.
39. Define a linear operator and give two examples.
40. Show that a linear operator maps the zero vector to the zero vector.
41. Distinguish between orthogonal and orthonormal sets of vectors.
42. Define an orthonormal basis.
43. Write the orthonormality condition for a set of functions.
44. What is Gram–Schmidt orthogonalisation?
45. Calculate the magnitude of the vector $3\hat{\mathbf i}-4\hat{\mathbf j}+12\hat{\mathbf k}$.
46. Calculate the angle between the vectors $(1,1,0)$ and $(1,-1,0)$.
47. Find the vector product of $\hat{\mathbf i}+\hat{\mathbf j}$ and $\hat{\mathbf j}+\hat{\mathbf k}$.
48. Find the equation of a sphere having centre $(1,2,-1)$ and radius 3 units.
49. Determine whether the vectors $(1,2,3)$ and $(2,4,6)$ are linearly independent.
50. Calculate the inner product of the complex vectors $(1,i)$ and $(i,1)$.
51. Find the norm of the complex vector $(3,4i)$.
52. Determine whether the vectors $(2,1)$ and $(1,-2)$ are orthogonal.

### Short Essay Questions (5 Marks)

1. Define the scalar product and obtain its Cartesian expression. Explain its physical significance using work.
2. Obtain the expression for the vector projection of one vector along another. Explain its geometrical meaning.
3. Define the vector product. Explain its geometrical significance using the area of a parallelogram.
4. Explain the physical significance of the vector product using torque and angular momentum.
5. Show that the magnitude of the scalar triple product gives the volume of a parallelepiped.
6. State the vector triple product identity and explain its application to rotational motion.
7. Obtain the vector and Cartesian equations of a straight line passing through two given points.
8. Obtain the equation of a plane passing through three non-collinear points.
9. Obtain the vector and Cartesian equations of a sphere with a specified centre and radius.
10. Derive the expression for the perpendicular distance of a point from a straight line.
11. Derive the expression for the perpendicular distance of a point from a plane.
12. Obtain the expression for the shortest distance between two skew lines.
13. Define reciprocal vectors and establish their important scalar-product relations.
14. Explain how reciprocal vectors can be used to resolve a vector along nonorthogonal basis vectors.
15. Explain the concept of a vector space and state its basic algebraic properties.
16. Explain linear dependence and linear independence with examples.
17. Explain basis and dimension of a vector space with examples.
18. Define the inner product for real and complex vectors and state its important properties.
19. Explain the inner product and orthogonality of functions with suitable examples.
20. Define the norm of a vector. State the Cauchy–Schwarz, triangle and reverse triangle inequalities.
21. Define a linear operator and show that differentiation is linear.
22. Show that projection onto a fixed direction is a linear operation.
23. Explain orthogonality and orthonormality. Obtain the components of a vector relative to an orthonormal basis.
24. Explain the Gram–Schmidt procedure for obtaining two mutually orthogonal vectors from two linearly independent vectors.
25. **Problem:** Given $\mathbf A=(2,-1,3)$ and $\mathbf B=(1,2,-1)$, calculate their scalar product and the angle between them.
26. **Problem:** Given $\mathbf A=(2,-1,3)$ and $\mathbf B=(1,2,-1)$, calculate their vector product and the area of their parallelogram.
27. **Problem:** Find the components of $\mathbf B=(3,4,1)$ parallel and perpendicular to $\mathbf A=(1,1,0)$.
28. **Problem:** Calculate the area of the triangle having vertices $(1,0,0)$, $(0,1,0)$ and $(0,0,1)$.
29. **Problem:** Calculate the scalar triple product of the vectors $(1,2,0)$, $(2,1,1)$ and $(0,1,2)$. Hence, determine whether the vectors are coplanar.
30. **Problem:** Obtain the equation of the plane passing through the points $(1,0,0)$, $(0,2,0)$ and $(0,0,3)$.
31. **Problem:** Find the perpendicular distance of $(2,1,3)$ from the line $\mathbf r=(1,0,1)+\lambda(1,2,2)$.
32. **Problem:** Find the reciprocal vectors corresponding to $\mathbf a=(2,0,0)$, $\mathbf b=(1,1,0)$ and $\mathbf c=(0,0,1)$.
33. **Problem:** Express the vector $(7,1)$ as a linear combination of the basis vectors $(2,1)$ and $(1,-1)$.
34. **Problem:** For $\mathbf u=(1+i,2)$ and $\mathbf v=(1,2i)$, calculate their inner product and verify the Cauchy–Schwarz inequality.
35. **Problem:** Show that the functions $f(x)=\sin x$ and $g(x)=\cos x$ are orthogonal over the interval $[0,\pi]$. Normalise both functions.
36. **Problem:** Examine whether the transformations $T_1(x,y)=(x+y,2x-y)$ and $T_2(x,y)=(x^2,y)$ are linear.
37. **Problem:** Using the Gram–Schmidt procedure, obtain an orthonormal basis from the vectors $(2,1)$ and $(1,2)$.
38. **Problem:** Obtain two mutually orthogonal unit vectors from the vectors $(1,1,1)$ and $(1,0,1)$.
39. Explain the algebraic properties of the scalar product of vectors with suitable examples.
40. Explain the algebraic properties of the vector product of vectors with suitable examples.
41. Derive the expressions for the three reciprocal basis vectors in terms of scalar and vector products.
42. Explain the reverse triangle inequality and its geometrical significance.
43. Describe the Gram–Schmidt procedure for constructing three mutually orthogonal vectors from three linearly independent vectors.
44. **Problem:** Given $\mathbf A=(1,2,2)$ and $\mathbf B=(2,-1,1)$, calculate the angle between them and the area of their parallelogram.
45. **Problem:** Given $\mathbf A=(1,2,2)$, $\mathbf B=(2,-1,1)$ and $\mathbf C=(1,1,-1)$, calculate the volume of the parallelepiped formed by them.
46. **Problem:** For $\mathbf A=(1,2,2)$, $\mathbf B=(2,-1,1)$ and $\mathbf C=(1,1,-1)$, calculate $\mathbf A\times(\mathbf B\times\mathbf C)$ using the vector triple product identity.
47. **Problem:** Find the reciprocal vectors of the basis $\mathbf a=(1,1,0)$, $\mathbf b=(0,1,1)$ and $\mathbf c=(1,0,1)$.
48. **Problem:** Given the reciprocal basis $\mathbf a^*=(1/2,1/2,-1/2)$, $\mathbf b^*=(-1/2,1/2,1/2)$ and $\mathbf c^*=(1/2,-1/2,1/2)$, determine the components of $\mathbf R=(3,4,5)$ relative to the original basis.
49. **Problem:** Apply Gram–Schmidt orthogonalisation to $(1,1,1)$, $(1,1,0)$ and $(1,0,0)$ to obtain three mutually orthogonal vectors. Normalise the resulting vectors.
50. **Problem:** Apply the Gram–Schmidt procedure to $f_1(x)=1$ and $f_2(x)=x$ on $[0,1]$, with $\langle f,g\rangle=\int_0^1 f(x)g(x)\,dx$. Obtain the two orthonormal functions.
