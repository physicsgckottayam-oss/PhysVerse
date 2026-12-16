---
course: Essential Mathematics for Physics
module: 3
title: Vector Calculus
---

# Module 3: Vector Calculus

In vector algebra, we study operations involving vectors such as addition, subtraction, scalar product and vector product. However, in many physical problems, vectors are not constant. Their magnitudes and directions may change with position or time.

For example, the velocity of a moving particle changes with time. The electric field surrounding a charged particle changes with position. The velocity of a flowing liquid may vary from one point to another.

The branch of mathematics that deals with the differentiation and integration of vectors and the spatial variation of scalar and vector quantities is called **vector calculus**. It provides essential mathematical tools for mechanics, fluid dynamics and electromagnetism.

## 3.1 Differentiation and integration of vectors

### Vector functions of a scalar variable

A vector whose components depend on a scalar variable is called a vector function of that variable. The position vector of a moving particle is an example:

$$
\mathbf r(t)=x(t)\hat{\mathbf i}+y(t)\hat{\mathbf j}+z(t)\hat{\mathbf k}\tag{1}
$$

Generally, a vector function of a scalar variable $u$ is

$$
\boxed{\mathbf A(u)=A_x(u)\hat{\mathbf i}+A_y(u)\hat{\mathbf j}+A_z(u)\hat{\mathbf k}}\tag{2}
$$

Both magnitude and direction may depend on $u$.

## Differentiation of a vector

As $t$ changes to $t+\Delta t$, the vector changes by $\Delta\mathbf A=\mathbf A(t+\Delta t)-\mathbf A(t)$. Its derivative is defined as

$$
\boxed{\frac{d\mathbf A}{dt}=\lim_{\Delta t\to0}\frac{\mathbf A(t+\Delta t)-\mathbf A(t)}{\Delta t}}\tag{3}
$$

provided the limit exists. The derivative is itself a vector. The Cartesian unit vectors have fixed directions, so their derivatives with respect to time vanish. Differentiating the components gives

$$
\boxed{\frac{d\mathbf A}{dt}=\frac{dA_x}{dt}\hat{\mathbf i}+\frac{dA_y}{dt}\hat{\mathbf j}+\frac{dA_z}{dt}\hat{\mathbf k}}\tag{4}
$$

Similarly,

$$
\boxed{\frac{d^2\mathbf A}{dt^2}=\frac{d^2A_x}{dt^2}\hat{\mathbf i}+\frac{d^2A_y}{dt^2}\hat{\mathbf j}+\frac{d^2A_z}{dt^2}\hat{\mathbf k}}\tag{5}
$$

These expressions assume fixed Cartesian coordinate axes.

### Physical significance: velocity and acceleration

The displacement of a particle during a small time interval is $\Delta\mathbf r=\mathbf r(t+\Delta t)-\mathbf r(t)$. The average velocity is $\Delta\mathbf r/\Delta t$. Taking the limit gives the instantaneous velocity:

$$
\boxed{\mathbf v=\frac{d\mathbf r}{dt}}\tag{6}
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290" width="400" style="max-width:100%;height:auto" role="img" aria-label="Position vectors at nearby points on a path. The tangent at P gives the direction of instantaneous velocity." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><polyline points="65.00,219.94 67.00,219.88 69.00,219.80 71.00,219.70 73.00,219.58 75.00,219.44 77.00,219.28 79.00,219.10 81.00,218.90 83.00,218.68 85.00,218.44 87.00,218.18 89.00,217.90 91.00,217.60 93.00,217.28 95.00,216.94 97.00,216.58 99.00,216.20 101.00,215.80 103.00,215.38 105.00,214.94 107.00,214.48 109.00,214.00 111.00,213.50 113.00,212.98 115.00,212.44 117.00,211.88 119.00,211.30 121.00,210.70 123.00,210.08 125.00,209.44 127.00,208.78 129.00,208.10 131.00,207.40 133.00,206.68 135.00,205.94 137.00,205.18 139.00,204.40 141.00,203.60 143.00,202.78 145.00,201.94 147.00,201.08 149.00,200.20 151.00,199.30 153.00,198.38 155.00,197.44 157.00,196.48 159.00,195.50 161.00,194.50 163.00,193.48 165.00,192.44 167.00,191.38 169.00,190.30 171.00,189.20 173.00,188.08 175.00,186.94 177.00,185.78 179.00,184.60 181.00,183.40 183.00,182.18 185.00,180.94 187.00,179.68 189.00,178.40 191.00,177.10 193.00,175.78 195.00,174.44 197.00,173.08 199.00,171.70 201.00,170.30 203.00,168.88 205.00,167.44 207.00,165.98 209.00,164.50 211.00,163.00 213.00,161.48 215.00,159.94 217.00,158.38 219.00,156.80 221.00,155.20 223.00,153.58 225.00,151.94 227.00,150.28 229.00,148.60 231.00,146.90 233.00,145.18 235.00,143.44 237.00,141.68 239.00,139.90 241.00,138.10 243.00,136.28 245.00,134.44 247.00,132.58 249.00,130.70 251.00,128.80 253.00,126.88 255.00,124.94 257.00,122.98 259.00,121.00 261.00,119.00 263.00,116.98 265.00,114.94 267.00,112.88 269.00,110.80 271.00,108.70 273.00,106.58 275.00,104.44 277.00,102.28 279.00,100.10 281.00,97.90 283.00,95.68 285.00,93.44 287.00,91.18 289.00,88.90 291.00,86.60 293.00,84.28 295.00,81.94 297.00,79.58 299.00,77.20 301.00,74.80 303.00,72.38 305.00,69.94 307.00,67.48 309.00,65.00 311.00,62.50 313.00,59.98 315.00,57.44 317.00,54.88 319.00,52.30" stroke-width="2"/><line x1="70.00" y1="70.00" x2="180.00" y2="184.00" stroke-width="1.6"/><polygon points="180.00,184.00 172.03,180.58 176.86,175.91" fill="currentColor" stroke="none"/><line x1="70.00" y1="70.00" x2="245.00" y2="134.44" stroke-width="1.6"/><polygon points="245.00,134.44 236.33,134.83 238.65,128.52" fill="currentColor" stroke="none"/><line x1="180.00" y1="184.00" x2="245.00" y2="134.44" stroke-width="1.6"/><polygon points="245.00,134.44 240.68,141.96 236.60,136.62" fill="currentColor" stroke="none"/><line x1="180.00" y1="184.00" x2="250.00" y2="142.00" stroke-width="1.6"/><polygon points="250.00,142.00 244.87,149.00 241.41,143.23" fill="currentColor" stroke="none"/><circle cx="180" cy="184.0" r="3" fill="currentColor" stroke="none"/><circle cx="245" cy="134.4375" r="3" fill="currentColor" stroke="none"/><text x="58" y="63" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">O</text><text x="168" y="195" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">P</text><text x="251" y="124" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">Q</text><text x="103" y="139" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">r(t)</text><text x="161" y="92" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">r(t+Δt)</text><text x="205" y="145" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">Δr</text><text x="286" y="153" fill="currentColor" stroke="none" font-size="13" text-anchor="middle">tangent</text><text x="324" y="47" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">path</text></svg>
<figcaption>Fig. 1. Position vectors at nearby points on a path. The tangent at P gives the direction of instantaneous velocity.</figcaption>
</figure>

The velocity, when nonzero, is directed along the tangent to the path. Acceleration is the rate of change of velocity:

$$
\boxed{\mathbf a=\frac{d\mathbf v}{dt}=\frac{d^2\mathbf r}{dt^2}}\tag{7}
$$

Their SI units are $\text{m s}^{-1}$ and $\text{m s}^{-2}$, respectively.

**Worked example.** A particle has position $\mathbf r(t)=2t^2\hat{\mathbf i}+3t\hat{\mathbf j}+t^3\hat{\mathbf k}$ in SI units. At $t=2$ s, find velocity and acceleration.

$$
\mathbf v=4t\hat{\mathbf i}+3\hat{\mathbf j}+3t^2\hat{\mathbf k}
$$

$$
\boxed{\mathbf v(2)=8\hat{\mathbf i}+3\hat{\mathbf j}+12\hat{\mathbf k}\ \text{m s}^{-1}}
$$

$$
\mathbf a=4\hat{\mathbf i}+6t\hat{\mathbf k}
$$

$$
\boxed{\mathbf a(2)=4\hat{\mathbf i}+12\hat{\mathbf k}\ \text{m s}^{-2}}
$$

## Differentiation of composite vector expressions

Let $\mathbf A,\mathbf B$ be differentiable vectors and $f$ a differentiable scalar function of $t$. The ordinary differentiation rules extend to vectors.

$$
\boxed{\frac{d}{dt}(\mathbf A+\mathbf B)=\frac{d\mathbf A}{dt}+\frac{d\mathbf B}{dt}}\tag{8}
$$

The same rule applies to subtraction. For the product of a scalar and a vector,

$$
\boxed{\frac{d}{dt}(f\mathbf A)=\frac{df}{dt}\mathbf A+f\frac{d\mathbf A}{dt}}\tag{9}
$$

The scalar product is $\mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z$. Differentiating each term by the product rule and collecting derivatives of $\mathbf A$ and $\mathbf B$ gives

$$
\boxed{\frac{d}{dt}(\mathbf A\cdot\mathbf B)=\frac{d\mathbf A}{dt}\cdot\mathbf B+\mathbf A\cdot\frac{d\mathbf B}{dt}}\tag{10}
$$

For the vector product,

$$
\boxed{\frac{d}{dt}(\mathbf A\times\mathbf B)=\frac{d\mathbf A}{dt}\times\mathbf B+\mathbf A\times\frac{d\mathbf B}{dt}}\tag{11}
$$

The order of vectors must be maintained. Applying the two product rules successively gives

$$
\boxed{\begin{aligned}\frac{d}{dt}[\mathbf A\cdot(\mathbf B\times\mathbf C)]={}&\frac{d\mathbf A}{dt}\cdot(\mathbf B\times\mathbf C)\\&+\mathbf A\cdot\left(\frac{d\mathbf B}{dt}\times\mathbf C\right)\\&+\mathbf A\cdot\left(\mathbf B\times\frac{d\mathbf C}{dt}\right)\end{aligned}}\tag{12}
$$

For a composite function $\mathbf A=\mathbf A(u)$ with $u=u(t)$, applying the chain rule to each component yields

$$
\boxed{\frac{d\mathbf A}{dt}=\frac{d\mathbf A}{du}\frac{du}{dt}}\tag{13}
$$

## Differentiation of a vector of constant magnitude

If $|\mathbf A|=A$ is constant, then $\mathbf A\cdot\mathbf A=A^2$ is constant. Differentiating,

$$
\frac{d\mathbf A}{dt}\cdot\mathbf A+\mathbf A\cdot\frac{d\mathbf A}{dt}=0
$$

Since the scalar product is commutative, $2\mathbf A\cdot d\mathbf A/dt=0$. Hence

$$
\boxed{\mathbf A\cdot\frac{d\mathbf A}{dt}=0}\tag{14}
$$

Thus the derivative of a vector of constant magnitude is perpendicular to it whenever the derivative is nonzero. In uniform circular motion the speed is constant, so $\mathbf v\cdot\mathbf a=0$.

### Application to angular momentum

For a particle about a fixed origin in an inertial frame, $\mathbf L=\mathbf r\times\mathbf p$. Differentiating and using Newton's second law $d\mathbf p/dt=\mathbf F$,

$$
\begin{aligned}\frac{d\mathbf L}{dt}&=\frac{d\mathbf r}{dt}\times\mathbf p+\mathbf r\times\frac{d\mathbf p}{dt}\\&=\mathbf v\times\mathbf p+\mathbf r\times\mathbf F\end{aligned}
$$

Since $\mathbf p=m\mathbf v$, the first cross product is zero. Torque is $\boldsymbol\tau=\mathbf r\times\mathbf F$. Thus

$$
\boxed{\frac{d\mathbf L}{dt}=\boldsymbol\tau}\tag{15}
$$

**Worked example.** Let $\mathbf A=t\hat{\mathbf i}+t^2\hat{\mathbf j}$ and $\mathbf B=t^2\hat{\mathbf i}+t\hat{\mathbf j}$. Their scalar product is $2t^3$ and cross product is $(t^2-t^4)\hat{\mathbf k}$. Therefore

$$
\boxed{\frac{d}{dt}(\mathbf A\cdot\mathbf B)=6t^2,\qquad\frac{d}{dt}(\mathbf A\times\mathbf B)=(2t-4t^3)\hat{\mathbf k}}
$$

## Differential of a vector

The differential describes the first-order change in a vector for an infinitesimal change of the independent variable:

$$
\boxed{d\mathbf A=\frac{d\mathbf A}{dt}\,dt}\tag{16}
$$

For a position vector, the infinitesimal displacement is

$$
\boxed{d\mathbf r=dx\hat{\mathbf i}+dy\hat{\mathbf j}+dz\hat{\mathbf k}}\tag{17}
$$

Its magnitude is obtained from $d\mathbf r\cdot d\mathbf r$:

$$
\boxed{ds=\sqrt{dx^2+dy^2+dz^2}}\tag{18}
$$

## Integration of vectors

Integration with respect to a scalar variable is performed component by component in fixed Cartesian coordinates:

$$
\boxed{\int\mathbf A(t)\,dt=\hat{\mathbf i}\int A_x(t)\,dt+\hat{\mathbf j}\int A_y(t)\,dt+\hat{\mathbf k}\int A_z(t)\,dt}\tag{19}
$$

The constants of indefinite integration form a constant vector. For definite integration,

$$
\boxed{\begin{aligned}\int_{t_1}^{t_2}\mathbf A\,dt={}&\hat{\mathbf i}\int_{t_1}^{t_2}A_x\,dt\\&+\hat{\mathbf j}\int_{t_1}^{t_2}A_y\,dt+\hat{\mathbf k}\int_{t_1}^{t_2}A_z\,dt\end{aligned}}\tag{20}
$$

Since $d\mathbf r=\mathbf v\,dt$, integration yields displacement:

$$
\boxed{\mathbf r(t_2)-\mathbf r(t_1)=\int_{t_1}^{t_2}\mathbf v\,dt}\tag{21}
$$

Similarly,

$$
\boxed{\mathbf v(t_2)-\mathbf v(t_1)=\int_{t_1}^{t_2}\mathbf a\,dt}\tag{22}
$$

From Newton's second law,

$$
\boxed{\int_{t_1}^{t_2}\mathbf F\,dt=\mathbf p(t_2)-\mathbf p(t_1)}\tag{23}
$$

The time integral of force is impulse, with SI unit N s.

**Worked example.** A particle has velocity $\mathbf v=2t\hat{\mathbf i}+3t^2\hat{\mathbf j}$ in SI units. From $t=0$ to 2 s,

$$
\begin{aligned}\Delta\mathbf r&=\int_0^2\mathbf v\,dt\\&=[t^2]_0^2\hat{\mathbf i}+[t^3]_0^2\hat{\mathbf j}\\&=\boxed{4\hat{\mathbf i}+8\hat{\mathbf j}\ \text{m}}\end{aligned}
$$

Its magnitude is $\sqrt{4^2+8^2}=4\sqrt5$ m. This need not equal the total distance travelled.

## Vector functions of several arguments

A quantity may depend on several independent variables, for example temperature $T(x,y,z,t)$ or fluid velocity $\mathbf v(x,y,z,t)$. A general vector function of position is

$$
\boxed{\mathbf A(x,y,z)=A_x(x,y,z)\hat{\mathbf i}+A_y(x,y,z)\hat{\mathbf j}+A_z(x,y,z)\hat{\mathbf k}}\tag{24}
$$

### Partial differentiation

The partial derivative with respect to one variable is obtained by keeping the other variables constant. For $f=x^2y+yz^2$,

$$
\frac{\partial f}{\partial x}=2xy,\quad\frac{\partial f}{\partial y}=x^2+z^2,\quad\frac{\partial f}{\partial z}=2yz
$$

For a vector function,

$$
\boxed{\frac{\partial\mathbf A}{\partial x}=\frac{\partial A_x}{\partial x}\hat{\mathbf i}+\frac{\partial A_y}{\partial x}\hat{\mathbf j}+\frac{\partial A_z}{\partial x}\hat{\mathbf k}}\tag{25}
$$

Similar expressions hold for $y$ and $z$.

### Total differential

For a differentiable scalar field $f(x,y,z)$,

$$
\boxed{df=\frac{\partial f}{\partial x}dx+\frac{\partial f}{\partial y}dy+\frac{\partial f}{\partial z}dz}\tag{26}
$$

For a vector field,

$$
\boxed{d\mathbf A=\frac{\partial\mathbf A}{\partial x}dx+\frac{\partial\mathbf A}{\partial y}dy+\frac{\partial\mathbf A}{\partial z}dz}\tag{27}
$$

If $x,y,z$ depend on time, dividing by $dt$ gives

$$
\boxed{\frac{d\mathbf A}{dt}=\frac{\partial\mathbf A}{\partial x}\frac{dx}{dt}+\frac{\partial\mathbf A}{\partial y}\frac{dy}{dt}+\frac{\partial\mathbf A}{\partial z}\frac{dz}{dt}}\tag{28}
$$

If $\mathbf A$ also depends explicitly on time, add $\partial\mathbf A/\partial t$.

## Representation of surfaces

A surface can often be represented by an implicit equation

$$
\boxed{f(x,y,z)=C}\tag{29}
$$

where $C$ is constant. For example $x^2+y^2+z^2=R^2$ represents a sphere, and $x+y+z=3$ a plane. Such a surface is called a level surface.

### Parametric representation of a surface

A surface requires two independent parameters $u,v$:

$$
\boxed{\mathbf r(u,v)=x(u,v)\hat{\mathbf i}+y(u,v)\hat{\mathbf j}+z(u,v)\hat{\mathbf k}}\tag{30}
$$

Keeping one parameter constant and varying the other traces a curve on the surface. The vectors $\partial\mathbf r/\partial u$ and $\partial\mathbf r/\partial v$ are tangent vectors. At a regular point, their cross product is normal to the tangent plane:

$$
\boxed{\mathbf N=\frac{\partial\mathbf r}{\partial u}\times\frac{\partial\mathbf r}{\partial v}}\tag{31}
$$

$$
\boxed{\hat{\mathbf n}=\frac{\mathbf N}{|\mathbf N|}}\tag{32}
$$

The opposite direction is also a unit normal. This result is useful in surface integrals.

**Worked example.** For $\mathbf r(u,v)=u\hat{\mathbf i}+v\hat{\mathbf j}+(u+v)\hat{\mathbf k}$, the tangent vectors are $\hat{\mathbf i}+\hat{\mathbf k}$ and $\hat{\mathbf j}+\hat{\mathbf k}$.

$$
\mathbf N=(\hat{\mathbf i}+\hat{\mathbf k})\times(\hat{\mathbf j}+\hat{\mathbf k})=-\hat{\mathbf i}-\hat{\mathbf j}+\hat{\mathbf k}
$$

Hence $\hat{\mathbf n}=(-\hat{\mathbf i}-\hat{\mathbf j}+\hat{\mathbf k})/\sqrt3$.

## Scalar and vector fields

A field assigns a physical quantity to every point in a region of space. It may also depend on time. A scalar field assigns a scalar quantity, such as temperature, pressure, mass density or electric potential. For example $T=T_0+\alpha z$, where $\alpha$ has SI unit $\text{K m}^{-1}$, describes temperature varying with height.

A vector field assigns a vector to every point, such as an electric field, magnetic field, gravitational field or fluid velocity:

$$
\boxed{\mathbf F(x,y,z)=F_x\hat{\mathbf i}+F_y\hat{\mathbf j}+F_z\hat{\mathbf k}}\tag{33}
$$

For example $\mathbf v=\alpha x\hat{\mathbf i}+\alpha y\hat{\mathbf j}$ describes a two-dimensional velocity field, with $\alpha$ in $\text{s}^{-1}$. A field can be represented by arrows whose directions and lengths indicate its values.

## 3.2 Vector differential operators

## Del operator

The del or nabla operator in Cartesian coordinates is

$$
\boxed{\nabla=\hat{\mathbf i}\frac\partial{\partial x}+\hat{\mathbf j}\frac\partial{\partial y}+\hat{\mathbf k}\frac\partial{\partial z}}\tag{34}
$$

It resembles a vector but its components are partial differentiation operators acting on the quantity that follows it.

| Operation | Input | Result |
|---|---|---|
| Gradient $\nabla f$ | Scalar | Vector |
| Divergence $\nabla\cdot\mathbf F$ | Vector | Scalar |
| Curl $\nabla\times\mathbf F$ | Vector | Vector |

## Gradient of a scalar field

The gradient describes spatial variation of a scalar field $f$:

$$
\boxed{\operatorname{grad}f=\nabla f=\hat{\mathbf i}\frac{\partial f}{\partial x}+\hat{\mathbf j}\frac{\partial f}{\partial y}+\hat{\mathbf k}\frac{\partial f}{\partial z}}\tag{35}
$$

It points in the direction of most rapid increase, and its magnitude gives the maximum rate of increase per unit distance. The gradient of temperature has unit $\text{K m}^{-1}$.

### Directional derivative of a scalar field

Using the expression for the total differential and the definition of gradient,

$$
\boxed{df=\nabla f\cdot d\mathbf r}\tag{36}
$$

For displacement $d\mathbf r=\hat{\mathbf n}\,ds$, substitute and divide by $ds$:

$$
\boxed{\frac{df}{ds}=\nabla f\cdot\hat{\mathbf n}}\tag{37}
$$

This is the directional derivative along the unit vector $\hat{\mathbf n}$. If the angle between the gradient and this unit vector is $\theta$,

$$
\frac{df}{ds}=|\nabla f|\cos\theta\tag{38}
$$

The maximum value of $\cos\theta$ is 1, attained at $\theta=0$. Hence

$$
\boxed{\left(\frac{df}{ds}\right)_{\max}=|\nabla f|}\tag{39}
$$

The maximum increase is along the gradient, and maximum decrease is opposite to it, provided the gradient is nonzero.

### Gradient is normal to a level surface

On a surface $f=C$, a tangential displacement leaves $f$ unchanged, so $df=0$. Thus $\nabla f\cdot d\mathbf r=0$ for every tangential displacement. Therefore,

$$
\boxed{\nabla f\text{ is normal to }f=C}\tag{40}
$$

at regular points where the gradient is nonzero. A unit normal is

$$
\boxed{\hat{\mathbf n}=\frac{\nabla f}{|\nabla f|}}\tag{41}
$$

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300" width="360" style="max-width:100%;height:auto" role="img" aria-label="Gradient vectors are directed towards increasing values of a scalar field and are normal to its level curves." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><circle cx="180" cy="150" r="38"/><circle cx="180" cy="150" r="76"/><circle cx="180" cy="150" r="114"/><line x1="245.82" y1="112.00" x2="273.53" y2="96.00" stroke-width="2"/><polygon points="273.53,96.00 268.28,102.91 264.92,97.09" fill="currentColor" stroke="none"/><line x1="114.18" y1="112.00" x2="86.47" y2="96.00" stroke-width="2"/><polygon points="86.47,96.00 95.08,97.09 91.72,102.91" fill="currentColor" stroke="none"/><line x1="142.00" y1="215.82" x2="126.00" y2="243.53" stroke-width="2"/><polygon points="126.00,243.53 127.09,234.92 132.91,238.28" fill="currentColor" stroke="none"/><circle cx="180" cy="150" r="2.5" fill="currentColor" stroke="none"/><text x="305" y="101" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">grad f</text><text x="180" y="103" fill="currentColor" stroke="none" font-size="12" text-anchor="middle">f = 1</text><text x="180" y="65" fill="currentColor" stroke="none" font-size="12" text-anchor="middle">f = 4</text><text x="180" y="27" fill="currentColor" stroke="none" font-size="12" text-anchor="middle">f = 9</text><text x="180" y="285" fill="currentColor" stroke="none" font-size="15" text-anchor="middle">f = x² + y²</text></svg>
<figcaption>Fig. 2. Gradient vectors are directed towards increasing values of a scalar field and are normal to its level curves.</figcaption>
</figure>

For $f=x^2+y^2$, the level curves are circles and $\nabla f=2x\hat{\mathbf i}+2y\hat{\mathbf j}$ points radially outwards. It is perpendicular to the level curves.

## Physical significance of the gradient

Fourier's law for an isotropic material gives the heat flux $\mathbf q=-\kappa\nabla T$, where $\kappa$ is thermal conductivity. Heat flows from higher towards lower temperature. The electrostatic field is $\mathbf E=-\nabla V$, directed towards most rapid decrease of electric potential. It is normal to equipotential surfaces where nonzero. A conservative force is $\mathbf F=-\nabla U$, where $U$ is potential energy.

### Worked examples

**Example 1.** Find the gradient of $f=x^2y+yz^2$ at $(1,2,3)$ and its maximum rate of increase.

$$
\nabla f=2xy\hat{\mathbf i}+(x^2+z^2)\hat{\mathbf j}+2yz\hat{\mathbf k}
$$

At the given point,

$$
\boxed{\nabla f=4\hat{\mathbf i}+10\hat{\mathbf j}+12\hat{\mathbf k}}
$$

$$
|\nabla f|=\sqrt{16+100+144}=\boxed{2\sqrt{65}}
$$

**Example 2.** For $f=x^2+y^2+z^2$, find the directional derivative at $(1,2,2)$ along $\mathbf A=2\hat{\mathbf i}+\hat{\mathbf j}+2\hat{\mathbf k}$. At that point, $\nabla f=2\hat{\mathbf i}+4\hat{\mathbf j}+4\hat{\mathbf k}$. The unit direction vector is $\mathbf A/3$. Hence

$$
\frac{df}{ds}=\frac13(2\cdot2+4\cdot1+4\cdot2)=\boxed{\frac{16}3}
$$

## Divergence of a vector field

The divergence describes the tendency of a field to spread out from or converge towards a point. For $\mathbf F=F_x\hat{\mathbf i}+F_y\hat{\mathbf j}+F_z\hat{\mathbf k}$, take the scalar product of $\nabla$ and $\mathbf F$. The Cartesian unit vectors are mutually perpendicular, giving

$$
\boxed{\operatorname{div}\mathbf F=\nabla\cdot\mathbf F=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}}\tag{42}
$$

Divergence is a scalar. It measures the net outward flux per unit volume in the limit of a small enclosed volume. Positive divergence indicates a source-like local behaviour, negative divergence a sink-like behaviour, and zero divergence means that local inward and outward fluxes balance. The field itself need not vanish.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 670 220" width="670" style="max-width:100%;height:auto" role="img" aria-label="Illustrative vector fields with positive, negative and zero divergence. Dashed squares represent small regions." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><rect x="82" y="72" width="66" height="66" stroke-dasharray="4 4"/><line x1="55.00" y1="165.00" x2="35.00" y2="185.00" stroke-width="1.2"/><polygon points="35.00,185.00 38.28,176.97 43.03,181.72" fill="currentColor" stroke="none"/><line x1="55.00" y1="135.00" x2="35.00" y2="145.00" stroke-width="1.2"/><polygon points="35.00,145.00 40.53,138.56 43.47,144.44" fill="currentColor" stroke="none"/><line x1="55.00" y1="105.00" x2="35.00" y2="105.00" stroke-width="1.2"/><polygon points="35.00,105.00 42.00,102.06 42.00,107.94" fill="currentColor" stroke="none"/><line x1="55.00" y1="75.00" x2="35.00" y2="65.00" stroke-width="1.2"/><polygon points="35.00,65.00 43.47,65.56 40.53,71.44" fill="currentColor" stroke="none"/><line x1="55.00" y1="45.00" x2="35.00" y2="25.00" stroke-width="1.2"/><polygon points="35.00,25.00 43.03,28.28 38.28,33.03" fill="currentColor" stroke="none"/><line x1="85.00" y1="165.00" x2="75.00" y2="185.00" stroke-width="1.2"/><polygon points="75.00,185.00 75.56,176.53 81.44,179.47" fill="currentColor" stroke="none"/><line x1="85.00" y1="135.00" x2="75.00" y2="145.00" stroke-width="1.2"/><polygon points="75.00,145.00 77.03,140.03 79.97,142.97" fill="currentColor" stroke="none"/><line x1="85.00" y1="105.00" x2="75.00" y2="105.00" stroke-width="1.2"/><polygon points="75.00,105.00 78.50,103.53 78.50,106.47" fill="currentColor" stroke="none"/><line x1="85.00" y1="75.00" x2="75.00" y2="65.00" stroke-width="1.2"/><polygon points="75.00,65.00 79.97,67.03 77.03,69.97" fill="currentColor" stroke="none"/><line x1="85.00" y1="45.00" x2="75.00" y2="25.00" stroke-width="1.2"/><polygon points="75.00,25.00 81.44,30.53 75.56,33.47" fill="currentColor" stroke="none"/><line x1="115.00" y1="165.00" x2="115.00" y2="185.00" stroke-width="1.2"/><polygon points="115.00,185.00 112.06,178.00 117.94,178.00" fill="currentColor" stroke="none"/><line x1="115.00" y1="135.00" x2="115.00" y2="145.00" stroke-width="1.2"/><polygon points="115.00,145.00 113.53,141.50 116.47,141.50" fill="currentColor" stroke="none"/><circle cx="115" cy="105" r="2" fill="currentColor" stroke="none"/><line x1="115.00" y1="75.00" x2="115.00" y2="65.00" stroke-width="1.2"/><polygon points="115.00,65.00 116.47,68.50 113.53,68.50" fill="currentColor" stroke="none"/><line x1="115.00" y1="45.00" x2="115.00" y2="25.00" stroke-width="1.2"/><polygon points="115.00,25.00 117.94,32.00 112.06,32.00" fill="currentColor" stroke="none"/><line x1="145.00" y1="165.00" x2="155.00" y2="185.00" stroke-width="1.2"/><polygon points="155.00,185.00 148.56,179.47 154.44,176.53" fill="currentColor" stroke="none"/><line x1="145.00" y1="135.00" x2="155.00" y2="145.00" stroke-width="1.2"/><polygon points="155.00,145.00 150.03,142.97 152.97,140.03" fill="currentColor" stroke="none"/><line x1="145.00" y1="105.00" x2="155.00" y2="105.00" stroke-width="1.2"/><polygon points="155.00,105.00 151.50,106.47 151.50,103.53" fill="currentColor" stroke="none"/><line x1="145.00" y1="75.00" x2="155.00" y2="65.00" stroke-width="1.2"/><polygon points="155.00,65.00 152.97,69.97 150.03,67.03" fill="currentColor" stroke="none"/><line x1="145.00" y1="45.00" x2="155.00" y2="25.00" stroke-width="1.2"/><polygon points="155.00,25.00 154.44,33.47 148.56,30.53" fill="currentColor" stroke="none"/><line x1="175.00" y1="165.00" x2="195.00" y2="185.00" stroke-width="1.2"/><polygon points="195.00,185.00 186.97,181.72 191.72,176.97" fill="currentColor" stroke="none"/><line x1="175.00" y1="135.00" x2="195.00" y2="145.00" stroke-width="1.2"/><polygon points="195.00,145.00 186.53,144.44 189.47,138.56" fill="currentColor" stroke="none"/><line x1="175.00" y1="105.00" x2="195.00" y2="105.00" stroke-width="1.2"/><polygon points="195.00,105.00 188.00,107.94 188.00,102.06" fill="currentColor" stroke="none"/><line x1="175.00" y1="75.00" x2="195.00" y2="65.00" stroke-width="1.2"/><polygon points="195.00,65.00 189.47,71.44 186.53,65.56" fill="currentColor" stroke="none"/><line x1="175.00" y1="45.00" x2="195.00" y2="25.00" stroke-width="1.2"/><polygon points="195.00,25.00 191.72,33.03 186.97,28.28" fill="currentColor" stroke="none"/><text x="115" y="205" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">Positive divergence</text><rect x="302" y="72" width="66" height="66" stroke-dasharray="4 4"/><line x1="275.00" y1="165.00" x2="295.00" y2="145.00" stroke-width="1.2"/><polygon points="295.00,145.00 291.72,153.03 286.97,148.28" fill="currentColor" stroke="none"/><line x1="275.00" y1="135.00" x2="295.00" y2="125.00" stroke-width="1.2"/><polygon points="295.00,125.00 289.47,131.44 286.53,125.56" fill="currentColor" stroke="none"/><line x1="275.00" y1="105.00" x2="295.00" y2="105.00" stroke-width="1.2"/><polygon points="295.00,105.00 288.00,107.94 288.00,102.06" fill="currentColor" stroke="none"/><line x1="275.00" y1="75.00" x2="295.00" y2="85.00" stroke-width="1.2"/><polygon points="295.00,85.00 286.53,84.44 289.47,78.56" fill="currentColor" stroke="none"/><line x1="275.00" y1="45.00" x2="295.00" y2="65.00" stroke-width="1.2"/><polygon points="295.00,65.00 286.97,61.72 291.72,56.97" fill="currentColor" stroke="none"/><line x1="305.00" y1="165.00" x2="315.00" y2="145.00" stroke-width="1.2"/><polygon points="315.00,145.00 314.44,153.47 308.56,150.53" fill="currentColor" stroke="none"/><line x1="305.00" y1="135.00" x2="315.00" y2="125.00" stroke-width="1.2"/><polygon points="315.00,125.00 312.97,129.97 310.03,127.03" fill="currentColor" stroke="none"/><line x1="305.00" y1="105.00" x2="315.00" y2="105.00" stroke-width="1.2"/><polygon points="315.00,105.00 311.50,106.47 311.50,103.53" fill="currentColor" stroke="none"/><line x1="305.00" y1="75.00" x2="315.00" y2="85.00" stroke-width="1.2"/><polygon points="315.00,85.00 310.03,82.97 312.97,80.03" fill="currentColor" stroke="none"/><line x1="305.00" y1="45.00" x2="315.00" y2="65.00" stroke-width="1.2"/><polygon points="315.00,65.00 308.56,59.47 314.44,56.53" fill="currentColor" stroke="none"/><line x1="335.00" y1="165.00" x2="335.00" y2="145.00" stroke-width="1.2"/><polygon points="335.00,145.00 337.94,152.00 332.06,152.00" fill="currentColor" stroke="none"/><line x1="335.00" y1="135.00" x2="335.00" y2="125.00" stroke-width="1.2"/><polygon points="335.00,125.00 336.47,128.50 333.53,128.50" fill="currentColor" stroke="none"/><circle cx="335" cy="105" r="2" fill="currentColor" stroke="none"/><line x1="335.00" y1="75.00" x2="335.00" y2="85.00" stroke-width="1.2"/><polygon points="335.00,85.00 333.53,81.50 336.47,81.50" fill="currentColor" stroke="none"/><line x1="335.00" y1="45.00" x2="335.00" y2="65.00" stroke-width="1.2"/><polygon points="335.00,65.00 332.06,58.00 337.94,58.00" fill="currentColor" stroke="none"/><line x1="365.00" y1="165.00" x2="355.00" y2="145.00" stroke-width="1.2"/><polygon points="355.00,145.00 361.44,150.53 355.56,153.47" fill="currentColor" stroke="none"/><line x1="365.00" y1="135.00" x2="355.00" y2="125.00" stroke-width="1.2"/><polygon points="355.00,125.00 359.97,127.03 357.03,129.97" fill="currentColor" stroke="none"/><line x1="365.00" y1="105.00" x2="355.00" y2="105.00" stroke-width="1.2"/><polygon points="355.00,105.00 358.50,103.53 358.50,106.47" fill="currentColor" stroke="none"/><line x1="365.00" y1="75.00" x2="355.00" y2="85.00" stroke-width="1.2"/><polygon points="355.00,85.00 357.03,80.03 359.97,82.97" fill="currentColor" stroke="none"/><line x1="365.00" y1="45.00" x2="355.00" y2="65.00" stroke-width="1.2"/><polygon points="355.00,65.00 355.56,56.53 361.44,59.47" fill="currentColor" stroke="none"/><line x1="395.00" y1="165.00" x2="375.00" y2="145.00" stroke-width="1.2"/><polygon points="375.00,145.00 383.03,148.28 378.28,153.03" fill="currentColor" stroke="none"/><line x1="395.00" y1="135.00" x2="375.00" y2="125.00" stroke-width="1.2"/><polygon points="375.00,125.00 383.47,125.56 380.53,131.44" fill="currentColor" stroke="none"/><line x1="395.00" y1="105.00" x2="375.00" y2="105.00" stroke-width="1.2"/><polygon points="375.00,105.00 382.00,102.06 382.00,107.94" fill="currentColor" stroke="none"/><line x1="395.00" y1="75.00" x2="375.00" y2="85.00" stroke-width="1.2"/><polygon points="375.00,85.00 380.53,78.56 383.47,84.44" fill="currentColor" stroke="none"/><line x1="395.00" y1="45.00" x2="375.00" y2="65.00" stroke-width="1.2"/><polygon points="375.00,65.00 378.28,56.97 383.03,61.72" fill="currentColor" stroke="none"/><text x="335" y="205" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">Negative divergence</text><rect x="522" y="72" width="66" height="66" stroke-dasharray="4 4"/><line x1="495.00" y1="165.00" x2="515.00" y2="165.00" stroke-width="1.2"/><polygon points="515.00,165.00 508.00,167.94 508.00,162.06" fill="currentColor" stroke="none"/><line x1="495.00" y1="135.00" x2="515.00" y2="135.00" stroke-width="1.2"/><polygon points="515.00,135.00 508.00,137.94 508.00,132.06" fill="currentColor" stroke="none"/><line x1="495.00" y1="105.00" x2="515.00" y2="105.00" stroke-width="1.2"/><polygon points="515.00,105.00 508.00,107.94 508.00,102.06" fill="currentColor" stroke="none"/><line x1="495.00" y1="75.00" x2="515.00" y2="75.00" stroke-width="1.2"/><polygon points="515.00,75.00 508.00,77.94 508.00,72.06" fill="currentColor" stroke="none"/><line x1="495.00" y1="45.00" x2="515.00" y2="45.00" stroke-width="1.2"/><polygon points="515.00,45.00 508.00,47.94 508.00,42.06" fill="currentColor" stroke="none"/><line x1="525.00" y1="165.00" x2="545.00" y2="165.00" stroke-width="1.2"/><polygon points="545.00,165.00 538.00,167.94 538.00,162.06" fill="currentColor" stroke="none"/><line x1="525.00" y1="135.00" x2="545.00" y2="135.00" stroke-width="1.2"/><polygon points="545.00,135.00 538.00,137.94 538.00,132.06" fill="currentColor" stroke="none"/><line x1="525.00" y1="105.00" x2="545.00" y2="105.00" stroke-width="1.2"/><polygon points="545.00,105.00 538.00,107.94 538.00,102.06" fill="currentColor" stroke="none"/><line x1="525.00" y1="75.00" x2="545.00" y2="75.00" stroke-width="1.2"/><polygon points="545.00,75.00 538.00,77.94 538.00,72.06" fill="currentColor" stroke="none"/><line x1="525.00" y1="45.00" x2="545.00" y2="45.00" stroke-width="1.2"/><polygon points="545.00,45.00 538.00,47.94 538.00,42.06" fill="currentColor" stroke="none"/><line x1="555.00" y1="165.00" x2="575.00" y2="165.00" stroke-width="1.2"/><polygon points="575.00,165.00 568.00,167.94 568.00,162.06" fill="currentColor" stroke="none"/><line x1="555.00" y1="135.00" x2="575.00" y2="135.00" stroke-width="1.2"/><polygon points="575.00,135.00 568.00,137.94 568.00,132.06" fill="currentColor" stroke="none"/><line x1="555.00" y1="105.00" x2="575.00" y2="105.00" stroke-width="1.2"/><polygon points="575.00,105.00 568.00,107.94 568.00,102.06" fill="currentColor" stroke="none"/><line x1="555.00" y1="75.00" x2="575.00" y2="75.00" stroke-width="1.2"/><polygon points="575.00,75.00 568.00,77.94 568.00,72.06" fill="currentColor" stroke="none"/><line x1="555.00" y1="45.00" x2="575.00" y2="45.00" stroke-width="1.2"/><polygon points="575.00,45.00 568.00,47.94 568.00,42.06" fill="currentColor" stroke="none"/><line x1="585.00" y1="165.00" x2="605.00" y2="165.00" stroke-width="1.2"/><polygon points="605.00,165.00 598.00,167.94 598.00,162.06" fill="currentColor" stroke="none"/><line x1="585.00" y1="135.00" x2="605.00" y2="135.00" stroke-width="1.2"/><polygon points="605.00,135.00 598.00,137.94 598.00,132.06" fill="currentColor" stroke="none"/><line x1="585.00" y1="105.00" x2="605.00" y2="105.00" stroke-width="1.2"/><polygon points="605.00,105.00 598.00,107.94 598.00,102.06" fill="currentColor" stroke="none"/><line x1="585.00" y1="75.00" x2="605.00" y2="75.00" stroke-width="1.2"/><polygon points="605.00,75.00 598.00,77.94 598.00,72.06" fill="currentColor" stroke="none"/><line x1="585.00" y1="45.00" x2="605.00" y2="45.00" stroke-width="1.2"/><polygon points="605.00,45.00 598.00,47.94 598.00,42.06" fill="currentColor" stroke="none"/><line x1="615.00" y1="165.00" x2="635.00" y2="165.00" stroke-width="1.2"/><polygon points="635.00,165.00 628.00,167.94 628.00,162.06" fill="currentColor" stroke="none"/><line x1="615.00" y1="135.00" x2="635.00" y2="135.00" stroke-width="1.2"/><polygon points="635.00,135.00 628.00,137.94 628.00,132.06" fill="currentColor" stroke="none"/><line x1="615.00" y1="105.00" x2="635.00" y2="105.00" stroke-width="1.2"/><polygon points="635.00,105.00 628.00,107.94 628.00,102.06" fill="currentColor" stroke="none"/><line x1="615.00" y1="75.00" x2="635.00" y2="75.00" stroke-width="1.2"/><polygon points="635.00,75.00 628.00,77.94 628.00,72.06" fill="currentColor" stroke="none"/><line x1="615.00" y1="45.00" x2="635.00" y2="45.00" stroke-width="1.2"/><polygon points="635.00,45.00 628.00,47.94 628.00,42.06" fill="currentColor" stroke="none"/><text x="555" y="205" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">Zero divergence</text></svg>
<figcaption>Fig. 3. Illustrative vector fields with positive, negative and zero divergence. Dashed squares represent small regions.</figcaption>
</figure>

## Solenoidal vector fields

A field whose divergence vanishes throughout a region is called solenoidal:

$$
\boxed{\nabla\cdot\mathbf F=0}\tag{43}
$$

For example, Gauss's law for magnetism states $\nabla\cdot\mathbf B=0$. In fluid dynamics, $\nabla\cdot\mathbf v$ is the local fractional rate of expansion of a small fluid element, with SI unit $\text{s}^{-1}$. In incompressible flow $\nabla\cdot\mathbf v=0$.

Gauss's law in differential form for the electric field is $\nabla\cdot\mathbf E=\rho_e/\varepsilon_0$, where $\rho_e$ is charge density and $\varepsilon_0$ the permittivity of free space. Positive charge acts as a source and negative charge as a sink. In a charge-free region the divergence is zero, but the electric field need not be zero.

### Worked examples

**Example 1.** For $\mathbf F=x^2\hat{\mathbf i}+xy\hat{\mathbf j}+yz\hat{\mathbf k}$,

$$
\nabla\cdot\mathbf F=\frac{\partial x^2}{\partial x}+\frac{\partial(xy)}{\partial y}+\frac{\partial(yz)}{\partial z}=2x+x+y=3x+y
$$

At $(1,2,3)$ the divergence is $\boxed5$.

**Example 2.** For $\mathbf F=2x\hat{\mathbf i}+3y\hat{\mathbf j}-5z\hat{\mathbf k}$, the divergence is $2+3-5=0$. The field is solenoidal.

## Curl of a vector field

The curl describes the local rotational or circulating nature of a vector field:

$$
\boxed{\operatorname{curl}\mathbf F=\nabla\times\mathbf F}\tag{44}
$$

In Cartesian coordinates,

$$
\boxed{\nabla\times\mathbf F=\begin{vmatrix}\hat{\mathbf i}&\hat{\mathbf j}&\hat{\mathbf k}\\\partial/\partial x&\partial/\partial y&\partial/\partial z\\F_x&F_y&F_z\end{vmatrix}}\tag{45}
$$

Expanding,

$$
\boxed{\begin{aligned}\nabla\times\mathbf F={}&\left(\frac{\partial F_z}{\partial y}-\frac{\partial F_y}{\partial z}\right)\hat{\mathbf i}\\&+\left(\frac{\partial F_x}{\partial z}-\frac{\partial F_z}{\partial x}\right)\hat{\mathbf j}\\&+\left(\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}\right)\hat{\mathbf k}\end{aligned}}\tag{46}
$$

Curl is a vector. A small paddle wheel placed in flowing fluid may rotate because of velocity differences around it. The curl describes local rotation. Its component along a direction measures circulation per unit area around an infinitesimal loop perpendicular to that direction. Its direction follows the right-hand rule.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 410 250" width="410" style="max-width:100%;height:auto" role="img" aria-label="A circulating field has nonzero curl. The curl of this field is directed out of the plane, along +z." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="101.00" y1="189.00" x2="121.00" y2="209.00" stroke-width="1.3"/><polygon points="121.00,209.00 112.97,205.72 117.72,200.97" fill="currentColor" stroke="none"/><line x1="101.00" y1="157.00" x2="111.00" y2="177.00" stroke-width="1.3"/><polygon points="111.00,177.00 104.56,171.47 110.44,168.53" fill="currentColor" stroke="none"/><line x1="101.00" y1="125.00" x2="101.00" y2="145.00" stroke-width="1.3"/><polygon points="101.00,145.00 98.06,138.00 103.94,138.00" fill="currentColor" stroke="none"/><line x1="101.00" y1="93.00" x2="91.00" y2="113.00" stroke-width="1.3"/><polygon points="91.00,113.00 91.56,104.53 97.44,107.47" fill="currentColor" stroke="none"/><line x1="101.00" y1="61.00" x2="81.00" y2="81.00" stroke-width="1.3"/><polygon points="81.00,81.00 84.28,72.97 89.03,77.72" fill="currentColor" stroke="none"/><line x1="133.00" y1="189.00" x2="153.00" y2="199.00" stroke-width="1.3"/><polygon points="153.00,199.00 144.53,198.44 147.47,192.56" fill="currentColor" stroke="none"/><line x1="133.00" y1="157.00" x2="143.00" y2="167.00" stroke-width="1.3"/><polygon points="143.00,167.00 138.03,164.97 140.97,162.03" fill="currentColor" stroke="none"/><line x1="133.00" y1="125.00" x2="133.00" y2="135.00" stroke-width="1.3"/><polygon points="133.00,135.00 131.53,131.50 134.47,131.50" fill="currentColor" stroke="none"/><line x1="133.00" y1="93.00" x2="123.00" y2="103.00" stroke-width="1.3"/><polygon points="123.00,103.00 125.03,98.03 127.97,100.97" fill="currentColor" stroke="none"/><line x1="133.00" y1="61.00" x2="113.00" y2="71.00" stroke-width="1.3"/><polygon points="113.00,71.00 118.53,64.56 121.47,70.44" fill="currentColor" stroke="none"/><line x1="165.00" y1="189.00" x2="185.00" y2="189.00" stroke-width="1.3"/><polygon points="185.00,189.00 178.00,191.94 178.00,186.06" fill="currentColor" stroke="none"/><line x1="165.00" y1="157.00" x2="175.00" y2="157.00" stroke-width="1.3"/><polygon points="175.00,157.00 171.50,158.47 171.50,155.53" fill="currentColor" stroke="none"/><circle cx="165" cy="125" r="2" fill="currentColor" stroke="none"/><line x1="165.00" y1="93.00" x2="155.00" y2="93.00" stroke-width="1.3"/><polygon points="155.00,93.00 158.50,91.53 158.50,94.47" fill="currentColor" stroke="none"/><line x1="165.00" y1="61.00" x2="145.00" y2="61.00" stroke-width="1.3"/><polygon points="145.00,61.00 152.00,58.06 152.00,63.94" fill="currentColor" stroke="none"/><line x1="197.00" y1="189.00" x2="217.00" y2="179.00" stroke-width="1.3"/><polygon points="217.00,179.00 211.47,185.44 208.53,179.56" fill="currentColor" stroke="none"/><line x1="197.00" y1="157.00" x2="207.00" y2="147.00" stroke-width="1.3"/><polygon points="207.00,147.00 204.97,151.97 202.03,149.03" fill="currentColor" stroke="none"/><line x1="197.00" y1="125.00" x2="197.00" y2="115.00" stroke-width="1.3"/><polygon points="197.00,115.00 198.47,118.50 195.53,118.50" fill="currentColor" stroke="none"/><line x1="197.00" y1="93.00" x2="187.00" y2="83.00" stroke-width="1.3"/><polygon points="187.00,83.00 191.97,85.03 189.03,87.97" fill="currentColor" stroke="none"/><line x1="197.00" y1="61.00" x2="177.00" y2="51.00" stroke-width="1.3"/><polygon points="177.00,51.00 185.47,51.56 182.53,57.44" fill="currentColor" stroke="none"/><line x1="229.00" y1="189.00" x2="249.00" y2="169.00" stroke-width="1.3"/><polygon points="249.00,169.00 245.72,177.03 240.97,172.28" fill="currentColor" stroke="none"/><line x1="229.00" y1="157.00" x2="239.00" y2="137.00" stroke-width="1.3"/><polygon points="239.00,137.00 238.44,145.47 232.56,142.53" fill="currentColor" stroke="none"/><line x1="229.00" y1="125.00" x2="229.00" y2="105.00" stroke-width="1.3"/><polygon points="229.00,105.00 231.94,112.00 226.06,112.00" fill="currentColor" stroke="none"/><line x1="229.00" y1="93.00" x2="219.00" y2="73.00" stroke-width="1.3"/><polygon points="219.00,73.00 225.44,78.53 219.56,81.47" fill="currentColor" stroke="none"/><line x1="229.00" y1="61.00" x2="209.00" y2="41.00" stroke-width="1.3"/><polygon points="209.00,41.00 217.03,44.28 212.28,49.03" fill="currentColor" stroke="none"/><circle cx="165" cy="125" r="23"/><polyline points="138.69,134.58 139.04,135.49 139.42,136.39 139.83,137.27 140.28,138.15 140.75,139.00 141.25,139.84 141.79,140.66 142.35,141.46 142.94,142.24 143.55,143.00 144.19,143.74 144.86,144.45 145.55,145.14 146.26,145.81 147.00,146.45 147.76,147.06 148.54,147.65 149.34,148.21 150.16,148.75 151.00,149.25 151.85,149.72 152.73,150.17 153.61,150.58 154.51,150.96 155.42,151.31 156.35,151.63 157.28,151.92 158.23,152.17 159.18,152.39 160.14,152.57 161.10,152.73 162.07,152.85 163.05,152.93 164.02,152.98 165.00,153.00 165.98,152.98 166.95,152.93 167.93,152.85 168.90,152.73 169.86,152.57 170.82,152.39 171.77,152.17 172.72,151.92 173.65,151.63 174.58,151.31 175.49,150.96 176.39,150.58 177.27,150.17 178.15,149.72 179.00,149.25 179.84,148.75 180.66,148.21 181.46,147.65 182.24,147.06 183.00,146.45 183.74,145.81 184.45,145.14 185.14,144.45 185.81,143.74 186.45,143.00 187.06,142.24 187.65,141.46 188.21,140.66 188.75,139.84" stroke-width="1.5"/><line x1="188.75" y1="139.84" x2="191.31" y2="134.58" stroke-width="1.6"/><polygon points="191.31,134.58 191.19,136.80 189.64,136.04" fill="currentColor" stroke="none"/><circle cx="305" cy="90" r="8"/><circle cx="305" cy="90" r="2.5" fill="currentColor" stroke="none"/><text x="305" y="116" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">+z</text><text x="305" y="140" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">curl</text><text x="165" y="235" fill="currentColor" stroke="none" font-size="15" text-anchor="middle">F = -y î + x ĵ</text></svg>
<figcaption>Fig. 4. A circulating field has nonzero curl. The curl of this field is directed out of the plane, along +z.</figcaption>
</figure>

For $\mathbf F=-y\hat{\mathbf i}+x\hat{\mathbf j}$, the curl is

$$
\nabla\times\mathbf F=\left(\frac{\partial x}{\partial x}-\frac{\partial(-y)}{\partial y}\right)\hat{\mathbf k}=2\hat{\mathbf k}
$$

The positive $z$-direction agrees with the anticlockwise circulation.

## Irrotational vector fields

A vector field with zero curl throughout a region is called irrotational:

$$
\boxed{\nabla\times\mathbf F=\mathbf0}\tag{47}
$$

It has no local circulation. Its field lines need not be straight, and the field need not vanish. For example, the electrostatic field satisfies $\nabla\times\mathbf E=\mathbf0$.

## Curl and angular velocity of a rotating body

For a rigid body rotating with constant angular velocity $\boldsymbol\omega$ about a fixed axis, $\mathbf v=\boldsymbol\omega\times\mathbf r$. Choose the $z$-axis along the axis of rotation, so $\boldsymbol\omega=\omega\hat{\mathbf k}$. Then

$$
\begin{aligned}\mathbf v&=\omega\hat{\mathbf k}\times(x\hat{\mathbf i}+y\hat{\mathbf j}+z\hat{\mathbf k})\\&=-\omega y\hat{\mathbf i}+\omega x\hat{\mathbf j}\end{aligned}
$$

Since $v_z=0$ and the other components do not depend on $z$, the only nonzero curl component is along $z$:

$$
\nabla\times\mathbf v=\left(\frac{\partial(\omega x)}{\partial x}-\frac{\partial(-\omega y)}{\partial y}\right)\hat{\mathbf k}=2\omega\hat{\mathbf k}
$$

Therefore,

$$
\boxed{\nabla\times\mathbf v=2\boldsymbol\omega}\tag{48}
$$

The curl of a fluid velocity field is called vorticity. Half the vorticity gives the local angular velocity of a small fluid element.

### Worked examples

**Example 1.** For $\mathbf F=yz\hat{\mathbf i}+zx\hat{\mathbf j}+xy\hat{\mathbf k}$,

$$
\nabla\times\mathbf F=(x-x)\hat{\mathbf i}+(y-y)\hat{\mathbf j}+(z-z)\hat{\mathbf k}=\mathbf0
$$

The field is irrotational.

**Example 2.** For $\mathbf F=-2y\hat{\mathbf i}+2x\hat{\mathbf j}+3z\hat{\mathbf k}$, the divergence is $0+0+3=3$. The curl is $[2-(-2)]\hat{\mathbf k}=4\hat{\mathbf k}$. A field may have both nonzero divergence and nonzero curl.

| Gradient | Divergence | Curl |
|---|---|---|
| $\nabla f$ | $\nabla\cdot\mathbf F$ | $\nabla\times\mathbf F$ |
| Scalar input, vector output | Vector input, scalar output | Vector input, vector output |
| Maximum rate and direction of increase | Net outward flux per unit volume | Local circulation per unit area |
| Normal to regular level surfaces | Zero for solenoidal field | Zero for irrotational field |

## 3.3 Vector operator formulae

In the following identities, $f,g$ are scalar fields and $\mathbf A,\mathbf B$ are vector fields with the continuous derivatives required by the operations.

### Vector operators acting on sums

Gradient, divergence and curl are linear:

$$
\boxed{\nabla(f+g)=\nabla f+\nabla g}\tag{49}
$$

$$
\boxed{\nabla\cdot(\mathbf A+\mathbf B)=\nabla\cdot\mathbf A+\nabla\cdot\mathbf B}\tag{50}
$$

$$
\boxed{\nabla\times(\mathbf A+\mathbf B)=\nabla\times\mathbf A+\nabla\times\mathbf B}\tag{51}
$$

A constant scalar factor can be taken outside any of these operations.

## Gradient of the product of two scalar fields

Applying the ordinary product rule to each partial derivative,

$$
\begin{aligned}\nabla(fg)={}&\hat{\mathbf i}\left(f\frac{\partial g}{\partial x}+g\frac{\partial f}{\partial x}\right)\\&+\hat{\mathbf j}\left(f\frac{\partial g}{\partial y}+g\frac{\partial f}{\partial y}\right)\\&+\hat{\mathbf k}\left(f\frac{\partial g}{\partial z}+g\frac{\partial f}{\partial z}\right)\end{aligned}
$$

Collecting the terms gives

$$
\boxed{\nabla(fg)=f\nabla g+g\nabla f}\tag{52}
$$

For $g\ne0$,

$$
\boxed{\nabla(f/g)=\frac{g\nabla f-f\nabla g}{g^2}}\tag{53}
$$

The chain rule for a differentiable function $F(f)$ gives

$$
\boxed{\nabla F(f)=\frac{dF}{df}\nabla f}\tag{54}
$$

For example $\nabla(f^n)=nf^{n-1}\nabla f$.

## Divergence of the product of a scalar and a vector

Using the product rule,

$$
\begin{aligned}\nabla\cdot(f\mathbf A)&=\frac{\partial(fA_x)}{\partial x}+\frac{\partial(fA_y)}{\partial y}+\frac{\partial(fA_z)}{\partial z}\\&=f\left(\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z}\right)\\&\quad+A_x\frac{\partial f}{\partial x}+A_y\frac{\partial f}{\partial y}+A_z\frac{\partial f}{\partial z}\end{aligned}
$$

The bracket is the divergence of $\mathbf A$ and the remaining terms form $\mathbf A\cdot\nabla f$.

$$
\boxed{\nabla\cdot(f\mathbf A)=f(\nabla\cdot\mathbf A)+\mathbf A\cdot\nabla f}\tag{55}
$$

## Curl of the product of a scalar and a vector

The $x$-component is

$$
\begin{aligned}[\nabla\times(f\mathbf A)]_x&=\frac{\partial(fA_z)}{\partial y}-\frac{\partial(fA_y)}{\partial z}\\&=f\left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z}\right)\\&\quad+A_z\frac{\partial f}{\partial y}-A_y\frac{\partial f}{\partial z}\end{aligned}
$$

The first term is the $x$-component of $f\nabla\times\mathbf A$ and the remaining terms are the $x$-component of $(\nabla f)\times\mathbf A$. Combining the analogous $y,z$ components,

$$
\boxed{\nabla\times(f\mathbf A)=f(\nabla\times\mathbf A)+(\nabla f)\times\mathbf A}\tag{56}
$$

**Worked example.** Verify (55) for $f=x^2+y^2$ and $\mathbf A=x\hat{\mathbf i}+y\hat{\mathbf j}$. Directly,

$$
\nabla\cdot(f\mathbf A)=\frac{\partial(x^3+xy^2)}{\partial x}+\frac{\partial(x^2y+y^3)}{\partial y}=4x^2+4y^2
$$

On the right, $\nabla\cdot\mathbf A=2$, $\nabla f=2x\hat{\mathbf i}+2y\hat{\mathbf j}$. Thus $f(\nabla\cdot\mathbf A)+\mathbf A\cdot\nabla f=2(x^2+y^2)+2(x^2+y^2)=4x^2+4y^2$. The identity is verified.

## Divergence of a vector product

$$
\boxed{\nabla\cdot(\mathbf A\times\mathbf B)=\mathbf B\cdot(\nabla\times\mathbf A)-\mathbf A\cdot(\nabla\times\mathbf B)}\tag{57}
$$

To derive this, use the Cartesian cross product and take its divergence:

$$
\begin{aligned}\nabla\cdot(\mathbf A\times\mathbf B)={}&\frac{\partial(A_yB_z-A_zB_y)}{\partial x}\\&+\frac{\partial(A_zB_x-A_xB_z)}{\partial y}\\&+\frac{\partial(A_xB_y-A_yB_x)}{\partial z}\end{aligned}
$$

Apply the product rule and collect the terms containing derivatives of $\mathbf A$:

$$
\begin{aligned}&B_x\left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z}\right)\\+{}&B_y\left(\frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x}\right)\\+{}&B_z\left(\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)\end{aligned}
$$

This is $\mathbf B\cdot(\nabla\times\mathbf A)$. Collecting the terms containing derivatives of $\mathbf B$ gives

$$
\begin{aligned}&-A_x\left(\frac{\partial B_z}{\partial y}-\frac{\partial B_y}{\partial z}\right)\\&-A_y\left(\frac{\partial B_x}{\partial z}-\frac{\partial B_z}{\partial x}\right)\\&-A_z\left(\frac{\partial B_y}{\partial x}-\frac{\partial B_x}{\partial y}\right)\end{aligned}
$$

This is $-\mathbf A\cdot(\nabla\times\mathbf B)$. Adding establishes (57), which is useful in electromagnetic energy calculations.

## Directional differential operator

$$
\boxed{\mathbf A\cdot\nabla=A_x\frac\partial{\partial x}+A_y\frac\partial{\partial y}+A_z\frac\partial{\partial z}}\tag{58}
$$

This operator acts on the scalar or vector that follows it. For a scalar, $(\mathbf A\cdot\nabla)f=\mathbf A\cdot(\nabla f)$. When $\mathbf A$ is a unit vector this is the directional derivative. Acting on a vector $\mathbf B$ in Cartesian coordinates, it differentiates each component of $\mathbf B$. Unlike $\nabla\cdot\mathbf A$, which is a scalar field, $\mathbf A\cdot\nabla$ is an operator.

## Curl of a vector product

$$
\boxed{\begin{aligned}\nabla\times(\mathbf A\times\mathbf B)={}&\mathbf A(\nabla\cdot\mathbf B)-\mathbf B(\nabla\cdot\mathbf A)\\&+(\mathbf B\cdot\nabla)\mathbf A-(\mathbf A\cdot\nabla)\mathbf B\end{aligned}}\tag{59}
$$

The ordinary BAC–CAB rule cannot be applied directly to differential operators. If both fields are solenoidal, the first two terms vanish.

## Gradient of a scalar product

$$
\boxed{\begin{aligned}\nabla(\mathbf A\cdot\mathbf B)={}&(\mathbf A\cdot\nabla)\mathbf B+(\mathbf B\cdot\nabla)\mathbf A\\&+\mathbf A\times(\nabla\times\mathbf B)+\mathbf B\times(\nabla\times\mathbf A)\end{aligned}}\tag{60}
$$

Putting $\mathbf B=\mathbf A$, dividing by 2 and using $\mathbf A\cdot\mathbf A=A^2$ gives

$$
\boxed{\nabla(A^2/2)=(\mathbf A\cdot\nabla)\mathbf A+\mathbf A\times(\nabla\times\mathbf A)}\tag{61}
$$

This identity is useful in fluid dynamics.

**Worked example.** For $\mathbf A=x\hat{\mathbf i}+y\hat{\mathbf j}$ and $\mathbf B=\hat{\mathbf i}$, use (59). Here $\nabla\cdot\mathbf B=0$, $\nabla\cdot\mathbf A=2$, $(\mathbf B\cdot\nabla)\mathbf A=\hat{\mathbf i}$ and $(\mathbf A\cdot\nabla)\mathbf B=\mathbf0$. Therefore $\nabla\times(\mathbf A\times\mathbf B)=-2\hat{\mathbf i}+\hat{\mathbf i}=\boxed{-\hat{\mathbf i}}$.

## Combinations of gradient, divergence and curl

### Laplacian of a scalar field

The divergence of the gradient of a scalar field is its Laplacian:

$$
\boxed{\nabla^2 f=\nabla\cdot(\nabla f)}\tag{62}
$$

Substitute the Cartesian gradient and differentiate its three components:

$$
\boxed{\nabla^2f=\frac{\partial^2f}{\partial x^2}+\frac{\partial^2f}{\partial y^2}+\frac{\partial^2f}{\partial z^2}}\tag{63}
$$

$$
\boxed{\nabla^2=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}}\tag{64}
$$

The Laplacian describes combined second-order spatial variation. In a charge-free region, electric potential obeys Laplace's equation $\nabla^2V=0$. In a region with charge density $\rho_e$ it satisfies Poisson's equation $\nabla^2V=-\rho_e/\varepsilon_0$. A function satisfying Laplace's equation is called harmonic. The Laplacian occurs in heat, wave and Schrödinger equations.

**Worked example.** For $f=x^3+y^3+z^3$, the second derivatives are $6x,6y,6z$. Hence $\nabla^2 f=6(x+y+z)$.

### Laplacian of a vector field

In Cartesian coordinates the vector Laplacian is obtained by applying the scalar Laplacian to each component:

$$
\boxed{\nabla^2\mathbf A=(\nabla^2A_x)\hat{\mathbf i}+(\nabla^2A_y)\hat{\mathbf j}+(\nabla^2A_z)\hat{\mathbf k}}\tag{65}
$$

The component-wise form is valid in Cartesian coordinates because the unit vectors are constant.

## Curl of the gradient of a scalar field

Taking the curl of $\nabla f$ gives

$$
\begin{aligned}\nabla\times(\nabla f)={}&\left(\frac{\partial^2 f}{\partial y\partial z}-\frac{\partial^2 f}{\partial z\partial y}\right)\hat{\mathbf i}\\&+\left(\frac{\partial^2 f}{\partial z\partial x}-\frac{\partial^2 f}{\partial x\partial z}\right)\hat{\mathbf j}\\&+\left(\frac{\partial^2 f}{\partial x\partial y}-\frac{\partial^2 f}{\partial y\partial x}\right)\hat{\mathbf k}\end{aligned}
$$

For continuous second-order partial derivatives, the mixed derivatives are equal. Each bracket is zero, so

$$
\boxed{\nabla\times(\nabla f)=\mathbf0}\tag{66}
$$

The gradient of a sufficiently differentiable scalar is irrotational. In particular $\mathbf E=-\nabla V$ and $\mathbf F=-\nabla U$ have zero curl. The converse requires attention to connectivity of the region.

## Divergence of the curl of a vector field

Using the Cartesian expression for curl,

$$
\begin{aligned}\nabla\cdot(\nabla\times\mathbf A)={}&\frac{\partial^2 A_z}{\partial x\partial y}-\frac{\partial^2 A_y}{\partial x\partial z}\\&+\frac{\partial^2 A_x}{\partial y\partial z}-\frac{\partial^2 A_z}{\partial y\partial x}\\&+\frac{\partial^2 A_y}{\partial z\partial x}-\frac{\partial^2 A_x}{\partial z\partial y}\end{aligned}
$$

The terms cancel in pairs because mixed second derivatives are equal when continuous. Hence

$$
\boxed{\nabla\cdot(\nabla\times\mathbf A)=0}\tag{67}
$$

The curl of a sufficiently differentiable vector field is solenoidal. Representing a magnetic field by a vector potential, $\mathbf B=\nabla\times\mathbf A$, automatically satisfies $\nabla\cdot\mathbf B=0$.

## Curl of the curl of a vector field

$$
\boxed{\nabla\times(\nabla\times\mathbf A)=\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A}\tag{68}
$$

To derive the identity, let $\mathbf C=\nabla\times\mathbf A$. Its $y$ and $z$ components are $C_y=\partial A_x/\partial z-\partial A_z/\partial x$ and $C_z=\partial A_y/\partial x-\partial A_x/\partial y$.

$$
\begin{aligned}(\nabla\times\mathbf C)_x&=\frac{\partial C_z}{\partial y}-\frac{\partial C_y}{\partial z}\\&=\frac{\partial^2 A_y}{\partial y\partial x}-\frac{\partial^2 A_x}{\partial y^2}-\frac{\partial^2 A_x}{\partial z^2}+\frac{\partial^2 A_z}{\partial z\partial x}\\&=\frac\partial{\partial x}\left(\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z}\right)-\frac{\partial^2 A_x}{\partial y^2}-\frac{\partial^2 A_x}{\partial z^2}\end{aligned}
$$

Add and subtract $\partial^2 A_x/\partial x^2$:

$$
\begin{aligned}(\nabla\times\mathbf C)_x={}&\frac\partial{\partial x}\left(\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z}\right)\\&-\left(\frac{\partial^2 A_x}{\partial x^2}+\frac{\partial^2 A_x}{\partial y^2}+\frac{\partial^2 A_x}{\partial z^2}\right)\\={}&\frac\partial{\partial x}(\nabla\cdot\mathbf A)-\nabla^2 A_x\end{aligned}
$$

Similarly the $y,z$ components are $\partial(\nabla\cdot\mathbf A)/\partial y-\nabla^2 A_y$ and $\partial(\nabla\cdot\mathbf A)/\partial z-\nabla^2 A_z$. Combining establishes (68). For a solenoidal field,

$$
\boxed{\nabla\times(\nabla\times\mathbf A)=-\nabla^2\mathbf A}\tag{69}
$$

This is useful in obtaining electromagnetic wave equations.

**Worked example.** For $\mathbf A=y^2\hat{\mathbf i}$, $\nabla\times\mathbf A=-2y\hat{\mathbf k}$ and $\nabla\times(\nabla\times\mathbf A)=-2\hat{\mathbf i}$. Also $\nabla\cdot\mathbf A=0$, $\nabla^2\mathbf A=2\hat{\mathbf i}$, so $\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A=-2\hat{\mathbf i}$. The identity is verified.

## 3.4 Curvilinear coordinates

A coordinate system specifies the position of a point. Cartesian coordinates are convenient for rectangular or planar symmetry. Cylindrical coordinates are convenient for long wires and pipes, and spherical polar coordinates for planets, atoms and spherical charge distributions. Choosing a coordinate system suited to the symmetry simplifies the calculations.

## General curvilinear coordinates

Suppose a point is specified by $q_1,q_2,q_3$, and $x,y,z$ are functions of these coordinates. Then

$$
\boxed{\mathbf r=\mathbf r(q_1,q_2,q_3)}\tag{70}
$$

Holding two coordinates fixed and varying the third gives a coordinate curve. Holding one fixed gives a coordinate surface. In curvilinear coordinates, coordinate curves need not be straight. The derivatives $\partial\mathbf r/\partial q_i$ are tangent to the respective coordinate curves. At regular points the unit vectors are

$$
\boxed{\hat{\mathbf e}_i=\frac{\partial\mathbf r/\partial q_i}{|\partial\mathbf r/\partial q_i|}}\tag{71}
$$

In an orthogonal curvilinear coordinate system, the three unit vectors are mutually perpendicular. Cartesian, cylindrical and spherical polar coordinates are all orthogonal.

## Scale factors

A coordinate change may represent a length or an angle. The scale factors convert coordinate increments to physical lengths:

$$
\boxed{h_i=\left|\frac{\partial\mathbf r}{\partial q_i}\right|}\tag{72}
$$

Thus $\partial\mathbf r/\partial q_i=h_i\hat{\mathbf e}_i$. Taking the total differential,

$$
\boxed{d\mathbf r=h_1dq_1\hat{\mathbf e}_1+h_2dq_2\hat{\mathbf e}_2+h_3dq_3\hat{\mathbf e}_3}\tag{73}
$$

The signed physical lengths along the coordinate directions are $h_i dq_i$. In an orthogonal system the cross terms in $ds^2=d\mathbf r\cdot d\mathbf r$ vanish, giving

$$
\boxed{ds^2=h_1^2dq_1^2+h_2^2dq_2^2+h_3^2dq_3^2}\tag{74}
$$

The product of the three perpendicular physical lengths gives the positive volume element (for positive increments):

$$
\boxed{dV=h_1h_2h_3\,dq_1dq_2dq_3}\tag{75}
$$

## Cartesian coordinate system

$$
\mathbf r=x\hat{\mathbf i}+y\hat{\mathbf j}+z\hat{\mathbf k}\tag{76}
$$

Differentiating with respect to each coordinate gives the corresponding fixed unit vector, so

$$
\boxed{h_x=h_y=h_z=1}\tag{77}
$$

$$
\boxed{ds^2=dx^2+dy^2+dz^2}\tag{78}
$$

$$
\boxed{dV=dx\,dy\,dz}\tag{79}
$$

Coordinate surfaces are mutually perpendicular planes.

## Cylindrical coordinate system

A point is specified by $(\rho,\phi,z)$: $\rho$ is perpendicular distance from the $z$-axis, $\phi$ the azimuth measured in the $xy$-plane from the positive $x$-axis towards the positive $y$-axis, and $z$ the vertical coordinate.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 330" width="470" style="max-width:100%;height:auto" role="img" aria-label="Cylindrical coordinates: ρ is the distance from the z-axis, φ is the azimuthal angle, and z is the height above the xy-plane." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="200.00" y1="240.00" x2="81.10" y2="302.35" stroke-width="1.6"/><polygon points="81.10,302.35 86.62,295.66 89.75,301.61" fill="currentColor" stroke="none"/><line x1="200.00" y1="240.00" x2="347.25" y2="278.75" stroke-width="1.6"/><polygon points="347.25,278.75 338.66,279.96 340.37,273.46" fill="currentColor" stroke="none"/><line x1="200.00" y1="240.00" x2="200.00" y2="35.00" stroke-width="1.6"/><polygon points="200.00,35.00 203.36,43.00 196.64,43.00" fill="currentColor" stroke="none"/><text x="70" y="309" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">x</text><text x="357" y="285" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">y</text><text x="200" y="27" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">z</text><text x="185" y="254" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">O</text><line x1="248.24" y1="297.18" x2="248.24" y2="177.18" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="200.00" y1="120.00" x2="248.24" y2="177.18" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="248.24454630805894" cy="297.18404999572004" r="2.5" fill="currentColor" stroke="none"/><circle cx="248.24454630805894" cy="177.18404999572004" r="3" fill="currentColor" stroke="none"/><text x="261.24454630805894" y="169.18404999572004" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">P</text><text x="261.24454630805894" y="310.18404999572004" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">Q</text><line x1="200.00" y1="240.00" x2="248.24" y2="297.18" stroke-width="1.8"/><polyline points="164.74,258.49 166.14,258.84 167.57,259.17 169.05,259.48 170.56,259.77 172.10,260.03 173.67,260.27 175.28,260.49 176.91,260.69 178.57,260.86 180.25,261.01 181.96,261.13 183.68,261.23 185.43,261.31 187.19,261.36 188.97,261.38 190.75,261.39 192.55,261.36 194.36,261.32 196.17,261.25 197.99,261.15 199.81,261.03 201.63,260.89 203.45,260.73 205.27,260.54 207.08,260.32 208.88,260.09 210.67,259.83 212.45,259.54 214.21,259.24 215.96,258.91" stroke-width="1.5"/><text x="183" y="279" fill="currentColor" stroke="none" font-size="16" text-anchor="middle">φ</text><text x="239.12227315402947" y="285.59202499786" fill="currentColor" stroke="none" font-size="16" text-anchor="middle">ρ</text><text x="260.24454630805894" y="237.18404999572004" fill="currentColor" stroke="none" font-size="16" text-anchor="middle">z</text><text x="273.24454630805894" y="189.18404999572004" fill="currentColor" stroke="none" font-size="13" text-anchor="start">(ρ, φ, z)</text></svg>
<figcaption>Fig. 5. Cylindrical coordinates: ρ is the distance from the z-axis, φ is the azimuthal angle, and z is the height above the xy-plane.</figcaption>
</figure>

The ranges are $\rho\ge0$, $0\le\phi<2\pi$ and $-\infty<z<\infty$.

### Transformation between Cartesian and cylindrical coordinates

From the geometry,

$$
\boxed{x=\rho\cos\phi}\tag{80}
$$

$$
\boxed{y=\rho\sin\phi}\tag{81}
$$

The vertical coordinate is unchanged. Squaring and adding gives $x^2+y^2=\rho^2(\cos^2\phi+\sin^2\phi)=\rho^2$.

$$
\boxed{\rho=\sqrt{x^2+y^2}}\tag{82}
$$

Dividing the expressions for $y$ and $x$ gives

$$
\boxed{\tan\phi=y/x}\tag{83}
$$

for $x\ne0$. The correct quadrant is determined using the signs of $x$ and $y$. The azimuthal angle is not uniquely defined on the $z$-axis.

### Unit vectors and scale factors

The radial unit vector points away from the $z$-axis, the azimuthal unit vector is tangent to the circle in the direction of increasing $\phi$, and $\hat{\mathbf z}$ points along positive $z$.

$$
\boxed{\hat{\boldsymbol\rho}=\cos\phi\,\hat{\mathbf i}+\sin\phi\,\hat{\mathbf j}}\tag{84}
$$

$$
\boxed{\hat{\boldsymbol\phi}=-\sin\phi\,\hat{\mathbf i}+\cos\phi\,\hat{\mathbf j}}\tag{85}
$$

$$
\boxed{\hat{\mathbf z}=\hat{\mathbf k}}\tag{86}
$$

The unit vectors form a right-handed orthonormal set; $\hat{\boldsymbol\rho}\times\hat{\boldsymbol\phi}=\hat{\mathbf z}$. The first two vary with position.

$$
\boxed{\mathbf r=\rho\hat{\boldsymbol\rho}+z\hat{\mathbf z}}\tag{87}
$$

Using $\mathbf r=\rho\cos\phi\,\hat{\mathbf i}+\rho\sin\phi\,\hat{\mathbf j}+z\hat{\mathbf k}$, the derivatives are

$$
\frac{\partial\mathbf r}{\partial\rho}=\hat{\boldsymbol\rho},\quad\frac{\partial\mathbf r}{\partial\phi}=\rho\hat{\boldsymbol\phi},\quad\frac{\partial\mathbf r}{\partial z}=\hat{\mathbf z}
$$

Taking their magnitudes gives

$$
\boxed{h_\rho=1,\quad h_\phi=\rho,\quad h_z=1}\tag{88}
$$

The azimuthal physical length is the arc length $\rho\,d\phi$ for an angle in radians. The line and volume elements are

$$
\boxed{d\mathbf r=\hat{\boldsymbol\rho}\,d\rho+\rho\hat{\boldsymbol\phi}\,d\phi+\hat{\mathbf z}\,dz}\tag{89}
$$

$$
\boxed{ds^2=d\rho^2+\rho^2d\phi^2+dz^2}\tag{90}
$$

$$
\boxed{dV=\rho\,d\rho\,d\phi\,dz}\tag{91}
$$

The surfaces $\rho=\text{constant}$, $\phi=\text{constant}$ and $z=\text{constant}$ are respectively a circular cylinder, a vertical half-plane and a plane parallel to the $xy$-plane.

**Worked example.** For $(3,3,4)$, $\rho=\sqrt{9+9}=3\sqrt2$, $\tan\phi=1$ in the first quadrant, and $z=4$. Thus $(\rho,\phi,z)=(3\sqrt2,\pi/4,4)$.

## Spherical polar coordinate system

A point is specified by $(r,\theta,\phi)$: $r$ is distance from the origin, $\theta$ the polar angle from positive $z$, and $\phi$ the azimuth measured in the $xy$-plane from positive $x$ towards positive $y$.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 330" width="470" style="max-width:100%;height:auto" role="img" aria-label="Spherical polar coordinates: r is the distance from O, θ is measured from +z, and φ is measured in the xy-plane from +x." fill="none" stroke="currentColor" stroke-width="1.5" font-family="DejaVu Sans, sans-serif" font-size="14"><line x1="200.00" y1="240.00" x2="81.10" y2="302.35" stroke-width="1.6"/><polygon points="81.10,302.35 86.62,295.66 89.75,301.61" fill="currentColor" stroke="none"/><line x1="200.00" y1="240.00" x2="347.25" y2="278.75" stroke-width="1.6"/><polygon points="347.25,278.75 338.66,279.96 340.37,273.46" fill="currentColor" stroke="none"/><line x1="200.00" y1="240.00" x2="200.00" y2="35.00" stroke-width="1.6"/><polygon points="200.00,35.00 203.36,43.00 196.64,43.00" fill="currentColor" stroke="none"/><text x="70" y="309" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">x</text><text x="357" y="285" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">y</text><text x="200" y="27" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">z</text><text x="185" y="254" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">O</text><line x1="248.24" y1="297.18" x2="248.24" y2="177.18" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="200.00" y1="120.00" x2="248.24" y2="177.18" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="248.24454630805894" cy="297.18404999572004" r="2.5" fill="currentColor" stroke="none"/><circle cx="248.24454630805894" cy="177.18404999572004" r="3" fill="currentColor" stroke="none"/><text x="261.24454630805894" y="169.18404999572004" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">P</text><text x="261.24454630805894" y="310.18404999572004" fill="currentColor" stroke="none" font-size="14" text-anchor="middle">Q</text><line x1="200.00" y1="240.00" x2="248.24" y2="297.18" stroke-width="1.8"/><polyline points="164.74,258.49 166.14,258.84 167.57,259.17 169.05,259.48 170.56,259.77 172.10,260.03 173.67,260.27 175.28,260.49 176.91,260.69 178.57,260.86 180.25,261.01 181.96,261.13 183.68,261.23 185.43,261.31 187.19,261.36 188.97,261.38 190.75,261.39 192.55,261.36 194.36,261.32 196.17,261.25 197.99,261.15 199.81,261.03 201.63,260.89 203.45,260.73 205.27,260.54 207.08,260.32 208.88,260.09 210.67,259.83 212.45,259.54 214.21,259.24 215.96,258.91" stroke-width="1.5"/><text x="183" y="279" fill="currentColor" stroke="none" font-size="16" text-anchor="middle">φ</text><line x1="200.00" y1="240.00" x2="248.24" y2="177.18" stroke-width="2"/><polygon points="248.24,177.18 246.04,185.58 240.71,181.48" fill="currentColor" stroke="none"/><text x="236.12227315402947" y="206.59202499786002" fill="currentColor" stroke="none" font-size="16" text-anchor="middle">r</text><polyline points="200.00,186.00 200.55,186.67 201.10,187.39 201.65,188.14 202.20,188.94 202.75,189.77 203.29,190.64 203.84,191.54 204.38,192.49 204.91,193.47 205.44,194.48 205.97,195.53 206.50,196.62 207.02,197.73 207.53,198.88 208.04,200.06 208.54,201.27 209.03,202.51 209.52,203.78 210.01,205.07 210.48,206.39 210.94,207.74 211.40,209.11 211.85,210.50 212.29,211.92 212.72,213.36 213.14,214.82 213.55,216.29 213.96,217.79 214.35,219.30 214.73,220.83" stroke-width="1.5"/><text x="217" y="198" fill="currentColor" stroke="none" font-size="16" text-anchor="middle">θ</text><text x="290.24454630805894" y="169.18404999572004" fill="currentColor" stroke="none" font-size="13" text-anchor="start">(r, θ, φ)</text></svg>
<figcaption>Fig. 6. Spherical polar coordinates: r is the distance from O, θ is measured from +z, and φ is measured in the xy-plane from +x.</figcaption>
</figure>

The ranges are $r\ge0$, $0\le\theta\le\pi$, $0\le\phi<2\pi$. The polar angle is not defined at the origin and the azimuth is not uniquely defined on the $z$-axis.

### Transformation between Cartesian and spherical polar coordinates

The projection of the position vector onto the $xy$-plane has length $r\sin\theta$ and makes angle $\phi$ with positive $x$. Therefore

$$
\boxed{x=r\sin\theta\cos\phi}\tag{92}
$$

$$
\boxed{y=r\sin\theta\sin\phi}\tag{93}
$$

$$
\boxed{z=r\cos\theta}\tag{94}
$$

Squaring and adding gives $x^2+y^2+z^2=r^2[\sin^2\theta(\cos^2\phi+\sin^2\phi)+\cos^2\theta]=r^2$. Hence

$$
\boxed{r=\sqrt{x^2+y^2+z^2}}\tag{95}
$$

$$
\boxed{\cos\theta=z/r}\tag{96}
$$

$$
\boxed{\tan\phi=y/x}\tag{97}
$$

The latter two equations apply for nonzero denominators, with quadrant determined appropriately. The cylindrical radial coordinate is $\rho=r\sin\theta$.

### Unit vectors in spherical polar coordinates

The radial unit vector points outwards from the origin, the polar unit vector along increasing $\theta$, and the azimuthal unit vector along increasing $\phi$.

$$
\boxed{\begin{aligned}\hat{\mathbf r}={}&\sin\theta\cos\phi\,\hat{\mathbf i}\\&+\sin\theta\sin\phi\,\hat{\mathbf j}+\cos\theta\,\hat{\mathbf k}\end{aligned}}\tag{98}
$$

$$
\boxed{\begin{aligned}\hat{\boldsymbol\theta}={}&\cos\theta\cos\phi\,\hat{\mathbf i}\\&+\cos\theta\sin\phi\,\hat{\mathbf j}-\sin\theta\,\hat{\mathbf k}\end{aligned}}\tag{99}
$$

$$
\boxed{\hat{\boldsymbol\phi}=-\sin\phi\,\hat{\mathbf i}+\cos\phi\,\hat{\mathbf j}}\tag{100}
$$

They form a right-handed orthonormal set with $\hat{\mathbf r}\times\hat{\boldsymbol\theta}=\hat{\boldsymbol\phi}$ and its cyclic equivalents. Their directions generally vary with position.

### Scale factors in spherical polar coordinates

The position vector is $\mathbf r=r\hat{\mathbf r}$. Using its Cartesian form, differentiate:

$$
\frac{\partial\mathbf r}{\partial r}=\sin\theta\cos\phi\,\hat{\mathbf i}+\sin\theta\sin\phi\,\hat{\mathbf j}+\cos\theta\,\hat{\mathbf k}=\hat{\mathbf r}
$$

$$
\begin{aligned}\frac{\partial\mathbf r}{\partial\theta}&=r\cos\theta\cos\phi\,\hat{\mathbf i}+r\cos\theta\sin\phi\,\hat{\mathbf j}-r\sin\theta\,\hat{\mathbf k}\\&=r\hat{\boldsymbol\theta}\end{aligned}
$$

$$
\frac{\partial\mathbf r}{\partial\phi}=r\sin\theta(-\sin\phi\,\hat{\mathbf i}+\cos\phi\,\hat{\mathbf j})=r\sin\theta\hat{\boldsymbol\phi}
$$

Taking magnitudes,

$$
\boxed{h_r=1,\quad h_\theta=r,\quad h_\phi=r\sin\theta}\tag{101}
$$

The polar and azimuthal arc lengths are $r\,d\theta$ and $r\sin\theta\,d\phi$ respectively. Applying the general scale-factor formulae,

$$
\boxed{d\mathbf r=\hat{\mathbf r}\,dr+r\hat{\boldsymbol\theta}\,d\theta+r\sin\theta\hat{\boldsymbol\phi}\,d\phi}\tag{102}
$$

$$
\boxed{ds^2=dr^2+r^2d\theta^2+r^2\sin^2\theta\,d\phi^2}\tag{103}
$$

$$
\boxed{dV=r^2\sin\theta\,dr\,d\theta\,d\phi}\tag{104}
$$

The surfaces $r=\text{constant}$ are spheres; $\theta=\text{constant}$ generally gives a cone (the $xy$-plane for $\theta=\pi/2$), and $\phi=\text{constant}$ gives a vertical half-plane.

**Worked example.** Convert $(4,\pi/3,\pi/6)$ to Cartesian coordinates.

$$
x=4\frac{\sqrt3}{2}\frac{\sqrt3}{2}=3,\quad y=4\frac{\sqrt3}{2}\frac12=\sqrt3,\quad z=4\frac12=2
$$

Hence $(x,y,z)=(3,\sqrt3,2)$.

| Quantity | Cartesian | Cylindrical | Spherical polar |
|---|---|---|---|
| Coordinates | $x,y,z$ | $\rho,\phi,z$ | $r,\theta,\phi$ |
| Scale factors | $1,1,1$ | $1,\rho,1$ | $1,r,r\sin\theta$ |
| Radial coordinate | Not separate | Distance from $z$-axis | Distance from origin |
| Unit vectors | Fixed | Two vary | All generally vary |
| Volume element | $dx\,dy\,dz$ | $\rho\,d\rho\,d\phi\,dz$ | $r^2\sin\theta\,dr\,d\theta\,d\phi$ |
| Symmetry | Rectangular or planar | Cylindrical or axial | Spherical |

## Vector differential operators in spherical polar coordinates

The physical lengths along coordinate directions are $dr,r\,d\theta,r\sin\theta\,d\phi$. Moreover, the unit vectors vary with position. Thus the operators contain additional geometrical factors. The following general expressions are stated without derivation.

### Gradient

$$
\boxed{\nabla f=\hat{\mathbf r}\frac{\partial f}{\partial r}+\frac{\hat{\boldsymbol\theta}}r\frac{\partial f}{\partial\theta}+\frac{\hat{\boldsymbol\phi}}{r\sin\theta}\frac{\partial f}{\partial\phi}}\tag{105}
$$

For a spherically symmetric scalar field $f=f(r)$, the angular derivatives vanish, so

$$
\boxed{\nabla f=\frac{df}{dr}\hat{\mathbf r}}\tag{106}
$$

**Worked example.** The potential of a point charge $Q$ is $V(r)=Q/(4\pi\varepsilon_0 r)$. Using $\mathbf E=-\nabla V$,

$$
\nabla V=\frac{Q}{4\pi\varepsilon_0}\frac{d(r^{-1})}{dr}\hat{\mathbf r}=-\frac{Q}{4\pi\varepsilon_0r^2}\hat{\mathbf r}
$$

$$
\boxed{\mathbf E=\frac{Q}{4\pi\varepsilon_0r^2}\hat{\mathbf r},\qquad r>0}
$$

The direction is outward for positive charge and inward for negative charge.

### Divergence

For $\mathbf A=A_r\hat{\mathbf r}+A_\theta\hat{\boldsymbol\theta}+A_\phi\hat{\boldsymbol\phi}$,

$$
\boxed{\begin{aligned}\nabla\cdot\mathbf A={}&\frac1{r^2}\frac{\partial(r^2A_r)}{\partial r}\\&+\frac1{r\sin\theta}\frac{\partial(A_\theta\sin\theta)}{\partial\theta}\\&+\frac1{r\sin\theta}\frac{\partial A_\phi}{\partial\phi}\end{aligned}}\tag{107}
$$

For $\mathbf A=A_r(r)\hat{\mathbf r}$, the angular components vanish:

$$
\boxed{\nabla\cdot\mathbf A=\frac1{r^2}\frac{d}{dr}(r^2A_r)}\tag{108}
$$

The factor $r^2$ accounts for the increasing area of spherical surfaces.

**Worked examples.** For $\mathbf A=r\hat{\mathbf r}$, the divergence is $r^{-2}d(r^3)/dr=3$. For $\mathbf A=C\hat{\mathbf r}/r^2$, it is $r^{-2}dC/dr=0$ for $r>0$. The latter field is solenoidal away from the origin, where it is undefined.

### Curl

$$
\boxed{\begin{aligned}\nabla\times\mathbf A={}&\frac{\hat{\mathbf r}}{r\sin\theta}\left[\frac{\partial(A_\phi\sin\theta)}{\partial\theta}-\frac{\partial A_\theta}{\partial\phi}\right]\\&+\frac{\hat{\boldsymbol\theta}}r\left[\frac1{\sin\theta}\frac{\partial A_r}{\partial\phi}-\frac{\partial(rA_\phi)}{\partial r}\right]\\&+\frac{\hat{\boldsymbol\phi}}r\left[\frac{\partial(rA_\theta)}{\partial r}-\frac{\partial A_r}{\partial\theta}\right]\end{aligned}}\tag{109}
$$

The expression is valid at regular points of the coordinate system.

**Worked example.** For $\mathbf A=f(r)\hat{\mathbf r}$, $A_\theta=A_\phi=0$ and the angular derivatives of $A_r$ vanish. Each bracket in (109) is zero. Thus $\nabla\times\mathbf A=\mathbf0$ wherever the radial field is differentiable.

### Laplacian

The scalar Laplacian in spherical polar coordinates is

$$
\boxed{\begin{aligned}\nabla^2f={}&\frac1{r^2}\frac\partial{\partial r}\left(r^2\frac{\partial f}{\partial r}\right)\\&+\frac1{r^2\sin\theta}\frac\partial{\partial\theta}\left(\sin\theta\frac{\partial f}{\partial\theta}\right)\\&+\frac1{r^2\sin^2\theta}\frac{\partial^2f}{\partial\phi^2}\end{aligned}}\tag{110}
$$

This is important in spherically symmetric potential problems and quantum mechanics. For $f=f(r)$, the angular derivatives vanish:

$$
\boxed{\nabla^2f=\frac1{r^2}\frac d{dr}\left(r^2\frac{df}{dr}\right)}\tag{111}
$$

Applying the product rule inside the bracket gives $2r\,df/dr+r^2d^2f/dr^2$. Dividing by $r^2$,

$$
\boxed{\nabla^2 f=\frac{d^2f}{dr^2}+\frac2r\frac{df}{dr}}\tag{112}
$$

**Worked examples.** For $f(r)=r^2$, $df/dr=2r$ and $\nabla^2f=r^{-2}d(2r^3)/dr=6$. For $f(r)=1/r$, $df/dr=-1/r^2$ and $\nabla^2f=r^{-2}d(-1)/dr=0$ for $r>0$. Thus $1/r$ is harmonic away from the origin. Electric and gravitational potentials of point sources are proportional to $1/r$ and satisfy Laplace's equation away from their sources.

## Questions

### Short Answer Questions (3 Marks)

1. Define a vector function of a scalar variable with a suitable example.
2. Define the derivative of a vector with respect to a scalar variable.
3. Write the expressions for the first and second derivatives of a vector in Cartesian coordinates.
4. Explain the geometrical significance of the derivative of the position vector of a moving particle.
5. State the product rules for differentiation of scalar and vector products.
6. Show that the derivative of a vector of constant magnitude is perpendicular to the vector whenever the derivative is nonzero.
7. Write the chain rule for differentiation of a composite vector function.
8. Define the differential of a vector.
9. Write the expression for infinitesimal displacement in Cartesian coordinates.
10. Explain how a vector function is integrated with respect to a scalar variable.
11. Obtain the relation between impulse and change in momentum using vector integration.
12. What is a vector function of several independent variables?
13. Define the partial derivative of a scalar function of several variables.
14. Write the total differential of a scalar function of three spatial variables.
15. Write the total differential of a vector function of three spatial variables.
16. Explain the parametric representation of a surface.
17. Write the expression for a vector normal to a parametrically defined surface.
18. Distinguish between scalar and vector fields with suitable physical examples.
19. Define a level surface of a scalar field.
20. Define the del operator in Cartesian coordinates.
21. Define the gradient of a scalar field and explain its physical significance.
22. Define the directional derivative of a scalar field.
23. State the relation between the differential of a scalar field and its gradient.
24. Explain the geometrical relationship between the gradient and a level surface.
25. Write the relations connecting electric field and electric potential, and conservative force and potential energy.
26. Define the divergence of a vector field.
27. Explain the physical significance of positive, negative and zero divergence.
28. What is a solenoidal vector field? Give an example.
29. Explain the significance of the divergence of the velocity field of a fluid.
30. Define the curl of a vector field.
31. Explain the geometrical significance of curl.
32. What is an irrotational vector field? Give an example.
33. Define vorticity. Write its relation to local angular velocity.
34. Distinguish between divergence and curl.
35. State the product rule for the gradient of two scalar fields.
36. Write the expression for the divergence of the product of a scalar and a vector field.
37. Write the expression for the curl of the product of a scalar and a vector field.
38. State the identity for the divergence of a vector product.
39. Distinguish between $\mathbf A\cdot\nabla$ and $\nabla\cdot\mathbf A$.
40. State the vector identity for the curl of a vector product.
41. Define the Laplacian of a scalar field and write its Cartesian expression.
42. What is a harmonic function?
43. State the identities involving the curl of a gradient and the divergence of a curl.
44. Write the identity for the curl of the curl of a vector field.
45. Define a curvilinear coordinate system.
46. Distinguish between coordinate curves and coordinate surfaces.
47. What is an orthogonal curvilinear coordinate system?
48. Define scale factors in a general curvilinear coordinate system.
49. Write the scale factors and volume element in Cartesian coordinates.
50. Define the cylindrical coordinates $\rho,\phi,z$.
51. Write the relations between Cartesian and cylindrical coordinates.
52. Write the cylindrical unit vectors in terms of Cartesian unit vectors.
53. Write the scale factors and line element in cylindrical coordinates.
54. Describe the coordinate surfaces of the cylindrical coordinate system.
55. Define the spherical polar coordinates $r,\theta,\phi$.
56. Write the relations between Cartesian and spherical polar coordinates.
57. Write the radial unit vector in spherical coordinates in terms of Cartesian unit vectors.
58. Write the scale factors and volume element in spherical polar coordinates.
59. Describe the coordinate surfaces of spherical polar coordinates.
60. Write the expression for the gradient of a scalar field in spherical polar coordinates.
61. Write the expression for the divergence of a vector field in spherical polar coordinates.
62. Write the expression for the scalar Laplacian in spherical polar coordinates.
63. Write the simplified expressions for the gradient and Laplacian of a scalar function depending only on $r$.
64. Find the derivative of $\mathbf A=t^2\hat{\mathbf i}+3t\hat{\mathbf j}+t^3\hat{\mathbf k}$ with respect to $t$.
65. Find the gradient of $f=x^2+3y^2+z^2$.
66. Find the divergence of $\mathbf A=x\hat{\mathbf i}+2y\hat{\mathbf j}+3z\hat{\mathbf k}$.
67. Find the curl of $\mathbf A=-y\hat{\mathbf i}+x\hat{\mathbf j}$.
68. Find the Laplacian of $f=x^2+y^2+z^2$.
69. Find the cylindrical coordinates of the point $(1,1,2)$.
70. Find the spherical radial coordinate $r$ of the point $(2,3,6)$.
71. Find the gradient of $f(r)=r^3$ in spherical polar coordinates.
72. Find the divergence of $\mathbf A=r^2\hat{\mathbf r}$.

### Short Essay Questions (5 Marks)

1. Explain differentiation of a vector function and obtain its Cartesian expression.
2. Explain how velocity and acceleration are obtained by differentiating the position vector of a moving particle.
3. Obtain the differentiation rule for the scalar product of two vector functions. State the corresponding rule for the vector product.
4. Show that the derivative of a vector of constant magnitude is perpendicular to that vector. Explain its application to uniform circular motion.
5. Using the differentiation rule for vector products, establish the relation between torque and the rate of change of angular momentum.
6. Explain the integration of vector functions and its application to displacement and velocity.
7. Explain the application of integration of vector functions to impulse.
8. Explain partial derivatives and the total differential of a scalar function of several variables.
9. Obtain the total differential of a vector function of several variables.
10. Explain the parametric representation of surfaces. Obtain the expression for a unit vector normal to a regular surface.
11. Define scalar and vector fields. Explain their physical significance with suitable examples.
12. Define the gradient and obtain the expression for the directional derivative.
13. Show that the gradient of a scalar field gives the direction of maximum increase.
14. Show that the gradient of a scalar field is perpendicular to its level surface.
15. Explain the physical significance of the gradient using temperature and electric potential.
16. Explain the physical significance of the gradient of potential energy.
17. Define the divergence of a vector field and explain its geometrical and physical interpretation.
18. Explain the physical significance of divergence using fluid flow.
19. Explain the physical significance of divergence in electromagnetism.
20. Define the curl of a vector field and obtain its Cartesian expression. Explain its geometrical interpretation.
21. Establish the relation $\nabla\times\mathbf v=2\boldsymbol\omega$ for the velocity field of a uniformly rotating rigid body.
22. Explain solenoidal and irrotational vector fields with suitable examples.
23. Obtain the expression for the gradient of the product of two scalar fields.
24. Establish $\nabla\cdot(f\mathbf A)=f(\nabla\cdot\mathbf A)+\mathbf A\cdot\nabla f$.
25. Establish $\nabla\times(f\mathbf A)=f(\nabla\times\mathbf A)+(\nabla f)\times\mathbf A$.
26. Prove $\nabla\cdot(\mathbf A\times\mathbf B)=\mathbf B\cdot(\nabla\times\mathbf A)-\mathbf A\cdot(\nabla\times\mathbf B)$.
27. Explain the directional differential operator $\mathbf A\cdot\nabla$ with an example.
28. State the identities for the curl of a vector product and the gradient of a scalar product.
29. Define the Laplacian of a scalar field and obtain its Cartesian expression. Mention its physical applications.
30. Prove that the curl of the gradient of a scalar field is zero. Explain its physical significance.
31. Prove that the divergence of the curl of a vector field is zero. Explain its physical significance.
32. Establish $\nabla\times(\nabla\times\mathbf A)=\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A$.
33. Explain general curvilinear coordinates and the concept of scale factors.
34. Obtain the general expressions for the infinitesimal displacement and volume element in orthogonal curvilinear coordinates.
35. Describe the cylindrical coordinate system and obtain its relations with Cartesian coordinates.
36. Obtain the scale factors and volume element in cylindrical coordinates.
37. Obtain the line element in cylindrical coordinates using the scale factors.
38. Describe the spherical polar coordinate system and obtain its relations with Cartesian coordinates.
39. Obtain the scale factors and infinitesimal displacement in spherical polar coordinates.
40. Obtain the line element and volume element in spherical polar coordinates.
41. Compare Cartesian, cylindrical and spherical polar coordinate systems.
42. Write the expressions for gradient and divergence in spherical polar coordinates.
43. Write the expression for curl in spherical polar coordinates. State its value for a purely radial field depending only on $r$.
44. Write the expression for the scalar Laplacian in spherical polar coordinates and obtain its simplified form for a spherically symmetric scalar field.
45. **Problem:** A particle has $\mathbf r(t)=t^3\hat{\mathbf i}+2t^2\hat{\mathbf j}+4t\hat{\mathbf k}$. Find its velocity, acceleration and speed at $t=2$ s, assuming SI units.
46. **Problem:** Given $\mathbf A=t\hat{\mathbf i}+t^2\hat{\mathbf j}$ and $\mathbf B=2t\hat{\mathbf i}+t^3\hat{\mathbf k}$, obtain the derivatives of their scalar and vector products.
47. **Problem:** A particle has $\mathbf a=2\hat{\mathbf i}+6t\hat{\mathbf j}$ and $\mathbf v(0)=\hat{\mathbf i}+2\hat{\mathbf j}$. Find its velocity at time $t$ and displacement during the first 2 seconds, assuming SI units.
48. **Problem:** For $\mathbf r(u,v)=u\hat{\mathbf i}+v\hat{\mathbf j}+uv\hat{\mathbf k}$, obtain a unit normal at $u=1,v=2$.
49. **Problem:** Find the gradient of $f=x^2y+y^2z+z^2x$ at $(1,1,1)$. Obtain the magnitude and direction of the maximum rate of increase.
50. **Problem:** Obtain the directional derivative of $f=xy+yz+zx$ at $(1,2,3)$ along $2\hat{\mathbf i}-\hat{\mathbf j}+2\hat{\mathbf k}$.
51. **Problem:** Find a unit normal to $x^2+y^2+z^2=9$ at $(1,2,2)$.
52. **Problem:** Calculate the divergence and curl of $\mathbf A=xy\hat{\mathbf i}+yz\hat{\mathbf j}+zx\hat{\mathbf k}$.
53. **Problem:** Determine whether $\mathbf A=(y+z)\hat{\mathbf i}+(z+x)\hat{\mathbf j}+(x+y)\hat{\mathbf k}$ is solenoidal and irrotational.
54. **Problem:** Find $a$ for which $\mathbf A=ax\hat{\mathbf i}+2y\hat{\mathbf j}-5z\hat{\mathbf k}$ is solenoidal.
55. **Problem:** Verify the identity for $\nabla\times(f\mathbf A)$ taking $f=x^2$, $\mathbf A=y\hat{\mathbf j}+z\hat{\mathbf k}$.
56. **Problem:** Verify $\nabla\times(\nabla f)=\mathbf0$ for $f=x^2y+yz^2$.
57. **Problem:** Verify the curl-of-curl identity for $\mathbf A=x^2\hat{\mathbf j}+y^2\hat{\mathbf k}$.
58. **Problem:** Find the Laplacian of $f=x^2y^2+y^2z^2+z^2x^2$ and evaluate it at $(1,1,1)$.
59. **Problem:** Convert $(3,4,5)$ into cylindrical and spherical polar coordinates.
60. **Problem:** Convert the spherical polar coordinates $(6,\pi/3,\pi/4)$ into Cartesian and cylindrical coordinates.
61. **Problem:** Using spherical polar coordinates, calculate the gradient and Laplacian of $f(r)=r^3$.
62. **Problem:** Calculate the divergence and curl of $\mathbf A=r^2\hat{\mathbf r}$.
63. **Problem:** Show that $\mathbf A=C\hat{\mathbf r}/r^2$ is both solenoidal and irrotational away from the origin.
64. Explain the physical significance of vorticity in a fluid.
65. Define the scalar and vector Laplacians and write their Cartesian expressions.
66. Obtain the general expression for the line element in orthogonal curvilinear coordinates in terms of the scale factors.
67. Obtain the Cartesian expressions for the cylindrical unit vectors with a suitable diagram.
68. **Problem:** A particle has $\mathbf r(t)=2t^2\hat{\mathbf i}+t^3\hat{\mathbf j}+3t\hat{\mathbf k}$. Calculate velocity, acceleration and the angle between them at $t=1$ s, assuming SI units.
69. **Problem:** For $\mathbf r(t)=2t^2\hat{\mathbf i}+t^3\hat{\mathbf j}+3t\hat{\mathbf k}$, calculate the speed at $t=1$ s and displacement between $t=1$ and $t=2$ s, assuming SI units.
70. **Problem:** Given $f=x^2y+y^2z+z^2x$, calculate the gradient, maximum rate of increase and direction of maximum increase at $(1,2,1)$.
71. **Problem:** Given $f=x^2y+y^2z+z^2x$, calculate the directional derivative along $\hat{\mathbf i}+\hat{\mathbf j}+\hat{\mathbf k}$ and the Laplacian at $(1,2,1)$.
72. **Problem:** For $\mathbf A=y^2\hat{\mathbf i}+z^2\hat{\mathbf j}+x^2\hat{\mathbf k}$, calculate divergence and curl.
73. **Problem:** For $\mathbf A=y^2\hat{\mathbf i}+z^2\hat{\mathbf j}+x^2\hat{\mathbf k}$, verify the identity connecting curl of curl and vector Laplacian.
74. **Problem:** Given $\mathbf A=x\hat{\mathbf i}+y\hat{\mathbf j}$ and $\mathbf B=-y\hat{\mathbf i}+x\hat{\mathbf j}$, calculate the divergence and curl of each field.
75. **Problem:** For $\mathbf A=x\hat{\mathbf i}+y\hat{\mathbf j}$ and $\mathbf B=-y\hat{\mathbf i}+x\hat{\mathbf j}$, verify $\nabla\cdot(\mathbf A\times\mathbf B)=\mathbf B\cdot(\nabla\times\mathbf A)-\mathbf A\cdot(\nabla\times\mathbf B)$.
76. **Problem:** For $V(r)=ar^2+b/r$, obtain the electric field and its divergence and curl for $r>0$.
77. **Problem:** For $V(r)=ar^2+b/r$, calculate the Laplacian for $r>0$. Determine the condition for $V$ to satisfy Laplace's equation.
78. **Problem:** For $\mathbf A=r^n\hat{\mathbf r}$, calculate divergence and curl for $r>0$. Determine $n$ for which it is solenoidal.
79. **Problem:** Calculate the gradient and Laplacian of the spherically symmetric scalar field $f(r)=r^n$ for $r>0$.
